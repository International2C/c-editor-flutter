import 'package:c_editor/widgets/app_ui_scaler.dart';
import 'package:c_editor/widgets/placement_transfer_widgets.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

Future<void> _pumpArea(
  WidgetTester tester, {
  required Object scope,
  required Object item,
  required void Function(Object, int, int) onMove,
  required ScrollController controller,
  Object? targetScope,
  double scale = 1,
  int sourceRow = 0,
  int rows = 16,
}) async {
  tester.view.physicalSize = const Size(800, 600);
  tester.view.devicePixelRatio = 1;
  addTearDown(tester.view.reset);
  await tester.pumpWidget(
    MaterialApp(
      builder: (context, child) =>
          AppUiScaler(scale: scale, wrapMessenger: false, child: child!),
      home: Scaffold(
        body: PlacementDragScrollArea(
          child: Column(
            children: [
              const SizedBox(height: 64, child: Text('Page heading')),
              Expanded(
                child: SingleChildScrollView(
                  key: const ValueKey('viewport'),
                  controller: controller,
                  child: Column(
                    children: [
                      for (var row = 0; row < rows; row++)
                        PlacementDropTarget(
                          key: ValueKey('cell-$row'),
                          scope: targetScope ?? scope,
                          column: 0,
                          row: row,
                          onMove: onMove,
                          child: SizedBox(
                            width: double.infinity,
                            height: 80,
                            child: row == sourceRow
                                ? PlacementDraggable(
                                    key: const ValueKey('source'),
                                    scope: scope,
                                    item: item,
                                    feedback: const Icon(Icons.eco),
                                    child: const Card(
                                      child: Center(
                                        child: Text('Full item card'),
                                      ),
                                    ),
                                  )
                                : Center(child: Text('Cell $row')),
                          ),
                        ),
                    ],
                  ),
                ),
              ),
            ],
          ),
        ),
      ),
    ),
  );
  await tester.pumpAndSettle();
}

Future<TestGesture> _start(WidgetTester tester) async {
  final gesture = await tester.startGesture(
    tester.getCenter(find.byKey(const ValueKey('source'))),
  );
  await tester.pump(const Duration(milliseconds: 220));
  expect(find.byKey(const ValueKey('placementDragFeedback')), findsOneWidget);
  return gesture;
}

// Equal-looking placements still need separate drag identities.
class _EqualPlacementValue {
  _EqualPlacementValue(this.value);
  final String value;

  @override
  bool operator ==(Object other) =>
      other is _EqualPlacementValue && other.value == value;

  @override
  int get hashCode => value.hashCode;
}

const _duplicateSourceKeys = [
  'duplicate-grid-first',
  'duplicate-grid-second',
  'duplicate-card-first',
  'duplicate-card-second',
  'duplicate-card-other-scope',
];

Future<void> _pumpDuplicatePlacements(
  WidgetTester tester, {
  required Object scope,
  required Object otherScope,
  required Object first,
  required Object second,
  required Brightness brightness,
  required void Function(Object, int, int) onMove,
}) async {
  tester.view.physicalSize = const Size(800, 700);
  tester.view.devicePixelRatio = 1;
  addTearDown(tester.view.reset);

  Widget source(String key, Object item, {bool card = false, Object? inScope}) {
    final draggable = PlacementDraggable(
      key: ValueKey(key),
      scope: inScope ?? scope,
      item: item,
      feedback: const Icon(Icons.eco),
      child: card
          ? const Card(
              child: SizedBox(
                width: 180,
                height: 150,
                child: Center(child: Text('Same plant')),
              ),
            )
          : const SizedBox(
              width: 100,
              height: 100,
              child: Icon(Icons.eco, size: 48),
            ),
    );
    return card
        ? draggable
        : PlacementDropTarget(
            scope: scope,
            column: identical(item, first) ? 0 : 1,
            row: 0,
            onMove: onMove,
            child: draggable,
          );
  }

  await tester.pumpWidget(
    MaterialApp(
      theme: ThemeData(brightness: brightness),
      home: Scaffold(
        body: PlacementDragScrollArea(
          child: SingleChildScrollView(
            child: Column(
              children: [
                const SizedBox(height: 70),
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceEvenly,
                  children: [
                    source(_duplicateSourceKeys[0], first),
                    source(_duplicateSourceKeys[1], second),
                    PlacementDropTarget(
                      scope: scope,
                      column: 3,
                      row: 2,
                      onMove: onMove,
                      child: const SizedBox(
                        key: ValueKey('duplicate-destination'),
                        width: 100,
                        height: 100,
                        child: ColoredBox(color: Colors.blue),
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 50),
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceEvenly,
                  children: [
                    source(_duplicateSourceKeys[2], first, card: true),
                    source(_duplicateSourceKeys[3], second, card: true),
                    source(
                      _duplicateSourceKeys[4],
                      first,
                      card: true,
                      inScope: otherScope,
                    ),
                  ],
                ),
              ],
            ),
          ),
        ),
      ),
    ),
  );
  await tester.pumpAndSettle();
}

void _expectSourceFeedback(
  WidgetTester tester,
  String sourceKey, {
  required bool active,
}) {
  final feedback = find.descendant(
    of: find.byKey(ValueKey(sourceKey)),
    matching: find.byType(PlacementDragSourceFeedback),
  );
  expect(feedback, findsOneWidget);
  final card = sourceKey.contains('-card-');
  final visual = tester.widget<PlacementDragSourceFeedback>(feedback);
  expect(visual.active, active);
  expect(visual.showStatus, card);
  final decorator = tester.widget<DecoratedBox>(
    find.descendant(of: feedback, matching: find.byType(DecoratedBox)).first,
  );
  final opacity = tester.widget<Opacity>(
    find.descendant(of: feedback, matching: find.byType(Opacity)).first,
  );
  final decoration = decorator.decoration as BoxDecoration;
  final status = find.descendant(
    of: feedback,
    matching: find.byKey(const ValueKey('placementDragStatus')),
  );
  if (active && card) {
    // Keep names and numeric configuration readable while clearly identifying
    // the matching card among otherwise identical placements.
    expect(opacity.opacity, 1);
    expect(decorator.position, DecorationPosition.foreground);
    expect(decoration.color!.a, greaterThan(0));
    expect(decoration.color!.a, lessThan(0.2));
    final border = decoration.border! as Border;
    expect(border.top.width, greaterThanOrEqualTo(2));
    expect(border.top.color.a, 1);
    expect(border.top.color.g, greaterThan(border.top.color.r));
    expect(border.top.color.g, greaterThan(border.top.color.b));
    expect(status, findsOneWidget);
    expect(
      find.descendant(of: status, matching: find.text('Dragging')),
      findsOneWidget,
    );
  } else {
    if (active) {
      expect(opacity.opacity, greaterThan(0));
      expect(opacity.opacity, lessThan(1));
    } else {
      expect(opacity.opacity, 1);
    }
    expect(decoration.border, isNull);
    expect(decoration.color, isNull);
    expect(status, findsNothing);
  }
}

void _expectIconOnlyFeedback(WidgetTester tester) {
  final feedback = find.byKey(const ValueKey('placementDragFeedback'));
  expect(feedback, findsOneWidget);
  expect(tester.getSize(feedback), const Size(48, 48));
  expect(
    find.descendant(of: feedback, matching: find.byType(Card)),
    findsNothing,
  );
  expect(
    find.descendant(
      of: feedback,
      matching: find.byType(PlacementDragSourceFeedback),
    ),
    findsNothing,
  );
  expect(
    tester
        .widget<Material>(
          find.descendant(of: feedback, matching: find.byType(Material)),
        )
        .type,
    MaterialType.transparency,
  );
}

void main() {
  testWidgets(
    'grid drag marks its exact matching card and cancellation restores all sources',
    (tester) async {
      final scope = _EqualPlacementValue('scope');
      final otherScope = _EqualPlacementValue('scope');
      final first = _EqualPlacementValue('plant');
      final second = _EqualPlacementValue('plant');
      final moves = <(Object, int, int)>[];
      await _pumpDuplicatePlacements(
        tester,
        scope: scope,
        otherScope: otherScope,
        first: first,
        second: second,
        brightness: Brightness.light,
        onMove: (item, x, y) => moves.add((item, x, y)),
      );
      final sizes = {
        for (final key in _duplicateSourceKeys)
          key: tester.getSize(find.byKey(ValueKey(key))),
      };
      for (final key in _duplicateSourceKeys) {
        _expectSourceFeedback(tester, key, active: false);
      }

      final gesture = await tester.startGesture(
        tester.getCenter(find.byKey(ValueKey(_duplicateSourceKeys[0]))),
      );
      await tester.pump(const Duration(milliseconds: 220));
      _expectIconOnlyFeedback(tester);
      for (final key in _duplicateSourceKeys) {
        _expectSourceFeedback(
          tester,
          key,
          active:
              key == _duplicateSourceKeys[0] || key == _duplicateSourceKeys[2],
        );
        expect(tester.getSize(find.byKey(ValueKey(key))), sizes[key]);
      }

      await gesture.moveTo(
        tester.getCenter(find.byKey(const ValueKey('duplicate-destination'))),
      );
      await tester.pump();
      await gesture.cancel();
      await tester.pumpAndSettle();
      expect(moves, isEmpty);
      for (final key in _duplicateSourceKeys) {
        _expectSourceFeedback(tester, key, active: false);
      }
      expect(find.byKey(const ValueKey('placementDragStatus')), findsNothing);
      expect(find.byKey(const ValueKey('placementDragFeedback')), findsNothing);
      expect(tester.takeException(), isNull);
    },
  );

  testWidgets(
    'duplicate card drag marks only its own grid icon and clears after a successful drop',
    (tester) async {
      final first = _EqualPlacementValue('plant');
      final second = _EqualPlacementValue('plant');
      final moves = <(Object, int, int)>[];
      await _pumpDuplicatePlacements(
        tester,
        scope: _EqualPlacementValue('scope'),
        otherScope: _EqualPlacementValue('scope'),
        first: first,
        second: second,
        brightness: Brightness.dark,
        onMove: (item, x, y) => moves.add((item, x, y)),
      );
      final gesture = await tester.startGesture(
        tester.getCenter(find.byKey(ValueKey(_duplicateSourceKeys[3]))),
      );
      await tester.pump(const Duration(milliseconds: 220));
      _expectIconOnlyFeedback(tester);
      for (final key in _duplicateSourceKeys) {
        _expectSourceFeedback(
          tester,
          key,
          active:
              key == _duplicateSourceKeys[1] || key == _duplicateSourceKeys[3],
        );
      }

      await gesture.moveTo(
        tester.getCenter(find.byKey(const ValueKey('duplicate-destination'))),
      );
      await tester.pump();
      await gesture.up();
      await tester.pumpAndSettle();
      expect(moves, hasLength(1));
      expect(identical(moves.single.$1, second), isTrue);
      expect((moves.single.$2, moves.single.$3), (3, 2));
      for (final key in _duplicateSourceKeys) {
        _expectSourceFeedback(tester, key, active: false);
      }
      expect(find.byKey(const ValueKey('placementDragStatus')), findsNothing);
      expect(find.byKey(const ValueKey('placementDragFeedback')), findsNothing);
      expect(tester.takeException(), isNull);
    },
  );

  testWidgets('copy action has no persistent filled background', (
    tester,
  ) async {
    await tester.pumpWidget(
      MaterialApp(
        home: Scaffold(body: PlacementCopyButton(size: 48, onPressed: () {})),
      ),
    );
    final copy = tester.widget<IconButton>(
      find.byKey(const ValueKey('placementCopy')),
    );
    expect(copy.style?.backgroundColor?.resolve({}), isNull);
    expect(
      tester.getSize(find.byType(PlacementCopyButton)),
      const Size(48, 48),
    );
  });

  for (final scale in [0.85, 1.0, 1.4]) {
    testWidgets('icon-only card drag uses pointer cell at scale $scale', (
      tester,
    ) async {
      final scope = Object();
      final item = Object();
      final controller = ScrollController();
      addTearDown(controller.dispose);
      final moves = <(Object, int, int)>[];
      await _pumpArea(
        tester,
        scope: scope,
        item: item,
        controller: controller,
        scale: scale,
        onMove: (item, x, y) => moves.add((item, x, y)),
      );
      final gesture = await _start(tester);
      final feedback = find.byKey(const ValueKey('placementDragFeedback'));
      expect(tester.getSize(feedback), const Size(48, 48));
      expect(
        find.descendant(of: feedback, matching: find.byType(Card)),
        findsNothing,
      );
      final material = tester.widget<Material>(
        find.descendant(of: feedback, matching: find.byType(Material)),
      );
      expect(material.type, MaterialType.transparency);
      expect(material.clipBehavior, Clip.none);
      expect(controller.offset, 0);
      await gesture.moveTo(
        tester.getCenter(find.byKey(const ValueKey('cell-2'))),
      );
      await tester.pump();
      await gesture.up();
      await tester.pumpAndSettle();
      expect(moves, [(item, 0, 2)]);
      expect(feedback, findsNothing);
      expect(tester.takeException(), isNull);
    });
  }

  testWidgets('cancelling over a cell never commits a move', (tester) async {
    final controller = ScrollController();
    addTearDown(controller.dispose);
    var moves = 0;
    await _pumpArea(
      tester,
      scope: Object(),
      item: Object(),
      controller: controller,
      onMove: (_, _, _) => moves++,
    );
    final gesture = await _start(tester);
    await gesture.moveTo(
      tester.getCenter(find.byKey(const ValueKey('cell-2'))),
    );
    await tester.pump();
    await gesture.cancel();
    await tester.pumpAndSettle();
    expect(moves, 0);
    expect(find.byKey(const ValueKey('placementDragFeedback')), findsNothing);
    expect(tester.takeException(), isNull);
  });

  testWidgets('drop targets reject another editor scope', (tester) async {
    final controller = ScrollController();
    addTearDown(controller.dispose);
    var moves = 0;
    await _pumpArea(
      tester,
      scope: Object(),
      targetScope: Object(),
      item: Object(),
      controller: controller,
      onMove: (_, _, _) => moves++,
    );
    final gesture = await _start(tester);
    await gesture.moveTo(
      tester.getCenter(find.byKey(const ValueKey('cell-2'))),
    );
    await tester.pump();
    await gesture.up();
    await tester.pumpAndSettle();
    expect(moves, 0);
  });

  for (final upwards in [true, false]) {
    testWidgets(
      'edge scroll ${upwards ? 'up' : 'down'} drops into actual cell with stationary pointer',
      (tester) async {
        final controller = ScrollController();
        addTearDown(controller.dispose);
        final item = Object();
        final moves = <(Object, int, int)>[];
        await _pumpArea(
          tester,
          scope: Object(),
          item: item,
          controller: controller,
          sourceRow: upwards ? 12 : 0,
          onMove: (item, x, y) => moves.add((item, x, y)),
        );
        if (upwards) {
          controller.jumpTo(880);
          await tester.pump();
        }
        final before = controller.offset;
        final gesture = await _start(tester);
        expect(
          controller.offset,
          before,
          reason: 'Starting drag must not scroll',
        );
        final viewport = tester.getRect(find.byKey(const ValueKey('viewport')));
        await gesture.moveTo(
          Offset(
            viewport.center.dx,
            upwards ? viewport.top + 2 : viewport.bottom - 2,
          ),
        );
        for (var i = 0; i < 100; i++) {
          await tester.pump(const Duration(milliseconds: 16));
        }
        expect(
          controller.offset,
          upwards ? 0 : controller.position.maxScrollExtent,
        );
        await gesture.up();
        await tester.pumpAndSettle();
        expect(moves, [(item, 0, upwards ? 0 : 15)]);
        expect(tester.takeException(), isNull);
      },
    );
  }
}
