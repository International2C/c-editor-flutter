import 'dart:convert';

import 'package:c_editor/data/pvz_models.dart';
import 'package:c_editor/data/repository/grid_item_repository.dart';
import 'package:c_editor/data/repository/plant_repository.dart';
import 'package:c_editor/data/repository/reference_repository.dart';
import 'package:c_editor/data/repository/stage_repository.dart';
import 'package:c_editor/data/repository/zomboss_battle_repository.dart';
import 'package:c_editor/data/repository/zomboss_mech_repository.dart';
import 'package:c_editor/data/repository/zombie_repository.dart';
import 'package:c_editor/l10n/app_localizations.dart';
import 'package:c_editor/l10n/resource_names.dart';
import 'package:c_editor/screens/level_overview/heian_wind_overview_card.dart';
import 'package:c_editor/screens/level_overview/memory_cannon_overview_cards.dart';
import 'package:c_editor/screens/level_overview/oak_statue_overview_cards.dart';
import 'package:c_editor/screens/level_overview/overview_section_header.dart';
import 'package:c_editor/screens/level_overview/wave_generator_overview_card.dart';
import 'package:c_editor/theme/app_theme.dart';
import 'package:c_editor/widgets/editor_components.dart'
    show EditorWarningBanner;
import 'package:flutter/material.dart';
import 'package:flutter/rendering.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';

PvzObject _module(String name, Map<String, dynamic> data) => PvzObject(
  aliases: [name],
  objClass: name,
  objData: {
    ...data,
    'FutureSetting': {'preserve': true},
  },
);

PvzLevelFile _level() {
  final modules = [
    _module('CamelMinigameProperties', {'CardTypesUsed': 3}),
    _module('CannonMinigameProperties', {
      'MinScore': 5000,
      'BaseZombieKillScore': 10,
      'MinRewardGold': 1,
      'MaxRewardGold': 10,
      'BaseMovementRate': 20,
      'SlowdownMovementRate': 10,
      'BufferDistance': 30,
      'RowHasCannon': [1, 0, 1, 0, 1],
      'Lanes': [],
      'ComboBrackets': [],
    }),
    _module('OakTrainProperties', OakTrainPropertiesData().toJson()),
    _module('StatueMazeModuleProperties', {'SetInfos': []}),
    _module('WaveGeneratorProperties', {
      'FlagWaveInterval': 4,
      'WaveSpendingPoints': 200,
      'WaveSpendingPointIncrement': 100,
      'AddToZombiePool': [],
      'Waves': [],
    }),
    _module('HeianWindModuleProperties', {
      'WaveWindInfos': [
        {
          'WaveNumber': 0,
          'WindInfos': [
            {'Row': 2},
          ],
        },
      ],
    }),
  ];
  return PvzLevelFile(
    objects: [
      PvzObject(
        aliases: ['LevelDefinition'],
        objClass: 'LevelDefinition',
        objData: LevelDefinitionData(
          stageModule: 'RTID(EgyptStage@LevelModules)',
          modules: [
            for (final module in modules)
              'RTID(${module.aliases!.first}@CurrentLevel)',
          ],
        ).toJson(),
      ),
      ...modules,
    ],
  );
}

void _expectHeaderFits(
  WidgetTester tester,
  Finder header, {
  double expectedIconSize = 20,
}) {
  final text = find.descendant(of: header, matching: find.byType(Text));
  final icon = find.descendant(of: header, matching: find.byType(Icon));
  expect(text, findsOneWidget);
  expect(icon, findsOneWidget);
  final headerRect = tester.getRect(header);
  final textRect = tester.getRect(text);
  final iconRect = tester.getRect(icon);
  expect(iconRect.width, closeTo(expectedIconSize, 0.5));
  expect(iconRect.height, closeTo(expectedIconSize, 0.5));
  final label = tester.widget<Text>(text).data!;
  expect(iconRect.center.dy, closeTo(textRect.center.dy, 0.5), reason: label);
  expect(textRect.left, greaterThanOrEqualTo(iconRect.right + 7.5));
  expect(iconRect.left, greaterThanOrEqualTo(headerRect.left - 0.5));
  expect(textRect.right, lessThanOrEqualTo(headerRect.right + 0.5));
  final paragraph = tester.renderObject<RenderParagraph>(text);
  expect(paragraph.didExceedMaxLines, isFalse, reason: label);
  for (final run in RegExp(r'\S+', unicode: true).allMatches(label)) {
    final boxes = paragraph.getBoxesForSelection(
      TextSelection(baseOffset: run.start, extentOffset: run.end),
    );
    expect(boxes, isNotEmpty, reason: label);
    for (final box in boxes) {
      expect(box.left, greaterThanOrEqualTo(-0.5), reason: label);
      expect(
        box.right,
        lessThanOrEqualTo(paragraph.size.width + 0.5),
        reason: label,
      );
      expect(box.top, greaterThanOrEqualTo(-0.5), reason: label);
      expect(
        box.bottom,
        lessThanOrEqualTo(paragraph.size.height + 0.5),
        reason: label,
      );
    }
  }
}

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();

  setUpAll(() async {
    SharedPreferences.setMockInitialValues({});
    await Future.wait([
      ReferenceRepository.init(),
      PlantRepository().init(),
      ZombieRepository().init(),
      GridItemRepository.init(),
      StageRepository.init(),
      ZombossMechRepository.ensureLoaded(),
      ZombossBattleRepository.init(),
      ResourceNames.ensureLoaded(),
    ]);
  });

  for (final language in ['zh', 'en', 'ru']) {
    for (final brightness in Brightness.values) {
      for (final (width, textScale) in [(1000.0, 1.0), (320.0, 2.0)]) {
        testWidgets(
          '$language $brightness: six card titles align at $width / $textScale',
          (tester) async {
            tester.view.devicePixelRatio = 1;
            tester.view.physicalSize = Size(width, 1200);
            addTearDown(tester.view.reset);
            final level = _level();
            final before = jsonEncode(level.toJson());
            await tester.pumpWidget(
              MaterialApp(
                locale: Locale(language),
                localizationsDelegates: AppLocalizations.localizationsDelegates,
                supportedLocales: AppLocalizations.supportedLocales,
                theme: brightness == Brightness.dark ? darkTheme : lightTheme,
                builder: (context, child) => MediaQuery(
                  data: MediaQuery.of(
                    context,
                  ).copyWith(textScaler: TextScaler.linear(textScale)),
                  child: child!,
                ),
                home: Scaffold(
                  body: SingleChildScrollView(
                    child: Builder(
                      builder: (context) => Column(
                        crossAxisAlignment: CrossAxisAlignment.stretch,
                        children: [
                          buildCamelMinigameOverviewCard(
                            context: context,
                            levelFile: level,
                          ),
                          buildCannonMinigameOverviewCard(
                            context: context,
                            levelFile: level,
                          ),
                          buildOakTrainOverviewCard(
                            context: context,
                            levelFile: level,
                          ),
                          buildStatueMazeOverviewCard(
                            context: context,
                            levelFile: level,
                          ),
                          WaveGeneratorOverviewCard(levelFile: level),
                          HeianWindOverviewCard(levelFile: level),
                        ],
                      ),
                    ),
                  ),
                ),
              ),
            );
            await tester.pumpAndSettle();
            final l10n = lookupAppLocalizations(Locale(language));
            final titles = [
              l10n.moduleTitle_CamelMinigameProperties,
              l10n.moduleTitle_CannonMinigameProperties,
              l10n.moduleTitle_OakTrainProperties,
              l10n.moduleTitle_StatueMazeModuleProperties,
              l10n.moduleTitle_WaveGeneratorProperties,
              l10n.heianWind,
            ];
            final headers = find.byType(OverviewSectionHeader);
            expect(headers, findsNWidgets(titles.length));
            for (final title in titles) {
              final header = find.byWidgetPredicate(
                (widget) =>
                    widget is OverviewSectionHeader && widget.title == title,
              );
              expect(header, findsOneWidget);
              _expectHeaderFits(
                tester,
                header,
                expectedIconSize: 20 * textScale,
              );
            }
            expect(jsonEncode(level.toJson()), before);
            expect(tester.takeException(), isNull);
          },
        );
      }
    }
  }

  testWidgets('a wrapping title keeps its icon beside the complete text', (
    tester,
  ) async {
    const title =
        'A long localized section title that needs several visible lines';
    const key = ValueKey('wrapping-header');
    await tester.pumpWidget(
      MaterialApp(
        builder: (context, child) => MediaQuery(
          data: MediaQuery.of(
            context,
          ).copyWith(textScaler: TextScaler.linear(2)),
          child: child!,
        ),
        home: const Scaffold(
          body: Align(
            alignment: Alignment.topLeft,
            child: SizedBox(
              width: 260,
              child: OverviewSectionHeader(
                key: key,
                icon: Icons.track_changes,
                title: title,
                color: Colors.green,
              ),
            ),
          ),
        ),
      ),
    );
    await tester.pumpAndSettle();
    final header = find.byKey(key);
    _expectHeaderFits(tester, header, expectedIconSize: 40);
    final text = find.descendant(of: header, matching: find.byType(Text));
    final icon = find.descendant(of: header, matching: find.byType(Icon));
    expect(
      tester.getSize(text).height,
      greaterThan(tester.getSize(icon).height * 2),
    );
    expect(tester.takeException(), isNull);
  });

  for (final brightness in Brightness.values) {
    for (final hasTitle in [true, false]) {
      testWidgets(
        '$brightness warning banner aligns ${hasTitle ? 'its title' : 'untitled body'} at 320px / 2x',
        (tester) async {
          tester.view.devicePixelRatio = 1;
          tester.view.physicalSize = const Size(320, 900);
          addTearDown(tester.view.reset);
          const title = 'Settings that need attention';
          const message =
              'This warning message spans several lines so its leading icon must stay at the top.';
          await tester.pumpWidget(
            MaterialApp(
              theme: brightness == Brightness.dark ? darkTheme : lightTheme,
              builder: (context, child) => MediaQuery(
                data: MediaQuery.of(
                  context,
                ).copyWith(textScaler: TextScaler.linear(2)),
                child: child!,
              ),
              home: Scaffold(
                body: SingleChildScrollView(
                  child: EditorWarningBanner(
                    title: hasTitle ? title : null,
                    message: message,
                  ),
                ),
              ),
            ),
          );
          await tester.pumpAndSettle();

          final banner = find.byType(EditorWarningBanner);
          final icon = find.descendant(of: banner, matching: find.byType(Icon));
          final iconRect = tester.getRect(icon);
          final messageRect = tester.getRect(find.text(message));
          expect(messageRect.height, greaterThan(iconRect.height * 2));
          if (hasTitle) {
            final titleRect = tester.getRect(find.text(title));
            expect(iconRect.center.dy, closeTo(titleRect.center.dy, 0.5));
            expect(
              messageRect.top,
              greaterThanOrEqualTo(titleRect.bottom + 7.5),
            );
            expect(
              messageRect.top,
              greaterThanOrEqualTo(iconRect.bottom + 7.5),
            );
          } else {
            expect(find.text(title), findsNothing);
            expect(iconRect.top, closeTo(messageRect.top, 0.5));
            expect(
              messageRect.left,
              greaterThanOrEqualTo(iconRect.right + 7.5),
            );
          }
          for (final text in [
            find.text(message),
            if (hasTitle) find.text(title),
          ]) {
            final paragraph = tester.renderObject<RenderParagraph>(text);
            expect(paragraph.didExceedMaxLines, isFalse);
            expect(
              tester.getRect(text).right,
              lessThanOrEqualTo(tester.getRect(banner).right),
            );
          }
          expect(tester.takeException(), isNull);
        },
      );
    }
  }
}
