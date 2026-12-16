import 'package:c_editor/data/level_parser.dart';
import 'package:c_editor/data/pvz_models.dart';
import 'package:c_editor/data/repository/reference_repository.dart';
import 'package:c_editor/data/repository/zomboss_battle_repository.dart';
import 'package:c_editor/l10n/app_localizations.dart';
import 'package:c_editor/screens/editor/modules/pvz1_seeing_stars_module_screen.dart';
import 'package:c_editor/screens/editor/tabs/level_settings_tab.dart';
import 'package:c_editor/screens/editor/tabs/zomboss_battle_tab.dart';
import 'package:c_editor/theme/app_theme.dart';
import 'package:c_editor/widgets/cannon_minigame_warnings.dart';
import 'package:c_editor/widgets/oak_train_warnings.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

PvzLevelFile _level() {
  final modules = <String, String>{
    'Cannon': 'CannonMinigameProperties',
    'Tutorial': 'PirateCannonTutorialProperties',
    'Intro': 'ZombossBattleIntroProperties',
    'Oak': 'OakTrainProperties',
    'OakTutorial': 'OakTrainIntroProperties',
    'Boss': 'ZombossLastStandMinigameProperties',
    'Stars': 'PVZ1SeeingStarsModuleProperties',
  };
  return PvzLevelFile(
    objects: [
      PvzObject(
        aliases: ['LevelDefinition'],
        objClass: 'LevelDefinition',
        objData: {
          'StageModule': 'RTID(Stage@CurrentLevel)',
          'Modules': [
            for (final alias in modules.keys) 'RTID($alias@CurrentLevel)',
          ],
        },
      ),
      PvzObject(
        aliases: ['Stage'],
        objClass: 'EgyptStageProperties',
        objData: {},
      ),
      for (final entry in modules.entries)
        PvzObject(
          aliases: [entry.key],
          objClass: entry.value,
          objData: switch (entry.key) {
            'Cannon' => {'ComboBrackets': []},
            'Stars' => {'CycleIndex': 0, 'MatchPlants': []},
            'Boss' => {'ZombossTypeName': 'kongfu_zomboss_qigong'},
            _ => {},
          },
        ),
    ],
  );
}

Future<void> _pump(
  WidgetTester tester,
  Widget child,
  String language,
  bool dark, {
  bool scroll = true,
}) async {
  tester.view.physicalSize = const Size(360, 900);
  tester.view.devicePixelRatio = 1;
  await tester.pumpWidget(
    MaterialApp(
      key: UniqueKey(),
      theme: dark ? darkTheme : lightTheme,
      locale: Locale(language),
      localizationsDelegates: AppLocalizations.localizationsDelegates,
      supportedLocales: AppLocalizations.supportedLocales,
      home: Scaffold(
        body: scroll ? SingleChildScrollView(child: child) : child,
      ),
    ),
  );
  await tester.pumpAndSettle();
}

void _expectRed(WidgetTester tester, String id, ColorScheme colors) {
  final banner = find.byKey(ValueKey(id));
  expect(banner, findsOneWidget);
  final card = find.descendant(of: banner, matching: find.byType(Card));
  expect(tester.widget<Card>(card.first).color, colors.errorContainer);
  for (final text in tester.widgetList<Text>(
    find.descendant(of: banner, matching: find.byType(Text)),
  )) {
    expect(text.style?.color, colors.onErrorContainer);
  }
}

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();
  setUpAll(() async {
    await ReferenceRepository.init();
    await ZombossBattleRepository.init();
  });
  for (final language in ['zh', 'en', 'ru']) {
    for (final dark in [false, true]) {
      testWidgets(
        '$language crash errors agree across settings and module pages dark=$dark',
        (tester) async {
          addTearDown(tester.view.reset);
          final level = _level();
          final colors = (dark ? darkTheme : lightTheme).colorScheme;
          final l10n = lookupAppLocalizations(Locale(language));
          await _pump(
            tester,
            CannonMinigameWarnings(levelFile: level),
            language,
            dark,
          );
          _expectRed(tester, 'cannonTutorialIntroWarning', colors);
          _expectRed(tester, 'cannonNonMechBossWarning', colors);
          expect(find.text(l10n.conflictTitle_ModuleLogic), findsNWidgets(2));

          await _pump(
            tester,
            OakTrainWarnings(levelFile: level),
            language,
            dark,
          );
          _expectRed(tester, 'oakTrainNonMechBossWarning', colors);
          expect(
            find.byKey(const ValueKey('oakTrainTutorialIntroWarning')),
            findsOneWidget,
          );

          await _pump(
            tester,
            PVZ1SeeingStarsModuleScreen(
              rtid: 'RTID(Stars@CurrentLevel)',
              levelFile: level,
              onChanged: () {},
              onBack: () {},
            ),
            language,
            dark,
            scroll: false,
          );
          _expectRed(tester, 'seeingStarsMissingWaveContainer', colors);
          expect(
            find.text(l10n.seeingStarsMissingWaveContainerTitle),
            findsOneWidget,
          );
          expect(
            find.byKey(const ValueKey('seeingStarsLoopOutOfRange')),
            findsNothing,
          );

          (level.objects.first.objData['Modules'] as List).add(
            'RTID(Manager@CurrentLevel)',
          );
          level.objects.addAll([
            PvzObject(
              aliases: ['Manager'],
              objClass: 'WaveManagerModuleProperties',
              objData: {'WaveManagerProps': 'RTID(Waves@CurrentLevel)'},
            ),
            PvzObject(
              aliases: ['Waves'],
              objClass: 'WaveManagerProperties',
              objData: {
                'WaveCount': 2,
                'Waves': [[], []],
              },
            ),
          ]);
          final stars = level.objects.firstWhere(
            (object) => object.aliases?.contains('Stars') == true,
          );
          stars.objData['CycleIndex'] = 2;
          await _pump(
            tester,
            PVZ1SeeingStarsModuleScreen(
              rtid: 'RTID(Stars@CurrentLevel)',
              levelFile: level,
              onChanged: () {},
              onBack: () {},
            ),
            language,
            dark,
            scroll: false,
          );
          _expectRed(tester, 'seeingStarsLoopOutOfRange', colors);
          expect(
            find.byKey(const ValueKey('seeingStarsMissingWaveContainer')),
            findsNothing,
          );
          stars.objData['CycleIndex'] = 1;
          await _pump(
            tester,
            PVZ1SeeingStarsModuleScreen(
              rtid: 'RTID(Stars@CurrentLevel)',
              levelFile: level,
              onChanged: () {},
              onBack: () {},
            ),
            language,
            dark,
            scroll: false,
          );
          expect(
            find.byKey(const ValueKey('seeingStarsLoopOutOfRange')),
            findsNothing,
          );

          await _pump(
            tester,
            ZombossBattleTab(
              levelFile: level,
              moduleRtid: 'RTID(Boss@CurrentLevel)',
              onChanged: () {},
            ),
            language,
            dark,
            scroll: false,
          );
          _expectRed(tester, 'qigongMissingArmrack', colors);
          expect(find.text(l10n.qigongMissingArmrackTitle), findsOneWidget);

          (level.objects.first.objData['Modules'] as List).remove(
            'RTID(Manager@CurrentLevel)',
          );
          final parsed = LevelParser.parseLevel(level);
          await _pump(
            tester,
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
            language,
            dark,
            scroll: false,
          );
          for (final id in [
            'cannonTutorialIntroWarning',
            'oakTrainNonMechBossWarning',
            'seeingStarsMissingWaveContainer',
            'qigongMissingArmrack',
          ]) {
            await tester.scrollUntilVisible(
              find.byKey(ValueKey(id)),
              180,
              scrollable: find.byType(Scrollable).first,
            );
            _expectRed(tester, id, colors);
          }
          expect(tester.takeException(), isNull);
        },
      );
    }
  }
}
