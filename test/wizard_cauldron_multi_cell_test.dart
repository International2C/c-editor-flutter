import 'dart:convert';

import 'package:c_editor/data/halloween_content.dart';
import 'package:c_editor/data/pvz_models.dart';
import 'package:c_editor/l10n/app_localizations.dart';
import 'package:c_editor/l10n/resource_names.dart';
import 'package:c_editor/screens/editor/halloween_placement_screen.dart';
import 'package:c_editor/theme/app_theme.dart';
import 'package:c_editor/widgets/editor_components.dart';
import 'package:c_editor/widgets/placement_item_header.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

PvzObject _object(List<Map<String, dynamic>> items) => PvzObject(
  aliases: ['Cauldrons'],
  objClass: cauldronClass,
  objData: {
    'InitialGridItemWizardCrucibles': items,
    'FutureModule': {'Enabled': true},
  },
);

List<Map> _items(PvzObject object) =>
    (object.objData['InitialGridItemWizardCrucibles'] as List).cast<Map>();

Finder _cardFor(Map item) => find.byWidgetPredicate(
  (widget) =>
      widget is PlacementDraggable &&
      identical(widget.item, item) &&
      widget.child is Card,
);

Finder _markedCard(String marker) => find.byWidgetPredicate(
  (widget) =>
      widget is PlacementDraggable &&
      widget.item is Map &&
      (widget.item as Map)['Marker'] == marker &&
      widget.child is Card,
);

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
  expect(
    tester
        .widget<Opacity>(
          find.descendant(of: state, matching: find.byType(Opacity)).first,
        )
        .opacity,
    active && !card ? lessThan(1) : 1,
  );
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

Future<void> _pump(
  WidgetTester tester,
  PvzObject object, {
  String language = 'en',
  bool dark = false,
  Size size = const Size(1400, 3200),
  double scale = 1,
  VoidCallback? onChanged,
}) async {
  tester.view.physicalSize = size;
  tester.view.devicePixelRatio = 1;
  addTearDown(tester.view.reset);
  await tester.pumpWidget(
    MaterialApp(
      theme: dark ? darkTheme : lightTheme,
      locale: Locale(language),
      localizationsDelegates: AppLocalizations.localizationsDelegates,
      supportedLocales: AppLocalizations.supportedLocales,
      builder: (context, child) => MediaQuery(
        data: MediaQuery.of(
          context,
        ).copyWith(textScaler: TextScaler.linear(scale)),
        child: child!,
      ),
      home: HalloweenPlacementScreen(
        rtid: 'RTID(Cauldrons@CurrentLevel)',
        levelFile: PvzLevelFile(objects: [object]),
        cauldron: true,
        onChanged: onChanged ?? () {},
        onBack: () {},
      ),
    ),
  );
  await tester.pumpAndSettle();
}

Future<void> _tap(WidgetTester tester, Finder target) async {
  await tester.ensureVisible(target);
  await tester.pumpAndSettle();
  await tester.tap(target);
  await tester.pumpAndSettle();
}

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();
  setUpAll(ResourceNames.ensureLoaded);

  testWidgets(
    'empty-cell action names cauldrons and appends independently editable copies',
    (tester) async {
      final object = _object([]);
      var changes = 0;
      await _pump(tester, object, onChanged: () => changes++);
      final l10n = lookupAppLocalizations(const Locale('en'));
      final add = find.byKey(const ValueKey('addWizardCauldron'));
      expect(
        find.descendant(of: add, matching: find.text(l10n.wizardCauldronAdd)),
        findsOneWidget,
      );
      expect(find.text(l10n.continueAdding), findsNothing);
      await _tap(tester, add);
      expect(_items(object), hasLength(1));
      expect(_items(object).single, newCauldron(0, 0));
      expect(
        find.descendant(of: add, matching: find.text(l10n.continueAdding)),
        findsOneWidget,
      );
      await _tap(tester, add);
      final items = _items(object);
      expect(items, hasLength(2));
      expect(items[0], items[1]);
      expect(identical(items[0], items[1]), isFalse);
      final first = items[0];
      final second = items[1];
      final field = find.byKey(
        ValueKey('${identityHashCode(first)}_CrucibleHitpoints'),
      );
      await tester.ensureVisible(field);
      await tester.enterText(field, '4567');
      await tester.pumpAndSettle();
      expect(first['CrucibleHitpoints'], 4567);
      expect(second['CrucibleHitpoints'], 3000);
      await _tap(tester, find.byKey(const ValueKey('placementCell_0_0')));
      expect(items, hasLength(2));
      expect(changes, 3);
      await _tap(tester, find.byKey(const ValueKey('placementCell_2_1')));
      expect(_items(object), hasLength(3));
      expect(_items(object).last, newCauldron(2, 1));
      expect(object.objData['FutureModule'], {'Enabled': true});
      expect(tester.takeException(), isNull);
    },
  );

  testWidgets(
    'adding into an imported stack preserves distinct items and per-item copy, move and removal',
    (tester) async {
      final object = _object([
        {
          ...newCauldron(0, 0),
          'Marker': 'first',
          'FutureItem': {
            'Values': [1, 2],
          },
        },
        {...newCauldron(0, 0), 'Marker': 'second', 'BoilingDuration': 17},
        {...newCauldron(1, 0), 'Marker': 'target'},
      ]);
      final imported = jsonEncode(object.objData);
      await _pump(tester, object);
      expect(jsonEncode(object.objData), imported);
      await _tap(tester, find.byKey(const ValueKey('addWizardCauldron')));
      final items = _items(object);
      expect(items, hasLength(4));
      expect(items.where((item) => item['GridX'] == 0), hasLength(3));
      final first = items.first;
      final firstCard = _cardFor(first);
      await _tap(
        tester,
        find.descendant(
          of: firstCard,
          matching: find.byType(PlacementCopyButton),
        ),
      );
      expect(items, hasLength(5));
      final clone = items.last;
      expect(clone, first);
      expect(identical(clone, first), isFalse);
      expect(identical(clone['FutureItem'], first['FutureItem']), isFalse);
      expect(
        identical(clone['FutureItem']['Values'], first['FutureItem']['Values']),
        isFalse,
      );
      final cloneCard = _cardFor(clone);
      await tester.ensureVisible(cloneCard);
      await tester.pumpAndSettle();
      final beforeMove = jsonEncode(object.objData);
      final target = find.byKey(const ValueKey('placementCell_1_0'));
      final gesture = await tester.startGesture(
        tester.getTopLeft(cloneCard) + const Offset(20, 20),
      );
      await tester.pump(const Duration(milliseconds: 220));
      expect(
        find.byKey(const ValueKey('placementDragFeedback')),
        findsOneWidget,
      );
      _checkDragSource(tester, cloneCard, active: true, card: true);
      _checkDragSource(tester, firstCard, active: false, card: true);
      _checkDragSource(
        tester,
        find
            .ancestor(
              of: find.byKey(const ValueKey('placementCell_0_0')),
              matching: find.byType(PlacementDraggable),
            )
            .first,
        active: false,
        card: false,
      );
      expect(jsonEncode(object.objData), beforeMove);
      await gesture.moveTo(tester.getCenter(target));
      await tester.pump();
      await gesture.up();
      await tester.pumpAndSettle();
      expect(clone['GridX'], 1);
      expect(first['GridX'], 0);
      expect(items.where((item) => item['GridX'] == 1), hasLength(2));
      expect(items.where((item) => item['GridX'] == 0), hasLength(3));
      _checkDragSource(tester, _cardFor(clone), active: false, card: true);
      expect(find.byKey(const ValueKey('placementDragStatus')), findsNothing);
      expect(clone['CrucibleHitpoints'], first['CrucibleHitpoints']);
      expect(clone['FutureItem'], first['FutureItem']);
      final cellBadge = find.descendant(
        of: target,
        matching: find.byType(GridCellCountBadge),
      );
      expect(cellBadge, findsOneWidget);
      expect(tester.widget<GridCellCountBadge>(cellBadge).label, '+1');
      final remove = find.descendant(
        of: _cardFor(clone),
        matching: find.byKey(const ValueKey('deleteSelectedWizardCauldron')),
      );
      final l10n = lookupAppLocalizations(const Locale('en'));
      await _tap(tester, remove);
      await _tap(
        tester,
        find.descendant(
          of: find.byType(AlertDialog),
          matching: find.text(l10n.cancel),
        ),
      );
      expect(items, hasLength(5));
      await _tap(tester, remove);
      await _tap(
        tester,
        find.descendant(
          of: find.byType(AlertDialog),
          matching: find.text(l10n.remove),
        ),
      );
      expect(items, hasLength(4));
      expect(items.contains(clone), isFalse);
      expect(items.contains(first), isTrue);
      expect(
        items.singleWhere(
          (item) => item['Marker'] == 'second',
        )['BoilingDuration'],
        17,
      );
      expect(object.objData['FutureModule'], {'Enabled': true});
      expect(tester.takeException(), isNull);
    },
  );

  for (final language in ['zh', 'en', 'ru']) {
    for (final dark in [false, true]) {
      testWidgets(
        '$language cauldron header and named empty-cell action fit narrow large text dark=$dark',
        (tester) async {
          final object = _object([
            {...newCauldron(0, 0), 'Marker': 'narrow'},
          ]);
          await _pump(
            tester,
            object,
            language: language,
            dark: dark,
            size: const Size(296, 900),
            scale: 1.5,
          );
          final card = _markedCard('narrow');
          final item = tester.widget<PlacementDraggable>(card).item as Map;
          final header = find.descendant(
            of: card,
            matching: find.byType(PlacementItemHeader),
          );
          final code = find.descendant(
            of: header,
            matching: find.text('wizard_crucible'),
          );
          expect(tester.getSize(code).width, greaterThanOrEqualTo(140));
          expect(tester.getSize(code).height, lessThan(80));
          final health = find.byKey(
            ValueKey('${identityHashCode(item)}_CrucibleHitpoints'),
          );
          final copy = find.descendant(
            of: header,
            matching: find.byType(PlacementCopyButton),
          );
          final remove = find.descendant(
            of: header,
            matching: find.byKey(
              const ValueKey('deleteSelectedWizardCauldron'),
            ),
          );
          expect(
            tester.getRect(copy).bottom,
            lessThanOrEqualTo(tester.getRect(health).top),
          );
          expect(
            tester.getRect(remove).bottom,
            lessThanOrEqualTo(tester.getRect(health).top),
          );
          expect(tester.getSize(copy), const Size(48, 48));
          expect(
            tester.getRect(remove).left - tester.getRect(copy).right,
            greaterThanOrEqualTo(12),
          );
          final l10n = lookupAppLocalizations(Locale(language));
          await _tap(tester, find.byKey(const ValueKey('placementCell_1_1')));
          // Tapping a blank cell keeps the existing direct-placement shortcut.
          expect(_items(object), hasLength(2));
          expect(find.text(l10n.continueAdding), findsOneWidget);
          // Removing its only item turns the footer into a named Add action.
          await _tap(
            tester,
            find.byKey(const ValueKey('deleteSelectedWizardCauldron')),
          );
          await _tap(
            tester,
            find.descendant(
              of: find.byType(AlertDialog),
              matching: find.text(l10n.remove),
            ),
          );
          expect(find.text(l10n.wizardCauldronAdd), findsOneWidget);
          expect(find.text(l10n.continueAdding), findsNothing);
          expect(tester.takeException(), isNull);
        },
      );
    }
  }
}
