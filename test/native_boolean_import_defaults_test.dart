import 'package:c_editor/data/pvz_models.dart';
import 'package:flutter_test/flutter_test.dart';

void main() {
  // Defaults verified against the native property/record constructors, rather
  // than examples whose explicit true values are intentional template choices.
  final imports =
      <
        String,
        ({bool Function(Map<String, dynamic>) read, bool Function() fresh})
      >{
        'ChallengesAlwaysAvailable': (
          read: (json) =>
              StarChallengeModuleData.fromJson(json).challengesAlwaysAvailable,
          fresh: () => StarChallengeModuleData().challengesAlwaysAvailable,
        ),
        'ShowHealthBar': (
          read: (json) =>
              SingleHandedSpecialWaveData.fromJson(json).showHealthBar,
          fresh: () => SingleHandedSpecialWaveData().showHealthBar,
        ),
        'DisableRandomSpawns': (
          read: (json) =>
              WaveGeneratorWaveData.fromJson(json).disableRandomSpawns,
          fresh: () => WaveGeneratorWaveData().disableRandomSpawns,
        ),
        'SkipPlanting': (
          read: (json) =>
              ZombossLastStandMinigameData.fromJson(json).skipPlanting,
          fresh: () => ZombossLastStandMinigameData().skipPlanting,
        ),
      };

  for (final entry in imports.entries) {
    test('${entry.key} uses native false when omitted, not template true', () {
      final raw = <String, dynamic>{'UnrelatedField': 42};
      expect(entry.value.read(raw), isFalse);
      expect(raw, {'UnrelatedField': 42});
      expect(entry.value.fresh(), isTrue);
    });

    test('${entry.key} honors explicit true and false', () {
      for (final value in [false, true]) {
        expect(entry.value.read({entry.key: value}), value);
      }
    });
  }
}
