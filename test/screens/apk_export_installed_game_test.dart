import 'dart:convert';
import 'dart:io';

import 'package:c_editor/screens/export/export_engine_base.dart';
import 'package:c_editor/screens/export/export_engine_native.dart';
import 'package:flutter/foundation.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:path/path.dart' as p;
import 'package:shared_preferences/shared_preferences.dart';

const _channel = MethodChannel('c_editor/installed_game_apk');
const _package = 'com.popcap.pvz2cthd';

Map<String, Object> _app({
  String label = '植物大战僵尸2',
  String packageName = _package,
  String versionName = '3.9.0',
  int versionCode = 390,
  bool isSplit = false,
  String? sourcePath,
  Uint8List? iconPng,
}) => {
  'label': label,
  'packageName': packageName,
  'versionName': versionName,
  'versionCode': versionCode,
  'isSplit': isSplit,
  'sourcePath': ?sourcePath,
  'iconPng': ?iconPng,
};

Matcher _error(String code) =>
    isA<ApkExportException>().having((e) => e.code, 'code', code);

void main() {
  final binding = TestWidgetsFlutterBinding.ensureInitialized();
  late Directory root;
  late ExportEngineNative engine;
  late List<MethodCall> calls;
  Object? Function(MethodCall)? response;

  setUp(() async {
    root = await Directory.systemTemp.createTemp('apk_installed_game_');
    debugDefaultTargetPlatformOverride = TargetPlatform.android;
    calls = [];
    response = null;
    binding.defaultBinaryMessenger.setMockMethodCallHandler(_channel, (
      call,
    ) async {
      calls.add(call);
      return response?.call(call);
    });
    engine = ExportEngineNative(spaceQuery: (_) async => null);
    SharedPreferences.setMockInitialValues({'folder_path': root.path});
  });

  tearDown(() async {
    engine.dispose();
    binding.defaultBinaryMessenger.setMockMethodCallHandler(_channel, null);
    debugDefaultTargetPlatformOverride = null;
    await root.delete(recursive: true);
  });

  test('installed game channel is gated to Android', () async {
    expect(engine.canSelectInstalledGameApk, isTrue);
    for (final platform in TargetPlatform.values) {
      if (platform == TargetPlatform.android) continue;
      debugDefaultTargetPlatformOverride = platform;
      expect(engine.canSelectInstalledGameApk, isFalse);
      expect(await engine.listInstalledGameApks(), isEmpty);
      expect(await engine.selectInstalledGameApk(_package), isNull);
    }
    expect(calls, isEmpty);
  });

  test(
    'launcher metadata is deduplicated, sorted and keeps split status',
    () async {
      response = (_) => [
        _app(label: 'Z game', packageName: '$_package.channel'),
        _app(label: 'A game', isSplit: true),
        _app(label: 'Z game', packageName: '$_package.channel'),
      ];
      final apps = await engine.listInstalledGameApks();
      expect(apps.map((app) => app.label), ['A game', 'Z game']);
      expect(apps.first.isSplit, isTrue);
      expect(apps.first.versionName, '3.9.0');
      expect(apps.first.versionCode, 390);
      expect(apps.first.packageName, _package);
      expect(apps.first.iconPng, isNull);
      expect(calls.single.method, 'listInstalledGameApks');
      expect(calls.single.arguments, isNull);
    },
  );

  test('an unknown package is rejected before calling Android', () async {
    for (final name in ['example.other.app', '$_package/../private', '']) {
      await expectLater(
        engine.selectInstalledGameApk(name),
        throwsA(_error('installedAppUnavailable')),
      );
    }
    expect(calls, isEmpty);
  });

  test(
    'channel preserves icon bytes and ignores invalid optional icons',
    () async {
      final png = base64Decode(
        'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR4nGNQmhn6HwAEAQIQFBfgAAAAAABJRU5ErkJggg==',
      );
      response = (_) => [
        _app(packageName: '$_package.valid', iconPng: png),
        _app(packageName: '$_package.missing'),
        _app(
          packageName: '$_package.invalid',
          iconPng: Uint8List.fromList([1, 2, 3]),
        ),
        _app(
          packageName: '$_package.oversized',
          iconPng: Uint8List(256 * 1024 + 1),
        ),
        _app(packageName: '$_package.wrongtype')
          ..['iconPng'] = 'not image bytes',
      ];
      final apps = await engine.listInstalledGameApks();
      expect(apps, hasLength(5));
      expect(
        apps.singleWhere((app) => app.packageName.endsWith('.valid')).iconPng,
        orderedEquals(png),
      );
      for (final app in apps.where(
        (app) => !app.packageName.endsWith('.valid'),
      )) {
        expect(app.iconPng, isNull);
      }
      expect(calls.single.method, 'listInstalledGameApks');
    },
  );

  test(
    'selection passes only package name and opens the original read-only',
    () async {
      final source = File(p.join(root.path, 'base.apk'));
      final bytes = List<int>.generate(256, (i) => i);
      await source.writeAsBytes(bytes);
      response = (_) => _app(sourcePath: source.path);
      final entry = (await engine.selectInstalledGameApk(_package))!;
      expect(entry.path, source.path);
      expect(entry.name, '植物大战僵尸2_3.9.0($_package).apk');
      expect(entry.isDirectory, isFalse);
      expect(calls.single.method, 'selectInstalledGameApk');
      expect(calls.single.arguments, {'packageName': _package});
      expect(await source.readAsBytes(), orderedEquals(bytes));
      expect(
        await root.list().map((entry) => p.basename(entry.path)).toList(),
        ['base.apk'],
      );
    },
  );

  test(
    'selection rejects split packages even if native returns metadata',
    () async {
      response = (_) => _app(isSplit: true, sourcePath: '/base.apk');
      await expectLater(
        engine.selectInstalledGameApk(_package),
        throwsA(_error('installedAppSplit')),
      );
    },
  );

  test(
    'selection rejects missing sources and mismatched package metadata',
    () async {
      response = (_) => _app(sourcePath: p.join(root.path, 'missing.apk'));
      await expectLater(
        engine.selectInstalledGameApk(_package),
        throwsA(_error('installedAppUnreadable')),
      );
      response = (_) =>
          _app(packageName: '$_package.other', sourcePath: '/base.apk');
      await expectLater(
        engine.selectInstalledGameApk(_package),
        throwsA(_error('installedAppUnavailable')),
      );
    },
  );

  test(
    'package removal, split changes and access failures preserve error codes',
    () async {
      for (final code in [
        'installedAppUnavailable',
        'installedAppSplit',
        'installedAppUnreadable',
      ]) {
        response = (_) => throw PlatformException(code: code);
        await expectLater(
          engine.selectInstalledGameApk(_package),
          throwsA(_error(code)),
        );
      }
    },
  );

  test(
    'missing channel and invalid package lists report discovery failure',
    () async {
      response = (_) => throw MissingPluginException();
      await expectLater(
        engine.listInstalledGameApks(),
        throwsA(_error('installedAppsUnavailable')),
      );
      response = (_) => [_app(packageName: 'example.other.app')];
      await expectLater(
        engine.listInstalledGameApks(),
        throwsA(_error('installedAppsUnavailable')),
      );
    },
  );

  test(
    'storage preview re-resolves a game that updated after selection',
    () async {
      final oldSource = File(p.join(root.path, 'base_old.apk'));
      final newSource = File(p.join(root.path, 'base_new.apk'));
      await oldSource.writeAsBytes([1]);
      await newSource.writeAsBytes(List.filled(8192, 2));
      var sourcePath = oldSource.path;
      response = (_) => _app(sourcePath: sourcePath);
      final selected = (await engine.selectInstalledGameApk(_package))!;
      final before = (await engine.estimateStorage(
        archivePath: selected.path,
      ))!;
      sourcePath = newSource.path;
      await oldSource.delete();
      final after = (await engine.estimateStorage(archivePath: selected.path))!;
      expect(after.requiredBytes, greaterThan(before.requiredBytes));
      expect(calls.length, 3);
      expect(
        calls.every(
          (call) =>
              call.arguments == null ||
              (call.arguments as Map).keys.single == 'packageName',
        ),
        isTrue,
      );
    },
  );

  test(
    'build re-resolves removed or split game before creating output',
    () async {
      final source = File(p.join(root.path, 'base.apk'));
      await source.writeAsBytes([1, 2, 3]);
      response = (_) => _app(sourcePath: source.path);
      final selected = (await engine.selectInstalledGameApk(_package))!;
      response = (_) =>
          throw PlatformException(code: 'installedAppUnavailable');
      await expectLater(
        engine.performExport(
          archivePath: selected.path,
          rtonLevels: {
            'level.rton': Uint8List.fromList([1]),
          },
          onProgress: (_, _) {},
        ),
        throwsA(_error('installedAppUnavailable')),
      );
      expect(await source.readAsBytes(), [1, 2, 3]);
      expect(
        await root.list().map((entry) => p.basename(entry.path)).toList(),
        ['base.apk'],
      );
    },
  );
}
