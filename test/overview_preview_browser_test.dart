import 'package:c_editor/screens/level_overview/overview_preview_browser.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

const _sidebarKey = ValueKey('sidebar');
const _previewKey = ValueKey('preview');

Widget _browserApp({
  required double width,
  required ScrollController controller,
  required Widget preview,
  int routeCount = 3,
}) => MaterialApp(
  home: Scaffold(
    body: SingleChildScrollView(
      child: Align(
        alignment: Alignment.topLeft,
        child: SizedBox(
          width: width,
          child: OverviewPreviewBrowser(
            sidebar: OverviewPreviewSidebar(
              key: _sidebarKey,
              labels: [
                for (var index = 0; index < routeCount; index++)
                  'Route ${index + 1}',
              ],
              selectedIndex: 0,
              onSelected: (_) {},
              controller: controller,
              accentColor: Colors.green,
            ),
            preview: preview,
          ),
        ),
      ),
    ),
  ),
);

void _expectBrowserGeometry(WidgetTester tester, double width) {
  final sidebar = tester.getRect(find.byKey(_sidebarKey));
  final preview = tester.getRect(find.byKey(_previewKey));
  if (width >= 450) {
    expect(sidebar.width, 160);
    expect(sidebar.height, closeTo(preview.height, 0.01));
    expect(sidebar.top, closeTo(preview.top, 0.01));
    expect(sidebar.bottom, closeTo(preview.bottom, 0.01));
    expect(sidebar.right + 20, closeTo(preview.left, 0.01));
    expect(preview.width, closeTo(width - 180, 0.01));
  } else {
    expect(sidebar.width, width);
    expect(sidebar.height, 120);
    expect(sidebar.left, closeTo(preview.left, 0.01));
    expect(sidebar.bottom + 20, closeTo(preview.top, 0.01));
    expect(preview.width, closeTo(width, 0.01));
  }
}

void main() {
  for (final width in [450.0, 449.0]) {
    testWidgets('overview browser adapts at the 450px boundary ($width)', (
      tester,
    ) async {
      tester.view.devicePixelRatio = 1;
      tester.view.physicalSize = const Size(800, 900);
      addTearDown(tester.view.reset);
      final controller = ScrollController();
      addTearDown(controller.dispose);
      await tester.pumpWidget(
        _browserApp(
          width: width,
          controller: controller,
          preview: const SizedBox(
            key: _previewKey,
            width: double.infinity,
            height: 300,
          ),
        ),
      );
      await tester.pumpAndSettle();

      _expectBrowserGeometry(tester, width);
      expect(tester.getSize(find.byKey(_previewKey)).height, 300);
      expect(controller.hasClients, isTrue);
      expect(tester.takeException(), isNull);
    });
  }

  for (final canvasHeight in [180.0, 560.0]) {
    testWidgets(
      'sidebar follows a ${canvasHeight + 52}px preview on the first frame',
      (tester) async {
        tester.view.devicePixelRatio = 1;
        tester.view.physicalSize = const Size(800, 900);
        addTearDown(tester.view.reset);
        final controller = ScrollController();
        addTearDown(controller.dispose);

        await tester.pumpWidget(
          _browserApp(
            width: 700,
            controller: controller,
            routeCount: 40,
            preview: Column(
              key: _previewKey,
              mainAxisSize: MainAxisSize.min,
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                const SizedBox(height: 40, child: Text('Preview details')),
                const SizedBox(height: 12),
                SizedBox(height: canvasHeight),
              ],
            ),
          ),
        );

        // The full preview, including its heading and spacing, determines both
        // heights without waiting for a later frame to measure and rebuild.
        expect(
          tester.getSize(find.byKey(_previewKey)).height,
          closeTo(canvasHeight + 52, 0.01),
        );
        _expectBrowserGeometry(tester, 700);
        expect(controller.position.maxScrollExtent, greaterThan(0));
        expect(tester.takeException(), isNull);

        final initialSidebar = tester.getRect(find.byKey(_sidebarKey));
        controller.jumpTo(controller.position.maxScrollExtent);
        await tester.pumpAndSettle();
        expect(tester.getRect(find.byKey(_sidebarKey)), initialSidebar);
        _expectBrowserGeometry(tester, 700);
        expect(tester.takeException(), isNull);
      },
    );
  }

  testWidgets(
    'LayoutBuilder preview resizes across the boundary without intrinsics',
    (tester) async {
      tester.view.devicePixelRatio = 1;
      tester.view.physicalSize = const Size(900, 1200);
      addTearDown(tester.view.reset);
      final controller = ScrollController();
      addTearDown(controller.dispose);
      final preview = LayoutBuilder(
        key: _previewKey,
        builder: (context, constraints) => SizedBox(
          width: constraints.maxWidth,
          height: constraints.maxWidth * 1.5 + 42,
        ),
      );

      for (final width in [700.0, 500.0, 449.0, 450.0, 800.0, 400.0, 600.0]) {
        await tester.pumpWidget(
          _browserApp(width: width, controller: controller, preview: preview),
        );

        final previewWidth = width >= 450 ? width - 180 : width;
        expect(
          tester.getSize(find.byKey(_previewKey)).height,
          closeTo(previewWidth * 1.5 + 42, 0.01),
        );
        _expectBrowserGeometry(tester, width);
        expect(controller.hasClients, isTrue);
        expect(tester.takeException(), isNull);
      }
    },
  );
}
