import 'dart:convert';

import 'package:c_editor/bundled_plugins/preview_img_cplugin/lib/src/preview/preview_module_info.dart';
import 'package:c_editor/data/level_parser.dart';
import 'package:c_editor/data/music_suffix_catalog.dart';
import 'package:c_editor/data/narrative_catalog.dart';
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
import 'package:c_editor/screens/level_overview/level_overview_widgets.dart';
import 'package:c_editor/widgets/asset_image.dart';
import 'package:c_editor/widgets/lawn_grid.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';

const _topTabsKey = ValueKey('prePlacedTabScrollbar');
const _plantTabsKey = ValueKey('plantTypeTabScrollbar');

PvzObject _module(String objClass, Map<String, dynamic> data) =>
    PvzObject(aliases: [objClass], objClass: objClass, objData: data);

List<PvzObject> _placements({
  bool regular = false,
  bool frozen = false,
  bool legacyFrozen = false,
  bool zombies = false,
  bool items = false,
  bool outsideLawn = false,
}) => [
  _module(
    'InitialPlantEntryProperties',
    InitialPlantEntryData(
      plants: [
        if (regular)
          InitialPlantData(
            plantTypes: ['peashooter'],
            gridX: outsideLawn ? 99 : 0,
            gridY: 0,
          ),
      ],
    ).toJson(),
  ),
  _module(
    'InitialPlantProperties',
    InitialPlantPropertiesData(
      placements: [
        if (frozen)
          InitialPlantPlacementData(
            typeName: 'wallnut',
            gridX: outsideLawn ? -1 : 1,
            gridY: 1,
          ),
      ],
    ).toJson(),
  ),
  _module('FrozenPlantPlacement', {
    'InitialPlantPlacements': [
      if (legacyFrozen)
        {'PlantType': 'sunflower', 'GridX': 2, 'GridY': outsideLawn ? 99 : 1},
    ],
  }),
  _module(
    'InitialZombieProperties',
    InitialZombieEntryData(
      placements: [
        if (zombies)
          InitialZombieData(
            typeName: 'tutorial',
            gridX: outsideLawn ? 99 : 3,
            gridY: 2,
          ),
      ],
    ).toJson(),
  ),
  _module(
    'InitialGridItemProperties',
    InitialGridItemEntryData(
      placements: [
        if (items)
          InitialGridItemData(
            typeName: 'gravestone_egypt',
            gridX: 4,
            gridY: outsideLawn ? 99 : 3,
          ),
      ],
    ).toJson(),
  ),
];

PvzLevelFile _level(List<PvzObject> modules, {String stage = 'EgyptStage'}) =>
    PvzLevelFile(
      objects: [
        _module(
          'LevelDefinition',
          LevelDefinitionData(
            stageModule: 'RTID($stage@LevelModules)',
            modules: [
              for (final module in modules)
                'RTID(${module.aliases!.first}@CurrentLevel)',
            ],
          ).toJson(),
        ),
        ...modules,
      ],
    );

Future<void> _pumpOverview(
  WidgetTester tester,
  PvzLevelFile level, {
  bool initialLawnOnly = false,
}) async {
  tester.view.devicePixelRatio = 1;
  tester.view.physicalSize = const Size(1200, 1600);
  addTearDown(tester.view.reset);
  final overview = LevelOverviewDialog(
    levelFile: level,
    parsed: LevelParser.parseLevel(level),
    fileName: 'empty-grid-regression.json',
    onClose: () {},
    initialLawnOnly: initialLawnOnly,
  );
  await tester.pumpWidget(
    MaterialApp(
      locale: const Locale('en'),
      localizationsDelegates: AppLocalizations.localizationsDelegates,
      supportedLocales: AppLocalizations.supportedLocales,
      home: initialLawnOnly
          ? Scaffold(
              body: Center(child: SizedBox(width: 500, child: overview)),
            )
          : overview,
    ),
  );
  await tester.pumpAndSettle();
}

Finder _topTab(String label) =>
    find.descendant(of: find.byKey(_topTabsKey), matching: find.text(label));

Finder _plantTab(String label) =>
    find.descendant(of: find.byKey(_plantTabsKey), matching: find.text(label));

Set<String> _gridResources(WidgetTester tester) {
  final grid = find.byType(LawnGrid);
  expect(grid, findsOneWidget);
  return {
    for (final icon in tester.widgetList<UniversalIcon>(
      find.descendant(of: grid, matching: find.byType(UniversalIcon)),
    ))
      icon.id,
    for (final icon in tester.widgetList<GridItemIcon>(
      find.descendant(of: grid, matching: find.byType(GridItemIcon)),
    ))
      icon.id,
  };
}

(int, int) _cellOf(WidgetTester tester, Finder content) {
  final grid = tester.widget<LawnGrid>(find.byType(LawnGrid));
  final viewport = tester.getRect(
    find.descendant(of: find.byType(LawnGrid), matching: find.byType(GridView)),
  );
  final cellWidth = viewport.width / grid.cols;
  final cellHeight = cellWidth / grid.style.cellAspectRatio;
  final center = tester.getCenter(content);
  final col = ((center.dx - viewport.left) / cellWidth).floor();
  final row = ((center.dy - viewport.top) / cellHeight).floor();
  expect(center.dx, closeTo(viewport.left + (col + 0.5) * cellWidth, 1));
  expect(center.dy, closeTo(viewport.top + (row + 0.5) * cellHeight, 1));
  return (col, row);
}

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();
  final l10n = lookupAppLocalizations(const Locale('en'));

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
      MusicSuffixCatalog.init(),
      NarrativeCatalog.load(const Locale('en')),
    ]);
  });

  for (final emptyModules in [false, true]) {
    testWidgets(
      '${emptyModules ? 'empty placement and terrain modules' : 'no placement modules'} '
      'do not create a blank preset-layout card',
      (tester) async {
        final level = _level([
          if (emptyModules) ...[
            ..._placements(),
            _module('SpeedUpTileModuleProperties', {'Roads': []}),
            _module('RailcartProperties', {'Rails': [], 'Railcarts': []}),
          ],
        ]);
        final original = jsonEncode(level.toJson());
        await _pumpOverview(tester, level);

        expect(find.text(l10n.previewPrePlaced), findsNothing);
        expect(find.byType(LawnGrid), findsNothing);
        expect(find.byKey(_topTabsKey), findsNothing);
        expect(find.byKey(_plantTabsKey), findsNothing);
        expect(jsonEncode(level.toJson()), original);
        expect(tester.takeException(), isNull);
      },
    );
  }

  testWidgets('out-of-lawn entries do not create a renderable category', (
    tester,
  ) async {
    final level = _level(
      _placements(
        regular: true,
        frozen: true,
        legacyFrozen: true,
        zombies: true,
        items: true,
        outsideLawn: true,
      ),
    );
    final original = jsonEncode(level.toJson());
    await _pumpOverview(tester, level);

    expect(find.text(l10n.previewPrePlaced), findsNothing);
    expect(find.byType(LawnGrid), findsNothing);
    expect(jsonEncode(level.toJson()), original);
    expect(tester.takeException(), isNull);
  });

  testWidgets(
    'empty tide, fog and inverted roof ranges do not create a layout',
    (tester) async {
      final level = _level([
        _module('TideProperties', {'StartingWaveLocation': 0}),
        _module(
          'WarMistProperties',
          WarMistPropertiesData(initMistPosX: 2, normValX: 0).toJson(),
        ),
        _module('RoofProperties', {
          'FlowerPotStartColumn': 6,
          'FlowerPotEndColumn': 2,
        }),
      ]);
      final original = jsonEncode(level.toJson());
      await _pumpOverview(tester, level);

      expect(find.text(l10n.previewPrePlaced), findsNothing);
      expect(find.byType(LawnGrid), findsNothing);
      expect(find.byKey(_topTabsKey), findsNothing);
      expect(jsonEncode(level.toJson()), original);
      expect(tester.takeException(), isNull);
    },
  );

  testWidgets(
    'a single drop-ship group paints its range and shows parameters',
    (tester) async {
      final level = _level([
        _module(
          'DropShipProperties',
          DropShipPropertiesData(
            appearWaves: [
              DropShipAppearWaveData(
                wave: 4,
                imp: 4,
                impLv: 3,
                rowRange: MinMaxRange(min: 1, max: 2),
                colRange: MinMaxRange(min: 3, max: 5),
              ),
            ],
          ).toJson(),
        ),
      ]);
      final original = jsonEncode(level.toJson());
      await _pumpOverview(tester, level);

      expect(find.text(l10n.previewPrePlaced), findsOneWidget);
      final orangeCells = find.descendant(
        of: find.byType(LawnGrid),
        matching: find.byWidgetPredicate(
          (widget) =>
              widget is Container &&
              widget.color == Colors.orange.withValues(alpha: 0.5),
        ),
      );
      expect(orangeCells, findsNWidgets(6));
      expect(
        {
          for (var index = 0; index < 6; index++)
            _cellOf(tester, orangeCells.at(index)),
        },
        {
          for (final row in [1, 2])
            for (final col in [3, 4, 5]) (col, row),
        },
      );
      for (final label in ['${l10n.impLv}: 3', '+${l10n.impsCount(4)}']) {
        final parameter = find.text(label);
        expect(parameter, findsOneWidget);
        await tester.ensureVisible(parameter);
        await tester.pumpAndSettle();
        final bounds = tester.getRect(parameter);
        expect(bounds.top, greaterThanOrEqualTo(0));
        expect(bounds.bottom, lessThanOrEqualTo(1600));
      }
      expect(jsonEncode(level.toJson()), original);
      expect(tester.takeException(), isNull);
    },
  );

  testWidgets('only the renderable manhole group remains selected', (
    tester,
  ) async {
    final level = _level([
      _module(
        'ManholePipelineModuleProperties',
        ManholePipelineModuleData(
          pipelineList: [
            PipelineData(startX: 99, startY: 99, endX: 100, endY: 100),
            PipelineData(startX: 1, startY: 1, endX: 4, endY: 3),
          ],
        ).toJson(),
      ),
    ]);
    final original = jsonEncode(level.toJson());
    await _pumpOverview(tester, level);

    expect(find.text(l10n.previewPrePlaced), findsOneWidget);
    final groupSelector = find.byKey(
      const ValueKey('gridSubCategoryScrollbar'),
    );
    expect(groupSelector, findsOneWidget);
    expect(
      find.descendant(of: groupSelector, matching: find.byType(Text)),
      findsOneWidget,
    );
    expect(
      find.descendant(of: groupSelector, matching: find.text(l10n.pipeN(1))),
      findsNothing,
    );
    for (final (path, col, row) in [
      ('assets/images/griditems/steam_down.webp', 1, 1),
      ('assets/images/griditems/steam_up.webp', 4, 3),
    ]) {
      final marker = find.descendant(
        of: find.byType(LawnGrid),
        matching: find.byWidgetPredicate(
          (widget) => widget is AssetImageWidget && widget.assetPath == path,
        ),
      );
      expect(marker, findsOneWidget);
      expect(_cellOf(tester, marker), (col, row));
    }
    expect(
      find.text(l10n.manholePipelineStartEndFormat(1, 1, 4, 3)),
      findsOneWidget,
    );
    expect(
      find.text(l10n.manholePipelineStartEndFormat(99, 99, 100, 100)),
      findsNothing,
    );
    expect(jsonEncode(level.toJson()), original);
    expect(tester.takeException(), isNull);
  });

  testWidgets('regular-only plants have no empty frozen selector', (
    tester,
  ) async {
    final level = _level(_placements(regular: true));
    final original = jsonEncode(level.toJson());
    await _pumpOverview(tester, level);

    expect(find.text(l10n.previewPrePlaced), findsOneWidget);
    expect(find.byKey(_plantTabsKey), findsNothing);
    expect(find.text(l10n.previewFrozenPlants), findsNothing);
    expect(_topTab(l10n.previewTabZombies), findsNothing);
    expect(_topTab(l10n.previewTabGridItems), findsNothing);
    expect(_gridResources(tester), {'peashooter'});
    expect(jsonEncode(level.toJson()), original);
    expect(tester.takeException(), isNull);
  });

  for (final legacy in [false, true]) {
    testWidgets(
      '${legacy ? 'legacy' : 'current'} frozen-only plants are visible immediately',
      (tester) async {
        final level = _level(
          _placements(frozen: !legacy, legacyFrozen: legacy),
        );
        final original = jsonEncode(level.toJson());
        await _pumpOverview(tester, level);

        expect(find.byKey(_plantTabsKey), findsNothing);
        expect(find.text(l10n.previewRegularPlants), findsNothing);
        final heading = find.text(l10n.previewFrozenPlants);
        expect(heading, findsOneWidget);
        expect(
          find.ancestor(of: heading, matching: find.byType(InkWell)),
          findsNothing,
        );
        expect(_topTab(l10n.previewTabZombies), findsNothing);
        expect(_topTab(l10n.previewTabGridItems), findsNothing);
        expect(_gridResources(tester), {legacy ? 'sunflower' : 'wallnut'});
        expect(jsonEncode(level.toJson()), original);
        expect(tester.takeException(), isNull);
      },
    );
  }

  for (final zombies in [true, false]) {
    testWidgets(
      '${zombies ? 'zombie' : 'grid-item'} placement hides the other empty categories',
      (tester) async {
        final level = _level(_placements(zombies: zombies, items: !zombies));
        final original = jsonEncode(level.toJson());
        await _pumpOverview(tester, level);

        expect(find.text(l10n.previewPrePlaced), findsOneWidget);
        expect(_topTab(l10n.previewTabPlants), findsNothing);
        expect(
          _topTab(zombies ? l10n.previewTabGridItems : l10n.previewTabZombies),
          findsNothing,
        );
        expect(find.byKey(_plantTabsKey), findsNothing);
        expect(_gridResources(tester), {
          zombies ? 'tutorial' : 'gravestone_egypt',
        });
        expect(jsonEncode(level.toJson()), original);
        expect(tester.takeException(), isNull);
      },
    );
  }

  testWidgets(
    'populated categories and both plant subtypes remain selectable',
    (tester) async {
      final level = _level(
        _placements(
          regular: true,
          frozen: true,
          legacyFrozen: true,
          zombies: true,
          items: true,
        ),
      );
      final original = jsonEncode(level.toJson());
      await _pumpOverview(tester, level);
      for (final label in [
        l10n.previewTabPlants,
        l10n.previewTabZombies,
        l10n.previewTabGridItems,
      ]) {
        expect(_topTab(label), findsOneWidget);
      }
      expect(_plantTab(l10n.previewRegularPlants), findsOneWidget);
      expect(_plantTab(l10n.previewFrozenPlants), findsOneWidget);
      expect(_gridResources(tester), {'peashooter'});

      Future<void> select(Finder tab) async {
        await tester.ensureVisible(tab);
        await tester.tap(tab);
        await tester.pumpAndSettle();
      }

      await select(_plantTab(l10n.previewFrozenPlants));
      expect(_gridResources(tester), {'wallnut', 'sunflower'});
      await select(_topTab(l10n.previewTabZombies));
      expect(_gridResources(tester), {'tutorial'});
      await select(_topTab(l10n.previewTabGridItems));
      expect(_gridResources(tester), {'gravestone_egypt'});
      await select(_topTab(l10n.previewTabPlants));
      await select(_plantTab(l10n.previewRegularPlants));
      expect(_gridResources(tester), {'peashooter'});
      expect(jsonEncode(level.toJson()), original);
      expect(tester.takeException(), isNull);
    },
  );

  for (final (stage, rows, cols) in [
    ('EgyptStage', 5, 9),
    ('DeepseaStage', 6, 10),
  ]) {
    testWidgets(
      'explicit initial-lawn export retains a blank $rows x $cols canvas',
      (tester) async {
        final level = _level([], stage: stage);
        final original = jsonEncode(level.toJson());
        // A blank level does not acquire the conditional combined-layout option.
        expect(
          previewPresentModuleObjClasses(level),
          isNot(contains(previewInitialLawnOverviewOption)),
        );
        final payload = previewModuleInfoBuild(
          levelFile: level,
          objClass: previewInitialLawnOverviewOption,
          t: (_, fallback, [args]) => fallback,
        );
        expect(payload.isLawnGrid, isTrue);
        expect(payload.initialLawnJson, original);
        expect((payload.lawnRows, payload.lawnCols), (rows, cols));
        await _pumpOverview(tester, level, initialLawnOnly: true);

        final grid = tester.widget<LawnGrid>(find.byType(LawnGrid));
        expect((grid.rows, grid.cols), (rows, cols));
        expect(tester.getSize(find.byType(LawnGrid)).height, greaterThan(0));
        expect(_gridResources(tester), isEmpty);
        expect(find.text(l10n.previewPrePlaced), findsNothing);
        expect(find.byKey(_topTabsKey), findsNothing);
        expect(
          tester
              .widget<IgnorePointer>(
                find
                    .ancestor(
                      of: find.byType(LawnGrid),
                      matching: find.byType(IgnorePointer),
                    )
                    .first,
              )
              .ignoring,
          isTrue,
        );
        expect(jsonEncode(level.toJson()), original);
        expect(tester.takeException(), isNull);
      },
    );
  }
}
