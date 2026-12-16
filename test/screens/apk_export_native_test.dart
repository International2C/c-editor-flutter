import 'dart:convert';
import 'dart:io';

import 'package:c_editor/screens/apk_export/apk_io.dart';
import 'package:c_editor/screens/apk_export/apk_native_io.dart';
import 'package:c_editor/screens/apk_export/apk_payload_loader.dart';
import 'package:c_editor/screens/apk_export/apk_zip.dart';
import 'package:c_editor/screens/export/export_engine_base.dart';
import 'package:c_editor/screens/export/export_engine_native.dart';
import 'package:file_picker/file_picker.dart';
// file_picker 11 keeps its testable platform interface under src/.
// ignore: implementation_imports
import 'package:file_picker/src/platform/file_picker_platform_interface.dart';
import 'package:flutter/foundation.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:path/path.dart' as p;
// The platform interface is used only to isolate plugin storage in this test.
// ignore: depend_on_referenced_packages
import 'package:path_provider_platform_interface/path_provider_platform_interface.dart';
import 'package:shared_preferences/shared_preferences.dart';

import '../apk_core_smoke.dart' show FixtureEntry, put32, zip;

// Send a top-level function to the real worker, with no test binding captured.
// Only the destination/commit fixture opts in; normal engine construction must
// still reject its deliberately synthetic game ELF.
Future<Map<String, Uint8List>> _syntheticGameCode(
  ApkZipArchive archive,
  ApkCancellationCheck? isCancelled,
) async {
  checkApkCancellation(isCancelled);
  return <String, Uint8List>{};
}

class _Paths extends PathProviderPlatform {
  final String root;
  final bool denyTemporary;
  int temporaryCalls = 0;
  _Paths(this.root, {this.denyTemporary = false});
  @override
  Future<String?> getApplicationSupportPath() async => root;
  @override
  Future<String?> getTemporaryPath() async {
    temporaryCalls++;
    if (denyTemporary) {
      throw const FileSystemException(
        'System TEMP must not be used for APK builds',
      );
    }
    return root;
  }
}

class _NoSpaceFile implements File {
  @override
  final String path;
  final bool denied;
  _NoSpaceFile(this.path, {this.denied = false});
  @override
  Future<File> create({bool recursive = false, bool exclusive = false}) async {
    throw FileSystemException(
      'Cannot reserve APK output',
      path,
      OSError(
        denied ? 'Permission denied' : 'Not enough space on target volume',
        denied
            ? (Platform.isWindows ? 5 : 13)
            : (Platform.isWindows ? 112 : 28),
      ),
    );
  }

  @override
  dynamic noSuchMethod(Invocation invocation) => super.noSuchMethod(invocation);
}

final class _NoSpaceOverrides extends IOOverrides {
  final bool denied;
  _NoSpaceOverrides({this.denied = false});
  @override
  File createFile(String path) => path.endsWith('.apk.partial')
      ? _NoSpaceFile(path, denied: denied)
      : super.createFile(path);
}

class _Picker extends FilePickerPlatform {
  String? picked;
  @override
  Future<String?> saveFile({
    String? dialogTitle,
    String? fileName,
    String? initialDirectory,
    FileType type = FileType.any,
    List<String>? allowedExtensions,
    Uint8List? bytes,
    bool lockParentWindow = false,
  }) async => null;
  @override
  Future<FilePickerResult?> pickFiles({
    String? dialogTitle,
    String? initialDirectory,
    FileType type = FileType.any,
    List<String>? allowedExtensions,
    Function(FilePickerStatus)? onFileLoading,
    int compressionQuality = 0,
    bool allowMultiple = false,
    bool withData = false,
    bool withReadStream = false,
    bool lockParentWindow = false,
    bool readSequential = false,
    bool cancelUploadOnWindowBlur = true,
  }) async => picked == null
      ? null
      : FilePickerResult([
          PlatformFile(name: p.basename(picked!), path: picked!, size: 1),
        ]);
}

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();
  late Directory root;
  late PathProviderPlatform previousPaths;
  late FilePickerPlatform previousPicker;
  late _Picker picker;
  setUp(() async {
    root = await Directory.systemTemp.createTemp('apk_native_test_');
    previousPaths = PathProviderPlatform.instance;
    previousPicker = FilePickerPlatform.instance;
    PathProviderPlatform.instance = _Paths(root.path);
    picker = _Picker();
    FilePickerPlatform.instance = picker;
    debugDefaultTargetPlatformOverride = TargetPlatform.windows;
  });
  tearDown(() async {
    PathProviderPlatform.instance = previousPaths;
    FilePickerPlatform.instance = previousPicker;
    debugDefaultTargetPlatformOverride = null;
    await root.delete(recursive: true);
  });

  test('bounded native IO serializes reads and protects the source', () async {
    final path = p.join(root.path, 'source.apk');
    final bytes = Uint8List.fromList(
      List.generate(3 * 1024 * 1024, (i) => i % 251),
    );
    await File(path).writeAsBytes(bytes);
    final source = await ApkNativeFile.openRead(path);
    final ranges = await Future.wait([
      source.read(0, 17),
      source.read(2 * 1024 * 1024, 25),
    ]);
    expect(ranges[0], orderedEquals(bytes.sublist(0, 17)));
    expect(
      ranges[1],
      orderedEquals(bytes.sublist(2 * 1024 * 1024, 2 * 1024 * 1024 + 25)),
    );
    expect(
      await source.read(bytes.length - 3, 10),
      orderedEquals(bytes.sublist(bytes.length - 3)),
    );
    await expectLater(source.write(0, Uint8List(1)), throwsStateError);
    expect(source.bytesWritten, 0);
    await expectLater(source.truncate(1), throwsStateError);
    await expectLater(
      source.read(0, 256 * 1024 * 1024 + 1),
      throwsFormatException,
    );
    await source.close();
    await source.close();
    expect(await File(path).readAsBytes(), orderedEquals(bytes));
    final target = await ApkNativeFile.create(p.join(root.path, 'output.apk'));
    await target.write(0, bytes);
    await target.write(10, Uint8List.fromList([1, 2, 3]));
    expect(target.bytesWritten, bytes.length + 3);
    await expectLater(target.write(-1, Uint8List(10)), throwsFormatException);
    expect(target.bytesWritten, bytes.length + 3);
    expect(target.failureOperation, 'write');
    await target.truncate(1024 * 1024 + 19);
    expect(target.bytesWritten, bytes.length + 3);
    await target.flush();
    expect(await target.length(), 1024 * 1024 + 19);
    expect(await target.read(10, 3), [1, 2, 3]);
    await target.close();
  });

  test(
    'concurrent engines persist one identity; damaged identities require restore',
    () async {
      final first = ExportEngineNative();
      final second = ExportEngineNative();
      addTearDown(first.dispose);
      addTearDown(second.dispose);
      await Future.wait([
        first.backupSigningIdentity(),
        second.backupSigningIdentity(),
      ]);
      expect(first.signingFingerprint, isNotEmpty);
      expect(second.signingFingerprint, first.signingFingerprint);
      final identity = File(
        p.join(root.path, 'level_testing_apk', 'identity.json'),
      );
      final original = await identity.readAsBytes();
      final backup = File(p.join(root.path, 'valid.apkkey'));
      await backup.writeAsBytes(original);
      await identity.writeAsString('damaged identity');
      await expectLater(
        first.backupSigningIdentity(),
        throwsA(
          isA<ApkExportException>().having((e) => e.code, 'code', 'signing'),
        ),
      );
      expect(await identity.readAsString(), 'damaged identity');
      final badBackup = File(p.join(root.path, 'bad.apkkey'));
      await badBackup.writeAsString('{"not":"a signing identity"}');
      picker.picked = badBackup.path;
      await expectLater(
        first.restoreSigningIdentity(),
        throwsA(
          isA<ApkExportException>().having(
            (e) => e.code,
            'code',
            'invalidSigningBackup',
          ),
        ),
      );
      expect(await identity.readAsString(), 'damaged identity');
      picker.picked = backup.path;
      await first.restoreSigningIdentity();
      expect(first.signingFingerprint, second.signingFingerprint);
      expect(await identity.readAsBytes(), orderedEquals(original));
      expect(
        await identity.parent
            .list()
            .where((entry) => entry.path.endsWith('.partial'))
            .toList(),
        isEmpty,
      );
    },
    timeout: const Timeout(Duration(minutes: 2)),
  );

  test(
    'cancel closes identity worker and a later run can safely acquire its lock',
    () async {
      final engine = ExportEngineNative();
      addTearDown(engine.dispose);
      final operation = engine.backupSigningIdentity();
      final cancelled = expectLater(
        operation,
        throwsA(isA<ExportCancelledException>()),
      );
      final lock = File(
        p.join(root.path, 'level_testing_apk', 'identity.json.lock'),
      );
      final deadline = DateTime.now().add(const Duration(seconds: 20));
      while (!await lock.exists() && DateTime.now().isBefore(deadline)) {
        await Future<void>.delayed(const Duration(milliseconds: 10));
      }
      expect(await lock.exists(), isTrue);
      engine.cancelExport();
      await cancelled;
      await engine.backupSigningIdentity();
      expect(engine.signingFingerprint, isNotEmpty);
      final support = Directory(p.join(root.path, 'level_testing_apk'));
      expect(
        await support
            .list()
            .where((entry) => entry.path.endsWith('.partial'))
            .toList(),
        isEmpty,
      );
    },
    timeout: const Timeout(Duration(minutes: 2)),
  );

  test(
    'cancel after source/target open closes RAFs and retains completed APKs',
    () async {
      SharedPreferences.setMockInitialValues({'folder_path': root.path});
      final engine = ExportEngineNative();
      addTearDown(engine.dispose);
      await engine.backupSigningIdentity();
      final source = File(p.join(root.path, 'original.apk'));
      final original = Uint8List(70)..setRange(0, 4, [0x50, 0x4b, 3, 4]);
      await source.writeAsBytes(original);
      final completed = File(p.join(root.path, 'already_level_test.apk'));
      await completed.writeAsString('previous completed result');
      var cancelledAfterOpen = false;
      await expectLater(
        engine.performExport(
          archivePath: source.path,
          rtonLevels: {
            'egypt1.rton': Uint8List.fromList([0x10, 0, 1]),
          },
          onProgress: (_, phase) {
            if (phase == ExportPhase.inspectingApk) {
              cancelledAfterOpen = true;
              engine.cancelExport();
            }
          },
        ),
        throwsA(isA<ExportCancelledException>()),
      );
      expect(cancelledAfterOpen, isTrue);
      expect(await source.readAsBytes(), orderedEquals(original));
      // Windows refuses these operations if a worker was killed with an open RAF.
      await source.rename(p.join(root.path, 'source_still_writable.apk'));
      expect(
        await root
            .list()
            .where(
              (entry) =>
                  p.basename(entry.path).startsWith('c_editor_apk_') ||
                  entry.path.endsWith('.partial'),
            )
            .toList(),
        isEmpty,
      );
      engine.dispose();
      expect(await completed.readAsString(), 'previous completed result');
    },
    timeout: const Timeout(Duration(minutes: 2)),
  );

  test(
    'builds beside destination and commits without using system TEMP',
    () async {
      final library = await Directory(p.join(root.path, 'library')).create();
      final support = await Directory(
        p.join(root.path, 'private_support'),
      ).create();
      final paths = _Paths(support.path, denyTemporary: true);
      PathProviderPlatform.instance = paths;
      SharedPreferences.setMockInitialValues({'folder_path': library.path});
      final source = File(p.join(root.path, 'source.apk'));
      final payload = await loadApkHookPayload();
      final original = zip([
        FixtureEntry('AndroidManifest.xml', base64Decode(_hookManifest)),
        FixtureEntry('assets/dynamic.rsb.smf', _dynamicFixture()),
        FixtureEntry('classes.dex', payload.dex),
        FixtureEntry('lib/arm64-v8a/libSrc.so', Uint8List.fromList([1, 2, 3])),
      ]);
      await source.writeAsBytes(original);
      final previous = File(p.join(library.path, 'already_level_test.apk'));
      await previous.writeAsString('previous completed APK');
      final strictEngine = ExportEngineNative();
      addTearDown(strictEngine.dispose);
      await expectLater(
        strictEngine.performExport(
          archivePath: source.path,
          rtonLevels: {
            'egypt1.rton': Uint8List.fromList([0x10, 0, 2]),
          },
          onProgress: (_, _) {},
        ),
        throwsA(
          isA<ApkExportException>()
              .having((e) => e.code, 'code', 'invalidApk')
              .having(
                (e) => e.diagnostics?.stage,
                'worker failure stage',
                'inspectingApk',
              )
              .having(
                (e) => e.diagnostics?.errorType,
                'worker original type',
                'ApkExportException',
              )
              .having(
                (e) => e.diagnostics?.message,
                'worker safe message',
                contains('Invalid ELF: arm64-v8a'),
              )
              .having(
                (e) => e.diagnostics?.bytesWritten,
                'no output writes before rejection',
                0,
              ),
        ),
      );
      expect(strictEngine.outputPath, isNull);
      expect(
        library.listSync().where((entry) => entry.path.endsWith('.partial')),
        isEmpty,
      );
      final engine = ExportEngineNative.forTesting(
        gameCodePatcher: _syntheticGameCode,
      );
      addTearDown(engine.dispose);
      var sawDestinationPartial = false;
      await engine.performExport(
        archivePath: source.path,
        rtonLevels: {
          'egypt1.rton': Uint8List.fromList([0x10, 0, 2]),
        },
        onProgress: (_, phase) {
          if (phase == ExportPhase.inspectingApk) {
            final partials = library
                .listSync()
                .whereType<File>()
                .where((file) => file.path.endsWith('.apk.partial'))
                .toList();
            expect(partials, hasLength(1));
            sawDestinationPartial = true;
          }
        },
      );
      expect(sawDestinationPartial, isTrue);
      expect(paths.temporaryCalls, 0);
      expect(p.dirname(engine.outputPath!), library.path);
      expect(p.basename(engine.outputPath!), 'level_test_source.apk');
      final completed = File(engine.outputPath!);
      expect(await completed.length(), greaterThan(0));
      expect(await source.readAsBytes(), orderedEquals(original));
      expect(await previous.readAsString(), 'previous completed APK');
      expect(
        library.listSync().where((entry) => entry.path.endsWith('.partial')),
        isEmpty,
      );
      expect(library.listSync().whereType<Directory>(), isEmpty);
      final reader = await ApkNativeFile.openRead(completed.path);
      try {
        final archive = await ApkZipArchive.open(reader);
        expect(archive.contains('assets/dynamic.rsb.smf'), isTrue);
        expect(archive.contains('classes.dex'), isTrue);
      } finally {
        await reader.close();
      }
      final firstBytes = await completed.readAsBytes();
      final numbered = File(p.join(library.path, 'level_test_1_source.apk'));
      await numbered.writeAsString('previous numbered APK');
      final foreignPartial = File(
        p.join(library.path, 'level_test_2_source.apk.partial'),
      );
      await foreignPartial.writeAsString('another build owns this reservation');
      var concurrentFileCreated = false;
      await engine.performExport(
        archivePath: source.path,
        rtonLevels: {
          'egypt1.rton': Uint8List.fromList([0x10, 0, 3]),
        },
        onProgress: (_, phase) {
          if (phase == ExportPhase.verifyingApk && !concurrentFileCreated) {
            concurrentFileCreated = true;
            File(
              p.join(library.path, 'level_test_3_source.apk'),
            ).writeAsStringSync('another file appeared during the build');
          }
        },
      );
      expect(concurrentFileCreated, isTrue);
      expect(p.basename(engine.outputPath!), 'level_test_4_source.apk');
      expect(await completed.readAsBytes(), orderedEquals(firstBytes));
      expect(await numbered.readAsString(), 'previous numbered APK');
      expect(
        await foreignPartial.readAsString(),
        'another build owns this reservation',
      );
      expect(
        await File(
          p.join(library.path, 'level_test_3_source.apk'),
        ).readAsString(),
        'another file appeared during the build',
      );
      engine.dispose();
      expect(await completed.exists(), isTrue);
    },
    timeout: const Timeout(Duration(minutes: 2)),
  );

  for (final denied in [false, true]) {
    test(
      '${denied ? 'permission' : 'target volume space'} failure retains source and completed files',
      () async {
        final library = await Directory(p.join(root.path, 'library')).create();
        final paths = _Paths(root.path, denyTemporary: true);
        PathProviderPlatform.instance = paths;
        SharedPreferences.setMockInitialValues({'folder_path': library.path});
        final source = File(p.join(root.path, 'source.apk'));
        await source.writeAsBytes([1, 2, 3]);
        final previous = File(p.join(library.path, 'already_level_test.apk'));
        await previous.writeAsString('previous completed APK');
        var spaceQueries = 0;
        final engine = ExportEngineNative(
          spaceQuery: (location) async {
            spaceQueries++;
            return spaceQueries == 1
                ? ApkStorageSpace(
                    location: location,
                    availableBytes: 1000000000,
                  )
                : null;
          },
        );
        addTearDown(engine.dispose);
        await expectLater(
          IOOverrides.runWithIOOverrides(
            () => engine.performExport(
              archivePath: source.path,
              rtonLevels: {
                'egypt1.rton': Uint8List.fromList([0x10, 0, 1]),
              },
              onProgress: (_, _) {},
            ),
            _NoSpaceOverrides(denied: denied),
          ),
          throwsA(
            denied
                ? isA<ApkStorageAccessException>()
                      .having((e) => e.operation, 'stage', 'reserveOutput')
                      .having(
                        (e) => e.location,
                        'path',
                        startsWith(library.path),
                      )
                      .having(
                        (e) => e.osErrorCode,
                        'OS code',
                        Platform.isWindows ? 5 : 13,
                      )
                      .having((e) => e.reason, 'reason', 'Permission denied')
                      .having(
                        (e) => e.diagnostics?.errorType,
                        'original error type',
                        'FileSystemException',
                      )
                      .having(
                        (e) => e.diagnostics?.operation,
                        'failed operation',
                        'reserveOutput',
                      )
                      .having(
                        (e) => e.diagnostics?.previousAvailableBytes,
                        'last successful measurement',
                        1000000000,
                      )
                      .having(
                        (e) => e.diagnostics?.availableBytes,
                        'a failed recheck must remain unknown',
                        isNull,
                      )
                : isA<ApkStorageException>()
                      .having((e) => e.location, 'destination', library.path)
                      .having(
                        (e) => e.requiredBytes,
                        'full requirement',
                        3 + 3 + apkStorageHeadroomBytes,
                      )
                      .having(
                        (e) => e.diagnostics?.errorType,
                        'original error type',
                        'FileSystemException',
                      )
                      .having(
                        (e) => e.diagnostics?.message,
                        'original OS message',
                        contains('Not enough space'),
                      )
                      .having(
                        (e) => e.diagnostics?.storageSample,
                        'current sample',
                        'after_cleanup',
                      )
                      .having(
                        (e) => e.diagnostics?.previousAvailableBytes,
                        'last successful measurement',
                        1000000000,
                      )
                      .having(
                        (e) => e.diagnostics?.availableBytes,
                        'a failed recheck must remain unknown',
                        isNull,
                      ),
          ),
        );
        expect(paths.temporaryCalls, 0);
        expect(await source.readAsBytes(), [1, 2, 3]);
        expect(await previous.readAsString(), 'previous completed APK');
        expect(library.listSync().map((entry) => p.basename(entry.path)), [
          'already_level_test.apk',
        ]);
        expect(engine.outputPath, isNull);
      },
    );
  }

  test(
    'preview preserves unknown capacity and known shortage stops before writing',
    () async {
      SharedPreferences.setMockInitialValues({'folder_path': root.path});
      final source = File(p.join(root.path, 'source.apk'));
      final level = File(p.join(root.path, 'egypt1.rton'));
      await source.writeAsBytes([1, 2, 3]);
      await level.writeAsBytes([0x10, 0]);
      final unknown = ExportEngineNative(spaceQuery: (_) async => null);
      addTearDown(unknown.dispose);
      final preview = await unknown.estimateStorage(
        archivePath: source.path,
        levelPaths: [level.path],
      );
      expect(preview!.location, root.path);
      expect(preview.requiredBytes, 3 + 2 + apkStorageHeadroomBytes);
      expect(preview.availableBytes, isNull);
      expect(preview.hasEnoughSpace, isTrue);
      final full = ExportEngineNative(
        spaceQuery: (path) async =>
            ApkStorageSpace(location: path, availableBytes: 0),
      );
      addTearDown(full.dispose);
      var progressCalls = 0;
      await expectLater(
        full.performExport(
          archivePath: source.path,
          rtonLevels: {
            'egypt1.rton': Uint8List.fromList([0x10, 0, 1]),
          },
          onProgress: (_, _) => progressCalls++,
        ),
        throwsA(
          isA<ApkStorageException>()
              .having(
                (e) => e.requiredBytes,
                'full requirement',
                6 + apkStorageHeadroomBytes,
              )
              .having((e) => e.availableBytes, 'known available', 0),
        ),
      );
      expect(progressCalls, 0);
      expect(
        root.listSync().where((entry) => entry.path.endsWith('.partial')),
        isEmpty,
      );
      expect(await source.readAsBytes(), [1, 2, 3]);
    },
  );

  test(
    'bundled compatibility payload loads twice from cached assets',
    () async {
      final first = await loadApkHookPayload();
      final cached = await loadApkHookPayload();
      expect(first.dex.take(4), [0x64, 0x65, 0x78, 0x0a]);
      expect(first.arm32.take(4), [0x7f, 0x45, 0x4c, 0x46]);
      expect(first.arm64.take(4), [0x7f, 0x45, 0x4c, 0x46]);
      expect(first.originalCertificate.first, 0x30);
      expect(cached.dex, orderedEquals(first.dex));
      expect(cached.arm32, orderedEquals(first.arm32));
      expect(cached.arm64, orderedEquals(first.arm64));
      expect(
        cached.originalCertificate,
        orderedEquals(first.originalCertificate),
      );
    },
  );

  test('level browser excludes plugin folders and includes hujson', () async {
    for (final folder in ['.plugins', '.plugin_config', 'levels']) {
      await Directory(p.join(root.path, folder)).create();
    }
    for (final name in [
      'a.json',
      'b.rton',
      'c.hujson',
      'original.apk',
      'ignored.txt',
    ]) {
      await File(p.join(root.path, name)).writeAsString('x');
    }
    final engine = ExportEngineNative();
    addTearDown(engine.dispose);
    expect(
      (await engine.listDirectory(
        root.path,
        archiveStep: false,
      )).map((e) => e.name),
      ['levels', 'a.json', 'b.rton', 'c.hujson'],
    );
    expect(
      (await engine.listDirectory(
        root.path,
        archiveStep: true,
      )).map((e) => e.name),
      ['levels', 'original.apk'],
    );
    debugDefaultTargetPlatformOverride = TargetPlatform.iOS;
    expect(supportsApkTestPlatform, isFalse);
    expect(engine.isPlatformSupported, isFalse);
    await expectLater(engine.pickArchive(), throwsA(isA<ApkExportException>()));
  });
}

Uint8List _dynamicFixture() {
  final rsb = Uint8List(12288);
  put32(rsb, 0, 0x72736231);
  put32(rsb, 4, 4);
  put32(rsb, 40, 1);
  put32(rsb, 44, 128);
  put32(rsb, 48, 204);
  put32(rsb, 72, 1);
  put32(rsb, 76, 512);
  put32(rsb, 80, 136);
  rsb.setRange(128, 136, ascii.encode('Packages'));
  put32(rsb, 256, 4096);
  put32(rsb, 260, 8192);
  final poolName = ascii.encode('Packages_AutoPool');
  rsb.setRange(512, 512 + poolName.length, poolName);
  put32(rsb, 640, 8192);
  final rsg = Uint8List.sublistView(rsb, 4096);
  put32(rsg, 0, 0x72736770);
  put32(rsg, 4, 4);
  put32(rsg, 20, 4096);
  put32(rsg, 24, 4096);
  put32(rsg, 28, 4096);
  put32(rsg, 32, 4096);
  put32(rsg, 40, 8192);
  put32(rsg, 76, 92);
  var at = 92;
  for (final unit in r'PACKAGES\LEVELS\EGYPT1.RTON'.codeUnits) {
    put32(rsg, at, unit);
    at += 4;
  }
  at += 4;
  put32(rsg, at + 8, 3);
  at += 12;
  put32(rsg, 72, at - 92);
  rsg.setRange(4096, 4099, [0x10, 0, 1]);
  return rsb;
}

// Synthetic HookApplication AXML: only metadata, no game assets or private data.
const _hookManifest =
    'AwAIAAADAAABABwAFAIAAA0AAAAAAAAAAAAAAFAAAAAAAAAAAAAAABQAAAAmAAAAWgAAAHQAAACCAAAA'
    'nAAAALAAAADOAAAA6AAAAPQAAABGAQAAngEAAAgAbQBhAG4AaQBmAGUAcwB0AAAABwBwAGEAYwBrAGEA'
    'ZwBlAAAAGABjAG8AbQAuAHAAbwBwAGMAYQBwAC4AcAB2AHoAMgBjAHQAaABkAC4AdABlAHMAdAAAAAsA'
    'dgBlAHIAcwBpAG8AbgBOAGEAbQBlAAAABQA0AC4AMwAuADAAAAALAHYAZQByAHMAaQBvAG4AQwBvAGQA'
    'ZQAAAAgAdQBzAGUAcwAtAHMAZABrAAAADQBtAGkAbgBTAGQAawBWAGUAcgBzAGkAbwBuAAAACwBhAHAA'
    'cABsAGkAYwBhAHQAaQBvAG4AAAAEAG4AYQBtAGUAAAAnAGMAbwBtAC4AdABhAGwAawB3AGUAYgAuAHMA'
    'ZQBjAHUAcgBpAHQAeQBwAGEAeQAuAEgAbwBvAGsAQQBwAHAAbABpAGMAYQB0AGkAbwBuAAAAKgBoAHQA'
    'dABwADoALwAvAHMAYwBoAGUAbQBhAHMALgBhAG4AZAByAG8AaQBkAC4AYwBvAG0ALwBhAHAAawAvAHIA'
    'ZQBzAC8AYQBuAGQAcgBvAGkAZAAAABEAZQB4AHQAcgBhAGMAdABOAGEAdABpAHYAZQBMAGkAYgBzAAAA'
    'AgEQAGAAAAABAAAA//////////8AAAAAFAAUAAMAAAAAAAAA/////wEAAAACAAAACAAAAwIAAAALAAAA'
    'AwAAAAQAAAAIAAADBAAAAAsAAAAFAAAA/////wgAABB2BwAAAgEQADgAAAABAAAA//////////8GAAAA'
    'FAAUAAEAAAAAAAAACwAAAAcAAAD/////CAAAEBgAAAACARAATAAAAAEAAAD//////////wgAAAAUABQA'
    'AgAAAAAAAAALAAAACQAAAAoAAAAIAAADCgAAAAsAAAAMAAAA/////wgAABL/////';
