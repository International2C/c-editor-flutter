import 'dart:convert';
import 'dart:typed_data';

import 'package:c_editor/data/pvz_models.dart';
import 'package:c_editor/screens/apk_export/apk_level_codec.dart';
import 'package:c_editor/utils/3rdParty/pyvz2/pyvz2_rton_codec.dart';
import 'package:c_editor/utils/pvz2c_crypto.dart';
import 'package:flutter_test/flutter_test.dart';

void main() {
  const codec = Pyvz2RtonCodec();
  final cipher = RijndaelC(
    Uint8List.fromList(List.generate(32, (i) => i)),
    Uint8List.fromList(List.generate(24, (i) => i + 3)),
  );
  final source = <String, dynamic>{
    '#comment': '关卡原始信息 🌴',
    'version': 1,
    'unknownRootField': {
      'future': [1, true, 'RTID(0)'],
    },
    'objects': [
      {
        'uid': '1.0.4f120cb0',
        'objclass': 'LevelDefinition',
        'futureObjectField': 42,
        'objdata': {
          'Name': '测试关卡',
          'm_thisPtr': 'RTID(1.0.4f120cb0@CurrentLevel)',
          'StartingSun': 300,
          'Modules': ['RTID(NewWaves@CurrentLevel)'],
          'float': 1.5,
        },
      },
    ],
  };

  test('APK JSON injection retains ids, comments and unknown fields', () {
    final bytes = Uint8List.fromList(utf8.encode(jsonEncode(source)));
    final before = Uint8List.fromList(bytes);
    final result = encodeApkTestLevel(('source.json', bytes), rijndael: cipher);
    expect(result.take(2), [0x10, 0]);
    expect(codec.decodeMap(result, decrypt: true, rijndael: cipher), source);
    expect(bytes, orderedEquals(before));
  });

  for (final encrypted in [false, true]) {
    test(
      'APK injection retains ${encrypted ? 'encrypted' : 'plain'} RTON data',
      () {
        final bytes = codec.encodeMap(
          source,
          encrypt: encrypted,
          rijndael: cipher,
        );
        final result = encodeApkTestLevel((
          'source.rton',
          bytes,
        ), rijndael: cipher);
        expect(
          codec.decodeMap(result, decrypt: true, rijndael: cipher),
          source,
        );
      },
    );
  }

  test('existing model codec keeps its original export semantics', () {
    final model = PvzLevelFile.fromJson(source);
    final expected = model.toJson();
    expect(codec.decode(codec.encode(model)).toJson(), expected);
  });

  test('invalid and empty level documents are rejected', () {
    for (final text in ['[]', '{}', '{"objects":[]}']) {
      expect(
        () => encodeApkTestLevel((
          'source.json',
          Uint8List.fromList(utf8.encode(text)),
        ), rijndael: cipher),
        throwsFormatException,
      );
    }
  });
}
