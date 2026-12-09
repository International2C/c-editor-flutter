import 'dart:convert';

import 'package:c_editor/data/pvz_models.dart';
import 'package:c_editor/data/seeing_stars_validation.dart';
import 'package:flutter_test/flutter_test.dart';

PvzObject _object(String alias, String type, Map<String, dynamic> data) =>
    PvzObject(aliases: [alias], objClass: type, objData: data);

PvzLevelFile _level({
  int cycle = 0,
  int count = 3,
  int stored = 3,
  bool runner = true,
  bool stars = true,
}) => PvzLevelFile(
  objects: [
    _object('LevelDefinition', 'LevelDefinition', {
      'Modules': [
        if (stars) 'RTID(Stars@CurrentLevel)',
        if (runner) 'RTID(Runner@CurrentLevel)',
      ],
    }),
    _object('Stars', 'PVZ1SeeingStarsModuleProperties', {'CycleIndex': cycle}),
    _object('Runner', 'WaveManagerModuleProperties', {
      'WaveManagerProps': 'RTID(Waves@CurrentLevel)',
    }),
    _object('Waves', 'WaveManagerProperties', {
      'WaveCount': count,
      'Waves': List.generate(stored, (_) => <String>[]),
    }),
  ],
);

void main() {
  test(
    'unmounted Seeing Stars and wave objects do not create dependencies',
    () {
      final inactive = SeeingStarsValidation.fromLevel(_level(stars: false));
      expect(inactive.isActive, isFalse);
      expect(inactive.missingWaveContainer, isFalse);
      expect(inactive.loopOutOfRange, isFalse);
      final loose = SeeingStarsValidation.fromLevel(_level(runner: false));
      expect(loose.missingWaveContainer, isTrue);
      expect(loose.loopOutOfRange, isFalse);
    },
  );

  test('dangling or wrong-class container references remain missing', () {
    for (final reference in [
      'RTID(Missing@CurrentLevel)',
      'RTID(Stars@CurrentLevel)',
      'Waves',
      'RTID(Waves@Other)',
    ]) {
      final level = _level();
      level.objects[2].objData['WaveManagerProps'] = reference;
      final result = SeeingStarsValidation.fromLevel(level);
      expect(result.missingWaveContainer, isTrue, reason: reference);
      expect(result.loopOutOfRange, isFalse);
    }
  });

  for (final cycle in [-1, 0, 2, 3]) {
    test('zero-based loop index $cycle is checked against effective waves', () {
      final level = _level(cycle: cycle);
      final before = jsonEncode(level.toJson());
      final result = SeeingStarsValidation.fromLevel(level);
      expect(result.hasWaveContainer, isTrue);
      expect(result.totalWaves, 3);
      expect(result.loopOutOfRange, cycle < 0 || cycle >= 3);
      expect(jsonEncode(level.toJson()), before);
    });
  }

  test('an empty real container is present but has no valid loop target', () {
    final result = SeeingStarsValidation.fromLevel(_level(count: 0, stored: 0));
    expect(result.missingWaveContainer, isFalse);
    expect(result.totalWaves, 0);
    expect(result.loopOutOfRange, isTrue);
  });

  test('wave limits follow both configured count and stored entries', () {
    expect(
      SeeingStarsValidation.fromLevel(_level(count: 2, stored: 5)).totalWaves,
      2,
    );
    expect(
      SeeingStarsValidation.fromLevel(_level(count: 8, stored: 3)).totalWaves,
      3,
    );
    expect(
      SeeingStarsValidation.fromLevel(_level(count: 0, stored: 4)).totalWaves,
      4,
    );
  });

  test(
    'reference catalog modules and containers resolve through LevelModules',
    () {
      final level = _level(runner: false);
      final objects = {
        'StockRunner': _object('StockRunner', 'WaveManagerModuleProperties', {
          'WaveManagerProps': 'RTID(StockWaves@LevelModules)',
        }),
        'StockWaves': _object('StockWaves', 'WaveManagerProperties', {
          'WaveCount': 2,
          'Waves': [[], []],
        }),
      };
      final result = SeeingStarsValidation.fromLevel(
        level,
        moduleRtids: [
          'RTID(Stars@CurrentLevel)',
          'RTID(StockRunner@LevelModules)',
        ],
        referenceLookup: (alias) => objects[alias],
      );
      expect(result.totalWaves, 2);
      expect(result.missingWaveContainer, isFalse);
      expect(result.loopOutOfRange, isFalse);
    },
  );

  test('Escalation Spawning generates its configured waves with a runner', () {
    final level = _level(cycle: 5, count: 0, stored: 0);
    level.objects[2].objData = {};
    (level.objects.first.objData['Modules'] as List).add(
      'RTID(Escalation@CurrentLevel)',
    );
    level.objects.add(
      _object('Escalation', 'LevelEscalationModuleProperties', {
        'WaveManagerProps': 'RTID(Waves@CurrentLevel)',
        'FlagCount': 2,
        'WavesPerFlag': 3,
      }),
    );
    final result = SeeingStarsValidation.fromLevel(level);
    expect(result.missingWaveContainer, isFalse);
    expect(result.totalWaves, 6);
    expect(result.loopOutOfRange, isFalse);
    level.objects[1].objData['CycleIndex'] = 6;
    expect(SeeingStarsValidation.fromLevel(level).loopOutOfRange, isTrue);
  });

  test('competing wave initializers use the effective runtime container', () {
    final level = _level(cycle: 4);
    level.objects.addAll([
      _object('Escalation', 'LevelEscalationModuleProperties', {
        'WaveManagerProps': 'RTID(EscalationWaves@CurrentLevel)',
        'FlagCount': 2,
        'WavesPerFlag': 3,
      }),
      _object('EscalationWaves', 'WaveManagerProperties', {
        'WaveCount': 0,
        'Waves': [],
      }),
    ]);
    final modules = level.objects.first.objData['Modules'] as List;
    modules.insert(1, 'RTID(Escalation@CurrentLevel)');
    final earlier = SeeingStarsValidation.fromLevel(level);
    expect(earlier.totalWaves, 3);
    expect(earlier.loopOutOfRange, isTrue);
    modules.remove('RTID(Escalation@CurrentLevel)');
    modules.add('RTID(Escalation@CurrentLevel)');
    final later = SeeingStarsValidation.fromLevel(level);
    expect(later.totalWaves, 6);
    expect(later.loopOutOfRange, isFalse);
  });
}
