import 'dart:convert';
import 'dart:io';

import 'package:c_editor/data/firework_event_data.dart';
import 'package:c_editor/data/pvz_models.dart';
import 'package:c_editor/data/repository/grid_item_repository.dart';
import 'package:c_editor/l10n/app_localizations.dart';
import 'package:c_editor/l10n/resource_names.dart';
import 'package:c_editor/screens/editor/events/firework_event_screen.dart';
import 'package:c_editor/widgets/editor_components.dart';
import 'package:c_editor/widgets/placement_item_header.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

Map<String, dynamic> _item(
  int column,
  int row, {
  String marker = 'first',
  num health = 12345,
}) => {
  ...newFireworkPlacement(column: column, row: row),
  'Hitpoints': health,
  'ExplodeDamageAmount': 1500,
  'Marker': marker,
  'FutureItem': {
    'Values': [1, 2],
  },
};

PvzObject _event(FireworkEventKind kind) => PvzObject(
  aliases: ['Firework'],
  objClass: kind.objClass,
  objData: {
    'FutureModule': {'Enabled': true},
    kind.listKey: [
      _item(1, 1),
      _item(1, 1, marker: 'stack', health: 999),
      _item(3, 2, marker: 'target', health: 555),
      _item(-1, 8, marker: 'outside', health: 333),
    ],
  },
);

List<Map> _items(PvzObject event, FireworkEventKind kind) =>
    ((event.objData as Map)[kind.listKey] as List).cast<Map>();

Widget _screen(
  FireworkEventKind kind,
  PvzLevelFile level,
  VoidCallback changed,
) => FireworkEventScreen(
  rtid: 'RTID(Firework@CurrentLevel)',
  levelFile: level,
  kind: kind,
  onChanged: changed,
  onBack: () {},
);

Future<void> _pump(
  WidgetTester tester,
  Widget screen, {
  String locale = 'en',
  Size size = const Size(1400, 2400),
  double textScale = 1,
  ThemeData? theme,
}) async {
  tester.view.physicalSize = size;
  tester.view.devicePixelRatio = 1;
  addTearDown(tester.view.reset);
  await tester.pumpWidget(
    MaterialApp(
      theme: theme,
      locale: Locale(locale),
      localizationsDelegates: AppLocalizations.localizationsDelegates,
      supportedLocales: AppLocalizations.supportedLocales,
      builder: (context, child) => MediaQuery(
        data: MediaQuery.of(
          context,
        ).copyWith(textScaler: TextScaler.linear(textScale)),
        child: child!,
      ),
      home: screen,
    ),
  );
  await tester.pumpAndSettle();
}

Finder _cell(int x, int y) => find.byKey(ValueKey('fireworkCell_${x}_$y'));

Finder _card(String marker) => find.byWidgetPredicate(
  (widget) =>
      widget is PlacementDraggable &&
      widget.child is Card &&
      widget.item is Map &&
      (widget.item as Map)['Marker'] == marker,
);

Finder _field(WidgetTester tester, Finder card, String field) {
  final item = tester.widget<PlacementDraggable>(card).item;
  return find.byKey(ValueKey('firework_${identityHashCode(item)}_$field'));
}

void _checkDragSource(
  WidgetTester tester,
  Finder source, {
  required bool active,
  required bool card,
}) {
  final state = find.descendant(
    of: source,
    matching: find.byType(PlacementDragSourceFeedback),
  );
  final visual = tester.widget<PlacementDragSourceFeedback>(state);
  expect(visual.active, active);
  expect(visual.showStatus, card);
  final opacity = tester.widget<Opacity>(
    find.descendant(of: state, matching: find.byType(Opacity)).first,
  );
  expect(opacity.opacity, active && !card ? lessThan(1) : 1);
  final decoration =
      tester
              .widget<DecoratedBox>(
                find
                    .descendant(of: state, matching: find.byType(DecoratedBox))
                    .first,
              )
              .decoration
          as BoxDecoration;
  final status = find.descendant(
    of: state,
    matching: find.byKey(const ValueKey('placementDragStatus')),
  );
  if (active && card) {
    expect(decoration.border, isNotNull);
    expect(decoration.color!.a, greaterThan(0));
    expect(status, findsOneWidget);
    expect(
      find.descendant(
        of: status,
        matching: find.text(
          lookupAppLocalizations(const Locale('en')).placementDragging,
        ),
      ),
      findsOneWidget,
    );
  } else {
    expect(decoration.border, isNull);
    expect(decoration.color, isNull);
    expect(status, findsNothing);
  }
}

Future<void> _copy(WidgetTester tester, Finder card) async {
  final copy = find.descendant(
    of: card,
    matching: find.byType(PlacementCopyButton),
  );
  await tester.ensureVisible(copy);
  await tester.tap(copy);
  await tester.pumpAndSettle();
}

void _checkCardActions(WidgetTester tester, Finder card) {
  final art = tester.widget<GridItemIcon>(
    find.descendant(of: card, matching: find.byType(GridItemIcon)),
  );
  expect(art.fit, BoxFit.contain);
  expect(art.borderRadius, 0);
  final health = tester.getRect(_field(tester, card, 'Hitpoints'));
  final copy = tester.getRect(
    find.descendant(of: card, matching: find.byType(PlacementCopyButton)),
  );
  final remove = tester.getRect(
    find.descendant(
      of: card,
      matching: find.byKey(const ValueKey('deleteFirework')),
    ),
  );
  expect(health.top - copy.bottom, greaterThanOrEqualTo(16));
  expect(health.top - remove.bottom, greaterThanOrEqualTo(16));
  expect(remove.top, closeTo(copy.top, .1));
  expect(remove.left - copy.right, greaterThanOrEqualTo(12));
  for (final action in [copy, remove]) {
    expect(action.width, greaterThanOrEqualTo(48));
    expect(action.height, greaterThanOrEqualTo(48));
  }
}

Future<void> _drag(
  WidgetTester tester,
  Finder source,
  Finder target, {
  bool card = false,
  VoidCallback? duringDrag,
}) async {
  await tester.ensureVisible(source);
  final gesture = await tester.startGesture(
    card
        ? tester.getTopLeft(source) + const Offset(20, 20)
        : tester.getCenter(source),
  );
  await tester.pump(const Duration(milliseconds: 220));
  final feedback = find.byKey(const ValueKey('placementDragFeedback'));
  expect(feedback, findsOneWidget);
  expect(tester.getSize(feedback), const Size(48, 48));
  expect(
    find.descendant(of: feedback, matching: find.byType(Card)),
    findsNothing,
  );
  final art = tester.widget<GridItemIcon>(
    find.descendant(of: feedback, matching: find.byType(GridItemIcon)),
  );
  expect(art.fit, BoxFit.contain);
  expect(art.borderRadius, 0);
  duringDrag?.call();
  await gesture.moveTo(tester.getCenter(target));
  await tester.pump();
  await gesture.up();
  await tester.pumpAndSettle();
}

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();
  setUpAll(() async {
    await ResourceNames.ensureLoaded();
    await GridItemRepository.init();
  });

  for (final kind in FireworkEventKind.values) {
    test('${kind.name} follows the official seasonal placement schema', () {
      // First official event from PVZ1_S10_10_N and PVZ1_S13_17_N.
      final fixtures =
          jsonDecode(
                File('test/fixtures/firework_events.json').readAsStringSync(),
              )
              as Map;
      final sample = PvzObject.fromJson(
        Map<String, dynamic>.from(
          fixtures[kind == FireworkEventKind.springFirecrackers
                  ? 'spring'
                  : 'summer']
              as Map,
        ),
      );
      final original = sample.toJson();
      final parsed = FireworkEventData.fromJson(
        Map<String, dynamic>.from(sample.objData as Map),
        kind: kind,
      );
      expect(sample.objClass, kind.objClass);
      expect(parsed.placements, [
        for (var row = 1; row <= 5; row++)
          {
            'Column': 9,
            'Row': row,
            'Hitpoints': 20000,
            'ExplodeDamageAmount': 2000,
          },
      ]);
      sample.objData = parsed.toJson();
      expect(sample.toJson(), original);
      expect(FireworkEventData(kind: kind).toJson(), {kind.listKey: []});
      expect(newFireworkPlacement(), {
        'Column': 1,
        'Row': 1,
        'Hitpoints': 20000,
        'ExplodeDamageAmount': 2000,
      });
      final source = {
        'FutureModule': {'Enabled': true},
        kind.listKey: [
          {
            ..._item(1, 1),
            'Column': '9',
            'Row': '2',
            'FutureCoordinates': {'depth': 7},
          },
          'unmodeled entry',
        ],
      };
      final decoded = FireworkEventData.fromJson(source, kind: kind);
      expect(decoded.toJson(), source);
      ((decoded.placements.first as Map)['FutureItem']['Values'] as List).add(
        3,
      );
      expect((source[kind.listKey] as List).first['FutureItem']['Values'], [
        1,
        2,
      ]);
    });

    testWidgets('${kind.name} copies, edits, and removes one stacked item', (
      tester,
    ) async {
      final event = _event(kind);
      final original = jsonEncode(event.toJson());
      var changes = 0;
      await _pump(
        tester,
        _screen(kind, PvzLevelFile(objects: [event]), () => changes++),
      );
      expect(jsonEncode(event.toJson()), original);
      expect(changes, 0);
      final firstCard = _card('first');
      _checkCardActions(tester, firstCard);
      await _copy(tester, firstCard);
      expect(changes, 1);
      expect(_items(event, kind), hasLength(5));
      final copied = _items(event, kind).last;
      expect(copied, _items(event, kind).first);
      (copied['FutureItem']['Values'] as List).add(3);
      expect(_items(event, kind).first['FutureItem']['Values'], [1, 2]);

      // Both copies retain their own numeric state, and each keystroke keeps
      // the same item/card/field identity instead of replacing its subtree.
      final card = _card('first').first;
      final identity = tester.widget<PlacementDraggable>(card).item;
      final health = _field(tester, card, 'Hitpoints');
      await tester.ensureVisible(health);
      for (final text in ['4', '43', '4321']) {
        await tester.enterText(health, text);
        await tester.pumpAndSettle();
        final editable = tester.widget<EditableText>(
          find.descendant(of: health, matching: find.byType(EditableText)),
        );
        expect(editable.focusNode.hasFocus, isTrue);
        expect(editable.controller.text, text);
        expect(tester.widget<PlacementDraggable>(card).item, same(identity));
      }
      expect(_items(event, kind).first['Hitpoints'], 4321);
      expect(copied['Hitpoints'], 12345);
      final damage = _field(tester, card, 'ExplodeDamageAmount');
      await tester.ensureVisible(damage);
      await tester.enterText(damage, '2456');
      await tester.pumpAndSettle();
      expect(_items(event, kind).first['ExplodeDamageAmount'], 2456);
      expect(copied['ExplodeDamageAmount'], 1500);
      expect((event.objData as Map)['FutureModule'], {'Enabled': true});
      final remove = find.descendant(
        of: card,
        matching: find.byKey(const ValueKey('deleteFirework')),
      );
      await tester.ensureVisible(remove);
      await tester.tap(remove);
      await tester.pumpAndSettle();
      await tester.tap(
        find.descendant(
          of: find.byType(AlertDialog),
          matching: find.text(
            lookupAppLocalizations(const Locale('en')).remove,
          ),
        ),
      );
      await tester.pumpAndSettle();
      expect(_items(event, kind), hasLength(4));
      expect(_items(event, kind).first['Marker'], 'stack');
      expect(tester.takeException(), isNull);
    });

    for (final locale in ['zh', 'en', 'ru']) {
      testWidgets(
        '${kind.name} keeps $locale identity readable and actions above parameters on narrow dark screens',
        (tester) async {
          final event = _event(kind);
          await _pump(
            tester,
            _screen(kind, PvzLevelFile(objects: [event]), () {}),
            locale: locale,
            size: const Size(296, 900),
            textScale: 1.8,
            theme: ThemeData(brightness: Brightness.dark),
          );
          for (final marker in ['first', 'stack', 'outside']) {
            final card = _card(marker);
            _checkCardActions(tester, card);
            final header = tester.widget<PlacementItemHeader>(
              find.descendant(
                of: card,
                matching: find.byType(PlacementItemHeader),
              ),
            );
            final subtitle = find.descendant(
              of: card,
              matching: find.text(header.subtitle),
            );
            // Action buttons must not steal the identity's text column and
            // force codenames into character-by-character vertical wrapping.
            expect(tester.getSize(subtitle).width, greaterThanOrEqualTo(140));
          }
          final add = find.byKey(const ValueKey('addFirework'));
          expect(
            find.descendant(
              of: add,
              matching: find.text(
                lookupAppLocalizations(Locale(locale)).continueAdding,
              ),
            ),
            findsOneWidget,
          );
          expect(
            tester.getRect(add).top - tester.getRect(_card('stack')).bottom,
            greaterThanOrEqualTo(24),
          );
          expect(tester.takeException(), isNull);
        },
      );

      testWidgets(
        '${kind.name} names an empty $locale cell action and restores it after removal',
        (tester) async {
          final outside = _item(-1, 8, marker: 'outside');
          final event = PvzObject(
            aliases: ['Firework'],
            objClass: kind.objClass,
            objData: {
              kind.listKey: [outside],
            },
          );
          await _pump(
            tester,
            _screen(kind, PvzLevelFile(objects: [event]), () {}),
            locale: locale,
          );
          final l10n = lookupAppLocalizations(Locale(locale));
          final add = find.byKey(const ValueKey('addFirework'));
          final namedAction = kind == FireworkEventKind.springFirecrackers
              ? l10n.firecrackerAdd
              : l10n.fireworkAdd;
          expect(
            find.descendant(of: add, matching: find.text(namedAction)),
            findsOneWidget,
          );
          expect(
            find.descendant(of: add, matching: find.text(l10n.continueAdding)),
            findsNothing,
          );
          await tester.tap(add);
          await tester.pumpAndSettle();
          expect(_items(event, kind), [outside, newFireworkPlacement()]);
          expect(
            find.descendant(of: add, matching: find.text(l10n.continueAdding)),
            findsOneWidget,
          );
          await tester.tap(find.byKey(const ValueKey('deleteFirework')).first);
          await tester.pumpAndSettle();
          await tester.tap(
            find.descendant(
              of: find.byType(AlertDialog),
              matching: find.text(l10n.remove),
            ),
          );
          await tester.pumpAndSettle();
          expect(_items(event, kind), [outside]);
          expect(
            find.descendant(of: add, matching: find.text(namedAction)),
            findsOneWidget,
          );
          expect(tester.takeException(), isNull);
        },
      );
    }

    testWidgets(
      '${kind.name} moves one icon and retains the destination stack',
      (tester) async {
        final event = _event(kind);
        var changes = 0;
        await _pump(
          tester,
          _screen(kind, PvzLevelFile(objects: [event]), () => changes++),
        );
        final beforeDrag = jsonEncode(event.toJson());
        final gridSource = find.descendant(
          of: _cell(0, 0),
          matching: find.byType(PlacementDraggable),
        );
        await _drag(
          tester,
          _cell(0, 0),
          _cell(2, 1),
          duringDrag: () {
            _checkDragSource(tester, gridSource, active: true, card: false);
            _checkDragSource(tester, _card('first'), active: true, card: true);
            _checkDragSource(tester, _card('stack'), active: false, card: true);
            expect(changes, 0);
            expect(jsonEncode(event.toJson()), beforeDrag);
          },
        );
        final items = _items(event, kind);
        expect(changes, 1);
        expect(items, hasLength(4));
        expect(items.first, _item(3, 2));
        expect(items[1], _item(1, 1, marker: 'stack', health: 999));
        expect(items[2], _item(3, 2, marker: 'target', health: 555));
        _checkDragSource(tester, _card('first'), active: false, card: true);
        expect(find.byKey(const ValueKey('placementDragStatus')), findsNothing);
        final saved = jsonEncode(event.toJson());
        await _drag(tester, _cell(2, 1), _cell(2, 1));
        final gesture = await tester.startGesture(
          tester.getCenter(_cell(2, 1)),
        );
        await tester.pump(const Duration(milliseconds: 220));
        _checkDragSource(tester, _card('first'), active: true, card: true);
        _checkDragSource(tester, _card('target'), active: false, card: true);
        await gesture.moveTo(const Offset(2, 2));
        await gesture.cancel();
        await tester.pumpAndSettle();
        expect(changes, 1);
        expect(jsonEncode(event.toJson()), saved);
        _checkDragSource(tester, _card('first'), active: false, card: true);
        expect(find.byKey(const ValueKey('placementDragStatus')), findsNothing);
        expect(tester.takeException(), isNull);
      },
    );

    testWidgets(
      '${kind.name} creates and adds another item to the selected cell',
      (tester) async {
        final event = PvzObject(
          aliases: ['Firework'],
          objClass: kind.objClass,
          objData: FireworkEventData(kind: kind).toJson(),
        );
        await _pump(
          tester,
          _screen(kind, PvzLevelFile(objects: [event]), () {}),
        );
        await tester.tap(_cell(2, 1));
        await tester.pumpAndSettle();
        expect(_items(event, kind), [newFireworkPlacement(column: 3, row: 2)]);
        await tester.tap(_cell(2, 1));
        await tester.pumpAndSettle();
        expect(_items(event, kind), hasLength(1));
        final add = find.byKey(const ValueKey('addFirework'));
        expect(
          find.descendant(
            of: add,
            matching: find.text(
              lookupAppLocalizations(const Locale('en')).continueAdding,
            ),
          ),
          findsOneWidget,
        );
        await tester.tap(add);
        await tester.pumpAndSettle();
        expect(_items(event, kind), [
          newFireworkPlacement(column: 3, row: 2),
          newFireworkPlacement(column: 3, row: 2),
        ]);
        expect(tester.takeException(), isNull);
      },
    );

    testWidgets('${kind.name} returns an outside card to the sixth row', (
      tester,
    ) async {
      final event = _event(kind);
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
          event,
        ],
      );
      await _pump(tester, _screen(kind, level, () {}));
      expect(_cell(9, 5), findsOneWidget);
      await _copy(tester, _card('outside'));
      final items = _items(event, kind);
      expect(items.last, _item(-1, 8, marker: 'outside', health: 333));
      await _drag(tester, _card('outside').first, _cell(9, 5), card: true);
      expect(
        _items(event, kind)[3],
        _item(10, 6, marker: 'outside', health: 333),
      );
      expect(
        _items(event, kind).last,
        _item(-1, 8, marker: 'outside', health: 333),
      );
      expect(tester.takeException(), isNull);
    });

    for (final locale in ['zh', 'en', 'ru']) {
      testWidgets('${kind.name} has two localized $locale help sections', (
        tester,
      ) async {
        final event = _event(kind);
        final before = jsonEncode(event.toJson());
        await _pump(
          tester,
          _screen(kind, PvzLevelFile(objects: [event]), () {}),
          locale: locale,
          size: const Size(360, 700),
          textScale: 1.4,
        );
        await tester.tap(find.byKey(const ValueKey('fireworkHelp')));
        await tester.pumpAndSettle();
        final l10n = lookupAppLocalizations(Locale(locale));
        final dialog = find.byType(AlertDialog);
        expect(
          find.descendant(
            of: dialog,
            matching: find.text('• ${l10n.overview}'),
          ),
          findsOneWidget,
        );
        expect(
          find.descendant(
            of: dialog,
            matching: find.text('• ${l10n.fireworkHelpParametersTitle}'),
          ),
          findsOneWidget,
        );
        expect(
          find.descendant(
            of: dialog,
            matching: find.text(
              kind == FireworkEventKind.springFirecrackers
                  ? l10n.springFirecrackersHelpOverview
                  : l10n.summertimeFireworksHelpOverview,
            ),
          ),
          findsOneWidget,
        );
        expect(
          find.descendant(
            of: dialog,
            matching: find.text(l10n.fireworkHelpParameters),
          ),
          findsOneWidget,
        );
        expect(jsonEncode(event.toJson()), before);
        expect(tester.takeException(), isNull);
      });
    }
  }
}
