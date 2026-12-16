import 'dart:convert';

import 'package:c_editor/data/pvz_models.dart';
import 'package:c_editor/data/registry/issue_registry.dart';
import 'package:c_editor/l10n/app_localizations.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

PvzLevelFile _level(Set<String> classes, {bool mounted = true}) => PvzLevelFile(
  objects: [
    PvzObject(
      aliases: ['LevelDefinition'],
      objClass: 'LevelDefinition',
      objData: {
        'Modules': [
          if (mounted)
            for (final type in classes) 'RTID($type@CurrentLevel)',
        ],
      },
    ),
    for (final type in classes)
      PvzObject(aliases: [type], objClass: type, objData: {}),
  ],
);

void main() {
  for (final locale in ['zh', 'en', 'ru']) {
    testWidgets(
      '$locale both transitions participate in existing intro conflicts without duplicates',
      (tester) async {
        await tester.pumpWidget(
          MaterialApp(
            locale: Locale(locale),
            localizationsDelegates: AppLocalizations.localizationsDelegates,
            supportedLocales: AppLocalizations.supportedLocales,
            home: Builder(
              builder: (context) {
                const minigames = {
                  'VaseBreakerPresetProperties':
                      'conflictDesc_VaseBreakerIntro',
                  'LastStandMinigameProperties': 'conflictDesc_LastStandIntro',
                  'CowboyMinigameProperties': 'conflictDesc_CowboyIntro',
                  'SingleHandedProperties': 'conflictDesc_SingleHandedIntro',
                  'IntroSingleHandedProperties':
                      'conflictDesc_SingleHandedTutorialIntro',
                  'CamelMinigameProperties': 'conflictDesc_CamelMinigameIntro',
                };
                for (final entry in minigames.entries) {
                  for (final transitions in [
                    {'StandardLevelIntroProperties'},
                    {'ZombossBattleIntroProperties'},
                    {
                      'StandardLevelIntroProperties',
                      'ZombossBattleIntroProperties',
                    },
                  ]) {
                    final classes = {entry.key, ...transitions};
                    final level = _level(classes);
                    final before = jsonEncode(level.toJson());
                    final id = 'conflict_${entry.value}';
                    final active = LevelIssueRegistry.forLevel(
                      context,
                      level,
                    ).where((issue) => issue.id == id);
                    expect(active, hasLength(1), reason: '$classes');
                    expect(active.single.isError, isTrue);
                    expect(
                      LevelIssueRegistry.conflictsForClasses(
                        context,
                        classes,
                      ).where((issue) => issue.id == id),
                      hasLength(1),
                    );
                    expect(
                      LevelIssueRegistry.forLevel(
                        context,
                        _level(classes, mounted: false),
                      ).where((issue) => issue.id == id),
                      isEmpty,
                    );
                    expect(jsonEncode(level.toJson()), before);
                  }
                }
                for (final transition
                    in LevelIssueRegistry.transitionModuleClasses) {
                  final issues = LevelIssueRegistry.forLevel(
                    context,
                    _level({'OakTrainIntroProperties', transition}),
                  );
                  final warning = issues.singleWhere(
                    (issue) => issue.id == 'oakTrainTutorialIntroWarning',
                  );
                  expect(warning.isError, isFalse);
                }
                return const SizedBox();
              },
            ),
          ),
        );
        expect(tester.takeException(), isNull);
      },
    );

    testWidgets(
      '$locale crash compatibilities are module logic errors and safe advisories remain warnings',
      (tester) async {
        await tester.pumpWidget(
          MaterialApp(
            locale: Locale(locale),
            localizationsDelegates: AppLocalizations.localizationsDelegates,
            supportedLocales: AppLocalizations.supportedLocales,
            home: Builder(
              builder: (context) {
                final l10n = AppLocalizations.of(context)!;
                const cases = {
                  'cannonTutorialIntroWarning': {
                    'PirateCannonTutorialProperties',
                    'ZombossBattleIntroProperties',
                  },
                  'cannonMechBossWarning': {
                    'CannonMinigameProperties',
                    'ZombossBattleModuleProperties',
                  },
                  'cannonNonMechBossWarning': {
                    'CannonMinigameProperties',
                    'ZombossLastStandMinigameProperties',
                  },
                  'seeingStarsCompatibilityWarning': {
                    'PVZ1SeeingStarsModuleProperties',
                    'WaveGeneratorProperties',
                  },
                  'cowboyMinigameConveyorWarning': {'CowboyMinigameProperties'},
                  'oakTrainNonMechBossWarning': {
                    'OakTrainProperties',
                    'ZombossLastStandMinigameProperties',
                  },
                };
                for (final entry in cases.entries) {
                  final active = LevelIssueRegistry.forLevel(
                    context,
                    _level(entry.value),
                  ).singleWhere((issue) => issue.id == entry.key);
                  expect(active.isError, isTrue, reason: entry.key);
                  expect(active.title, l10n.conflictTitle_ModuleLogic);
                  expect(
                    LevelIssueRegistry.forLevel(
                      context,
                      _level(entry.value, mounted: false),
                    ).where((issue) => issue.id == entry.key),
                    isEmpty,
                  );
                }
                final advisory =
                    LevelIssueRegistry.forLevel(
                      context,
                      _level({
                        'CannonMinigameProperties',
                        'WaveGeneratorProperties',
                      }),
                    ).singleWhere(
                      (issue) => issue.id == 'cannonWaveGeneratorWarning',
                    );
                expect(advisory.isError, isFalse);
                return const SizedBox();
              },
            ),
          ),
        );
        expect(tester.takeException(), isNull);
      },
    );
  }
}
