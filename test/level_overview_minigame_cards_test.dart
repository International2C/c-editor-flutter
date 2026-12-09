import 'dart:convert';

import 'package:c_editor/data/level_parser.dart';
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
import 'package:c_editor/screens/level_overview/level_overview_dialog.dart';
import 'package:c_editor/screens/level_overview/oak_statue_overview_cards.dart';
import 'package:c_editor/screens/level_overview/overview_preview_browser.dart';
import 'package:c_editor/theme/app_theme.dart';
import 'package:c_editor/widgets/cannon_lane_canvas.dart';
import 'package:flutter/material.dart';
import 'package:flutter/rendering.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';

const _cardKeys = [
  'overviewCamelMinigameCard',
  'overviewCannonMinigameCard',
  'overviewOakTrainCard',
  'overviewStatueMazeCard',
];

PvzObject _module(String objClass, Object data) =>
    PvzObject(aliases: [objClass], objClass: objClass, objData: data);

PvzLevelFile _level(List<PvzObject> modules) => PvzLevelFile(
  objects: [
    PvzObject(
      aliases: const ['LevelDefinition'],
      objClass: 'LevelDefinition',
      objData: LevelDefinitionData(
        modules: [
          for (final module in modules)
            'RTID(${module.aliases!.first}@CurrentLevel)',
        ],
      ).toJson(),
    ),
    ...modules,
  ],
);

PvzLevelFile _configuredLevel() => _level([
  _module('CamelMinigameProperties', {
    'CardTypesUsed': 5,
    'CardMatchingTime': 0.75,
    'MinSpawnXStart': 612,
    'MinSpawnXEnd': 420,
    'MaxSpawnX': 720,
    'FutureSetting': {'preserve': true},
  }),
  _module('CannonMinigameProperties', {
    'MinScore': 12345,
    'BaseZombieKillScore': 77,
    'MinRewardGold': 12,
    'MaxRewardGold': 345,
    'RowHasCannon': [1, 0, 1, 0, 1],
    'Lanes': [
      for (var row = 0; row < 5; row++)
        {
          'SplinePoints': [
            {'x': 800, 'y': 222 + row * 76},
            {'x': 200, 'y': 222 + row * 76},
            if (row == 1) {'x': 400, 'y': 260},
          ],
        },
    ],
    'ComboBrackets': [
      {
        'ZombiesKilled': 7,
        'ScoreMultiplier': 3.5,
        'MessageColor': {
          'mAlpha': 255,
          'mRed': 220,
          'mGreen': 255,
          'mBlue': 220,
        },
        'Exclamations': ['[DAVE_CANNONMINIGAME_3_KILLED_1]'],
        'AudioCue': 'Play_CrazyDave_Short',
      },
    ],
    'FutureSetting': ['keep', 9],
  }),
  _module('PirateCannonTutorialProperties', {'ShowTutorial': true}),
  _module('OakTrainProperties', {
    ...OakTrainPropertiesData(
      totalLife: 4321,
      arrowScore: 111,
      healNum: 222,
      initArrowsNum: [13, 8, 4, 0],
    ).toJson(),
    'FutureSetting': 'keep',
  }),
  _module('OakTrainIntroProperties', {}),
  _module('StatueMazeModuleProperties', {
    'SetInfos': [
      {
        'MatrixSize': 6,
        'TargetNum': 7,
        'DisplayTime': 4.25,
        'BonusLife': 2,
        'MatrixInfos': [
          {'Type': 'c', 'WaitDuration': 3.5, 'RotateTime': 1.25},
          {'Type': 'ac', 'WaitDuration': 2.25, 'RotateTime': 0.5},
        ],
      },
      {
        'MatrixSize': 3,
        'TargetNum': 2,
        'DisplayTime': 1.5,
        'BonusLife': 0,
        'MatrixInfos': [
          {'Type': 'ac', 'WaitDuration': 6, 'RotateTime': 2},
        ],
      },
    ],
    'FutureSetting': 'keep',
  }),
]);

Finder _key(String key) => find.byKey(ValueKey(key));

Finder _within(Finder parent, Finder child) =>
    find.descendant(of: parent, matching: child);

Future<void> _pumpOverview(
  WidgetTester tester,
  PvzLevelFile level, {
  Locale locale = const Locale('en'),
  Size size = const Size(1000, 1200),
  double textScale = 1,
  Brightness brightness = Brightness.light,
  bool initialLawnOnly = false,
}) async {
  tester.view.devicePixelRatio = 1;
  tester.view.physicalSize = size;
  addTearDown(tester.view.reset);
  await tester.pumpWidget(
    MaterialApp(
      locale: locale,
      localizationsDelegates: AppLocalizations.localizationsDelegates,
      supportedLocales: AppLocalizations.supportedLocales,
      theme: brightness == Brightness.dark ? darkTheme : lightTheme,
      builder: (context, child) => MediaQuery(
        data: MediaQuery.of(
          context,
        ).copyWith(textScaler: TextScaler.linear(textScale)),
        child: child!,
      ),
      home: LevelOverviewDialog(
        levelFile: level,
        parsed: LevelParser.parseLevel(level),
        fileName: 'minigames.json',
        onClose: () {},
        initialLawnOnly: initialLawnOnly,
      ),
    ),
  );
  await tester.pumpAndSettle();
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

  testWidgets('overview gives all four minigames independent read-only cards', (
    tester,
  ) async {
    final level = _configuredLevel();
    final original = jsonEncode(level.toJson());
    final l10n = lookupAppLocalizations(const Locale('en'));
    await _pumpOverview(tester, level);

    for (final key in _cardKeys) {
      expect(_key(key), findsOneWidget);
    }
    final camel = _key(_cardKeys[0]);
    final cannon = _key(_cardKeys[1]);
    final oak = _key(_cardKeys[2]);
    final statue = _key(_cardKeys[3]);
    expect(
      _within(camel, find.text('${l10n.camelCardTypesUsed}: 5')),
      findsOneWidget,
    );
    // Imported omissions must match the editor's native default, not a newly
    // created template that explicitly enables the tutorial.
    expect(
      _within(
        camel,
        find.text('${l10n.camelShowTutorial}: ${l10n.pluginDisabled}'),
      ),
      findsOneWidget,
    );
    for (final text in [
      '${l10n.cannonMinScore}: 12345',
      '${l10n.cannonBaseZombieKillScore}: 77',
      '${l10n.cannonMinRewardGold}: 12',
      '${l10n.cannonMaxRewardGold}: 345',
    ]) {
      expect(_within(cannon, find.text(text)), findsOneWidget);
    }
    expect(
      _within(oak, find.text('${l10n.oakTrainTotalLife}: 4321')),
      findsOneWidget,
    );
    expect(
      _within(oak, find.text('${l10n.oakTrainArrowScore}: 111')),
      findsOneWidget,
    );
    final firstRound = _key('overviewStatueMazeRound-0');
    final secondRound = _key('overviewStatueMazeRound-1');
    final roundPreview = _key('overviewStatueMazeRoundPreview');
    expect(
      tester.widget(_key('overviewStatueMazeBrowser')),
      isA<OverviewPreviewBrowser>(),
    );
    expect(
      tester.widget(_key('overviewStatueMazeSidebar')),
      isA<OverviewPreviewSidebar>(),
    );
    expect(_within(statue, firstRound), findsOneWidget);
    expect(_within(statue, secondRound), findsOneWidget);
    expect(
      _within(roundPreview, find.text('${l10n.statueMazeTargetNum}: 7')),
      findsOneWidget,
    );
    expect(
      _within(roundPreview, find.text('${l10n.statueMazeTargetNum}: 2')),
      findsNothing,
    );
    expect(_key('overviewStatueMazeRotation-0-0'), findsOneWidget);
    expect(_key('overviewStatueMazeRotation-0-1'), findsOneWidget);
    expect(_key('overviewStatueMazeRotation-1-0'), findsNothing);
    expect(
      tester.getTopLeft(firstRound).dy,
      lessThan(tester.getTopLeft(secondRound).dy),
    );
    await tester.ensureVisible(secondRound);
    await tester.tap(secondRound);
    await tester.pumpAndSettle();
    expect(
      tester
          .widget<OverviewPreviewSidebar>(_key('overviewStatueMazeSidebar'))
          .selectedIndex,
      1,
    );
    expect(
      _within(roundPreview, find.text('${l10n.statueMazeTargetNum}: 2')),
      findsOneWidget,
    );
    expect(_key('overviewStatueMazeRotation-0-0'), findsNothing);
    expect(_key('overviewStatueMazeRotation-1-0'), findsOneWidget);

    final lane = _key('overviewCannonLane-1');
    final browser = _key('overviewCannonLaneBrowser');
    final sidebar = _key('overviewCannonLaneSidebar');
    expect(tester.widget(browser), isA<OverviewPreviewBrowser>());
    expect(tester.widget(sidebar), isA<OverviewPreviewSidebar>());
    expect(_within(browser, find.byType(ChoiceChip)), findsNothing);
    expect(
      tester.widget<CannonLaneCanvas>(_key('overviewCannonLanePreview')).points,
      hasLength(2),
    );
    expect(lane, findsOneWidget);
    await tester.ensureVisible(lane);
    await tester.tap(lane);
    await tester.pumpAndSettle();
    expect(tester.widget<OverviewPreviewSidebar>(sidebar).selectedIndex, 1);
    expect(
      _within(browser, find.text(l10n.overviewPathPointCount(3))),
      findsOneWidget,
    );
    expect(
      tester.widget<CannonLaneCanvas>(_key('overviewCannonLanePreview')).points,
      (level.objects
              .firstWhere(
                (object) => object.objClass == 'CannonMinigameProperties',
              )
              .objData
          as Map)['Lanes'][1]['SplinePoints'],
    );
    expect(jsonEncode(level.toJson()), original);
    expect(tester.takeException(), isNull);
  });

  testWidgets('Chinese statue rotations stay equal height as labels wrap', (
    tester,
  ) async {
    tester.view.devicePixelRatio = 1;
    tester.view.physicalSize = const Size(1400, 1400);
    addTearDown(tester.view.reset);
    final level = _level([
      _module('StatueMazeModuleProperties', {
        'SetInfos': [
          {
            'MatrixSize': 4,
            'TargetNum': 2,
            'DisplayTime': 3,
            'MatrixInfos': [
              {'Type': 'c', 'WaitDuration': 2, 'RotateTime': 1.5},
              {'Type': 'ac', 'WaitDuration': 2, 'RotateTime': 2},
            ],
          },
        ],
      }),
    ]);
    final original = jsonEncode(level.toJson());
    final l10n = lookupAppLocalizations(const Locale('zh'));
    final firstCard = _key('overviewStatueMazeRotation-0-0');
    final secondCard = _key('overviewStatueMazeRotation-0-1');
    final firstLabel = _within(
      firstCard,
      find.text('${l10n.statueMazeRotateTime}: 1.5'),
    );
    final secondLabel = _within(
      secondCard,
      find.text('${l10n.statueMazeRotateTime}: 2'),
    );

    Future<void> pumpCard(double width) async {
      await tester.pumpWidget(
        MaterialApp(
          locale: const Locale('zh'),
          localizationsDelegates: AppLocalizations.localizationsDelegates,
          supportedLocales: AppLocalizations.supportedLocales,
          theme: lightTheme,
          home: Scaffold(
            body: SingleChildScrollView(
              child: Align(
                alignment: Alignment.topLeft,
                child: SizedBox(
                  width: width,
                  child: Builder(
                    builder: (context) => buildStatueMazeOverviewCard(
                      context: context,
                      levelFile: level,
                    ),
                  ),
                ),
              ),
            ),
          ),
        ),
      );
      await tester.pumpAndSettle();
    }

    await pumpCard(1000);
    expect(firstCard, findsOneWidget);
    expect(secondCard, findsOneWidget);
    final firstParagraph = tester.renderObject<RenderParagraph>(firstLabel);
    final secondParagraph = tester.renderObject<RenderParagraph>(secondLabel);
    final firstTextWidth = firstParagraph.getMaxIntrinsicWidth(double.infinity);
    final secondTextWidth = secondParagraph.getMaxIntrinsicWidth(
      double.infinity,
    );
    expect(firstTextWidth, greaterThan(secondTextWidth));
    final firstRect = tester.getRect(firstCard);
    final secondRect = tester.getRect(secondCard);
    expect(firstRect.top, closeTo(secondRect.top, 0.01));
    final stepSpacing = secondRect.left - firstRect.right;
    final stepChrome = secondRect.width - secondParagraph.constraints.maxWidth;
    final browserChrome =
        1000 - tester.getSize(_key('overviewStatueMazeRoundPreview')).width;
    // Choose a width from the real localized font metrics: ': 2' fits on one
    // line while ': 1.5' needs another. Preserve the production card's padding,
    // icon and sidebar widths rather than hardcoding a particular font's size.
    final stepWidth = (firstTextWidth + secondTextWidth) / 2 + stepChrome;
    final wrappingWidth = browserChrome + stepWidth * 2 + stepSpacing;
    final wideWidth = wrappingWidth + (firstTextWidth - secondTextWidth) * 2;

    for (final width in [wrappingWidth, wideWidth, wrappingWidth]) {
      await pumpCard(width);
      final first = tester.getRect(firstCard);
      final second = tester.getRect(secondCard);
      expect(first.top, closeTo(second.top, 0.01));
      expect(first.bottom, closeTo(second.bottom, 0.01));
      expect(first.width, closeTo(second.width, 0.01));
      expect(first.right, lessThan(second.left));
      final firstText = tester.getSize(firstLabel);
      final secondText = tester.getSize(secondLabel);
      if (width == wrappingWidth) {
        expect(firstText.height, greaterThan(secondText.height));
      } else {
        expect(firstText.height, closeTo(secondText.height, 0.01));
      }
      expect(tester.takeException(), isNull);
    }
    expect(jsonEncode(level.toJson()), original);
  });

  testWidgets('statue playback and round browsing do not write level data', (
    tester,
  ) async {
    final level = _level([
      _module('StatueMazeModuleProperties', {
        'SetInfos': [
          {
            'MatrixSize': 3,
            'DisplayTime': 0.4,
            'TargetNum': 2,
            'MatrixInfos': [
              {'Type': 'c', 'WaitDuration': 0.8, 'RotateTime': 0.6},
            ],
          },
          {
            'MatrixSize': 2,
            'DisplayTime': 0.1,
            'TargetNum': 1,
            'MatrixInfos': [
              {'Type': 'ac', 'WaitDuration': 0.4, 'RotateTime': 0.2},
            ],
          },
        ],
        'FutureSetting': {'preserve': true},
      }),
    ]);
    final original = jsonEncode(level.toJson());
    final l10n = lookupAppLocalizations(const Locale('en'));
    await _pumpOverview(tester, level);
    final play = _key('overviewStatueMazePlay');
    final pause = _key('overviewStatueMazePause');
    final replay = _key('overviewStatueMazeReplay');
    await tester.ensureVisible(play);
    await tester.tap(play);
    await tester.pump();
    await tester.pump(const Duration(milliseconds: 100));
    await tester.tap(pause);
    await tester.pump();
    await tester.pump(const Duration(seconds: 1));
    expect(jsonEncode(level.toJson()), original);

    await tester.tap(replay);
    await tester.pump();
    await tester.pump(const Duration(milliseconds: 100));
    final secondRound = _key('overviewStatueMazeRound-1');
    await tester.ensureVisible(secondRound);
    await tester.tap(secondRound);
    await tester.pumpAndSettle();
    expect(
      _within(
        _key('overviewStatueMazeRoundPreview'),
        find.text('${l10n.statueMazeTargetNum}: 1'),
      ),
      findsOneWidget,
    );
    expect(tester.widget<IconButton>(pause).onPressed, isNull);
    expect(jsonEncode(level.toJson()), original);
    expect(tester.takeException(), isNull);
  });

  testWidgets('absent minigames do not leave empty overview cards', (
    tester,
  ) async {
    await _pumpOverview(tester, _level([]));
    for (final key in _cardKeys) {
      expect(_key(key), findsNothing);
    }
    expect(tester.takeException(), isNull);
  });

  testWidgets('cannon and placed objects use the same overview browser', (
    tester,
  ) async {
    final level = _level([
      _module('CannonMinigameProperties', {
        'Lanes': [
          {
            'SplinePoints': [
              {'x': 800, 'y': 222},
              {'x': 200, 'y': 222},
            ],
          },
        ],
      }),
      _module('PiratePlankProperties', {
        'PlankRows': [2],
      }),
      _module('RailcartProperties', {
        'Rails': [
          {'Column': 2, 'RowStart': 1, 'RowEnd': 3},
        ],
        'Railcarts': [
          {'Column': 2, 'Row': 2},
        ],
      }),
    ]);
    final original = jsonEncode(level.toJson());
    await _pumpOverview(tester, level);

    for (final prefix in ['overviewCannonLane', 'overviewPrePlaced']) {
      final browser = _key('${prefix}Browser');
      final sidebar = _key('${prefix}Sidebar');
      expect(tester.widget(browser), isA<OverviewPreviewBrowser>());
      expect(tester.widget(sidebar), isA<OverviewPreviewSidebar>());
      expect(_within(browser, sidebar), findsOneWidget);
      expect(_within(browser, find.byType(ChoiceChip)), findsNothing);
    }
    expect(jsonEncode(level.toJson()), original);
    expect(tester.takeException(), isNull);
  });

  testWidgets('the initial-lawn-only preview keeps minigame cards out', (
    tester,
  ) async {
    final level = _configuredLevel();
    final original = jsonEncode(level.toJson());
    await _pumpOverview(tester, level, initialLawnOnly: true);
    for (final key in _cardKeys) {
      expect(_key(key), findsNothing);
    }
    expect(jsonEncode(level.toJson()), original);
    expect(tester.takeException(), isNull);
  });

  testWidgets('a deep sea cannon overview includes an enabled sixth row', (
    tester,
  ) async {
    final level = _level([
      _module('CannonMinigameProperties', {
        'RowHasCannon': [0, 0, 0, 0, 0, 1],
        'Lanes': [],
        'ComboBrackets': [],
      }),
    ]);
    (level.objects.first.objData as Map)['StageModule'] =
        'RTID(DeepseaStage@CurrentLevel)';
    level.objects.add(
      PvzObject(
        aliases: const ['DeepseaStage'],
        objClass: 'DeepseaStageProperties',
        objData: {},
      ),
    );
    final original = jsonEncode(level.toJson());
    final l10n = lookupAppLocalizations(const Locale('en'));
    await _pumpOverview(tester, level);
    final row = _key('overviewCannonRow-5');
    expect(row, findsOneWidget);
    expect(_within(row, find.text(l10n.rowN(6))), findsOneWidget);
    expect(_key('overviewCannonRow-0'), findsNothing);
    expect(jsonEncode(level.toJson()), original);
    expect(tester.takeException(), isNull);
  });

  for (final tutorial in [
    (
      objClass: 'PirateCannonTutorialProperties',
      card: 'overviewCannonMinigameCard',
      indicator: 'overviewCannonTutorial',
    ),
    (
      objClass: 'OakTrainIntroProperties',
      card: 'overviewOakTrainCard',
      indicator: 'overviewOakTrainTutorial',
    ),
  ]) {
    testWidgets('${tutorial.objClass} is visible without its main module', (
      tester,
    ) async {
      final level = _level([_module(tutorial.objClass, {})]);
      final original = jsonEncode(level.toJson());
      await _pumpOverview(tester, level);
      expect(_key(tutorial.card), findsOneWidget);
      expect(
        _within(_key(tutorial.card), _key(tutorial.indicator)),
        findsOneWidget,
      );
      if (tutorial.objClass == 'PirateCannonTutorialProperties') {
        final l10n = lookupAppLocalizations(const Locale('en'));
        expect(
          _within(
            _key(tutorial.card),
            find.text('${l10n.cannonShowTutorial}: ${l10n.pluginDisabled}'),
          ),
          findsOneWidget,
        );
        expect(_key('overviewCannonMinScore'), findsNothing);
      }
      expect(jsonEncode(level.toJson()), original);
      expect(tester.takeException(), isNull);
    });
  }

  testWidgets('empty imported collections are not replaced with example data', (
    tester,
  ) async {
    final level = _level([
      _module('CamelMinigameProperties', {}),
      _module('CannonMinigameProperties', {
        'Lanes': [],
        'ComboBrackets': [],
        'RowHasCannon': [],
      }),
      _module('StatueMazeModuleProperties', {'SetInfos': []}),
    ]);
    final original = jsonEncode(level.toJson());
    final l10n = lookupAppLocalizations(const Locale('en'));
    await _pumpOverview(tester, level);

    expect(
      _within(_key(_cardKeys[0]), find.text('${l10n.camelCardTypesUsed}: 4')),
      findsOneWidget,
    );
    expect(_key('overviewCannonLane-0'), findsNothing);
    expect(_key('overviewStatueMazeRound-0'), findsNothing);
    expect(
      _within(_key(_cardKeys[3]), find.text('${l10n.statueMazeSets}: 0')),
      findsOneWidget,
    );
    expect(jsonEncode(level.toJson()), original);
    expect(tester.takeException(), isNull);
  });

  testWidgets('malformed optional collections do not break the overview', (
    tester,
  ) async {
    final level = _level([
      _module('CamelMinigameProperties', {'CardTypesUsed': 'unknown'}),
      _module('CannonMinigameProperties', {
        'Lanes': [
          null,
          'bad lane',
          {'SplinePoints': 'bad points'},
        ],
        'ComboBrackets': [null, 'bad bracket'],
        'RowHasCannon': 'bad row flags',
      }),
      _module('OakTrainProperties', {'InitArrowsNum': 'bad arrows'}),
      _module('StatueMazeModuleProperties', {
        'SetInfos': [null, 'bad round'],
      }),
    ]);
    final original = jsonEncode(level.toJson());
    await _pumpOverview(tester, level);
    for (final key in _cardKeys) {
      expect(_key(key), findsOneWidget);
    }
    expect(jsonEncode(level.toJson()), original);
    expect(tester.takeException(), isNull);
  });

  for (final brightness in Brightness.values) {
    testWidgets('Russian cards fit 320px at 2x text in $brightness', (
      tester,
    ) async {
      final level = _configuredLevel();
      final original = jsonEncode(level.toJson());
      await _pumpOverview(
        tester,
        level,
        locale: const Locale('ru'),
        size: const Size(320, 760),
        textScale: 2,
        brightness: brightness,
      );
      final dialog = tester.getRect(find.byType(Dialog));
      for (final key in _cardKeys) {
        final card = _key(key);
        expect(card, findsOneWidget);
        await tester.ensureVisible(card);
        await tester.pumpAndSettle();
        final rect = tester.getRect(card);
        expect(rect.left, greaterThanOrEqualTo(dialog.left));
        expect(rect.right, lessThanOrEqualTo(dialog.right));
        expect(tester.takeException(), isNull, reason: key);
      }
      final scroll = tester
          .widget<Scrollbar>(_key('levelOverviewScrollbar'))
          .controller!;
      scroll.jumpTo(scroll.position.maxScrollExtent);
      await tester.pumpAndSettle();
      expect(jsonEncode(level.toJson()), original);
      expect(tester.takeException(), isNull);
    });
  }
}
