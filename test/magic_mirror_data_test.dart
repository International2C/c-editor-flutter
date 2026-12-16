import 'package:c_editor/data/pvz_models/MagicMirrorArrayData.dart';
import 'package:c_editor/data/pvz_models/MagicMirrorWaveActionData.dart';
import 'package:flutter_test/flutter_test.dart';

Map<String, dynamic> _array({int typeIndex = 1}) => {
  'Mirror1GridX': 7,
  'Mirror1GridY': 0,
  'Mirror2GridX': 2,
  'Mirror2GridY': 4,
  'TypeIndex': typeIndex,
  'BlingInterval': 10,
  'MirrorExistDuration': 999,
};

void main() {
  test('original styled mirror pairs round-trip with all game fields', () {
    // PVZ1_S12_13_H uses these two pairs in separate mirror events.
    final json = <String, dynamic>{
      'MagicMirrorTeleportationArrays': [
        _array()..['#comment'] = 'first pair',
        _array(typeIndex: 2)
          ..['Mirror1GridY'] = 4
          ..['Mirror2GridY'] = 0,
      ],
      '#comment': 'event metadata',
      'FutureField': {'enabled': true},
    };
    final data = MagicMirrorWaveActionData.fromJson(json);
    expect(data.arrays, hasLength(2));
    expect(data.arrays.map((array) => array.typeIndex), [1, 2]);
    expect(data.toJson(), json);
    expect(MagicMirrorWaveActionData.fromJson(data.toJson()).toJson(), json);
  });

  test('duration accepts integer and floating point game seconds', () {
    for (final duration in <num>[70, 5.5, 10.0]) {
      final data = MagicMirrorArrayData.fromJson(
        _array()..['MirrorExistDuration'] = duration,
      );
      expect(data.mirrorExistDuration, duration);
      expect(data.toJson()['MirrorExistDuration'], duration);
      expect(data.toJson()['BlingInterval'], 10);
    }
  });

  test('imported omitted duration uses the game default of five seconds', () {
    final json = _array()..remove('MirrorExistDuration');
    final data = MagicMirrorArrayData.fromJson(json);
    expect(data.mirrorExistDuration, 5);
    expect(data.copyWith(mirror1GridX: 4).toJson()['MirrorExistDuration'], 5);
    expect(MagicMirrorArrayData().mirrorExistDuration, 300);
  });

  test('integral JSON doubles are accepted for coordinates and style', () {
    final data = MagicMirrorArrayData.fromJson({
      ..._array(),
      'Mirror1GridX': 7.0,
      'Mirror1GridY': 0.0,
      'Mirror2GridX': 2.0,
      'Mirror2GridY': 4.0,
      'TypeIndex': 3.0,
    });
    expect(data.toJson(), _array(typeIndex: 3));
    expect(data.mirror1GridX, isA<int>());
    expect(data.typeIndex, isA<int>());
  });

  test(
    'copying changed fields preserves extras and leaves original intact',
    () {
      final json = <String, dynamic>{
        'MagicMirrorTeleportationArrays': [_array()..['#comment'] = 'keep me'],
        'FutureField': {'enabled': true},
      };
      final data = MagicMirrorWaveActionData.fromJson(json);
      final edited = data.copyWith(
        arrays: [
          data.arrays.single.copyWith(
            mirror1GridX: 4,
            mirror2GridY: 2,
            typeIndex: 3,
            mirrorExistDuration: 8.25,
          ),
        ],
      );
      expect(edited.toJson(), {
        'MagicMirrorTeleportationArrays': [
          _array(typeIndex: 3)
            ..['Mirror1GridX'] = 4
            ..['Mirror2GridY'] = 2
            ..['MirrorExistDuration'] = 8.25
            ..['#comment'] = 'keep me',
        ],
        'FutureField': {'enabled': true},
      });
      expect(data.toJson(), json);
    },
  );

  test('clearTypeIndex removes only style and preserves other game fields', () {
    final array = MagicMirrorArrayData.fromJson(_array());
    final cleared = array.copyWith(clearTypeIndex: true);
    expect(cleared.typeIndex, isNull);
    expect(cleared.toJson(), _array()..remove('TypeIndex'));
    expect(array.toJson(), _array());
    expect(array.copyWith(mirror1GridY: 2).typeIndex, 1);
  });

  test('unstyled mirror arrays retain an omitted style field', () {
    final json = _array()
      ..remove('TypeIndex')
      ..remove('BlingInterval')
      ..['MirrorExistDuration'] = 70;
    final array = MagicMirrorArrayData.fromJson(json);
    expect(array.typeIndex, isNull);
    expect(array.copyWith().toJson(), json);
  });

  test(
    'invalid coordinates and style fail without truncating their values',
    () {
      for (final key in [
        'Mirror1GridX',
        'Mirror1GridY',
        'Mirror2GridX',
        'Mirror2GridY',
        'TypeIndex',
      ]) {
        for (final invalid in [1.5, '2', double.infinity, double.nan]) {
          expect(
            () => MagicMirrorArrayData.fromJson(_array()..[key] = invalid),
            throwsFormatException,
            reason: '$key = $invalid',
          );
        }
      }
    },
  );

  test('invalid duration and array structures are reported to the caller', () {
    for (final invalid in ['5.5', false, double.infinity, double.nan]) {
      expect(
        () => MagicMirrorArrayData.fromJson(
          _array()..['MirrorExistDuration'] = invalid,
        ),
        throwsFormatException,
      );
    }
    for (final invalid in [
      'not a list',
      <Object>[true],
      <Object>['not an object'],
    ]) {
      expect(
        () => MagicMirrorWaveActionData.fromJson({
          'MagicMirrorTeleportationArrays': invalid,
        }),
        throwsFormatException,
      );
    }
    expect(MagicMirrorWaveActionData.fromJson({}).arrays, isEmpty);
  });
}
