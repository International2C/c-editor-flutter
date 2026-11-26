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

void main() {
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
