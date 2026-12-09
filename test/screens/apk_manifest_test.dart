import 'dart:convert';
import 'dart:typed_data';

import 'package:c_editor/screens/apk_export/apk_manifest.dart';
import 'package:flutter_test/flutter_test.dart';

void main() {
  for (final useUtf8 in [false, true]) {
    test(
      'patches ${useUtf8 ? 'UTF-8' : 'UTF-16'} Application while retaining metadata and XML nodes',
      () {
        final fixture = _manifest(utf8Pool: useUtf8);
        final original = Uint8List.fromList(fixture);
        final parsed = ApkManifest.parse(fixture);
        expect(parsed.packageName, 'com.popcap.pvz2cthd.test');
        expect(parsed.versionName, '4.3.0');
        expect(parsed.versionCode, 1910);
        expect(parsed.minSdk, 24);
        expect(parsed.extractNativeLibs, isNull);
        expect(parsed.applicationName, originalTestApplication);
        final changed = parsed.withTestingApplication();
        expect(fixture, orderedEquals(original));
        final result = ApkManifest.parse(changed);
        expect(result.applicationName, hookedTestApplication);
        expect(result.packageName, parsed.packageName);
        expect(result.versionName, parsed.versionName);
        expect(result.versionCode, parsed.versionCode);
        expect(result.minSdk, parsed.minSdk);
        // All binary XML chunks after the string pool remain byte-identical.
        final oldEnd =
            8 + ByteData.sublistView(fixture).getUint32(12, Endian.little);
        final newEnd =
            8 + ByteData.sublistView(changed).getUint32(12, Endian.little);
        expect(changed.sublist(newEnd), orderedEquals(fixture.sublist(oldEnd)));
        expect(result.withTestingApplication(), orderedEquals(changed));
      },
    );
  }

  test(
    'retains absent, true and false native library extraction attributes',
    () {
      for (final useUtf8 in [false, true]) {
        for (final extract in [null, false, true]) {
          final parsed = ApkManifest.parse(
            _manifest(utf8Pool: useUtf8, extractNativeLibs: extract),
          );
          expect(parsed.extractNativeLibs, extract);
          expect(
            ApkManifest.parse(
              parsed.withTestingApplication(),
            ).extractNativeLibs,
            extract,
          );
        }
      }
    },
  );

  test('does not change a shared Application/component string', () {
    expect(
      () => ApkManifest.parse(_manifest(shared: true)).withTestingApplication(),
      throwsFormatException,
    );
  });

  test('rewrites only an explicitly verified original Application', () {
    const channelApplication = 'com.talkweb.twOfflineSdk.MiApplication';
    for (final useUtf8 in [false, true]) {
      final fixture = _manifest(
        utf8Pool: useUtf8,
        application: channelApplication,
      );
      final before = Uint8List.fromList(fixture);
      final parsed = ApkManifest.parse(fixture);
      expect(() => parsed.withTestingApplication(), throwsFormatException);
      expect(
        () => parsed.withTestingApplication(expectedApplication: 'other.App'),
        throwsFormatException,
      );
      final changed = ApkManifest.parse(
        parsed.withTestingApplication(expectedApplication: channelApplication),
      );
      expect(changed.applicationName, hookedTestApplication);
      expect(changed.packageName, parsed.packageName);
      expect(changed.minSdk, parsed.minSdk);
      expect(fixture, before);
    }
    expect(
      () => ApkManifest.parse(
        _manifest(application: channelApplication, shared: true),
      ).withTestingApplication(expectedApplication: channelApplication),
      throwsFormatException,
    );
  });

  test('verified Application names use the manifest canonical class name', () {
    final parsed = ApkManifest.parse(_manifest(application: '.ChannelApp'));
    expect(
      () => parsed.withTestingApplication(expectedApplication: '.ChannelApp'),
      throwsFormatException,
    );
    expect(
      ApkManifest.parse(
        parsed.withTestingApplication(
          expectedApplication: 'com.popcap.pvz2cthd.test.ChannelApp',
        ),
      ).applicationName,
      hookedTestApplication,
    );
  });

  test('rejects incompatible Application and truncated binary XML', () {
    expect(
      () => ApkManifest.parse(
        _manifest(application: 'other.Application'),
      ).withTestingApplication(),
      throwsFormatException,
    );
    final fixture = _manifest();
    for (final length in [0, 4, 7, 8, fixture.length - 1]) {
      expect(
        () => ApkManifest.parse(Uint8List.sublistView(fixture, 0, length)),
        throwsFormatException,
      );
    }
    final corrupted = Uint8List.fromList(fixture);
    ByteData.sublistView(
      corrupted,
    ).setUint32(12, corrupted.length + 1, Endian.little);
    expect(() => ApkManifest.parse(corrupted), throwsFormatException);
  });
}

/// Shared owned AXML for production compatibility-gate regressions.
Uint8List applicationManifestFixture({
  required String application,
  int minSdk = 24,
}) => _manifest(
  application: application,
  extractNativeLibs: true,
  minSdk: minSdk,
);

Uint8List _manifest({
  bool utf8Pool = false,
  bool shared = false,
  String application = originalTestApplication,
  bool? extractNativeLibs,
  int minSdk = 24,
}) {
  final strings = [
    'manifest',
    'package',
    'com.popcap.pvz2cthd.test',
    'versionName',
    '4.3.0',
    'versionCode',
    'uses-sdk',
    'minSdkVersion',
    'application',
    'name',
    application,
    'activity',
    'android',
    'http://schemas.android.com/apk/res/android',
    '关卡🌴',
    'extractNativeLibs',
  ];
  final stringData = BytesBuilder();
  final offsets = <int>[];
  for (final value in strings) {
    offsets.add(stringData.length);
    if (utf8Pool) {
      final bytes = utf8.encode(value);
      stringData.add([value.length, bytes.length, ...bytes, 0]);
    } else {
      stringData.add(_short(value.length));
      for (final unit in value.codeUnits) {
        stringData.add(_short(unit));
      }
      stringData.add([0, 0]);
    }
  }
  while (stringData.length % 4 != 0) {
    stringData.addByte(0);
  }
  final pool = BytesBuilder()
    ..add(_short(1))
    ..add(_short(28))
    ..add(_word(28 + strings.length * 4 + stringData.length))
    ..add(_word(strings.length))
    ..add(_word(0))
    ..add(_word(utf8Pool ? 0x100 : 0))
    ..add(_word(28 + strings.length * 4))
    ..add(_word(0));
  for (final offset in offsets) {
    pool.add(_word(offset));
  }
  pool.add(stringData.takeBytes());
  final chunks = BytesBuilder()..add(pool.takeBytes());
  chunks.add(_tag(0, [(1, 3, 2), (3, 3, 4), (5, 0x10, 1910)]));
  chunks.add(_tag(6, [(7, 0x10, minSdk)]));
  chunks.add(
    _tag(8, [
      (9, 3, 10),
      if (extractNativeLibs != null)
        (15, 0x12, extractNativeLibs ? 0xffffffff : 0),
    ]),
  );
  chunks.add(_tag(11, [(9, 3, shared ? 10 : 14)]));
  final payload = chunks.takeBytes();
  return (BytesBuilder()
        ..add(_short(3))
        ..add(_short(8))
        ..add(_word(8 + payload.length))
        ..add(payload))
      .takeBytes();
}

Uint8List _tag(int name, List<(int, int, int)> attributes) {
  final out = BytesBuilder()
    ..add(_short(0x102))
    ..add(_short(16))
    ..add(_word(36 + attributes.length * 20))
    ..add(_word(1))
    ..add(_word(0xffffffff))
    ..add(_word(0xffffffff))
    ..add(_word(name))
    ..add(_short(20))
    ..add(_short(20))
    ..add(_short(attributes.length))
    ..add(_short(0))
    ..add(_short(0))
    ..add(_short(0));
  for (final a in attributes) {
    out
      ..add(_word(a.$1 == 1 ? 0xffffffff : 13))
      ..add(_word(a.$1))
      ..add(_word(a.$2 == 3 ? a.$3 : 0xffffffff))
      ..add(_short(8))
      ..addByte(0)
      ..addByte(a.$2)
      ..add(_word(a.$3));
  }
  return out.takeBytes();
}

Uint8List _word(int value) =>
    (ByteData(4)..setUint32(0, value, Endian.little)).buffer.asUint8List();
Uint8List _short(int value) =>
    (ByteData(2)..setUint16(0, value, Endian.little)).buffer.asUint8List();
