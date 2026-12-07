import 'dart:typed_data';

import 'package:crypto/crypto.dart' as crypto;
import 'package:flutter_test/flutter_test.dart';

import 'package:c_editor/screens/apk_export/apk_dex_apklib.dart';
import 'package:c_editor/screens/export/export_engine_base.dart';

void main() {
  test(
    'classic DEX versions inspect an unknown target without authorizing writes',
    () {
      for (final version in ['035', '037', '038', '039', '040']) {
        final source = _fixture(version: version);
        final before = Uint8List.fromList(source);
        final info = inspectApkLibraryLoaderDex(source);
        expect(info.targetMethodCount, 1);
        expect(info.hasTarget, isTrue);
        expect(info.isSupported, isFalse);
        expect(info.alreadyPatched, isFalse);
        expect(info.version, isNull);
        expect(info.profileName, isNull);
        expect(
          () => patchApkLibraryLoaderDex(source),
          _error('unsupportedApk'),
        );
        expect(source, before);
      }
    },
  );

  test('an external method reference is not another target definition', () {
    final source = _fixture(defined: false);
    final info = inspectApkLibraryLoaderDex(source);
    expect(info.targetMethodCount, 0);
    expect(info.hasTarget, isFalse);
    expect(info.isSupported, isFalse);
    expect(() => patchApkLibraryLoaderDex(source), _error('unsupportedApk'));
  });

  test('method name alone in another class does not match', () {
    expect(
      inspectApkLibraryLoaderDex(_fixture(owner: 'Lexample/Other;')).hasTarget,
      isFalse,
    );
    expect(
      inspectApkLibraryLoaderDex(_fixture(method: 'OtherMethod')).hasTarget,
      isFalse,
    );
  });

  test('missing/truncated magic and data are invalid APK failures', () {
    for (final bytes in [
      Uint8List(0),
      Uint8List(111),
      Uint8List.sublistView(_fixture(), 0, 120),
    ]) {
      expect(() => inspectApkLibraryLoaderDex(bytes), _error('invalidApk'));
    }
  });

  test('unsupported DEX container version is rejected explicitly', () {
    final bytes = _fixture(version: '041');
    expect(() => inspectApkLibraryLoaderDex(bytes), _error('unsupportedApk'));
  });

  test('both Adler32 and SHA1 are verified before inspecting a target', () {
    final bytes = _fixture();
    bytes.last ^= 1;
    expect(() => inspectApkLibraryLoaderDex(bytes), _error('invalidApk'));
    _checksum(bytes); // A valid outer checksum must not conceal a stale SHA1.
    expect(() => inspectApkLibraryLoaderDex(bytes), _error('invalidApk'));
  });

  test('repaired digests do not make out-of-bounds tables valid', () {
    final bytes = _fixture();
    ByteData.sublistView(bytes).setUint32(92, 0xfffffff0, Endian.little);
    _digests(bytes);
    expect(() => inspectApkLibraryLoaderDex(bytes), _error('invalidApk'));
  });

  test('map entries must agree with ID tables', () {
    final bytes = _fixture();
    final view = ByteData.sublistView(bytes);
    final map = view.getUint32(52, Endian.little);
    // Second entry is string_ids, whose declared count must match the header.
    view.setUint32(map + 4 + 12 + 4, 1, Endian.little);
    _digests(bytes);
    expect(() => inspectApkLibraryLoaderDex(bytes), _error('invalidApk'));
  });

  test(
    'overflowing class-data ULEB128 is a controlled invalid APK failure',
    () {
      final bytes = _fixture();
      final view = ByteData.sublistView(bytes);
      final classAt = view.getUint32(100, Endian.little);
      final dataAt = view.getUint32(classAt + 24, Endian.little);
      bytes.setRange(dataAt, dataAt + 5, [0xff, 0xff, 0xff, 0xff, 0x7f]);
      _digests(bytes);
      expect(() => inspectApkLibraryLoaderDex(bytes), _error('invalidApk'));
    },
  );

  test('a code item with oversized instruction count is rejected', () {
    final bytes = _fixture();
    final view = ByteData.sublistView(bytes);
    final map = view.getUint32(52, Endian.little);
    var code = -1;
    for (var i = 0; i < view.getUint32(map, Endian.little); i++) {
      final at = map + 4 + i * 12;
      if (view.getUint16(at, Endian.little) == 0x2001) {
        code = view.getUint32(at + 8, Endian.little);
      }
    }
    view.setUint32(code + 12, 0xffffffff, Endian.little);
    _digests(bytes);
    expect(() => inspectApkLibraryLoaderDex(bytes), _error('invalidApk'));
  });
}

Matcher _error(String code) => throwsA(
  isA<ApkExportException>().having((e) => e.code, 'code', code),
);

/// Small structurally bounded fixtures are our own test data, never game DEX.
Uint8List _fixture({
  String version = '037',
  bool defined = true,
  String owner = 'Lcom/popcap/pvz2cthddev/SexyAppFrameworkActivity;',
  String method = 'NeedLoadCacheLib',
}) {
  final strings = [owner, method, 'Z'];
  const stringIds = 112, typeIds = 124, protoIds = 132, methodIds = 144;
  const classDefs = 152, dataOffset = 184;
  final data = List<int>.filled(dataOffset, 0, growable: true);
  final stringOffsets = <int>[];
  for (final string in strings) {
    stringOffsets.add(data.length);
    data.addAll(_uleb(string.length));
    data.addAll(string.codeUnits);
    data.add(0);
  }
  void align() {
    while (data.length % 4 != 0) {
      data.add(0);
    }
  }

  align();
  final codeAt = data.length;
  data.addAll(List<int>.filled(16, 0));
  data.addAll([0x12, 0x10, 0x0f, 0x00]);
  final classDataAt = data.length;
  data.addAll([0, 0, defined ? 1 : 0, 0]);
  if (defined) {
    data.addAll([0, 2, ..._uleb(codeAt)]);
  }
  align();
  final mapAt = data.length;
  final entries = <(int, int, int)>[
    (0, 1, 0),
    (1, 3, stringIds),
    (2, 2, typeIds),
    (3, 1, protoIds),
    (5, 1, methodIds),
    (6, 1, classDefs),
    (0x2002, 3, stringOffsets.first),
    (0x2001, 1, codeAt),
    (0x2000, 1, classDataAt),
    (0x1000, 1, mapAt),
  ];
  data.addAll(List<int>.filled(4 + entries.length * 12, 0));
  final bytes = Uint8List.fromList(data), view = ByteData.sublistView(bytes);
  void u32(int at, int value) => view.setUint32(at, value, Endian.little);
  void u16(int at, int value) => view.setUint16(at, value, Endian.little);
  bytes.setRange(0, 8, [...'dex\n$version'.codeUnits, 0]);
  u32(32, bytes.length);
  u32(36, 112);
  u32(40, 0x12345678);
  u32(52, mapAt);
  u32(56, 3);
  u32(60, stringIds);
  u32(64, 2);
  u32(68, typeIds);
  u32(72, 1);
  u32(76, protoIds);
  u32(88, 1);
  u32(92, methodIds);
  u32(96, 1);
  u32(100, classDefs);
  u32(104, bytes.length - dataOffset);
  u32(108, dataOffset);
  for (var i = 0; i < stringOffsets.length; i++) {
    u32(stringIds + 4 * i, stringOffsets[i]);
  }
  u32(typeIds, 0);
  u32(typeIds + 4, 2);
  u32(protoIds, 2);
  u32(protoIds + 4, 1);
  u16(methodIds, 0);
  u16(methodIds + 2, 0);
  u32(methodIds + 4, 1);
  u32(classDefs, 0);
  u32(classDefs + 4, 1);
  u32(classDefs + 8, 0xffffffff);
  u32(classDefs + 16, 0xffffffff);
  u32(classDefs + 24, classDataAt);
  u16(codeAt, 1);
  u16(codeAt + 2, 1);
  u32(codeAt + 12, 2);
  u32(mapAt, entries.length);
  for (var i = 0; i < entries.length; i++) {
    final entry = entries[i], at = mapAt + 4 + i * 12;
    u16(at, entry.$1);
    u32(at + 4, entry.$2);
    u32(at + 8, entry.$3);
  }
  _digests(bytes);
  return bytes;
}

List<int> _uleb(int value) {
  final result = <int>[];
  do {
    final byte = value & 127;
    value >>= 7;
    result.add(byte | (value != 0 ? 128 : 0));
  } while (value != 0);
  return result;
}

void _digests(Uint8List bytes) {
  bytes.setRange(
    12,
    32,
    crypto.sha1.convert(Uint8List.sublistView(bytes, 32)).bytes,
  );
  _checksum(bytes);
}

void _checksum(Uint8List bytes) {
  var a = 1, b = 0;
  for (var i = 12; i < bytes.length; i++) {
    a = (a + bytes[i]) % 65521;
    b = (b + a) % 65521;
  }
  ByteData.sublistView(bytes).setUint32(8, b * 65536 + a, Endian.little);
}
