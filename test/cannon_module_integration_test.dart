import 'dart:convert';

import 'package:c_editor/data/cannon_module_utils.dart';
import 'package:c_editor/data/level_parser.dart';
import 'package:c_editor/data/level_validator.dart';
import 'package:c_editor/data/pvz_models.dart';
import 'package:c_editor/data/registry/issue_registry.dart';
import 'package:c_editor/data/registry/module_registry.dart';
import 'package:c_editor/data/registry/object_order_registry.dart';
import 'package:c_editor/data/repository/reference_repository.dart';
import 'package:c_editor/l10n/app_localizations.dart';
import 'package:c_editor/screens/editor/tabs/level_settings_tab.dart';
import 'package:c_editor/screens/select/module_selection_screen.dart';
import 'package:c_editor/widgets/cannon_minigame_warnings.dart';
import 'package:c_editor/widgets/editor_components.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

const _cannon = 'CannonMinigameProperties';
const _tutorial = 'PirateCannonTutorialProperties';

PvzLevelFile _level({
  bool cannon = false,
  bool tutorial = false,
  bool generator = false,
  String? otherIntro,
  bool externalCannon = false,
}) {
  final objects = <PvzObject>[
    PvzObject(aliases: ['Cannon'], objClass: _cannon, objData: {}),
    PvzObject(aliases: ['Tutorial'], objClass: _tutorial, objData: {}),
    PvzObject(
      aliases: ['Generator'],
      objClass: 'WaveGeneratorProperties',
      objData: {},
    ),
    if (otherIntro != null)
      PvzObject(aliases: ['Intro'], objClass: otherIntro, objData: {}),
  ];
  final definition = LevelDefinitionData(
    stageModule: 'RTID(PirateStage@LevelModules)',
    modules: [
      if (cannon)
        externalCannon
            ? 'RTID(CannonMinigame@LevelModules)'
            : 'RTID(Cannon@CurrentLevel)',
      if (tutorial) 'RTID(Tutorial@CurrentLevel)',
      if (generator) 'RTID(Generator@CurrentLevel)',
      if (otherIntro != null) 'RTID(Intro@CurrentLevel)',
    ],
  );
  return PvzLevelFile(
    objects: [
      PvzObject(
        aliases: ['LevelDefinition'],
        objClass: 'LevelDefinition',
        objData: definition.toJson(),
      ),
      ...objects,
    ],
  );
}

Widget _app(String language, Widget child) => MaterialApp(
  locale: Locale(language),
  localizationsDelegates: AppLocalizations.localizationsDelegates,
  supportedLocales: AppLocalizations.supportedLocales,
  home: child,
);

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();
  setUpAll(ReferenceRepository.init);

  test('cannon modules use distinct routes and precede the fence minigame', () {
    const expected = [
      'LastStandMinigameProperties',
      _cannon,
      _tutorial,
      'CowboyMinigameProperties',
    ];
    final classes = ModuleRegistry.all.map((m) => m.objClass).toList();
    final start = classes.indexOf(expected.first);
    expect(classes.sublist(start, start + expected.length), expected);
    final startPriority = ObjectOrderRegistry.getPriority(expected.first);
    expect(expected.map(ObjectOrderRegistry.getPriority), [
      startPriority,
      startPriority + 1,
      startPriority + 2,
      startPriority + 3,
    ]);
    for (final cls in [_cannon, _tutorial]) {
      final metadata = ModuleRegistry.getMetadata(cls);
      expect(metadata.category, ModuleCategory.mode);
      expect(metadata.allowMultiple, isFalse);
      expect(metadata.routeId, isNot(anyOf('Unknown', 'UnknownDetail')));
      expect(metadata.initialData, isNotNull);
    }
    expect(
      ModuleRegistry.getMetadata(_cannon).routeId,
      isNot(ModuleRegistry.getMetadata(_tutorial).routeId),
    );
  });

  for (final alias in ['CannonMinigame', 'PirateCannonTutorial']) {
    test(
      '$alias built-in editing relinks persisted JSON without alias collisions',
      () {
        final originalRtid = 'RTID($alias@LevelModules)';
        final definition = LevelDefinitionData(modules: [originalRtid]);
        final existing = PvzObject(
          aliases: [alias],
          objClass: 'SomeOtherObject',
          objData: {'Keep': true},
        );
        final level = PvzLevelFile(
          objects: [
            PvzObject(
              aliases: ['LevelDefinition'],
              objClass: 'LevelDefinition',
              objData: {...definition.toJson(), 'FutureProperty': 42},
            ),
            existing,
          ],
        );
        final reference = ReferenceRepository.instance.objectForAlias(alias)!;
        final templateBefore = jsonEncode(reference.objData);
        final editable = CannonModuleUtils.ensureEditableReference(
          levelFile: level,
          levelDef: definition,
          rtid: originalRtid,
        );
        expect(editable, 'RTID(${alias}_1@CurrentLevel)');
        expect(definition.modules, [editable]);
        expect(level.objects.first.objData['FutureProperty'], 42);
        expect(existing.objData, {'Keep': true});
        final local = level.objects.last;
        expect(local.objClass, reference.objClass);
        expect(local.objData, reference.objData);
        local.objData['CustomValue'] = 123;
        expect(jsonEncode(reference.objData), templateBefore);
        final reloaded = PvzLevelFile.fromJson(
          jsonDecode(jsonEncode(level.toJson())),
        );
        final parsed = LevelParser.parseLevel(reloaded);
        expect(parsed.levelDef!.modules, [editable]);
        expect(parsed.objectMap['${alias}_1']!.objData['CustomValue'], 123);
        expect(
          CannonModuleUtils.ensureEditableReference(
            levelFile: level,
            levelDef: definition,
            rtid: editable!,
          ),
          editable,
        );
        expect(level.objects, hasLength(3));
      },
    );
  }

  for (final language in ['zh', 'en', 'ru']) {
    final l10n = lookupAppLocalizations(Locale(language));
    for (final hasMain in [false, true]) {
      testWidgets(
        '$language tutorial selection requires the cannon module: $hasMain',
        (tester) async {
          ModuleSelectionResult? selected;
          await tester.pumpWidget(
            _app(
              language,
              Builder(
                builder: (context) => Scaffold(
                  body: TextButton(
                    onPressed: () async {
                      selected = await Navigator.push<ModuleSelectionResult>(
                        context,
                        MaterialPageRoute(
                          builder: (_) => ModuleSelectionScreen(
                            existingObjClasses: {if (hasMain) _cannon},
                            stateBucketId: 'cannon-$language-$hasMain',
                          ),
                        ),
                      );
                    },
                    child: const Text('Select'),
                  ),
                ),
              ),
            ),
          );
          await tester.tap(find.text('Select'));
          await tester.pumpAndSettle();
          await tester.enterText(find.byType(TextField), _tutorial);
          await tester.pumpAndSettle();
          expect(
            find.text(l10n.moduleTitle_PirateCannonTutorialProperties),
            findsOneWidget,
          );
          await tester.tap(
            find.text(l10n.moduleTitle_PirateCannonTutorialProperties),
          );
          await tester.pumpAndSettle();
          if (!hasMain) {
            expect(
              find.text(
                l10n.moduleDependencyRequiredMessage(
                  l10n.moduleTitle_CannonMinigameProperties,
                ),
              ),
              findsOneWidget,
            );
            expect(selected, isNull);
            await tester.tap(find.widgetWithText(FilledButton, l10n.add));
            await tester.pumpAndSettle();
          }
          expect(selected!.metadata.objClass, _tutorial);
          expect(selected!.requiredModuleObjClass, hasMain ? isNull : _cannon);
          expect(tester.takeException(), isNull);
        },
      );
    }

    testWidgets(
      '$language cannon levels require death settlement but no loss condition or intro',
      (tester) async {
        await tester.pumpWidget(
          _app(
            language,
            Builder(
              builder: (context) {
                for (final active in [false, true]) {
                  for (final external in [false, true]) {
                    final level = _level(
                      cannon: active,
                      externalCannon: external,
                    );
                    final before = jsonEncode(level.toJson());
                    final missing = LevelIssueRegistry.forLevel(
                      context,
                      level,
                    ).singleWhere((issue) => issue.id == 'missingEssentials');
                    expect(
                      missing.bulletPoints.contains(
                        l10n.moduleTitle_ZombiesAteYourBrainsProperties,
                      ),
                      !active,
                    );
                    expect(
                      missing.bulletPoints.contains(
                        l10n.moduleTitle_ZombiesDeadWinConProperties,
                      ),
                      isTrue,
                    );
                    expect(
                      missing.bulletPoints.contains(
                        l10n.moduleTitle_StandardLevelIntroProperties,
                      ),
                      !active,
                    );
                    expect(jsonEncode(level.toJson()), before);
                  }
                }
                for (final external in [false, true]) {
                  final complete = _level(
                    cannon: true,
                    externalCannon: external,
                  );
                  (complete.objects.first.objData['Modules'] as List).addAll(<
                    String
                  >[
                    for (final cls in [
                      'CustomLevelModuleProperties',
                      'ZombiesDeadWinConProperties',
                    ])
                      'RTID(${ModuleRegistry.getMetadata(cls).defaultAlias}@LevelModules)',
                  ]);
                  expect(
                    LevelIssueRegistry.forLevel(
                      context,
                      complete,
                    ).where((issue) => issue.id == 'missingEssentials'),
                    isEmpty,
                  );
                }
                final tutorial = _level(tutorial: true);
                final missing = LevelIssueRegistry.forLevel(
                  context,
                  tutorial,
                ).singleWhere((issue) => issue.id == 'missingEssentials');
                expect(
                  missing.bulletPoints,
                  contains(l10n.moduleTitle_CannonMinigameProperties),
                );
                expect(
                  missing.bulletPoints,
                  isNot(
                    contains(l10n.moduleTitle_StandardLevelIntroProperties),
                  ),
                );
                return const SizedBox();
              },
            ),
          ),
        );
        expect(tester.takeException(), isNull);
      },
    );

    testWidgets('$language compatibility warnings require wired pairs', (
      tester,
    ) async {
      await tester.pumpWidget(
        _app(
          language,
          Builder(
            builder: (context) {
              for (final cannon in [false, true]) {
                for (final generator in [false, true]) {
                  final issues = LevelIssueRegistry.forLevel(
                    context,
                    _level(cannon: cannon, generator: generator),
                  ).where((i) => i.id == 'cannonWaveGeneratorWarning').toList();
                  expect(issues.length, cannon && generator ? 1 : 0);
                  if (issues.isNotEmpty) {
                    expect(issues.single.severity, LevelIssueSeverity.warning);
                    expect(
                      issues.single.message,
                      l10n.cannonWaveGeneratorWarning,
                    );
                  }
                }
              }
              for (final otherIntro
                  in LevelIssueRegistry.cannonTutorialOtherOpeners) {
                for (final tutorial in [false, true]) {
                  final level = _level(
                    tutorial: tutorial,
                    otherIntro: otherIntro,
                  );
                  final issues = LevelIssueRegistry.forLevel(
                    context,
                    level,
                  ).where((i) => i.id == 'cannonTutorialIntroWarning').toList();
                  expect(issues.length, tutorial ? 1 : 0);
                  if (tutorial) {
                    expect(
                      issues.single.message,
                      l10n.cannonTutorialIntroWarning,
                    );
                    final validation = LevelValidator.validate(context, level)
                        .where(
                          (i) => i.message == l10n.cannonTutorialIntroWarning,
                        );
                    expect(validation.single.isError, isTrue);
                  }
                }
              }
              expect(
                LevelIssueRegistry.forLevel(
                  context,
                  _level(tutorial: true),
                ).where((i) => i.id == 'cannonTutorialIntroWarning'),
                isEmpty,
              );
              return const SizedBox();
            },
          ),
        ),
      );
      expect(tester.takeException(), isNull);
    });

    testWidgets(
      '$language built-in cannon references show localized names and are editable',
      (tester) async {
        final level = _level(cannon: true, externalCannon: true);
        final parsed = LevelParser.parseLevel(level);
        String? edited;
        await tester.pumpWidget(
          _app(
            language,
            Scaffold(
              body: LevelSettingsTab(
                levelDef: parsed.levelDef,
                objectMap: parsed.objectMap,
                onEditBasicInfo: () {},
                onEditModule: (rtid) => edited = rtid,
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
          ),
        );
        await tester.pumpAndSettle();
        final tile = find.byKey(
          const ValueKey('RTID(CannonMinigame@LevelModules)'),
        );
        final info = tester.widget<LevelSettingsModuleTile>(tile).info;
        expect(info.objClass, _cannon);
        expect(info.friendlyName, l10n.moduleTitle_CannonMinigameProperties);
        expect(info.canEdit, isTrue);
        expect(
          find.text(l10n.moduleTitle_CannonMinigameProperties),
          findsOneWidget,
        );
        expect(
          find.descendant(of: tile, matching: find.text('CannonMinigame')),
          findsOneWidget,
        );
        expect(find.text('Unknown (CannonMinigame)'), findsNothing);
        await tester.tap(find.text(l10n.moduleTitle_CannonMinigameProperties));
        await tester.pumpAndSettle();
        expect(edited, 'RTID(CannonMinigame@LevelModules)');
        expect(tester.takeException(), isNull);
      },
    );

    testWidgets(
      '$language cannon page distinguishes yellow advisories and red conflicts',
      (tester) async {
        await tester.pumpWidget(
          _app(
            language,
            Scaffold(
              body: CannonMinigameWarnings(
                levelFile: _level(
                  cannon: true,
                  tutorial: true,
                  generator: true,
                  otherIntro: 'StandardLevelIntroProperties',
                ),
              ),
            ),
          ),
        );
        expect(find.byType(EditorWarningBanner), findsOneWidget);
        expect(
          find.descendant(
            of: find.byKey(const ValueKey('cannonTutorialIntroWarning')),
            matching: find.byType(EditorWarningBanner),
          ),
          findsNothing,
        );
        expect(find.text(l10n.cannonWaveGeneratorWarning), findsOneWidget);
        expect(find.text(l10n.cannonTutorialIntroWarning), findsOneWidget);
        expect(tester.takeException(), isNull);
        await tester.pumpWidget(
          _app(
            language,
            Scaffold(
              body: CannonMinigameWarnings(
                showTutorialWarning: false,
                levelFile: _level(
                  cannon: true,
                  tutorial: true,
                  generator: true,
                  otherIntro: 'StandardLevelIntroProperties',
                ),
              ),
            ),
          ),
        );
        expect(find.byType(EditorWarningBanner), findsOneWidget);
        expect(find.text(l10n.cannonWaveGeneratorWarning), findsOneWidget);
        expect(find.text(l10n.cannonTutorialIntroWarning), findsNothing);
        expect(tester.takeException(), isNull);
      },
    );
  }
}
