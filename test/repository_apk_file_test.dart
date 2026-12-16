@TestOn('vm')
library;

import 'dart:io';
import 'dart:typed_data';

import 'package:c_editor/data/repository/level_repository.dart';
import 'package:c_editor/data/repository/level_repository_native.dart';
import 'package:c_editor/screens/level_list_platform_io.dart'
    show levelFileMimeTypeForSharing;
import 'package:flutter_test/flutter_test.dart';
import 'package:path/path.dart' as p;
import 'package:shared_preferences/shared_preferences.dart';

class _Repository extends LevelRepositoryNativeImpl {
  _Repository(this.cache);
  final String cache;
  @override
  Future<bool> ensureFolderAccess() async => true;
  @override
  Future<String> getCacheDir() async => cache;
}

class _NoCacheRepository extends LevelRepositoryNativeImpl {
  var cacheCalls = 0;
  @override
  Future<bool> ensureFolderAccess() async => true;
  @override
  Future<String> getCacheDir() async {
    cacheCalls++;
    throw StateError('APK file operations must not request level cache');
  }
}

class _LargeApkStat implements FileStat {
  @override
  final size = 2 * 1024 * 1024 * 1024 + 17;
  @override
  final type = FileSystemEntityType.file;
  @override
  final modified = DateTime(2026, 1, 2);
  @override
  final changed = DateTime(2026, 1, 1);
  @override
  dynamic noSuchMethod(Invocation invocation) =>
      throw StateError('Unexpected stat field');
}

class _MetadataOnlyApk implements File {
  _MetadataOnlyApk(this.path);
  @override
  final String path;
  var reads = 0;
  @override
  Future<FileStat> stat() async => _LargeApkStat();
  @override
  Future<Uint8List> readAsBytes() async {
    reads++;
    throw StateError('Must not read an APK to list it');
  }

  @override
  dynamic noSuchMethod(Invocation invocation) =>
      throw StateError('Unexpected APK operation');
}

class _MetadataDirectory implements Directory {
  _MetadataDirectory(this.path, this.apk);
  @override
  final String path;
  final _MetadataOnlyApk apk;
  @override
  Future<bool> exists() async => true;
  @override
  Stream<FileSystemEntity> list({
    bool recursive = false,
    bool followLinks = true,
  }) => Stream.value(apk);
  @override
  dynamic noSuchMethod(Invocation invocation) =>
      throw StateError('Unexpected directory operation');
}

void main() {
  late Directory root;
  late Directory cache;
  late _Repository repository;

  setUp(() async {
    SharedPreferences.setMockInitialValues({});
    root = await Directory.systemTemp.createTemp('repository_apk_');
    cache = await Directory(p.join(root.path, 'cache')).create();
    repository = _Repository(cache.path);
  });
  tearDown(() async {
    await root.delete(recursive: true);
  });

  test('APK is a case-insensitive library document, never a level format', () {
    for (final name in ['game.apk', 'Game.APK', '关卡包.ApK']) {
      expect(repository.isSupportedApkFileName(name), isTrue);
      expect(LevelRepository.isSupportedApkFileName(name), isTrue);
      expect(LevelRepository.isSupportedLibraryFileName(name), isTrue);
      expect(LevelRepository.isSupportedLevelFileName(name), isFalse);
      expect(LevelRepository.isSupportedImageFileName(name), isFalse);
      expect(LevelRepository.isSupportedPluginFileName(name), isFalse);
      expect(
        levelFileMimeTypeForSharing(name),
        'application/vnd.android.package-archive',
      );
      expect(
        repository.decodeLevelBytes(name, Uint8List.fromList([123, 125])),
        isNull,
      );
      expect(
        () => repository.encodeLevelBytes(name, PvzLevelFile(objects: [])),
        throwsArgumentError,
      );
    }
    for (final name in [
      'game.apk.partial',
      'game.apk.zip',
      'level.json',
      'apk',
    ]) {
      expect(LevelRepository.isSupportedApkFileName(name), isFalse);
    }
    expect(LevelRepository.isSupportedLevelFileName('level.JSON'), isTrue);
    expect(levelFileMimeTypeForSharing('level.json'), isNull);
  });

  test(
    'native enumeration lists opaque APK metadata and hides partial output',
    () async {
      final apk = File(p.join(root.path, 'Game.APK'));
      // This is deliberately neither valid ZIP nor level JSON: enumeration must
      // not decode the contents of visible Android archive documents.
      await apk.writeAsBytes([0, 255, 0, 17, 33]);
      await File(p.join(root.path, 'Game.apk.partial')).writeAsBytes([1]);
      await File(p.join(root.path, 'level.json')).writeAsString('{}');
      final items = await repository.getDirectoryContents(root.path);
      final item = items.singleWhere((item) => item.name == 'Game.APK');
      expect(item.path, apk.path);
      expect(item.isDirectory, isFalse);
      expect(item.size, 5);
      expect(
        item.lastModified,
        (await apk.stat()).modified.millisecondsSinceEpoch,
      );
      expect(items.any((item) => item.name.endsWith('.partial')), isFalse);
      expect(items.any((item) => item.name == 'level.json'), isTrue);
    },
  );

  test(
    'multi-gigabyte APK enumeration uses stat without opening payload',
    () async {
      final apk = _MetadataOnlyApk(p.join(root.path, 'Large.APK'));
      final directory = _MetadataDirectory(root.path, apk);
      final items = await IOOverrides.runZoned(
        () => repository.getDirectoryContents(root.path),
        createDirectory: (_) => directory,
        createFile: (_) =>
            throw StateError('Enumeration must not open APK content'),
      );
      expect(items.single.name, 'Large.APK');
      expect(items.single.size, 2147483665);
      expect(apk.reads, 0);
    },
  );

  test(
    'level reads, cache preparation and conversion reject APK before file I/O',
    () async {
      await IOOverrides.runZoned(
        () async {
          expect(await repository.readLibraryFileBytes('missing.APK'), isNull);
          expect(await repository.loadLevel('missing.APK'), isNull);
          expect(await repository.loadLevelFromPath('missing.APK'), isNull);
          expect(
            await repository.prepareInternalCache('missing.APK', 'missing.APK'),
            isFalse,
          );
          expect(
            await repository.convertLevelFile(
              sourcePath: 'missing.APK',
              sourceName: 'missing.APK',
              targetExtension: '.zlib',
            ),
            isNull,
          );
          expect(
            await repository.convertLevelFile(
              sourcePath: 'level.json',
              sourceName: 'level.json',
              targetExtension: '.apk',
            ),
            isNull,
          );
          expect(
            await repository.createLevelFromTemplate(
              root.path,
              'new.apk',
              '{}',
            ),
            isFalse,
          );
          await expectLater(
            repository.saveAndExport('existing.apk', PvzLevelFile(objects: [])),
            throwsArgumentError,
          );
        },
        createFile: (_) =>
            throw StateError('APK level operations must not open a file'),
      );
    },
  );

  test(
    'APK copy/move names retain extension and cache clearing leaves APKs',
    () async {
      final source = File(p.join(root.path, 'Game.APK'));
      await source.writeAsBytes([1, 2, 3]);
      final target = await Directory(p.join(root.path, 'target')).create();
      expect(
        await repository.moveFileAsCopy(root.path, 'Game.APK', target.path),
        'Game_copy.APK',
      );
      expect(await File(p.join(target.path, 'Game_copy.APK')).readAsBytes(), [
        1,
        2,
        3,
      ]);
      final cachedApk = File(p.join(cache.path, 'keep.apk'));
      await cachedApk.writeAsBytes([4, 5]);
      await File(p.join(cache.path, 'level.json')).writeAsString('{}');
      expect(await repository.clearAllInternalCache(), 1);
      expect(await cachedApk.exists(), isTrue);
    },
  );

  test('level favorites do not include or add APK documents', () async {
    final apk = File(p.join(root.path, 'game.apk'));
    final level = File(p.join(root.path, 'level.json'));
    await apk.writeAsBytes([1]);
    await level.writeAsString('{}');
    await repository.writeFavoriteLevelPaths({apk.path, level.path});
    expect(
      (await repository.getFavorites(root.path)).map((item) => item.path),
      [level.path],
    );
    await repository.writeFavoriteLevelPaths({level.path});
    await repository.setFavoriteLevelPath(apk.path, true);
    expect(await repository.readFavoriteLevelPaths(), {level.path});
  });

  test(
    'APK rename, move and delete succeed without any level cache access',
    () async {
      final opaqueFiles = _NoCacheRepository();
      final initial = File(p.join(root.path, 'original.APK'));
      await initial.writeAsBytes([1, 2, 3]);
      final target = await Directory(p.join(root.path, 'target')).create();
      expect(
        await opaqueFiles.renameItem(
          root.path,
          'original.APK',
          'renamed.apk',
          false,
        ),
        isTrue,
      );
      expect(await initial.exists(), isFalse);
      expect(await File(p.join(root.path, 'renamed.apk')).exists(), isTrue);
      expect(
        await opaqueFiles.moveFile(root.path, 'renamed.apk', target.path),
        isTrue,
      );
      expect(await File(p.join(target.path, 'renamed.apk')).readAsBytes(), [
        1,
        2,
        3,
      ]);
      await File(p.join(root.path, 'renamed.apk')).writeAsBytes([0]);
      expect(
        await opaqueFiles.moveFileOverwriting(
          target.path,
          'renamed.apk',
          root.path,
        ),
        isTrue,
      );
      expect(await File(p.join(root.path, 'renamed.apk')).readAsBytes(), [
        1,
        2,
        3,
      ]);
      expect(
        await opaqueFiles.moveFileWithName(
          root.path,
          'renamed.apk',
          target.path,
          'moved.apk',
        ),
        'moved.apk',
      );
      expect(await File(p.join(root.path, 'renamed.apk')).exists(), isFalse);
      expect(await File(p.join(target.path, 'moved.apk')).exists(), isTrue);
      await opaqueFiles.deleteItem(target.path, 'moved.apk', false);
      expect(await File(p.join(target.path, 'moved.apk')).exists(), isFalse);
      expect(opaqueFiles.cacheCalls, 0);
    },
  );
}
