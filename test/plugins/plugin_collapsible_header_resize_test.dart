import 'dart:math' as math;

import 'package:c_editor/plugin_api/native_viewports.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

const _viewportKey = ValueKey('header-viewport');
const _resultsKey = ValueKey('header-results');
const _searchKey = ValueKey('header-search');

class _AdaptiveHeader extends StatefulWidget {
  const _AdaptiveHeader();

  @override
  State<_AdaptiveHeader> createState() => _AdaptiveHeaderState();
}

class _AdaptiveHeaderState extends State<_AdaptiveHeader> {
  bool _collapsed = false;

  @override
  Widget build(BuildContext context) => LayoutBuilder(
    builder: (context, constraints) {
      final maximum = constraints.maxHeight / 2;
      return Column(
        key: _viewportKey,
        children: [
          ConstrainedBox(
            constraints: BoxConstraints(maxHeight: maximum),
            child: pluginCollapsibleHeader(
              'resizing-header',
              ConstrainedBox(
                constraints: BoxConstraints(
                  maxHeight: math.max(0, maximum - 24),
                ),
                child: ListView(
                  primary: false,
                  shrinkWrap: true,
                  padding: EdgeInsets.zero,
                  children: const [
                    SizedBox(height: 60, child: TextField(key: _searchKey)),
                    SizedBox(height: 60, child: Text('FILTER ONE')),
                    SizedBox(height: 60, child: Text('FILTER TWO')),
                    SizedBox(height: 60, child: Text('FILTER THREE')),
                    SizedBox(height: 60, child: Text('FILTER FOUR')),
                  ],
                ),
              ),
              const SizedBox.shrink(),
              _collapsed,
              'EXPAND FILTERS',
              'COLLAPSE FILTERS',
              (value) => setState(() => _collapsed = value),
            ),
          ),
          const Expanded(
            child: ColoredBox(key: _resultsKey, color: Colors.green),
          ),
        ],
      );
    },
  );
}

void main() {
  Future<void> mount(
    WidgetTester tester,
    ValueNotifier<double> keyboard,
  ) async {
    await tester.binding.setSurfaceSize(const Size(400, 800));
    addTearDown(() => tester.binding.setSurfaceSize(null));
    await tester.pumpWidget(
      MaterialApp(
        home: ValueListenableBuilder<double>(
          valueListenable: keyboard,
          builder: (context, inset, _) => MediaQuery(
            data: MediaQuery.of(
              context,
            ).copyWith(viewInsets: EdgeInsets.only(bottom: inset)),
            child: const Scaffold(body: _AdaptiveHeader()),
          ),
        ),
      ),
    );
    await tester.pumpAndSettle();
  }

  Future<double> partiallyCollapse(WidgetTester tester) async {
    final handle = find.byTooltip('COLLAPSE FILTERS');
    final initialTop = tester.getTopLeft(handle).dy;
    await tester.drag(handle, const Offset(0, -60));
    await tester.pumpAndSettle();
    final partialTop = tester.getTopLeft(handle).dy;
    expect(partialTop, lessThan(initialTop - 20));
    expect(partialTop, greaterThan(150));
    return partialTop;
  }

  void expectUsableHeader(WidgetTester tester) {
    expect(tester.takeException(), isNull);
    final viewport = tester.getRect(find.byKey(_viewportKey));
    final handle = tester.getRect(find.byTooltip('COLLAPSE FILTERS'));
    expect(handle.height, 24);
    expect(
      handle.bottom,
      lessThanOrEqualTo(viewport.top + viewport.height / 2),
    );
    expect(tester.getSize(find.byKey(_resultsKey)).height, greaterThan(0));
  }

  testWidgets(
    'partial header fits a smaller viewport and restores its height',
    (tester) async {
      final keyboard = ValueNotifier(0.0);
      addTearDown(keyboard.dispose);
      await mount(tester, keyboard);
      final partialTop = await partiallyCollapse(tester);

      await tester.binding.setSurfaceSize(const Size(800, 308));
      await tester.pumpAndSettle();
      expectUsableHeader(tester);
      expect(
        tester.getTopLeft(find.byTooltip('COLLAPSE FILTERS')).dy,
        closeTo(130, 0.01),
      );

      await tester.binding.setSurfaceSize(const Size(400, 800));
      await tester.pumpAndSettle();
      expectUsableHeader(tester);
      expect(
        tester.getTopLeft(find.byTooltip('COLLAPSE FILTERS')).dy,
        closeTo(partialTop, 0.01),
      );
    },
  );

  testWidgets('keyboard keeps a partial header bounded and preserves focus', (
    tester,
  ) async {
    final keyboard = ValueNotifier(0.0);
    addTearDown(keyboard.dispose);
    await mount(tester, keyboard);
    final partialTop = await partiallyCollapse(tester);
    await tester.tap(find.byKey(_searchKey));
    await tester.pumpAndSettle();
    final input = tester.state<EditableTextState>(find.byType(EditableText));
    expect(input.widget.focusNode.hasFocus, isTrue);

    keyboard.value = 500;
    await tester.pumpAndSettle();
    expectUsableHeader(tester);
    expect(input.mounted, isTrue);
    expect(input.widget.focusNode.hasFocus, isTrue);

    keyboard.value = 0;
    await tester.pumpAndSettle();
    expectUsableHeader(tester);
    expect(
      tester.getTopLeft(find.byTooltip('COLLAPSE FILTERS')).dy,
      closeTo(partialTop, 0.01),
    );

    await tester.tap(find.byTooltip('COLLAPSE FILTERS'));
    await tester.pumpAndSettle();
    expect(tester.getTopLeft(find.byTooltip('EXPAND FILTERS')).dy, 0);
    await tester.tap(find.byTooltip('EXPAND FILTERS'));
    await tester.pumpAndSettle();
    expectUsableHeader(tester);
  });
}
