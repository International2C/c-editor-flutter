import 'package:c_editor/l10n/app_localizations.dart';
import 'package:c_editor/widgets/editor_components.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

Future<void> _pump(
  WidgetTester tester, {
  required VoidCallback copy,
  required VoidCallback remove,
  required VoidCallback move,
  ThemeData? theme,
}) async {
  final scope = Object();
  await tester.pumpWidget(
    MaterialApp(
      theme: theme,
      localizationsDelegates: AppLocalizations.localizationsDelegates,
      supportedLocales: AppLocalizations.supportedLocales,
      home: Scaffold(
        body: PlacementDragScrollArea(
          child: Column(
            children: [
              PlacementDraggable(
                scope: scope,
                item: Object(),
                feedback: const Icon(Icons.eco),
                child: Card(
                  child: SizedBox(
                    width: 140,
                    child: EditorItemCardBody(
                      icon: const SizedBox(
                        key: ValueKey('sideCardArt'),
                        width: 64,
                        height: 64,
                        child: ColoredBox(color: Colors.green),
                      ),
                      onCopy: copy,
                      onDelete: remove,
                      child: const Padding(
                        padding: EdgeInsets.all(8),
                        child: Text(
                          'A complete item name beneath the artwork and side actions',
                        ),
                      ),
                    ),
                  ),
                ),
              ),
              const SizedBox(height: 30),
              PlacementDropTarget(
                scope: scope,
                column: 1,
                row: 0,
                onMove: (_, _, _) => move(),
                child: const SizedBox(
                  key: ValueKey('sideCardDestination'),
                  width: 120,
                  height: 120,
                  child: ColoredBox(color: Colors.blue),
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

void main() {
  for (final brightness in Brightness.values) {
    testWidgets('side actions retain quiet gray circles in $brightness', (
      tester,
    ) async {
      final theme = ThemeData(brightness: brightness);
      await _pump(
        tester,
        copy: () {},
        remove: () {},
        move: () {},
        theme: theme,
      );
      for (final key in ['placementCopy', 'placementDelete']) {
        final button = tester.widget<IconButton>(find.byKey(ValueKey(key)));
        final background = button.style!.backgroundColor!.resolve({})!;
        expect(background.a, greaterThan(0));
        expect(background.a, lessThan(.2));
        expect(button.style!.shape!.resolve({}), isA<CircleBorder>());
      }
      expect(tester.takeException(), isNull);
    });
  }

  testWidgets(
    'side action taps invoke only their action and do not start dragging',
    (tester) async {
      var copies = 0, deletions = 0, moves = 0;
      await _pump(
        tester,
        copy: () => copies++,
        remove: () => deletions++,
        move: () => moves++,
      );
      await tester.tap(find.byKey(const ValueKey('placementCopy')));
      await tester.tap(find.byKey(const ValueKey('placementDelete')));
      await tester.pumpAndSettle();
      expect(copies, 1);
      expect(deletions, 1);
      expect(moves, 0);
      expect(find.byKey(const ValueKey('placementDragFeedback')), findsNothing);
    },
  );

  for (final action in ['placementCopy', 'placementDelete']) {
    testWidgets('holding $action cannot drag the surrounding item card', (
      tester,
    ) async {
      var copies = 0, deletions = 0, moves = 0;
      await _pump(
        tester,
        copy: () => copies++,
        remove: () => deletions++,
        move: () => moves++,
      );
      final gesture = await tester.startGesture(
        tester.getCenter(find.byKey(ValueKey(action))),
      );
      await tester.pump(const Duration(milliseconds: 300));
      expect(find.byKey(const ValueKey('placementDragFeedback')), findsNothing);
      await gesture.moveTo(
        tester.getCenter(find.byKey(const ValueKey('sideCardDestination'))),
      );
      await gesture.up();
      await tester.pumpAndSettle();
      expect(copies, 0);
      expect(deletions, 0);
      expect(moves, 0);
    });
  }

  testWidgets('dragging artwork moves the item without pressing side actions', (
    tester,
  ) async {
    var copies = 0, deletions = 0, moves = 0;
    await _pump(
      tester,
      copy: () => copies++,
      remove: () => deletions++,
      move: () => moves++,
    );
    final gesture = await tester.startGesture(
      tester.getCenter(find.byKey(const ValueKey('sideCardArt'))),
    );
    await tester.pump(const Duration(milliseconds: 300));
    expect(find.byKey(const ValueKey('placementDragFeedback')), findsOneWidget);
    await gesture.moveTo(
      tester.getCenter(find.byKey(const ValueKey('sideCardDestination'))),
    );
    await tester.pump();
    await gesture.up();
    await tester.pumpAndSettle();
    expect(copies, 0);
    expect(deletions, 0);
    expect(moves, 1);
    expect(tester.takeException(), isNull);
  });
}
