import 'dart:ui' show PointerDeviceKind;

import 'package:c_editor/plugin_api/native_viewports.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

void main() {
  testWidgets(
    'ordinary parent refresh keeps the confirmed gutter visible on every frame',
    (tester) async {
      final refresh = ValueNotifier(0);
      addTearDown(refresh.dispose);
      await tester.pumpWidget(
        MaterialApp(
          home: Center(
            child: SizedBox(
              width: 300,
              height: 200,
              child: ValueListenableBuilder<int>(
                valueListenable: refresh,
                builder: (context, value, _) => pluginListViewport(
                  'refresh',
                  20,
                  80,
                  0,
                  (_) {},
                  (i) => Text('ROW $i'),
                ),
              ),
            ),
          ),
        ),
      );
      await tester.pumpAndSettle();
      final controller = tester
          .widget<Scrollbar>(find.byType(Scrollbar))
          .controller;
      for (var i = 0; i < 5; i++) {
        refresh.value++;
        await tester.pump();
        expect(tester.getSize(find.byType(ListView)).width, 286);
        expect(
          tester.widget<Scrollbar>(find.byType(Scrollbar)).thumbVisibility,
          true,
        );
        expect(
          tester.widget<Scrollbar>(find.byType(Scrollbar)).controller,
          same(controller),
        );
        expect(tester.takeException(), isNull);
      }
    },
  );

  testWidgets(
    'grid widening removes a gutter which would prevent the fitting extra column',
    (tester) async {
      final width = ValueNotifier(280.0);
      addTearDown(width.dispose);
      await tester.pumpWidget(
        MaterialApp(
          home: Center(
            child: ValueListenableBuilder<double>(
              valueListenable: width,
              builder: (context, w, _) => SizedBox(
                width: w,
                height: 200,
                child: pluginGridViewport(
                  'adaptive-grid',
                  4,
                  80,
                  112,
                  0,
                  (_) {},
                  (i) => Text('GRID $i'),
                ),
              ),
            ),
          ),
        ),
      );
      await tester.pumpAndSettle();
      expect(tester.getSize(find.byType(GridView)).width, 266);
      expect(
        tester.widget<Scrollbar>(find.byType(Scrollbar)).thumbVisibility,
        true,
      );
      width.value = 300;
      await tester.pumpAndSettle();
      expect(tester.getSize(find.byType(GridView)).width, 300);
      expect(
        tester.widget<Scrollbar>(find.byType(Scrollbar)).thumbVisibility,
        false,
      );
      expect(tester.takeException(), isNull);
    },
  );

  testWidgets(
    'vertical gutter follows actual overflow after content and size changes',
    (tester) async {
      final count = ValueNotifier(1);
      final height = ValueNotifier(250.0);
      addTearDown(count.dispose);
      addTearDown(height.dispose);
      await tester.pumpWidget(
        MaterialApp(
          home: Center(
            child: ValueListenableBuilder<double>(
              valueListenable: height,
              builder: (context, h, _) => SizedBox(
                width: 300,
                height: h,
                child: ValueListenableBuilder<int>(
                  valueListenable: count,
                  builder: (context, n, _) => pluginListViewport(
                    'adaptive',
                    n,
                    80,
                    0,
                    (_) {},
                    (i) => Container(
                      height: 80,
                      color: Colors.green,
                      child: Text('$i'),
                    ),
                  ),
                ),
              ),
            ),
          ),
        ),
      );
      await tester.pumpAndSettle();
      expect(tester.getSize(find.byType(ListView)).width, 300);
      expect(
        tester.widget<Scrollbar>(find.byType(Scrollbar)).thumbVisibility,
        false,
      );
      count.value = 10;
      await tester.pumpAndSettle();
      expect(tester.getSize(find.byType(ListView)).width, 286);
      var bar = tester.widget<Scrollbar>(find.byType(Scrollbar));
      expect(bar.thumbVisibility, true);
      final controller = bar.controller!;
      final box = tester.getRect(find.byType(Scrollbar));
      final pointer = await tester.createGesture(kind: PointerDeviceKind.mouse);
      final start = Offset(box.right - 4, box.top + 25);
      await pointer.addPointer(location: start);
      await tester.pump();
      await pointer.down(start);
      await tester.pump(const Duration(milliseconds: 16));
      await pointer.moveBy(const Offset(0, 100));
      await tester.pump(const Duration(milliseconds: 16));
      await pointer.up();
      await tester.pumpAndSettle();
      expect(controller.offset, greaterThan(100));
      height.value = 1000;
      // The app surface still limits this to 600px, so make the list shorter too.
      count.value = 4;
      await tester.pumpAndSettle();
      expect(tester.getSize(find.byType(ListView)).width, 300);
      bar = tester.widget<Scrollbar>(find.byType(Scrollbar));
      expect(bar.controller, same(controller));
      expect(bar.thumbVisibility, false);
      height.value = 200;
      await tester.pumpAndSettle();
      expect(tester.getSize(find.byType(ListView)).width, 286);
      expect(tester.takeException(), isNull);
    },
  );

  testWidgets(
    'horizontal gutter is absent until content exceeds the viewport',
    (tester) async {
      final width = ValueNotifier(300.0);
      addTearDown(width.dispose);
      await tester.pumpWidget(
        MaterialApp(
          home: Center(
            child: SizedBox(
              width: 300,
              height: 180,
              child: ValueListenableBuilder<double>(
                valueListenable: width,
                builder: (context, w, _) => pluginHorizontalViewport(
                  'horizontal-adaptive',
                  Container(color: Colors.red),
                  w,
                  0,
                  (_) {},
                ),
              ),
            ),
          ),
        ),
      );
      await tester.pumpAndSettle();
      expect(tester.getSize(find.byType(SingleChildScrollView)).height, 180);
      expect(
        tester.widget<Scrollbar>(find.byType(Scrollbar)).thumbVisibility,
        false,
      );
      width.value = 650;
      await tester.pumpAndSettle();
      expect(tester.getSize(find.byType(SingleChildScrollView)).height, 166);
      final controller = tester
          .widget<Scrollbar>(find.byType(Scrollbar))
          .controller!;
      controller.jumpTo(350);
      await tester.pumpAndSettle();
      width.value = 200;
      await tester.pumpAndSettle();
      expect(tester.getSize(find.byType(SingleChildScrollView)).height, 180);
      expect(
        tester.widget<Scrollbar>(find.byType(Scrollbar)).thumbVisibility,
        false,
      );
      expect(
        tester.widget<Scrollbar>(find.byType(Scrollbar)).controller,
        same(controller),
      );
      expect(tester.takeException(), isNull);
    },
  );
}
