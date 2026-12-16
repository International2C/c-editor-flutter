import 'dart:convert';

import 'package:c_editor/data/cannon_minigame_data.dart';
import 'package:c_editor/data/level_parser.dart';
import 'package:c_editor/data/pvz_models.dart';
import 'package:c_editor/data/registry/issue_registry.dart';
import 'package:c_editor/data/registry/module_registry.dart';
import 'package:c_editor/data/repository/reference_repository.dart';
import 'package:c_editor/l10n/app_localizations.dart';
import 'package:c_editor/screens/editor/tabs/level_settings_tab.dart';
import 'package:c_editor/theme/app_theme.dart';
import 'package:c_editor/widgets/cannon_minigame_warnings.dart';
import 'package:c_editor/widgets/editor_components.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

PvzLevelFile _level({
  List<dynamic>? combos,
  bool cannon = true,
  bool stockCannon = false,
  bool mech = false,
  bool nonMech = false,
}) => PvzLevelFile(
  objects: [
    PvzObject(
      aliases: ['LevelDefinition'],
      objClass: 'LevelDefinition',
      objData: LevelDefinitionData(
        stageModule: 'RTID(PirateStage@LevelModules)',
        modules: [
          if (cannon)
            stockCannon
                ? 'RTID(CannonMinigame@LevelModules)'
                : 'RTID(Cannon@CurrentLevel)',
          if (mech) 'RTID(Mech@CurrentLevel)',
          if (nonMech) 'RTID(NonMech@CurrentLevel)',
        ],
      ).toJson(),
    ),
    PvzObject(
      aliases: ['Cannon'],
      objClass: cannonMinigameClass,
      objData: {...cannonMinigameDefaultData(), 'ComboBrackets': ?combos},
    ),
    PvzObject(
      aliases: ['Mech'],
      objClass: 'ZombossBattleModuleProperties',
      objData: {},
    ),
    PvzObject(
      aliases: ['NonMech'],
      objClass: 'ZombossLastStandMinigameProperties',
      objData: {},
    ),
  ],
);

Widget _app(
  String language,
  Widget child, {
  bool dark = false,
  bool scroll = true,
}) => MaterialApp(
  locale: Locale(language),
  localizationsDelegates: AppLocalizations.localizationsDelegates,
  supportedLocales: AppLocalizations.supportedLocales,
  theme: dark ? darkTheme : lightTheme,
  home: Scaffold(body: scroll ? SingleChildScrollView(child: child) : child),
);

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();
  setUpAll(ReferenceRepository.init);

  test('cannon module icon depicts aiming rather than a sports ball', () {
    expect(
      ModuleRegistry.getMetadata(cannonMinigameClass).icon,
      Icons.track_changes,
    );
  });

  for (final language in ['zh', 'en', 'ru']) {
    final l10n = lookupAppLocalizations(Locale(language));
    testWidgets('$language caption checks inspect mounted raw captions only', (
      tester,
    ) async {
      await tester.pumpWidget(
        _app(
          language,
          Builder(
            builder: (context) {
              List<LevelIssue> risks(PvzLevelFile level) =>
                  LevelIssueRegistry.forLevel(context, level)
                      .where((i) => i.id.startsWith('cannon') && i.isError)
                      .toList();

              final unsafe = _level(
                combos: [
                  {
                    'Exclamations': ['帅气！'],
                  },
                  {'Exclamations': <String>[]},
                ],
              );
              final before = jsonEncode(unsafe.toJson());
              final issues = risks(unsafe);
              expect(issues.map((i) => i.id), [
                'cannonChineseExclamationWarning',
                'cannonEmptyExclamationWarning',
              ]);
              expect(issues.map((i) => i.message), [
                l10n.cannonChineseExclamationWarning,
                l10n.cannonEmptyExclamationWarning,
              ]);
              expect(issues.map((i) => i.title), [
                l10n.cannonChineseExclamationWarningTitle,
                l10n.cannonEmptyExclamationWarningTitle,
              ]);
              expect(jsonEncode(unsafe.toJson()), before);
              expect(
                risks(
                  _level(
                    combos: [
                      {
                        'Exclamations': [cannonExclamationOptions.first.value],
                      },
                      {
                        'Exclamations': ['Cool!', 'CUSTOM_CAPTION'],
                      },
                    ],
                  ),
                ),
                isEmpty,
              );
              for (final combos in [
                [<String, dynamic>{}],
                [
                  {'Exclamations': null},
                ],
                [
                  {
                    'Exclamations': ['  '],
                  },
                ],
              ]) {
                expect(
                  risks(_level(combos: combos)).single.id,
                  'cannonEmptyExclamationWarning',
                );
              }
              for (final level in [
                _level(
                  cannon: false,
                  combos: unsafe.objects[1].objData['ComboBrackets'],
                ),
                _level(
                  stockCannon: true,
                  combos: unsafe.objects[1].objData['ComboBrackets'],
                ),
                _level(combos: []),
              ]) {
                expect(risks(level), isEmpty);
              }
              return const SizedBox();
            },
          ),
        ),
      );
      expect(tester.takeException(), isNull);
    });

    testWidgets('$language boss compatibility requires mounted pairs', (
      tester,
    ) async {
      await tester.pumpWidget(
        _app(
          language,
          Builder(
            builder: (context) {
              for (final cannon in [false, true]) {
                for (final stock in [false, true]) {
                  for (final mech in [false, true]) {
                    for (final nonMech in [false, true]) {
                      final issues = LevelIssueRegistry.forLevel(
                        context,
                        _level(
                          cannon: cannon,
                          stockCannon: stock,
                          mech: mech,
                          nonMech: nonMech,
                        ),
                      );
                      final mechIssues = issues.where(
                        (i) => i.id == 'cannonMechBossWarning',
                      );
                      final nonMechIssues = issues.where(
                        (i) => i.id == 'cannonNonMechBossWarning',
                      );
                      expect(mechIssues.length, cannon && mech ? 1 : 0);
                      expect(nonMechIssues.length, cannon && nonMech ? 1 : 0);
                      if (mechIssues.isNotEmpty) {
                        expect(
                          mechIssues.single.message,
                          l10n.cannonMechBossWarning,
                        );
                        expect(mechIssues.single.isError, isTrue);
                        expect(
                          mechIssues.single.title,
                          l10n.conflictTitle_ModuleLogic,
                        );
                      }
                      if (nonMechIssues.isNotEmpty) {
                        expect(
                          nonMechIssues.single.message,
                          l10n.cannonNonMechBossWarning,
                        );
                        expect(nonMechIssues.single.isError, isTrue);
                        expect(
                          nonMechIssues.single.title,
                          l10n.conflictTitle_ModuleLogic,
                        );
                      }
                    }
                  }
                }
              }
              return const SizedBox();
            },
          ),
        ),
      );
      expect(tester.takeException(), isNull);
    });

    for (final dark in [false, true]) {
      testWidgets('$language caption risks are red and readable: dark=$dark', (
        tester,
      ) async {
        final level = _level(
          combos: [
            {
              'Exclamations': ['中文'],
            },
            {'Exclamations': []},
          ],
          mech: true,
          nonMech: true,
        );
        await tester.pumpWidget(
          _app(
            language,
            CannonMinigameWarnings(
              levelFile: level,
              showTutorialWarning: false,
            ),
            dark: dark,
          ),
        );
        final colors = (dark ? darkTheme : lightTheme).colorScheme;
        for (final (id, title) in [
          (
            'cannonChineseExclamationWarning',
            l10n.cannonChineseExclamationWarningTitle,
          ),
          (
            'cannonEmptyExclamationWarning',
            l10n.cannonEmptyExclamationWarningTitle,
          ),
        ]) {
          expect(
            find.descendant(
              of: find.byKey(ValueKey(id)),
              matching: find.text(title),
            ),
            findsOneWidget,
          );
        }
        for (final message in [
          l10n.cannonChineseExclamationWarning,
          l10n.cannonEmptyExclamationWarning,
          l10n.cannonMechBossWarning,
          l10n.cannonNonMechBossWarning,
        ]) {
          final text = find.text(message);
          expect(text, findsOneWidget);
          expect(
            tester.widget<Text>(text).style?.color,
            colors.onErrorContainer,
          );
          final card = find.ancestor(of: text, matching: find.byType(Card));
          expect(tester.widget<Card>(card.first).color, colors.errorContainer);
        }
        expect(find.byType(EditorWarningBanner), findsNothing);
        expect(tester.takeException(), isNull);

        final parsed = LevelParser.parseLevel(level);
        await tester.pumpWidget(
          _app(
            language,
            LevelSettingsTab(
              levelDef: parsed.levelDef,
              objectMap: parsed.objectMap,
              onEditBasicInfo: () {},
              onEditModule: (_) {},
              onRemoveModule: (_) {},
              onReorderModules:
                  ({
                    required isCoreSection,
                    required oldIndex,
                    required newIndex,
                  }) {},
              onNavigateToAddModule: () {},
            ),
            dark: dark,
            scroll: false,
          ),
        );
        for (final (id, title) in [
          (
            'cannonChineseExclamationWarning',
            l10n.cannonChineseExclamationWarningTitle,
          ),
          (
            'cannonEmptyExclamationWarning',
            l10n.cannonEmptyExclamationWarningTitle,
          ),
        ]) {
          final banner = find.byKey(ValueKey(id));
          await tester.scrollUntilVisible(
            banner,
            250,
            scrollable: find.byType(Scrollable).first,
          );
          expect(banner, findsOneWidget);
          expect(
            find.descendant(of: banner, matching: find.text(title)),
            findsOneWidget,
          );
          expect(
            tester
                .widget<Card>(
                  find
                      .descendant(of: banner, matching: find.byType(Card))
                      .first,
                )
                .color,
            colors.errorContainer,
          );
        }
        expect(tester.takeException(), isNull);
      });
    }
  }
}
