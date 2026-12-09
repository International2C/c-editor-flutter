import 'dart:convert';

import 'package:c_editor/data/pvz_models.dart';
import 'package:c_editor/data/repository/fish_type_repository.dart';
import 'package:c_editor/data/repository/grid_item_repository.dart';
import 'package:c_editor/l10n/app_localizations.dart';
import 'package:c_editor/l10n/resource_names.dart';
import 'package:c_editor/screens/editor/events/eagle_standard_event_screen.dart';
import 'package:c_editor/screens/editor/events/fish_properties_entry_screen.dart';
import 'package:c_editor/screens/editor/events/pumpkin_house_event_screen.dart';
import 'package:c_editor/screens/editor/events/shell_event_screen.dart';
import 'package:c_editor/screens/editor/events/zombie_potion_event_screen.dart';
import 'package:c_editor/screens/editor/events/zombie_tent_wave_event_screen.dart';
import 'package:c_editor/widgets/editor_components.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

enum _Kind { eagle, pumpkin, shell, potion, tent }

String _class(_Kind kind) => switch (kind) {
  _Kind.eagle => 'SpawnEagleFlagsWaveActionProps',
  _Kind.pumpkin => 'PumpkinHouseActionProps',
  _Kind.shell => 'ZombieAtlantisShellActionProps',
  _Kind.potion => 'ZombiePotionActionProps',
  _Kind.tent => 'WaveActionZombieTentProps',
};

String _field(_Kind kind) => switch (kind) {
  _Kind.eagle => 'Flags',
  _Kind.pumpkin || _Kind.shell => 'Tiles',
  _Kind.potion => 'Potions',
  _Kind.tent => 'ZombieTents',
};

String _type(_Kind kind) => switch (kind) {
  _Kind.eagle => 'roman_eagle_flag',
  _Kind.pumpkin => 'pumpkin_house',
  _Kind.shell => 'atlantis_shell',
  _Kind.potion => 'potion_speed',
  _Kind.tent => ZombieTentData.zombieTentTypeFestival,
};

Map<String, dynamic> _item(_Kind kind, int x, int y) => kind == _Kind.tent
    ? {
        'Column': x + 1,
        'Row': y + 1,
        'TentType': _type(kind),
        'Hitpoints': 1234,
        'ProductionInterval': 7.5,
        'ZombieTypesToSpawn': [
          {
            'ZombieTypeName': 'tutorial',
            'Weight': 8.5,
            'Level': 4,
            'FutureSpawn': {'enabled': true},
          },
        ],
        'FutureItem': {
          'Values': [1, 2],
        },
      }
    : {
        'Type': _type(kind),
        'Location': {'mX': x, 'mY': y, 'FutureZ': 9},
        'Hitpoints': 1234,
        'FutureItem': {
          'Values': [1, 2],
        },
      };

PvzObject _event(_Kind kind) => PvzObject(
  aliases: ['Placement'],
  objClass: _class(kind),
  objData: {
    'FutureModule': {'enabled': true},
    _field(kind): [
      _item(kind, 0, 0),
      _item(kind, 0, 0),
      _item(kind, 2, 1),
      _item(kind, -2, 7),
    ],
  },
);

Widget _screen(_Kind kind, PvzLevelFile level, VoidCallback changed) {
  const rtid = 'RTID(Placement@CurrentLevel)';
  return switch (kind) {
    _Kind.eagle => EagleStandardEventScreen(
      rtid: rtid,
      levelFile: level,
      onChanged: changed,
      onBack: () {},
    ),
    _Kind.pumpkin => PumpkinHouseEventScreen(
      rtid: rtid,
      levelFile: level,
      onChanged: changed,
      onBack: () {},
    ),
    _Kind.shell => ShellEventScreen(
      rtid: rtid,
      levelFile: level,
      onChanged: changed,
      onBack: () {},
    ),
    _Kind.potion => ZombiePotionEventScreen(
      rtid: rtid,
      levelFile: level,
      onChanged: changed,
      onBack: () {},
      onRequestGridItemSelection: (_) {},
    ),
    _Kind.tent => ZombieTentWaveEventScreen(
      rtid: rtid,
      levelFile: level,
      onChanged: changed,
      onBack: () {},
      onRequestZombieSelection: (_) {},
    ),
  };
}

Future<void> _pump(WidgetTester tester, Widget screen) async {
  tester.view.physicalSize = const Size(900, 1200);
  tester.view.devicePixelRatio = 1;
  addTearDown(tester.view.reset);
  await tester.pumpWidget(
    MaterialApp(
      locale: const Locale('en'),
      localizationsDelegates: AppLocalizations.localizationsDelegates,
      supportedLocales: AppLocalizations.supportedLocales,
      home: screen,
    ),
  );
  await tester.pumpAndSettle();
}

Finder _cell(String prefix, int x, int y) =>
    find.byKey(ValueKey('$prefix-placement-cell-$x-$y'));

PlacementDraggable _gridDrag(WidgetTester tester, Finder cell) =>
    tester.widget<PlacementDraggable>(
      find.descendant(of: cell, matching: find.byType(PlacementDraggable)),
    );

List<Map<String, dynamic>> _items(PvzObject event, _Kind kind) =>
    ((event.objData as Map)[_field(kind)] as List).cast<Map<String, dynamic>>();

Future<TestGesture> _startDrag(WidgetTester tester, Finder source) async {
  await tester.ensureVisible(source);
  await tester.pumpAndSettle();
  final gesture = await tester.startGesture(tester.getCenter(source));
  await tester.pump(const Duration(milliseconds: 220));
  expect(find.byKey(const ValueKey('placementDragFeedback')), findsOneWidget);
  expect(
    tester.getSize(find.byKey(const ValueKey('placementDragFeedback'))),
    const Size(48, 48),
  );
  expect(
    find.descendant(
      of: find.byKey(const ValueKey('placementDragFeedback')),
      matching: find.byType(Card),
    ),
    findsNothing,
  );
  return gesture;
}

Future<void> _drop(
  WidgetTester tester,
  TestGesture gesture,
  Finder destination,
) async {
  await gesture.moveTo(tester.getCenter(destination));
  await tester.pump(const Duration(milliseconds: 16));
  await gesture.up();
  await tester.pumpAndSettle();
}

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();
  setUpAll(() async {
    await ResourceNames.ensureLoaded();
    await GridItemRepository.init();
    await FishTypeRepository().init();
  });

  for (final kind in _Kind.values) {
    testWidgets('${kind.name} copies and moves without losing stacked data', (
      tester,
    ) async {
      final event = _event(kind);
      var changes = 0;
      await _pump(
        tester,
        _screen(kind, PvzLevelFile(objects: [event]), () => changes++),
      );
      final sourceCell = _cell(kind.name, 0, 0);
      final source = _gridDrag(tester, sourceCell).item;
      final copy = find.byKey(const ValueKey('placementCopy')).first;
      await tester.ensureVisible(copy);
      await tester.tap(copy);
      await tester.pumpAndSettle();

      expect(changes, 1);
      final copied = _items(event, kind);
      expect(copied, hasLength(5));
      expect(copied.last, _item(kind, 0, 0));
      (copied.last['FutureItem']['Values'] as List).add(3);
      expect(copied.first['FutureItem']['Values'], [1, 2]);
      (copied.last['FutureItem']['Values'] as List).removeLast();

      final target = tester.widget<PlacementDropTarget>(_cell(kind.name, 2, 1));
      target.onMove(source, target.column, target.row);
      await tester.pumpAndSettle();
      final moved = _items(event, kind);
      expect(changes, 2);
      expect(moved, hasLength(5));
      expect(moved.first, _item(kind, 2, 1));
      expect(moved[1], _item(kind, 0, 0));
      expect(moved[2], _item(kind, 2, 1));
      expect(moved[3], _item(kind, -2, 7));
      expect(moved.last, _item(kind, 0, 0));
      expect((event.objData as Map)['FutureModule'], {'enabled': true});

      final unchanged = jsonEncode(event.toJson());
      target.onMove(source, target.column, target.row);
      target.onMove(Object(), target.column, target.row);
      await tester.pumpAndSettle();
      expect(changes, 2);
      expect(jsonEncode(event.toJson()), unchanged);

      // A second item in a stack remains addressable from its own card, as do
      // items outside the grid. Dropping one never replaces the target stack.
      final outsideDrag = tester
          .widgetList<PlacementDraggable>(find.byType(PlacementDraggable))
          .singleWhere((drag) {
            final item = drag.item;
            return switch (item) {
              EagleFlagData() => item.location.x == -2,
              AtlantisShellTileData() => item.location.x == -2,
              ZombiePotionData() => item.location.x == -2,
              ZombieTentData() => item.column == -1,
              _ => false,
            };
          });
      target.onMove(outsideDrag.item, target.column, target.row);
      await tester.pumpAndSettle();
      expect(changes, 3);
      expect(_items(event, kind)[3], _item(kind, 2, 1));
      expect(_items(event, kind), hasLength(5));
      expect(tester.takeException(), isNull);
    });
  }

  testWidgets('grid and card drags transfer only the selected eagle flag', (
    tester,
  ) async {
    final event = _event(_Kind.eagle);
    var changes = 0;
    await _pump(
      tester,
      _screen(_Kind.eagle, PvzLevelFile(objects: [event]), () => changes++),
    );
    var gesture = await _startDrag(tester, _cell('eagle', 0, 0));
    await _drop(tester, gesture, _cell('eagle', 2, 1));
    expect(changes, 1);
    expect(_items(event, _Kind.eagle).first, _item(_Kind.eagle, 2, 1));
    expect(_items(event, _Kind.eagle)[1], _item(_Kind.eagle, 0, 0));

    // A card of the second stacked flag must move that exact object.
    final card = find
        .byWidgetPredicate(
          (widget) =>
              widget is PlacementDraggable &&
              widget.child is! GestureDetector &&
              widget.item is EagleFlagData &&
              (widget.item as EagleFlagData).location.x == 2,
        )
        .last;
    final cardItem = tester.widget<PlacementDraggable>(card).item;
    gesture = await _startDrag(tester, card);
    await _drop(tester, gesture, _cell('eagle', 3, 2));
    expect(changes, 2);
    expect((cardItem as EagleFlagData).location.x, 3);
    expect(cardItem.location.y, 2);
    expect(_items(event, _Kind.eagle), hasLength(4));
    expect(tester.takeException(), isNull);
  });

  testWidgets('editing tent parameters keeps focus and nested spawn settings', (
    tester,
  ) async {
    final event = _event(_Kind.tent);
    var changes = 0;
    await _pump(
      tester,
      _screen(_Kind.tent, PvzLevelFile(objects: [event]), () => changes++),
    );
    final hp = find.byKey(const ValueKey('tentHitpoints')).first;
    await tester.ensureVisible(hp);
    await tester.enterText(hp, '4321');
    await tester.pumpAndSettle();
    final editor = tester.widget<EditableText>(
      find.descendant(of: hp, matching: find.byType(EditableText)),
    );
    expect(editor.focusNode.hasFocus, isTrue);
    expect(editor.controller.text, '4321');
    final saved = _items(event, _Kind.tent).first;
    expect(saved['Hitpoints'], 4321);
    expect(saved['FutureItem'], _item(_Kind.tent, 0, 0)['FutureItem']);
    expect(
      saved['ZombieTypesToSpawn'],
      _item(_Kind.tent, 0, 0)['ZombieTypesToSpawn'],
    );
    final weight = find.byKey(const ValueKey('tentZombieWeight')).first;
    await tester.ensureVisible(weight);
    await tester.enterText(weight, '12.5');
    await tester.pumpAndSettle();
    final entry = _items(event, _Kind.tent).first['ZombieTypesToSpawn'][0];
    expect(entry['Weight'], 12.5);
    expect(entry['Level'], 4);
    expect(entry['FutureSpawn'], {'enabled': true});
    expect(changes, 2);
    expect(tester.takeException(), isNull);
  });

  testWidgets('same-cell and cancelled drags do not write event data', (
    tester,
  ) async {
    final event = _event(_Kind.eagle);
    final original = jsonEncode(event.toJson());
    var changes = 0;
    await _pump(
      tester,
      _screen(_Kind.eagle, PvzLevelFile(objects: [event]), () => changes++),
    );
    var gesture = await _startDrag(tester, _cell('eagle', 0, 0));
    await _drop(tester, gesture, _cell('eagle', 0, 0));
    gesture = await _startDrag(tester, _cell('eagle', 0, 0));
    await gesture.moveTo(const Offset(2, 2));
    await gesture.cancel();
    await tester.pumpAndSettle();
    expect(changes, 0);
    expect(jsonEncode(event.toJson()), original);
    expect(find.byKey(const ValueKey('placementDragFeedback')), findsNothing);
    expect(tester.takeException(), isNull);
  });

  testWidgets('fish copy and card drag preserve custom data on row six', (
    tester,
  ) async {
    Map<String, dynamic> fish(int x, int y) => {
      'Type': 'RTID(Krill@CreatureTypes)',
      'Position': {'mX': x, 'mY': y, 'FutureZ': 3},
      'Hitpoints': 88,
      'FutureFish': {
        'Values': [4, 5],
      },
    };
    final original = fish(0, 0);
    var fishes = [
      FishSpawnData.fromJson(fish(0, 0)),
      FishSpawnData.fromJson(fish(9, 5)),
    ];
    final level = PvzLevelFile(
      objects: [
        PvzObject(
          objClass: 'LevelDefinition',
          objData: LevelDefinitionData(
            stageModule: 'RTID(Sea@CurrentLevel)',
          ).toJson(),
        ),
        PvzObject(
          aliases: ['Sea'],
          objClass: 'DeepseaStageProperties',
          objData: {},
        ),
      ],
    );
    var changes = 0;
    await _pump(
      tester,
      FishPropertiesEntryScreen(
        levelFile: level,
        fishes: fishes,
        onChanged: (value) {
          fishes = value;
          changes++;
        },
        onBack: () {},
      ),
    );
    expect(_cell('fish', 9, 5), findsOneWidget);
    expect(find.byKey(const ValueKey('placementCopy')), findsNothing);
    final sourceCard = find.byWidgetPredicate(
      (widget) =>
          widget is PlacementDraggable &&
          identical(widget.item, fishes.first) &&
          widget.child is! GestureDetector,
    );
    await tester.ensureVisible(sourceCard);
    await tester.tap(sourceCard);
    await tester.pumpAndSettle();
    await tester.tap(find.text('Copy'));
    await tester.pumpAndSettle();
    expect(changes, 1);
    expect(fishes, hasLength(3));
    expect(fishes.last.toJson(), original);
    (fishes.last.toJson()['FutureFish']['Values'] as List).add(6);
    expect(fishes.first.toJson()['FutureFish']['Values'], [4, 5]);

    final item = fishes.first;
    final card = find.byWidgetPredicate(
      (widget) =>
          widget is PlacementDraggable &&
          identical(widget.item, item) &&
          widget.child is! GestureDetector,
    );
    final gesture = await _startDrag(tester, card);
    await _drop(tester, gesture, _cell('fish', 9, 5));
    expect(changes, 2);
    expect(fishes, hasLength(3));
    expect(fishes.first.toJson(), fish(9, 5));
    expect(fishes[1].toJson(), fish(9, 5));
    expect(fishes.last.position.mX, 0);
    expect(fishes.last.position.mY, 0);
    final target = tester.widget<PlacementDropTarget>(_cell('fish', 9, 5));
    target.onMove(item, 9, 5);
    await tester.pumpAndSettle();
    expect(changes, 2);
    expect(tester.takeException(), isNull);
  });
}
