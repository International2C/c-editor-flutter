import 'dart:convert';
import 'dart:ui' as ui;

import 'package:c_editor/data/ice_road_tile_data.dart';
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
import 'package:c_editor/screens/common/level_preview_grid_helpers.dart';
import 'package:c_editor/screens/level_overview/level_overview_dialog.dart';
import 'package:c_editor/widgets/asset_image.dart';
import 'package:c_editor/widgets/ice_road_tile_preview.dart';
import 'package:c_editor/widgets/lawn_grid.dart';
import 'package:flutter/material.dart';
import 'package:flutter/rendering.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';

PvzObject _module(String objClass, Map<String, dynamic> data) =>
    PvzObject(aliases: [objClass], objClass: objClass, objData: data);

PvzObject _iceRoad() => _module(IceRoadTileData.objClass, {
  'Tiles': [
    {'mX': 0, 'mY': 0},
    {'mX': 8, 'mY': 4},
    {'mX': 99, 'mY': 99},
  ],
  'Platforms': [
    {'mX': 0, 'mY': 0},
    {'mX': 3, 'mY': 1},
  ],
  'BlizzardTimes': [7, 2, 7],
  'ImportedMetadata': {'retained': true},
});

Widget _app(Widget child, {Brightness brightness = Brightness.light}) =>
    MaterialApp(
      theme: ThemeData(brightness: brightness),
      locale: const Locale('en'),
      supportedLocales: AppLocalizations.supportedLocales,
      localizationsDelegates: AppLocalizations.localizationsDelegates,
      home: child,
    );

Finder _tile(String kind, int col, int row) =>
    find.byKey(ValueKey('iceRoadPreview_$kind:$col:$row'));

void _expectCell(WidgetTester tester, Finder content, int col, int row) {
  expect(content, findsOneWidget);
  final lawn = tester.widget<LawnGrid>(find.byType(LawnGrid));
  final gridRect = tester.getRect(
    find.descendant(of: find.byType(LawnGrid), matching: find.byType(GridView)),
  );
  final center = tester.getCenter(content);
  final width = gridRect.width / lawn.cols;
  final height = width / lawn.style.cellAspectRatio;
  expect(center.dx, closeTo(gridRect.left + (col + 0.5) * width, 1));
  expect(center.dy, closeTo(gridRect.top + (row + 0.5) * height, 1));
}

void _expectAsset(
  WidgetTester tester,
  Finder tile,
  String path, {
  BoxFit fit = BoxFit.contain,
}) {
  final asset = tester.widget<AssetImageWidget>(
    find.descendant(of: tile, matching: find.byType(AssetImageWidget)),
  );
  expect(asset.assetPath, path);
  expect(asset.fit, fit);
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

  for (final size in [36.0, 96.0]) {
    testWidgets('ice artwork joins side and bottom edges in a $size cell', (
      tester,
    ) async {
      const boundaryKey = ValueKey('iceRoadRaster');
      await tester.pumpWidget(
        _app(
          Center(
            child: SizedBox.square(
              dimension: size,
              child: const RepaintBoundary(
                key: boundaryKey,
                child: IceRoadTilePreview(kind: IceRoadTileKind.trail),
              ),
            ),
          ),
        ),
      );
      await tester.runAsync(() async {
        await precacheImage(
          AssetImage(IceRoadTileKind.trail.assetPath),
          tester.element(find.byKey(boundaryKey)),
        );
      });
      await tester.pumpAndSettle();

      final boundary = tester.renderObject<RenderRepaintBoundary>(
        find.byKey(boundaryKey),
      );
      final pixels = await tester.runAsync(() async {
        final image = await boundary.toImage(pixelRatio: 1);
        try {
          return await image.toByteData(format: ui.ImageByteFormat.rawRgba);
        } finally {
          image.dispose();
        }
      });
      expect(pixels, isNotNull);
      final edge = size.toInt() - 1;
      int alpha(int x, int y) =>
          pixels!.getUint8((y * size.toInt() + x) * 4 + 3);

      // The original top contour remains above a strip that reaches all three
      // joining edges. Test actual pixels so transparent source margins cannot
      // pass merely because an image widget fills the cell's layout bounds.
      expect(alpha(edge ~/ 2, 0), 0);
      for (var x = 0; x <= edge; x++) {
        expect(alpha(x, edge), greaterThan(100), reason: 'bottom pixel $x');
      }
      for (var y = (size * 0.3).ceil(); y <= edge; y++) {
        expect(alpha(0, y), greaterThan(100), reason: 'left pixel $y');
        expect(alpha(edge, y), greaterThan(100), reason: 'right pixel $y');
      }
      expect(tester.takeException(), isNull);
    });
  }

  test('preview reads zero-based ice tiles without changing imported data', () {
    final level = PvzLevelFile(objects: [_iceRoad()]);
    final original = jsonEncode(level.toJson());
    final data = readIceRoadTileData(level)!;

    expect(levelHasPrePlacedGridPreview(level), isTrue);
    expect(levelHasInitialTerrain(level), isTrue);
    expect(initialLawnOverviewKinds(level), {
      GridPreviewModuleKind.iceRoadTile,
    });
    expect(data.hasTile(IceRoadTileKind.platform, 0, 0), isTrue);
    expect(data.hasTile(IceRoadTileKind.trail, 8, 4), isTrue);
    expect(data.blizzardTimes, [7, 2, 7]);
    expect(jsonEncode(level.toJson()), original);
    expect(readIceRoadTileData(PvzLevelFile(objects: [])), isNull);
    expect(
      readIceRoadTileData(
        PvzLevelFile(
          objects: [
            PvzObject(objClass: IceRoadTileData.objClass, objData: null),
          ],
        ),
      ),
      isNull,
    );
  });

  testWidgets('ice-road category follows Gulliver and joins initial overview', (
    tester,
  ) async {
    final level = PvzLevelFile(
      objects: [
        _iceRoad(),
        _module('InitialGridItemGulliverTunnelProperties', {
          'TunnelPlacements': [],
        }),
      ],
    );
    late List<GridPreviewCategoryOption> categories;
    late String title;
    await tester.pumpWidget(
      _app(
        Builder(
          builder: (context) {
            final l10n = AppLocalizations.of(context)!;
            categories = collectGridPreviewCategories(context, level, l10n);
            title = l10n.moduleTitle_IceRoadTileModuleProperties;
            return const SizedBox.shrink();
          },
        ),
      ),
    );
    expect(categories.map((category) => category.kind), [
      GridPreviewModuleKind.initialLawnOverview,
      GridPreviewModuleKind.gulliverTunnel,
      GridPreviewModuleKind.iceRoadTile,
    ]);
    expect(categories.last.label, title);
    expect(tester.takeException(), isNull);
  });

  for (final brightness in Brightness.values) {
    for (final combined in [false, true]) {
      testWidgets(
        '${brightness.name} ${combined ? 'combined' : 'dedicated'} preview '
        'renders zero-based ice cells with platform precedence',
        (tester) async {
          tester.view.devicePixelRatio = 1;
          tester.view.physicalSize = const Size(1200, 1600);
          addTearDown(tester.view.resetDevicePixelRatio);
          addTearDown(tester.view.resetPhysicalSize);
          final level = PvzLevelFile(
            objects: [
              _module('LevelDefinition', LevelDefinitionData().toJson()),
              _iceRoad(),
              if (combined)
                _module('SpeedUpTileModuleProperties', {'Roads': []}),
            ],
          );
          final original = jsonEncode(level.toJson());
          await tester.pumpWidget(
            _app(
              LevelOverviewDialog(
                levelFile: level,
                parsed: LevelParser.parseLevel(level),
                fileName: 'ice_road.json',
                onClose: () {},
                initialLawnOnly: combined,
              ),
              brightness: brightness,
            ),
          );
          await tester.pumpAndSettle();

          _expectCell(tester, _tile('platform', 0, 0), 0, 0);
          _expectCell(tester, _tile('platform', 3, 1), 3, 1);
          _expectCell(tester, _tile('trail', 8, 4), 8, 4);
          for (final cell in [(0, 0), (3, 1)]) {
            _expectAsset(
              tester,
              _tile('platform', cell.$1, cell.$2),
              'assets/images/griditems/planted_platform.webp',
            );
          }
          _expectAsset(
            tester,
            _tile('trail', 8, 4),
            'assets/images/tunnels/IceRoad.webp',
            fit: BoxFit.fill,
          );
          expect(
            tester
                .widget<IceRoadTilePreview>(
                  find.descendant(
                    of: _tile('trail', 8, 4),
                    matching: find.byType(IceRoadTilePreview),
                  ),
                )
                .kind,
            IceRoadTileKind.trail,
          );
          expect(_tile('trail', 0, 0), findsNothing);
          expect(_tile('trail', 99, 99), findsNothing);
          final l10n = AppLocalizations.of(
            tester.element(find.byType(LawnGrid)),
          )!;
          expect(find.byTooltip(l10n.iceRoadPlatformsLabel), findsNWidgets(2));
          expect(find.byTooltip(l10n.iceRoadTrailsLabel), findsOneWidget);
          if (combined) {
            expect(
              find.byKey(const ValueKey('initialTerrainLayer_iceRoadTile:0:0')),
              findsOneWidget,
            );
          }
          expect(jsonEncode(level.toJson()), original);
          expect(tester.takeException(), isNull);
        },
      );
    }
  }
}
