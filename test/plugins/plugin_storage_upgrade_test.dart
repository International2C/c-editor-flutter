import 'dart:async';
import 'dart:convert';
import 'dart:io';
import 'dart:typed_data';

import 'package:c_editor/plugins/c_plugin_manifest.dart';
import 'package:c_editor/plugins/c_plugin_validator.dart';
import 'package:c_editor/plugins/plugin_storage_native.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:path/path.dart' as p;
import 'package:shared_preferences/shared_preferences.dart';

const pluginId = 'test.transactional_upgrade';

CPluginPackage package(
  String version,
  Map<String, List<int>> assets, {
  String id = pluginId,
}) => CPluginPackage(
  manifest: CPluginManifest(
    format: CPluginManifest.expectedFormat,
    formatVersion: CPluginManifest.supportedFormatVersion,
    id: id,
    version: version,
    entryLibrary: 'package:storage_probe/main.dart',
    entryFunction: 'initialize',
  ),
  evcBytes: Uint8List.fromList([int.parse(version.split('.').first), 2, 3]),
  assets: assets.map(
    (name, bytes) => MapEntry(name, Uint8List.fromList(bytes)),
  ),
  rawZipBytes: Uint8List.fromList(utf8.encode('package:$version')),
);

class FailingFileOperations extends PluginStorageFileOperations {
  String? failWriteSuffix;
  bool failCommit = false;
  bool failRollback = false;
  int busyRenames = 0;
  int renameCalls = 0;
  int cleanupFailures = 0;
  int cleanupCalls = 0;
  Completer<void>? writeStarted;
  Completer<void>? writeRelease;

  @override
  Future<void> writeBytes(File file, List<int> bytes) async {
    final started = writeStarted;
    if (started != null && !started.isCompleted) {
      started.complete();
      await writeRelease!.future;
    }
    if (failWriteSuffix != null &&
        file.path.replaceAll('\\', '/').endsWith(failWriteSuffix!)) {
      throw FileSystemException('Injected write failure', file.path);
    }
    await super.writeBytes(file, bytes);
  }

  @override
  Future<void> renameDirectory(Directory source, String destination) async {
    renameCalls++;
    if (busyRenames > 0 && p.basename(source.path) == 'staged') {
      busyRenames--;
      throw FileSystemException(
        'Access is denied',
        source.path,
        const OSError('Access is denied', 5),
      );
    }
    if (failCommit && p.basename(source.path) == 'staged') {
      failCommit = false;
      throw FileSystemException('Injected commit failure', source.path);
    }
    if (failRollback && p.basename(source.path) == 'previous') {
      throw FileSystemException('Injected rollback failure', source.path);
    }
    await super.renameDirectory(source, destination);
  }

  @override
  Future<void> deleteDirectory(Directory directory) async {
    cleanupCalls++;
    if (cleanupFailures > 0) {
      cleanupFailures--;
      throw FileSystemException(
        'Directory not empty',
        directory.path,
        const OSError('Directory not empty', 39),
      );
    }
    await super.deleteDirectory(directory);
  }
}

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();
  late Directory library;
  late SharedPreferences prefs;
  late FailingFileOperations operations;
  late NativePluginStorage storage;

  setUp(() async {
    library = await Directory.systemTemp.createTemp('plugin_upgrade_test_');
    SharedPreferences.setMockInitialValues({'folder_path': library.path});
    prefs = await SharedPreferences.getInstance();
    operations = FailingFileOperations();
    storage = NativePluginStorage(prefs, fileOperations: operations);
  });

  tearDown(() async {
    final parent = await library.parent.resolveSymbolicLinks();
    final target = await library.resolveSymbolicLinks();
    expect(p.isWithin(parent, target), true);
    expect(p.basename(target), startsWith('plugin_upgrade_test_'));
    await Directory(target).delete(recursive: true);
  });

  String pluginPath([String id = pluginId]) =>
      p.join(library.path, '.plugins', id);
  Future<String> installedVersion() async =>
      jsonDecode(
            await File(p.join(pluginPath(), 'manifest.json')).readAsString(),
          )['version']
          as String;

  test(
    'new installation and upgrades replace the package but preserve configs and other plugins',
    () async {
      final config = File(
        p.join(library.path, '.plugin_config', pluginId, 'config.json'),
      );
      await config.parent.create(recursive: true);
      await config.writeAsString('{"records":[1],"volume":25}');
      await storage.savePackage(
        package('1.0.0', {
          'old.txt': [1],
          'nested/old.bin': [2],
        }),
        enabled: false,
      );
      await storage.savePackage(
        package('4.0.0', {
          'other.txt': [4],
        }, id: 'test.other'),
        enabled: true,
      );
      expect(await installedVersion(), '1.0.0');
      await storage.savePackage(
        package('2.0.0', {
          'nested/new.bin': [8, 9],
        }),
        enabled: true,
      );
      expect(await installedVersion(), '2.0.0');
      expect(File(p.join(pluginPath(), 'assets/old.txt')).existsSync(), false);
      expect(
        File(p.join(pluginPath(), 'assets/nested/old.bin')).existsSync(),
        false,
      );
      expect(
        await File(p.join(pluginPath(), 'assets/nested/new.bin')).readAsBytes(),
        [8, 9],
      );
      expect(await File(p.join(pluginPath(), 'plugin.evc')).readAsBytes(), [
        2,
        2,
        3,
      ]);
      expect(
        await File(p.join(pluginPath(), 'package.cplugin')).readAsString(),
        'package:2.0.0',
      );
      expect(await config.readAsString(), '{"records":[1],"volume":25}');
      expect(
        await File(
          p.join(pluginPath('test.other'), 'assets/other.txt'),
        ).readAsBytes(),
        [4],
      );
      expect(await storage.enabledIds(), {pluginId, 'test.other'});
      expect(
        await Directory(p.join(library.path, '.plugins')).list().length,
        2,
      );
    },
  );

  test(
    'an incomplete old directory left by a failed deletion can be repaired',
    () async {
      final orphan = File(p.join(pluginPath(), 'assets/nested/orphan.gif'));
      await orphan.parent.create(recursive: true);
      await orphan.writeAsBytes([1, 2, 3]);
      await storage.savePackage(
        package('2.0.0', {
          'new.txt': [6],
        }),
        enabled: true,
      );
      expect(await installedVersion(), '2.0.0');
      expect(orphan.existsSync(), false);
      expect((await storage.listInstalled()).single.id, pluginId);
    },
  );

  test(
    'ENOTEMPTY while cleaning detached old assets does not fail a committed upgrade',
    () async {
      await storage.savePackage(
        package('1.0.0', {
          'old.txt': [1],
        }),
        enabled: true,
      );
      operations.cleanupFailures = 3;
      final before = operations.cleanupCalls;
      await storage.savePackage(
        package('2.0.0', {
          'new.txt': [2],
        }),
        enabled: false,
      );
      expect(operations.cleanupCalls - before, 3);
      expect(await installedVersion(), '2.0.0');
      expect(await storage.enabledIds(), isEmpty);
      final records = await storage.listInstalled();
      expect(records, hasLength(1));
      expect(records.single.manifest.version, '2.0.0');
      final detached = await Directory(p.join(library.path, '.plugins'))
          .list()
          .where((entity) => p.basename(entity.path).startsWith('.install-'))
          .toList();
      expect(detached, hasLength(1));
      expect(
        File(
          p.join(detached.single.path, 'previous/assets/old.txt'),
        ).existsSync(),
        true,
      );
    },
  );

  test(
    'a staging write failure leaves the old package and enabled state intact',
    () async {
      await storage.savePackage(
        package('1.0.0', {
          'old.txt': [1],
        }),
        enabled: false,
      );
      operations.failWriteSuffix = 'assets/nested/new.bin';
      await expectLater(
        storage.savePackage(
          package('2.0.0', {
            'nested/new.bin': [2],
          }),
          enabled: true,
        ),
        throwsA(isA<FileSystemException>()),
      );
      expect(await installedVersion(), '1.0.0');
      expect(await File(p.join(pluginPath(), 'assets/old.txt')).readAsBytes(), [
        1,
      ]);
      expect(await storage.enabledIds(), isEmpty);
      expect(
        await Directory(p.join(library.path, '.plugins')).list().length,
        1,
      );
      operations.failWriteSuffix = null;
      await storage.savePackage(
        package('2.0.0', {
          'new.txt': [2],
        }),
        enabled: true,
      );
      expect(await installedVersion(), '2.0.0');
    },
  );

  test(
    'failed commit renames the old version back and the queue remains usable',
    () async {
      await storage.savePackage(
        package('1.0.0', {
          'old.txt': [1],
        }),
        enabled: true,
      );
      operations.failCommit = true;
      await expectLater(
        storage.savePackage(
          package('2.0.0', {
            'new.txt': [2],
          }),
          enabled: false,
        ),
        throwsA(isA<FileSystemException>()),
      );
      expect(await installedVersion(), '1.0.0');
      expect(await storage.enabledIds(), {pluginId});
      expect(
        await Directory(p.join(library.path, '.plugins')).list().length,
        1,
      );
      await storage.savePackage(
        package('3.0.0', {
          'new.txt': [3],
        }),
        enabled: false,
      );
      expect(await installedVersion(), '3.0.0');
    },
  );

  test(
    'Windows temporary rename contention is retried before committing',
    () async {
      if (!Platform.isWindows) return;
      await storage.savePackage(
        package('1.0.0', {
          'old.txt': [1],
        }),
        enabled: true,
      );
      final before = operations.renameCalls;
      operations.busyRenames = 2;
      await storage.savePackage(
        package('2.0.0', {
          'new.txt': [2],
        }),
        enabled: true,
      );
      expect(operations.renameCalls - before, 4);
      expect(await installedVersion(), '2.0.0');
    },
  );

  test(
    'persistent Windows rename failure still restores the previous version',
    () async {
      if (!Platform.isWindows) return;
      await storage.savePackage(
        package('1.0.0', {
          'old.txt': [1],
        }),
        enabled: true,
      );
      operations.busyRenames = 5;
      await expectLater(
        storage.savePackage(
          package('2.0.0', {
            'new.txt': [2],
          }),
          enabled: false,
        ),
        throwsA(isA<FileSystemException>()),
      );
      expect(await installedVersion(), '1.0.0');
      expect(await storage.enabledIds(), {pluginId});
    },
  );

  test(
    'a second rollback error retains the old package instead of deleting the backup',
    () async {
      await storage.savePackage(
        package('1.0.0', {
          'old.txt': [1],
        }),
        enabled: true,
      );
      operations.failCommit = true;
      operations.failRollback = true;
      await expectLater(
        storage.savePackage(
          package('2.0.0', {
            'new.txt': [2],
          }),
          enabled: false,
        ),
        throwsA(isA<FileSystemException>()),
      );
      final retained = await Directory(p.join(library.path, '.plugins'))
          .list()
          .where((entity) => p.basename(entity.path).startsWith('.install-'))
          .toList();
      expect(retained, hasLength(1));
      expect(
        await File(
          p.join(retained.single.path, 'previous/assets/old.txt'),
        ).readAsBytes(),
        [1],
      );
      expect(await storage.listInstalled(), isEmpty);
    },
  );

  test(
    'direct concurrent saves and reads serialize through the complete transaction',
    () async {
      operations.writeStarted = Completer<void>();
      operations.writeRelease = Completer<void>();
      final first = storage.savePackage(
        package('1.0.0', {
          'first.txt': [1],
        }),
        enabled: true,
      );
      await operations.writeStarted!.future;
      final second = storage.savePackage(
        package('2.0.0', {
          'second.txt': [2],
        }),
        enabled: false,
      );
      final read = storage.listInstalled();
      operations.writeRelease!.complete();
      await Future.wait([first, second]);
      final records = await read;
      expect(records.single.manifest.version, '2.0.0');
      expect(records.single.enabled, false);
      expect(await installedVersion(), '2.0.0');
    },
  );

  test(
    'unsafe IDs and asset paths cannot write or remove outside the package tree',
    () async {
      final sentinel = File(p.join(library.path, 'sentinel.txt'));
      await sentinel.writeAsString('keep');
      for (final id in [
        '../outside',
        '/outside',
        '.install-other',
        'test..bad',
      ]) {
        await expectLater(
          storage.savePackage(package('1.0.0', {}, id: id), enabled: true),
          throwsArgumentError,
        );
      }
      for (final asset in [
        '../../sentinel.txt',
        '/outside.bin',
        'C:/outside.bin',
      ]) {
        await expectLater(
          storage.savePackage(
            package('1.0.0', {
              asset: [9],
            }),
            enabled: true,
          ),
          throwsArgumentError,
        );
      }
      expect(await sentinel.readAsString(), 'keep');
      expect(await storage.listInstalled(), isEmpty);
    },
  );

  test(
    'list ignores hidden transactions and mismatched manifest directories',
    () async {
      await storage.savePackage(package('1.0.0', {}), enabled: true);
      final root = Directory(p.join(library.path, '.plugins'));
      final bad = Directory(p.join(root.path, 'test.mismatch'));
      final hidden = Directory(p.join(root.path, '.install-leftover'));
      for (final dir in [bad, hidden]) {
        await dir.create();
        await File(
          p.join(dir.path, 'manifest.json'),
        ).writeAsString(package('9.0.0', {}).manifest.toJsonString());
        await File(p.join(dir.path, 'plugin.evc')).writeAsBytes([1]);
      }
      expect((await storage.listInstalled()).map((record) => record.id), [
        pluginId,
      ]);
    },
  );
}
