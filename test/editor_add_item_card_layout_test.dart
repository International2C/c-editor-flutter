import 'dart:convert';

import 'package:c_editor/data/pvz_models.dart';
import 'package:c_editor/data/repository/grid_item_repository.dart';
import 'package:c_editor/data/repository/plant_repository.dart';
import 'package:c_editor/data/repository/zombie_repository.dart';
import 'package:c_editor/l10n/app_localizations.dart';
import 'package:c_editor/l10n/resource_names.dart';
import 'package:c_editor/screens/editor/modules/initial_grid_item_entry_screen.dart';
import 'package:c_editor/screens/editor/modules/initial_plant_entry_screen.dart';
import 'package:c_editor/screens/editor/modules/initial_plant_properties_screen.dart';
import 'package:c_editor/screens/editor/modules/initial_zombie_entry_screen.dart';
import 'package:c_editor/screens/select/plant_selection_screen.dart';
import 'package:c_editor/widgets/editor_components.dart';
import 'package:flutter/material.dart';
import 'package:flutter/rendering.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';

enum _Layout { plants, presetPlants, zombies, gridItems }

const _plantIds = ['megagatling', 'aloes'];
const _zombieIds = ['future_gargantuar', 'mummy'];
const _gridItemIds = [
  'lunar_mine_ore_hardened_shell_moon13_start',
  'gravestone_egypt',
];

PvzLevelFile _level(_Layout layout) {
  final (objClass, data) = switch (layout) {
    _Layout.plants => (
      'InitialPlantEntryProperties',
      InitialPlantEntryData(
        plants: [
          for (final id in _plantIds)
            InitialPlantData(plantTypes: [id], avatar: true),
        ],
      ).toJson(),
    ),
    _Layout.presetPlants => (
      'InitialPlantProperties',
      InitialPlantPropertiesData(
        placements: [
          InitialPlantPlacementData(typeName: _plantIds.first),
          InitialPlantPlacementData(
            typeName: _plantIds.last,
            condition: 'icecubed',
          ),
        ],
      ).toJson(),
    ),
    _Layout.zombies => (
      'InitialZombieProperties',
      InitialZombieEntryData(
        placements: [
          InitialZombieData(typeName: _zombieIds.first, condition: 'stun'),
          InitialZombieData(typeName: _zombieIds.last),
        ],
      ).toJson(),
    ),
    _Layout.gridItems => (
      'InitialGridItemProperties',
      InitialGridItemEntryData(
        placements: [
          for (final id in _gridItemIds) InitialGridItemData(typeName: id),
        ],
      ).toJson(),
    ),
  };
  return PvzLevelFile(
    objects: [
      PvzObject(aliases: ['Placement'], objClass: objClass, objData: data),
    ],
  );
}

Widget _screen(_Layout layout, PvzLevelFile level, {VoidCallback? onChanged}) {
  void changed() => onChanged?.call();
  const rtid = 'RTID(Placement@CurrentLevel)';
  return switch (layout) {
    _Layout.plants => InitialPlantEntryScreen(
      rtid: rtid,
      levelFile: level,
      onChanged: changed,
      onBack: () {},
    ),
    _Layout.presetPlants => InitialPlantPropertiesScreen(
      rtid: rtid,
      levelFile: level,
      onChanged: changed,
      onBack: () {},
    ),
    _Layout.zombies => InitialZombieEntryScreen(
      rtid: rtid,
      levelFile: level,
      onChanged: changed,
      onBack: () {},
    ),
    _Layout.gridItems => InitialGridItemEntryScreen(
      rtid: rtid,
      levelFile: level,
      onChanged: changed,
      onBack: () {},
    ),
  };
}

Widget _app(
  Widget screen, {
  required String locale,
  required double textScale,
  bool dark = false,
}) => MaterialApp(
  locale: Locale(locale),
  localizationsDelegates: AppLocalizations.localizationsDelegates,
  supportedLocales: AppLocalizations.supportedLocales,
  theme: ThemeData(
    platform: TargetPlatform.android,
    brightness: dark ? Brightness.dark : Brightness.light,
  ),
  builder: (context, child) => MediaQuery(
    data: MediaQuery.of(
      context,
    ).copyWith(textScaler: TextScaler.linear(textScale)),
    child: child!,
  ),
  home: screen,
);

List<String> _names(_Layout layout, String locale) {
  final keys = switch (layout) {
    _Layout.plants || _Layout.presetPlants => [
      for (final id in _plantIds) PlantRepository().getName(id),
    ],
    _Layout.zombies => [
      for (final id in _zombieIds) ZombieRepository().getName(id),
    ],
    _Layout.gridItems => [for (final id in _gridItemIds) 'griditem_$id'],
  };
  return [for (final key in keys) ResourceNames.lookupWithLocale(locale, key)];
}

Finder _addCard() =>
    find.descendant(of: find.byType(AddItemCard), matching: find.byType(Card));

Finder _contentCard(String name) =>
    find.ancestor(of: find.text(name), matching: find.byType(Card)).first;

void _expectMatchingCards(WidgetTester tester, List<String> names) {
  final addCard = _addCard();
  expect(addCard, findsOneWidget);
  final addSize = tester.getSize(addCard);
  expect(addSize.width, greaterThan(0));
  expect(addSize.height, greaterThan(0));
  for (final name in names) {
    final card = _contentCard(name);
    expect(card, findsOneWidget, reason: name);
    final size = tester.getSize(card);
    expect(addSize.width, closeTo(size.width, 0.1), reason: name);
    expect(addSize.height, closeTo(size.height, 0.1), reason: name);
  }
}

void _expectSideActions(
  WidgetTester tester,
  String name, {
  required bool hasDelete,
}) {
  final card = _contentCard(name);
  final cardRect = tester.getRect(card);
  final body = tester.widget<EditorItemCardBody>(
    find.descendant(of: card, matching: find.byType(EditorItemCardBody)),
  );
  final artwork = tester.getRect(
    find.descendant(of: card, matching: find.byWidget(body.icon)),
  );
  final copy = find.descendant(
    of: card,
    matching: find.byKey(const ValueKey('placementCopy')),
  );
  final copyRect = tester.getRect(copy);
  expect(copyRect.width, closeTo(40, 0.1));
  expect(copyRect.height, closeTo(40, 0.1));
  expect(copyRect.left - artwork.right, greaterThanOrEqualTo(11.9));
  expect(
    tester
        .widget<Icon>(find.descendant(of: copy, matching: find.byType(Icon)))
        .size,
    lessThanOrEqualTo(20),
  );
  var headerBottom = copyRect.bottom > artwork.bottom
      ? copyRect.bottom
      : artwork.bottom;
  if (hasDelete) {
    final delete = find.descendant(
      of: card,
      matching: find.byKey(const ValueKey('placementDelete')),
    );
    final deleteRect = tester.getRect(delete);
    expect(deleteRect.width, closeTo(40, 0.1));
    expect(deleteRect.height, closeTo(40, 0.1));
    expect(deleteRect.left, closeTo(copyRect.left, 0.1));
    expect(deleteRect.top - copyRect.bottom, greaterThanOrEqualTo(11.9));
    expect(copyRect.overlaps(deleteRect), isFalse);
    headerBottom = deleteRect.bottom > headerBottom
        ? deleteRect.bottom
        : headerBottom;
  }
  final labelFinder = find.text(name);
  final label = tester.widget<Text>(labelFinder);
  final labelRect = tester.getRect(labelFinder);
  final paragraph = tester.renderObject<RenderParagraph>(labelFinder);
  expect(cardRect.width, greaterThanOrEqualTo(140));
  expect(labelRect.top, greaterThanOrEqualTo(headerBottom));
  expect(label.maxLines, isNull);
  expect(label.overflow, isNot(TextOverflow.ellipsis));
  expect(paragraph.didExceedMaxLines, isFalse);
  expect(paragraph.constraints.maxWidth, greaterThan(cardRect.width - 36));
  final lastGlyph = paragraph.getBoxesForSelection(
    TextSelection(baseOffset: name.length - 1, extentOffset: name.length),
  );
  expect(lastGlyph, isNotEmpty, reason: 'The full name must be laid out.');
  expect(
    labelRect.top + lastGlyph.last.bottom,
    lessThanOrEqualTo(cardRect.bottom),
  );
  expect(
    labelRect.left + lastGlyph.last.right,
    lessThanOrEqualTo(cardRect.right),
  );
}

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();
  setUpAll(() async {
    SharedPreferences.setMockInitialValues({});
    await Future.wait([
      ResourceNames.ensureLoaded(),
      PlantRepository().init(),
      ZombieRepository().init(),
      GridItemRepository.init(),
    ]);
  });

  for (final layout in _Layout.values) {
    for (final scenario in [
      (width: 320.0, scale: 1.0, locale: 'zh'),
      (width: 420.0, scale: 1.6, locale: 'en'),
      (width: 900.0, scale: 1.6, locale: 'ru'),
    ]) {
      for (final dark in [false, true]) {
        testWidgets(
          '${layout.name} side actions and full labels fit at '
          '${scenario.width}px, ${scenario.scale}x, ${scenario.locale}, dark=$dark',
          (tester) async {
            tester.view.physicalSize = Size(scenario.width, 1000);
            tester.view.devicePixelRatio = 1;
            addTearDown(tester.view.reset);
            final level = _level(layout);
            final original = jsonEncode(level.toJson());
            await tester.pumpWidget(
              _app(
                _screen(layout, level),
                locale: scenario.locale,
                textScale: scenario.scale,
                dark: dark,
              ),
            );
            await tester.pumpAndSettle();
            final names = _names(layout, scenario.locale);
            _expectMatchingCards(tester, names);
            for (final name in names) {
              _expectSideActions(
                tester,
                name,
                hasDelete: layout == _Layout.gridItems,
              );
            }
            if (layout == _Layout.gridItems && scenario.locale == 'ru') {
              final paragraph = tester.renderObject<RenderParagraph>(
                find.text(names.first),
              );
              final lines = paragraph
                  .getBoxesForSelection(
                    TextSelection(
                      baseOffset: 0,
                      extentOffset: names.first.length,
                    ),
                  )
                  .map((box) => box.top)
                  .toSet();
              expect(lines.length, greaterThan(1));
            }
            if (scenario.width == 320) {
              // Wider cards may occupy one column on a narrow phone. The add
              // card keeps the group's dimensions wherever the grid wraps it.
              final add = tester.getRect(_addCard());
              for (final name in names) {
                expect(
                  add.overlaps(tester.getRect(_contentCard(name))),
                  isFalse,
                );
              }
            }
            expect(jsonEncode(level.toJson()), original);
            expect(tester.takeException(), isNull);
          },
        );
      }
    }
  }

  testWidgets('initial plant add still selects and appends a plant', (
    tester,
  ) async {
    tester.view.physicalSize = const Size(420, 1000);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.reset);
    final level = _level(_Layout.plants);
    var saves = 0;
    await tester.pumpWidget(
      _app(
        _screen(_Layout.plants, level, onChanged: () => saves++),
        locale: 'zh',
        textScale: 1.6,
      ),
    );
    await tester.pumpAndSettle();
    await tester.ensureVisible(find.byType(AddItemCard));
    await tester.tap(find.byType(AddItemCard));
    await tester.pumpAndSettle();
    expect(find.byType(PlantSelectionScreen), findsOneWidget);
    tester
        .widget<PlantSelectionScreen>(find.byType(PlantSelectionScreen))
        .onPlantSelected('peashooter');
    await tester.pumpAndSettle();
    expect(find.byType(PlantSelectionScreen), findsNothing);
    final plants = InitialPlantEntryData.fromJson(
      Map<String, dynamic>.from(level.objects.single.objData as Map),
    ).plants;
    expect(plants.map((plant) => plant.plantTypes.single), [
      ..._plantIds,
      'peashooter',
    ]);
    expect(plants.last.gridX, 0);
    expect(plants.last.gridY, 0);
    expect(saves, 1);
    _expectMatchingCards(tester, [
      ..._names(_Layout.plants, 'zh'),
      ResourceNames.lookupWithLocale('zh', 'plant_peashooter'),
    ]);
    expect(tester.takeException(), isNull);
  });
}
