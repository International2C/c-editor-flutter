import 'dart:convert';

import 'package:c_editor/bundled_plugins/preview_img_cplugin/lib/src/preview/preview_module_info.dart';
import 'package:c_editor/bundled_plugins/preview_img_cplugin/lib/src/preview/preview_sticker_catalog.dart';
import 'package:c_editor/data/grid_item_discovery.dart';
import 'package:c_editor/data/level_parser.dart';
import 'package:c_editor/data/pvz_models.dart';
import 'package:c_editor/data/repository/grid_item_repository.dart';
import 'package:c_editor/l10n/app_localizations.dart';
import 'package:c_editor/l10n/resource_names.dart';
import 'package:c_editor/screens/editor/modules/initial_grid_item_entry_screen.dart';
import 'package:c_editor/screens/level_overview/level_overview_widgets.dart'
    as overview;
import 'package:c_editor/widgets/asset_image.dart';
import 'package:c_editor/widgets/custom_stage_editor_widgets.dart';
import 'package:c_editor/widgets/editor_components.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';

const _native = 'gravestone_tutorial';
const _legacy = 'gravestone_egypt_memo';
const _modernAsset = 'assets/images/griditems/gravestone_tutorial.webp';

PvzLevelFile _level(String typeName, {bool customType = false}) => PvzLevelFile(
  objects: [
    PvzObject(
      aliases: ['LevelDefinition'],
      objClass: 'LevelDefinition',
      objData: LevelDefinitionData().toJson(),
    ),
    if (customType)
      PvzObject(
        aliases: ['RenamedGravestone'],
        objClass: 'GridItemType',
        objData: {
          'TypeName': typeName,
          'GridItemClass': 'GridItemGravestone',
          'Properties': 'RTID(MyGravestoneProperties@CurrentLevel)',
        },
      ),
    if (typeName != _native)
      PvzObject(
        aliases: [
          customType
              ? 'MyGravestoneProperties'
              : 'GridItemGravestoneDefaultMemo',
        ],
        objClass: 'GridItemGravestonePropertySheet',
        objData: {
          'Hitpoints': 1234,
          'PopAnim': 'POPANIM_GRAVESTONES_TUTORIAL_GRAVESTONE',
          'UnrecognizedCustomField': {'Preserve': true},
        },
      ),
    PvzObject(
      aliases: ['InitialGridItems'],
      objClass: 'InitialGridItemProperties',
      objData: {
        'InitialGridItemPlacements': [
          {'GridX': 0, 'GridY': 0, 'TypeName': typeName, 'CustomPlacement': 7},
        ],
      },
    ),
  ],
);

Widget _app(Widget home) => MaterialApp(
  locale: const Locale('en'),
  localizationsDelegates: AppLocalizations.localizationsDelegates,
  supportedLocales: AppLocalizations.supportedLocales,
  home: home,
);

Finder _modernImages() => find.byWidgetPredicate(
  (widget) => widget is AssetImageWidget && widget.assetPath == _modernAsset,
);

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();

  setUpAll(() async {
    SharedPreferences.setMockInitialValues({});
    await GridItemRepository.init();
    await ResourceNames.ensureLoaded();
  });

  test(
    'native modern tombstone requires no level objects or custom preset',
    () {
      final level = _level(_legacy);
      final original = jsonEncode(level.toJson());
      final item = GridItemRepository.getByTypeName(_native)!;
      expect(item.actualTypeName, _native);
      expect(item.source, GridItemSource.defaultSource);
      expect(item.companionObjects, isEmpty);
      expect(item.exclusivePresetGroup, isNull);
      expect(GridItemRepository.toGameTypeName(_native), _native);
      expect(
        GridItemRepository.hasConflictingExclusivePreset(_native, level),
        isFalse,
      );
      expect(
        GridItemRepository.ensureCustomGridItemInLevel(_native, level),
        isTrue,
      );
      expect(
        GridItemRepository.buildGridItemTypeRtid(_native, level),
        'RTID(gravestone_tutorial@GridItemTypes)',
      );
      expect(jsonEncode(level.toJson()), original);
    },
  );

  for (final id in [_legacy, 'my_custom_gravestone']) {
    test('legacy $id resolves modern artwork and retains custom data', () {
      final level = _level(id, customType: id != _legacy);
      final original = jsonEncode(level.toJson());
      expect(GridItemRepository.isLegacyModernGravestone(id, level), isTrue);
      expect(GridItemRepository.displayTypeNameForLevel(id, level), id);
      expect(
        GridItemRepository.getIconPath(id, levelFile: level),
        _modernAsset,
      );
      if (id != _legacy) {
        expect(
          GridItemRepository.getIconPath('RenamedGravestone', levelFile: level),
          _modernAsset,
        );
      } else {
        expect(
          GridItemRepository.getIconPath('gravestone_memo', levelFile: level),
          _modernAsset,
        );
      }
      expect(GridItemDiscovery.discoverGridItems(level), contains(id));
      GridItemRepository.cleanupUnusedCustomGridItemTypes(level);
      final reloaded = PvzLevelFile.fromJson(
        jsonDecode(jsonEncode(level.toJson())),
      );
      expect(jsonEncode(reloaded.toJson()), original);
    });

    testWidgets(
      '$id has modern grid art and an orange custom badge in its list',
      (tester) async {
        final level = _level(id, customType: id != _legacy);
        final original = jsonEncode(level.toJson());
        await tester.pumpWidget(
          _app(
            InitialGridItemEntryScreen(
              rtid: 'RTID(InitialGridItems@CurrentLevel)',
              levelFile: level,
              onChanged: () {},
              onBack: () {},
            ),
          ),
        );
        await tester.pumpAndSettle();
        expect(_modernImages(), findsNWidgets(2));
        expect(find.byType(CustomResourceBadge), findsOneWidget);
        final badge = tester.widget<CustomResourceBadge>(
          find.byType(CustomResourceBadge),
        );
        final context = tester.element(find.byType(PresetAwareGridItemIcon));
        expect(badge.color, userCustomResourceBadgeColor(context));
        expect(jsonEncode(level.toJson()), original);
        expect(tester.takeException(), isNull);
      },
    );
  }

  testWidgets('native placements and overview icons show no custom badge', (
    tester,
  ) async {
    final level = _level(_native);
    await tester.pumpWidget(
      _app(
        Column(
          children: [
            GridItemIcon(typeName: _native, levelFile: level),
            PresetAwareGridItemIcon(typeName: _native, levelFile: level),
            overview.GridItemIcon(id: _native, levelFile: level),
            overview.GridItemIcon(id: _native, levelFile: level, isGrid: true),
          ],
        ),
      ),
    );
    await tester.pumpAndSettle();
    expect(_modernImages(), findsNWidgets(4));
    expect(find.byType(CustomResourceBadge), findsNothing);
    expect(find.byTooltip('Modern tombstone'), findsNWidgets(2));
  });

  testWidgets(
    'overview recognizes legacy custom types without badging grid cells',
    (tester) async {
      final level = _level('my_custom_gravestone', customType: true);
      await tester.pumpWidget(
        _app(
          Column(
            children: [
              overview.UniversalIcon(
                id: 'my_custom_gravestone',
                levelFile: level,
              ),
              overview.GridItemIcon(
                id: 'my_custom_gravestone',
                levelFile: level,
                isGrid: true,
              ),
            ],
          ),
        ),
      );
      await tester.pumpAndSettle();
      expect(_modernImages(), findsNWidgets(2));
      expect(find.byType(CustomResourceBadge), findsOneWidget);
    },
  );

  test(
    'preview module and current-level stickers use resolved legacy artwork',
    () async {
      final level = _level(_legacy);
      final payload = previewModuleInfoBuild(
        levelFile: level,
        objClass: 'InitialGridItemProperties',
        t: (key, fallback, [args]) => fallback,
      );
      expect(payload.sections.single.items.single.assetPath, _modernAsset);
      final catalog = await loadPreviewStickerCatalog();
      final sticker = catalog.singleWhere(
        (item) => item.assetPath == _modernAsset,
      );
      expect(sticker.resourceNameKey, 'griditem_gravestone_tutorial');
      expect(sticker.labelKey, isNull);
      final paths = previewCurrentLevelStickerAssetPaths(
        stickers: catalog,
        levelFile: level,
        parsed: LevelParser.parseLevel(level),
      );
      expect(paths, contains(_modernAsset));
    },
  );
}
