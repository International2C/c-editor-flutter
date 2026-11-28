import 'dart:convert';

import 'package:c_editor/data/level_parser.dart';
import 'package:c_editor/data/level_validator.dart';
import 'package:c_editor/data/pvz_models.dart';
import 'package:c_editor/data/registry/issue_registry.dart';
import 'package:c_editor/data/repository/reference_repository.dart';
import 'package:c_editor/l10n/app_localizations.dart';
import 'package:c_editor/screens/editor/modules/star_challenge_screen.dart';
import 'package:c_editor/screens/editor/tabs/level_settings_tab.dart';
import 'package:c_editor/theme/app_theme.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

const _id = 'saveMowersCourtyardConflict';
const _stars = 'RTID(Challenges@CurrentLevel)';
const _localMowers = 'RTID(LocalSaveMowers@CurrentLevel)';
const _stockMowers = 'RTID(SaveMowers@LevelModules)';
const _localCourtyard = 'RTID(Courtyard@CurrentLevel)';
const _stockCourtyard = 'RTID(DefaultCustomLevel@LevelModules)';

PvzLevelFile _level({
  bool stockChallenge = false,
  bool stockCourtyard = false,
}) => PvzLevelFile(
  objects: [
    PvzObject(
      aliases: ['LevelDefinition'],
      objClass: 'LevelDefinition',
      objData: {
        'StageModule': 'RTID(EgyptStage@LevelModules)',
        'Modules': [_stars, stockCourtyard ? _stockCourtyard : _localCourtyard],
        'FutureLevelField': {'preserve': true},
      },
    ),
    PvzObject(
      aliases: ['Challenges'],
      objClass: 'StarChallengeModuleProperties',
      objData: {
        'ChallengesAlwaysAvailable': true,
        'Challenges': [
          [stockChallenge ? _stockMowers : _localMowers],
        ],
        'FutureModuleField': [1, 2, 3],
      },
    ),
    PvzObject(
      aliases: ['LocalSaveMowers'],
      objClass: 'StarChallengeSaveMowersProps',
      objData: {'FutureChallengeField': 'preserve'},
    ),
    PvzObject(
      aliases: ['Courtyard'],
      objClass: 'CustomLevelModuleProperties',
      objData: {'FutureCourtyardField': 'preserve'},
    ),
  ],
);

List<LevelIssue> _conflicts(BuildContext context, PvzLevelFile level) =>
    LevelIssueRegistry.forLevel(
      context,
      level,
    ).where((issue) => issue.id == _id).toList();

Widget _app(String language, Widget home, {bool dark = false}) => MaterialApp(
  key: UniqueKey(),
  theme: dark ? darkTheme : lightTheme,
  locale: Locale(language),
  localizationsDelegates: AppLocalizations.localizationsDelegates,
  supportedLocales: AppLocalizations.supportedLocales,
  home: home,
);

Future<void> _withContext(
  WidgetTester tester,
  String language,
  void Function(BuildContext) verify,
) async {
  await tester.pumpWidget(
    _app(
      language,
      Builder(
        builder: (context) {
          verify(context);
          return const SizedBox.shrink();
        },
      ),
    ),
  );
  await tester.pumpAndSettle();
  expect(tester.takeException(), isNull);
}

void _expectRed(
  WidgetTester tester,
  String id,
  ColorScheme colors,
  AppLocalizations l10n,
) {
  final banner = find.byKey(ValueKey(id));
  expect(banner, findsOneWidget);
  final card = find.descendant(of: banner, matching: find.byType(Card));
  expect(tester.widget<Card>(card.first).color, colors.errorContainer);
  for (final text in tester.widgetList<Text>(
    find.descendant(of: banner, matching: find.byType(Text)),
  )) {
    expect(text.style?.color, colors.onErrorContainer);
  }
  for (final icon in tester.widgetList<Icon>(
    find.descendant(of: banner, matching: find.byType(Icon)),
  )) {
    expect(icon.color, colors.onErrorContainer);
  }
  expect(
    find.descendant(
      of: banner,
      matching: find.text(l10n.conflictTitle_ModuleLogic),
    ),
    findsOneWidget,
  );
  expect(
    find.descendant(
      of: banner,
      matching: find.text(l10n.saveMowersCourtyardConflict),
    ),
    findsOneWidget,
  );
}

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();
  setUpAll(ReferenceRepository.init);

  for (final language in ['zh', 'en', 'ru']) {
    testWidgets(
      '$language: local and stock courtyard/challenge combinations are export errors',
      (tester) async {
        await _withContext(tester, language, (context) {
          final l10n = AppLocalizations.of(context)!;
          for (final stockChallenge in [false, true]) {
            for (final stockCourtyard in [false, true]) {
              final level = _level(
                stockChallenge: stockChallenge,
                stockCourtyard: stockCourtyard,
              );
              final before = jsonEncode(level.toJson());
              final conflicts = _conflicts(context, level);
              expect(conflicts, hasLength(1));
              final issue = conflicts.single;
              expect(issue.severity, LevelIssueSeverity.error);
              expect(issue.isError, isTrue);
              expect(issue.title, l10n.conflictTitle_ModuleLogic);
              expect(issue.message, l10n.saveMowersCourtyardConflict);
              final exported = LevelValidator.validate(context, level).where(
                (issue) => issue.message == l10n.saveMowersCourtyardConflict,
              );
              expect(exported, hasLength(1));
              expect(exported.single.isError, isTrue);
              expect(exported.single.title, l10n.conflictTitle_ModuleLogic);
              expect(jsonEncode(level.toJson()), before);
            }
          }
        });
      },
    );

    testWidgets(
      '$language: unused objects and unwired modules do not conflict',
      (tester) async {
        await _withContext(tester, language, (context) {
          for (final stockChallenge in [false, true]) {
            for (final stockCourtyard in [false, true]) {
              for (final inactive in [
                'unmounted courtyard',
                'unmounted challenge module',
                'unreferenced challenge',
                'missing challenge',
              ]) {
                final level = _level(
                  stockChallenge: stockChallenge,
                  stockCourtyard: stockCourtyard,
                );
                final modules = level.objects.first.objData['Modules'] as List;
                switch (inactive) {
                  case 'unmounted courtyard':
                    modules.remove(
                      stockCourtyard ? _stockCourtyard : _localCourtyard,
                    );
                  case 'unmounted challenge module':
                    modules.remove(_stars);
                  case 'unreferenced challenge':
                    level.objects[1].objData['Challenges'] = [<String>[]];
                  case 'missing challenge':
                    level.objects[1].objData['Challenges'] = [
                      [
                        'RTID(Missing@CurrentLevel)',
                        'RTID(Missing@LevelModules)',
                      ],
                    ];
                }
                final before = jsonEncode(level.toJson());
                expect(_conflicts(context, level), isEmpty, reason: inactive);
                expect(
                  LevelValidator.validate(context, level).where(
                    (issue) =>
                        issue.message ==
                        AppLocalizations.of(
                          context,
                        )!.saveMowersCourtyardConflict,
                  ),
                  isEmpty,
                  reason: inactive,
                );
                expect(jsonEncode(level.toJson()), before);
              }
            }
          }
        });
      },
    );
  }

  testWidgets('later star tiers and repeated references produce one conflict', (
    tester,
  ) async {
    await _withContext(tester, 'en', (context) {
      final level = _level();
      level.objects[1].objData['Challenges'] = [
        <String>[],
        [_localMowers, _stockMowers, _localMowers],
        [_stockMowers],
      ];
      final before = jsonEncode(level.toJson());
      expect(_conflicts(context, level), hasLength(1));
      expect(jsonEncode(level.toJson()), before);
    });
  });

  testWidgets(
    'stock challenge modules resolve their nested challenge references',
    (tester) async {
      final stock = ReferenceRepository.instance.objectForAlias(
        'ZombossIntro',
      )!;
      final oldClass = stock.objClass;
      final oldData = stock.objData;
      stock.objClass = 'StarChallengeModuleProperties';
      stock.objData = {
        'Challenges': [
          <String>[],
          [_stockMowers],
        ],
      };
      try {
        await _withContext(tester, 'en', (context) {
          final level = _level(stockCourtyard: true);
          level.objects.first.objData['Modules'] = [
            'RTID(ZombossIntro@LevelModules)',
            _stockCourtyard,
          ];
          final beforeLevel = jsonEncode(level.toJson());
          final beforeStock = jsonEncode(stock.toJson());
          expect(_conflicts(context, level), hasLength(1));
          expect(jsonEncode(level.toJson()), beforeLevel);
          expect(jsonEncode(stock.toJson()), beforeStock);
        });
      } finally {
        stock.objClass = oldClass;
        stock.objData = oldData;
      }
    },
  );

  testWidgets(
    'challenge reference namespaces do not cross local and stock data',
    (tester) async {
      await _withContext(tester, 'en', (context) {
        final level = _level(stockCourtyard: true);
        level.objects.add(
          PvzObject(
            aliases: ['SaveMowers'],
            objClass: 'StarChallengeSaveBombsProps',
            objData: {},
          ),
        );
        level.objects[1].objData['Challenges'] = [
          ['RTID(SaveMowers@CurrentLevel)'],
        ];
        expect(_conflicts(context, level), isEmpty);
        level.objects[1].objData['Challenges'] = [
          [_stockMowers],
        ];
        final before = jsonEncode(level.toJson());
        expect(_conflicts(context, level), hasLength(1));
        expect(jsonEncode(level.toJson()), before);
      });
    },
  );

  for (final language in ['zh', 'en', 'ru']) {
    for (final dark in [false, true]) {
      testWidgets(
        '$language: list, popup and settings use error colors dark=$dark',
        (tester) async {
          tester.view.physicalSize = const Size(520, 1100);
          tester.view.devicePixelRatio = 1;
          addTearDown(tester.view.reset);
          final level = _level();
          final before = jsonEncode(level.toJson());
          final colors = (dark ? darkTheme : lightTheme).colorScheme;
          final l10n = lookupAppLocalizations(Locale(language));
          var changes = 0;
          Widget challengeScreen() => StarChallengeModuleScreen(
            rtid: _stars,
            levelFile: level,
            onChanged: () => changes++,
            onBack: () {},
          );
          await tester.pumpWidget(
            _app(language, challengeScreen(), dark: dark),
          );
          await tester.pumpAndSettle();
          _expectRed(tester, _id, colors, l10n);
          final edit = find.widgetWithIcon(IconButton, Icons.edit);
          await tester.ensureVisible(edit);
          await tester.tap(edit);
          await tester.pumpAndSettle();
          expect(find.byType(AlertDialog), findsOneWidget);
          _expectRed(tester, '${_id}Dialog', colors, l10n);
          expect(
            find.text(l10n.starChallengeSaveMowersNoConfigMessage),
            findsOneWidget,
          );
          await tester.tap(find.text(l10n.close));
          await tester.pumpAndSettle();
          expect(changes, 0);
          expect(jsonEncode(level.toJson()), before);

          final parsed = LevelParser.parseLevel(level);
          await tester.pumpWidget(
            _app(
              language,
              Scaffold(
                body: LevelSettingsTab(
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
              ),
              dark: dark,
            ),
          );
          await tester.pumpAndSettle();
          await tester.scrollUntilVisible(
            find.byKey(const ValueKey(_id)),
            180,
            scrollable: find.byType(Scrollable).first,
          );
          _expectRed(tester, _id, colors, l10n);
          expect(jsonEncode(level.toJson()), before);

          (level.objects.first.objData['Modules'] as List).remove(
            _localCourtyard,
          );
          await tester.pumpWidget(
            _app(language, challengeScreen(), dark: dark),
          );
          await tester.pumpAndSettle();
          expect(find.byKey(const ValueKey(_id)), findsNothing);
          await tester.tap(find.widgetWithIcon(IconButton, Icons.edit));
          await tester.pumpAndSettle();
          expect(find.byKey(const ValueKey('${_id}Dialog')), findsNothing);
          expect(
            find.text(l10n.starChallengeSaveMowersNoConfigMessage),
            findsOneWidget,
          );
          expect(tester.takeException(), isNull);
        },
      );
    }
  }
}
