import 'package:c_editor/l10n/app_localizations.dart';
import 'package:c_editor/widgets/cannon_lane_canvas.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

Future<void> _pump(
  WidgetTester tester, {
  Size size = const Size(1200, 900),
  List<dynamic> points = const [],
  Rect? field,
  ValueChanged<Offset>? onAdd,
  ValueChanged<int>? onDelete,
  String locale = 'zh',
}) async {
  tester.view.physicalSize = size;
  tester.view.devicePixelRatio = 1;
  addTearDown(tester.view.reset);
  await tester.pumpWidget(
    MaterialApp(
      locale: Locale(locale),
      localizationsDelegates: AppLocalizations.localizationsDelegates,
      supportedLocales: AppLocalizations.supportedLocales,
      home: Scaffold(
        body: SingleChildScrollView(
          padding: const EdgeInsets.all(16),
          child: CannonLaneCanvas(
            points: points,
            playfieldBounds: field,
            onAdd: onAdd ?? (_) {},
            onDeletePoint: onDelete ?? (_) {},
          ),
        ),
      ),
    ),
  );
  await tester.pumpAndSettle();
}

void main() {
  for (final size in [
    const Size(2520, 1454),
    const Size(1280, 400),
    const Size(360, 800),
  ]) {
    testWidgets('coordinate canvas fits the visible viewport at $size', (
      tester,
    ) async {
      await _pump(tester, size: size);
      final canvas = tester.getRect(
        find.byKey(const ValueKey('cannonLaneGrid')),
      );
      expect(canvas.width, lessThanOrEqualTo(900));
      expect(canvas.height, lessThanOrEqualTo(450));
      expect(canvas.height, lessThanOrEqualTo(size.height / 2));
      expect(canvas.bottom, lessThan(size.height));
      expect(canvas.left, greaterThanOrEqualTo(16));
      expect(canvas.right, lessThanOrEqualTo(size.width - 16));
      expect(canvas.width / canvas.height, closeTo(4 / 3, 1e-8));
      expect(tester.takeException(), isNull);
    });
  }

  testWidgets('tapping a marker requests deletion without adding a point', (
    tester,
  ) async {
    final added = <Offset>[];
    final deleted = <int>[];
    await _pump(
      tester,
      points: [
        {'x': 'unknown', 'y': 300},
        {'x': 400, 'y': 300, 'FuturePoint': true},
      ],
      onAdd: added.add,
      onDelete: deleted.add,
    );
    await tester.tapAt(
      tester.getCenter(find.byKey(const ValueKey('cannonLaneGrid'))),
    );
    expect(deleted, [1]);
    expect(added, isEmpty);
    expect(tester.takeException(), isNull);
  });

  testWidgets('empty coordinate clicks retain absolute expanded coordinates', (
    tester,
  ) async {
    final added = <Offset>[];
    final deleted = <int>[];
    await _pump(
      tester,
      points: [
        {'x': -128, 'y': -64},
        {'x': 896, 'y': 704},
      ],
      onAdd: added.add,
      onDelete: deleted.add,
    );
    final grid = find.byKey(const ValueKey('cannonLaneGrid'));
    final size = tester.getSize(grid);
    await tester.tapAt(
      tester.getTopLeft(grid) + Offset(size.width / 4, size.height * .75),
    );
    expect(added.single.dx, closeTo(128, 1e-8));
    expect(added.single.dy, closeTo(512, 1e-8));
    expect(deleted, isEmpty);
    expect(find.text('x: -128–896   y: -64–704'), findsOneWidget);
    expect(tester.takeException(), isNull);
  });

  for (final locale in ['zh', 'en', 'ru']) {
    testWidgets('playfield frame maps to its absolute bounds in $locale', (
      tester,
    ) async {
      const field = Rect.fromLTRB(200, 160, 776, 560);
      await _pump(tester, field: field, locale: locale);
      final grid = tester.getRect(find.byKey(const ValueKey('cannonLaneGrid')));
      final frame = tester.getRect(
        find.byKey(const ValueKey('cannonLanePlayfield')),
      );
      expect(frame.left, closeTo(grid.left + grid.width * 200 / 800, 1e-8));
      expect(frame.top, closeTo(grid.top + grid.height * 160 / 600, 1e-8));
      expect(frame.width, closeTo(grid.width * field.width / 800, 1e-8));
      expect(frame.height, closeTo(grid.height * field.height / 600, 1e-8));
      final decoration =
          tester
                  .widget<DecoratedBox>(
                    find.byKey(const ValueKey('cannonLanePlayfield')),
                  )
                  .decoration
              as BoxDecoration;
      expect(decoration.border, isNotNull);
      expect(decoration.color!.a, lessThan(.2));
      expect(
        find.text(lookupAppLocalizations(Locale(locale)).cannonPlayfield),
        findsOneWidget,
      );
      expect(tester.takeException(), isNull);
    });
  }

  testWidgets('extreme ranges stay bounded and preserve exact central input', (
    tester,
  ) async {
    final added = <Offset>[];
    await _pump(
      tester,
      points: [
        {'x': -1e300, 'y': -1e300},
        {'x': 1e300, 'y': 1e300},
      ],
      onAdd: added.add,
    );
    await tester.tapAt(
      tester.getCenter(find.byKey(const ValueKey('cannonLaneGrid'))),
    );
    expect(added, [Offset.zero]);
    expect(tester.takeException(), isNull);
  });
}
