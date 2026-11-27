import 'dart:convert';
import 'dart:io';

import 'package:flutter/foundation.dart';
import 'package:path/path.dart' as p;
import 'package:shared_preferences/shared_preferences.dart';
import 'package:c_editor/data/repository/level_repository.dart';
import 'package:c_editor/plugins/c_plugin_manifest.dart';
import 'package:c_editor/plugins/c_plugin_validator.dart';
import 'package:c_editor/plugins/plugin_constants.dart';
import 'package:c_editor/plugins/plugin_kind.dart';
import 'package:c_editor/plugins/plugin_storage.dart';

const _prefsEnabledKey = 'cplugin_enabled_ids';

/// Native file operations, separated so failed writes/renames can be tested.
@visibleForTesting
class PluginStorageFileOperations {
  const PluginStorageFileOperations();

  Future<void> writeBytes(File file, List<int> bytes) async {
    await file.parent.create(recursive: true);
    await file.writeAsBytes(bytes, flush: true);
  }

  Future<void> renameDirectory(Directory source, String destination) async {
    await source.rename(destination);
  }

  Future<void> deleteDirectory(Directory directory) async {
    await directory.delete(recursive: true);
  }
}

/// File-system plugin storage under the level library's [kPluginsFolderName].
class NativePluginStorage implements PluginStorage {
  NativePluginStorage(
    this._prefs, {
    PluginStorageFileOperations fileOperations =
        const PluginStorageFileOperations(),
  }) : _files = fileOperations;

  final SharedPreferences _prefs;
  final PluginStorageFileOperations _files;
  Future<void> _operations = Future<void>.value();

  Future<T> _serialize<T>(Future<T> Function() action) {
    final result = _operations.then((_) => action());
    _operations = result.then<void>(
      (_) {},
      onError: (Object _, StackTrace _) {},
    );
    return result;
  }

  bool _validId(String id) =>
      RegExp(r'^[a-zA-Z0-9][a-zA-Z0-9._-]*$').hasMatch(id) &&
      !id.contains('..');

  void _requireChild(Directory root, String path) {
    if (!p.isWithin(
      p.normalize(p.absolute(root.path)),
      p.normalize(p.absolute(path)),
    )) {
      throw ArgumentError('Invalid plugin storage path');
    }
  }

  Future<void> _rename(
    Directory root,
    Directory source,
    Directory destination,
  ) async {
    _requireChild(root, source.path);
    _requireChild(root, destination.path);
    for (var attempt = 0; ; attempt++) {
      if (await FileSystemEntity.type(source.path, followLinks: false) !=
          FileSystemEntityType.directory) {
        throw FileSystemException(
          'Plugin directory is not a directory',
          source.path,
        );
      }
      if (await FileSystemEntity.type(destination.path, followLinks: false) !=
          FileSystemEntityType.notFound) {
        throw FileSystemException(
          'Plugin destination already exists',
          destination.path,
        );
      }
      try {
        await _files.renameDirectory(source, destination.path);
        return;
      } on FileSystemException catch (error) {
        // Windows scanners/watchers can briefly retain a directory handle just
        // after its old name is detached. Do not retry unrelated I/O errors or
        // overwrite a destination created by somebody else.
        if (!Platform.isWindows ||
            !const {5, 32, 33}.contains(error.osError?.errorCode) ||
            attempt >= 4) {
          rethrow;
        }
        await Future<void>.delayed(Duration(milliseconds: 20 << attempt));
      }
    }
  }

  Future<void> _cleanup(Directory root, Directory directory) async {
    _requireChild(root, directory.path);
    // Android's shared-storage FUSE layer can briefly report ENOTEMPTY after
    // deleting a large asset tree. This is detached staging/backup data only.
    for (var attempt = 0; attempt < 3; attempt++) {
      try {
        final type = await FileSystemEntity.type(
          directory.path,
          followLinks: false,
        );
        if (type == FileSystemEntityType.notFound) return;
        if (type == FileSystemEntityType.link) {
          await Link(directory.path).delete();
        } else if (type == FileSystemEntityType.directory) {
          await _files.deleteDirectory(directory);
        } else {
          await File(directory.path).delete();
        }
        return;
      } on FileSystemException catch (error) {
        final code = error.osError?.errorCode;
        if (attempt == 2 || !const {39, 66, 145}.contains(code)) {
          debugPrint('Deferred plugin staging cleanup: $error');
          return;
        }
        await Future<void>.delayed(Duration(milliseconds: 20 * (attempt + 1)));
      }
    }
  }

  Future<Directory> _pluginsRoot() async {
    final library = await LevelRepository.getSavedFolderPath();
    if (library == null || library.isEmpty) {
      throw StateError(
        'Select a level library folder before installing plugins',
      );
    }
    final dir = Directory(p.join(library, kPluginsFolderName));
    if (!await dir.exists()) {
      await dir.create(recursive: true);
    }
    return Directory(await dir.resolveSymbolicLinks());
  }

  Future<Directory> _pluginDir(String id) async {
    if (!_validId(id)) {
      throw ArgumentError('Invalid plugin id');
    }
    final root = await _pluginsRoot();
    final target = p.normalize(p.absolute(p.join(root.path, id)));
    _requireChild(root, target);
    final type = await FileSystemEntity.type(target, followLinks: false);
    if (type != FileSystemEntityType.notFound &&
        type != FileSystemEntityType.directory) {
      throw FileSystemException('Plugin directory is not a directory', target);
    }
    return Directory(target);
  }

  @override
  Future<Set<String>> enabledIds() => _serialize(_enabledIds);

  Future<Set<String>> _enabledIds() async {
    final list = _prefs.getStringList(_prefsEnabledKey) ?? const [];
    return list.toSet();
  }

  Future<void> _setEnabledIds(Set<String> ids) async {
    if (!await _prefs.setStringList(_prefsEnabledKey, ids.toList()..sort())) {
      throw StateError('Could not save plugin enabled state');
    }
  }

  @override
  Future<List<InstalledPluginRecord>> listInstalled() =>
      _serialize(_listInstalled);

  Future<List<InstalledPluginRecord>> _listInstalled() async {
    final enabled = await _enabledIds();
    final result = <InstalledPluginRecord>[];

    Directory root;
    try {
      root = await _pluginsRoot();
    } catch (_) {
      // No library selected yet — no imported plugins.
      return result;
    }

    if (!await root.exists()) return result;

    await for (final entity in root.list(followLinks: false)) {
      if (entity is! Directory) continue;
      final id = p.basename(entity.path);
      // Transaction directories start with a dot and never count as plugins.
      if (!_validId(id)) continue;
      try {
        final record = await _readPluginDir(entity, enabled.contains(id));
        if (record != null) result.add(record);
      } catch (_) {
        // Skip corrupt plugin folders.
      }
    }

    result.sort(
      (a, b) => a.localizedName('en').compareTo(b.localizedName('en')),
    );
    return result;
  }

  Future<InstalledPluginRecord?> _readPluginDir(
    Directory dir,
    bool enabled,
  ) async {
    final manifestFile = File(p.join(dir.path, 'manifest.json'));
    final evcFile = File(p.join(dir.path, 'plugin.evc'));
    if (await FileSystemEntity.type(manifestFile.path, followLinks: false) !=
            FileSystemEntityType.file ||
        await FileSystemEntity.type(evcFile.path, followLinks: false) !=
            FileSystemEntityType.file) {
      return null;
    }
    final manifest = CPluginManifest.fromJsonString(
      await manifestFile.readAsString(),
    );
    if (manifest.id != p.basename(dir.path)) return null;
    final evcBytes = await evcFile.readAsBytes();
    final assets = <String, Uint8List>{};
    final assetsDir = Directory(p.join(dir.path, 'assets'));
    final assetsType = await FileSystemEntity.type(
      assetsDir.path,
      followLinks: false,
    );
    if (assetsType == FileSystemEntityType.directory) {
      await for (final entity in assetsDir.list(
        recursive: true,
        followLinks: false,
      )) {
        if (entity is! File) continue;
        final rel = p
            .relative(entity.path, from: assetsDir.path)
            .replaceAll('\\', '/');
        assets[rel] = await entity.readAsBytes();
      }
    } else if (assetsType != FileSystemEntityType.notFound) {
      throw FileSystemException(
        'Plugin assets are not a directory',
        assetsDir.path,
      );
    }
    return InstalledPluginRecord(
      manifest: manifest,
      evcBytes: evcBytes,
      assets: assets,
      enabled: enabled,
      kind: PluginKind.imported,
    );
  }

  @override
  Future<void> savePackage(CPluginPackage package, {required bool enabled}) =>
      _serialize(() => _savePackage(package, enabled: enabled));

  Future<void> _writePackage(Directory dir, CPluginPackage package) async {
    await _files.writeBytes(
      File(p.join(dir.path, 'manifest.json')),
      utf8.encode(package.manifest.toJsonString()),
    );
    await _files.writeBytes(
      File(p.join(dir.path, 'plugin.evc')),
      package.evcBytes,
    );
    final assetsDir = Directory(p.join(dir.path, 'assets'));
    for (final entry in package.assets.entries) {
      final name = entry.key.replaceAll('\\', '/');
      if (name.isEmpty ||
          p.posix.isAbsolute(name) ||
          p.windows.isAbsolute(name)) {
        throw ArgumentError('Invalid plugin asset path');
      }
      final file = File(p.normalize(p.join(assetsDir.path, name)));
      _requireChild(assetsDir, file.path);
      await _files.writeBytes(file, entry.value);
    }
    await _files.writeBytes(
      File(p.join(dir.path, 'package.cplugin')),
      package.rawZipBytes,
    );
  }

  Future<void> _savePackage(
    CPluginPackage package, {
    required bool enabled,
  }) async {
    final dir = await _pluginDir(package.manifest.id);
    final root = dir.parent;
    final transaction = await root.createTemp('.install-');
    final staged = Directory(p.join(transaction.path, 'staged'));
    final previous = Directory(p.join(transaction.path, 'previous'));
    var movedPrevious = false;
    var installedNew = false;
    var keepTransaction = false;
    var enabledWriteAttempted = false;
    final oldEnabled = await _enabledIds();
    try {
      // Complete every asset write before taking the currently installed version
      // out of service. No recursive deletion is required to commit an upgrade.
      await _writePackage(staged, package);
      if (await dir.exists()) {
        await _rename(root, dir, previous);
        movedPrevious = true;
      }
      await _rename(root, staged, dir);
      installedNew = true;
      final ids = {...oldEnabled};
      if (enabled) {
        ids.add(package.manifest.id);
      } else {
        ids.remove(package.manifest.id);
      }
      enabledWriteAttempted = true;
      await _setEnabledIds(ids);
    } catch (error, stack) {
      try {
        if (installedNew) await _rename(root, dir, staged);
        if (movedPrevious) await _rename(root, previous, dir);
        if (enabledWriteAttempted) await _setEnabledIds(oldEnabled);
      } catch (restoreError) {
        // Do not remove the only surviving copy of the previous package if the
        // file system also refuses rollback. A later recovery can use it.
        keepTransaction = true;
        throw FileSystemException(
          'Plugin installation failed ($error); restoring the previous '
          'version also failed ($restoreError). Recovery data retained at ${transaction.path}',
          dir.path,
        );
      }
      Error.throwWithStackTrace(error, stack);
    } finally {
      // Cleanup failure must not turn a successfully committed upgrade into an
      // installation failure, or destroy the rollback copy on a failed restore.
      if (!keepTransaction) await _cleanup(root, transaction);
    }
  }

  @override
  Future<void> setEnabled(String pluginId, bool enabled) =>
      _serialize(() => _setEnabled(pluginId, enabled));

  Future<void> _setEnabled(String pluginId, bool enabled) async {
    final ids = await _enabledIds();
    if (enabled) {
      ids.add(pluginId);
    } else {
      ids.remove(pluginId);
    }
    await _setEnabledIds(ids);
  }

  @override
  Future<void> uninstall(String pluginId) =>
      _serialize(() => _uninstall(pluginId));

  Future<void> _uninstall(String pluginId) async {
    try {
      final dir = await _pluginDir(pluginId);
      if (await dir.exists()) {
        await _files.deleteDirectory(dir);
      }
    } on StateError {
      // Library may be unset; still clear enabled flag.
    }
    final ids = await _enabledIds();
    ids.remove(pluginId);
    await _setEnabledIds(ids);
  }
}

PluginStorage createPluginStorage(SharedPreferences prefs) =>
    NativePluginStorage(prefs);
