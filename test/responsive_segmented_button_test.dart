import 'package:c_editor/widgets/responsive_segmented_button.dart';
import 'package:flutter/material.dart';
import 'package:flutter/rendering.dart';
import 'package:flutter_test/flutter_test.dart';

Widget _host(Widget child, {double width = 240, double scale = 1}) =>
    MaterialApp(
      theme: ThemeData(
        textTheme: const TextTheme(
          labelLarge: TextStyle(fontFamily: 'Ahem', fontSize: 14),
        ),
      ),
      home: Scaffold(
        body: MediaQuery(
          data: MediaQueryData(textScaler: TextScaler.linear(scale)),
          child: SingleChildScrollView(
            child: Align(
              alignment: Alignment.topLeft,
              child: SizedBox(width: width, child: child),
            ),
          ),
        ),
      ),
    );

SegmentedButton<int> _mirrors() => SegmentedButton<int>(
  key: const ValueKey('mirrorSelector'),
  expandedInsets: const EdgeInsets.all(8),
  segments: const [
    ButtonSegment(
      value: 1,
      icon: Icon(Icons.login),
      label: Text('Place mirror 1'),
    ),
    ButtonSegment(
      value: 2,
      icon: Icon(Icons.logout),
      label: Text('Place mirror 2'),
    ),
  ],
  selected: const {1},
  onSelectionChanged: (_) {},
);

void main() {
  testWidgets('keeps the original horizontal control when its labels fit', (
    tester,
  ) async {
    final child = _mirrors();
    await tester.pumpWidget(
      _host(ResponsiveSegmentedButton(child: child), width: 700),
    );

    expect(
      tester.widget<SegmentedButton<int>>(find.byType(SegmentedButton<int>)),
      same(child),
    );
    expect(tester.takeException(), isNull);
  });

  testWidgets(
    'stacks long options and keeps their hit regions inside the available width',
    (tester) async {
      await tester.pumpWidget(
        _host(ResponsiveSegmentedButton(child: _mirrors())),
      );

      final control = find.byType(SegmentedButton<int>);
      expect(
        tester.widget<SegmentedButton<int>>(control).direction,
        Axis.vertical,
      );
      expect(find.byKey(const ValueKey('mirrorSelector')), findsOneWidget);
      final controlRect = tester.getRect(control);
      for (final label in ['Place mirror 1', 'Place mirror 2']) {
        final rect = tester.getRect(find.text(label));
        expect(rect.left, greaterThanOrEqualTo(controlRect.left));
        expect(rect.right, lessThanOrEqualTo(controlRect.right));
      }
      expect(
        tester.getTopLeft(find.text('Place mirror 2')).dy,
        greaterThan(tester.getBottomLeft(find.text('Place mirror 1')).dy),
      );
      expect(tester.takeException(), isNull);
    },
  );

  testWidgets(
    'wraps phrases at whole words after switching to a vertical group',
    (tester) async {
      const label = 'Place the first magic mirror';
      await tester.pumpWidget(
        _host(
          ResponsiveSegmentedButton<int>(
            child: SegmentedButton<int>(
              expandedInsets: EdgeInsets.zero,
              segments: const [
                ButtonSegment(
                  value: 1,
                  icon: Icon(Icons.login),
                  label: Text(label),
                ),
                ButtonSegment(
                  value: 2,
                  icon: Icon(Icons.logout),
                  label: Opacity(
                    opacity: 0.5,
                    child: Text('Place the second magic mirror'),
                  ),
                ),
              ],
              selected: const {1},
              onSelectionChanged: (_) {},
            ),
          ),
        ),
      );

      final paragraph = tester.renderObject<RenderParagraph>(
        find.descendant(of: find.text(label), matching: find.byType(RichText)),
      );
      final wordStart = label.indexOf('mirror');
      expect(
        paragraph.getBoxesForSelection(
          TextSelection(
            baseOffset: wordStart,
            extentOffset: wordStart + 'mirror'.length,
          ),
        ),
        hasLength(1),
      );
      expect(tester.takeException(), isNull);
    },
  );

  testWidgets(
    'accounts for font scaling while leaving compact arrow controls horizontal',
    (tester) async {
      final labelled = SegmentedButton<int>(
        segments: const [
          ButtonSegment(
            value: 1,
            icon: Icon(Icons.login),
            label: Text('Entrance'),
          ),
          ButtonSegment(
            value: 2,
            icon: Icon(Icons.logout),
            label: Text('Exit'),
          ),
        ],
        selected: const {1},
        onSelectionChanged: (_) {},
      );
      await tester.pumpWidget(
        _host(ResponsiveSegmentedButton(child: labelled), width: 400),
      );
      expect(
        tester
            .widget<SegmentedButton<int>>(find.byType(SegmentedButton<int>))
            .direction,
        Axis.horizontal,
      );
      await tester.pumpWidget(
        _host(ResponsiveSegmentedButton(child: labelled), width: 400, scale: 2),
      );
      expect(
        tester
            .widget<SegmentedButton<int>>(find.byType(SegmentedButton<int>))
            .direction,
        Axis.vertical,
      );

      final arrows = SegmentedButton<int>(
        showSelectedIcon: false,
        segments: const [
          ButtonSegment(value: 1, icon: Icon(Icons.arrow_back)),
          ButtonSegment(value: 2, icon: Icon(Icons.arrow_forward)),
        ],
        selected: const {1},
        onSelectionChanged: (_) {},
      );
      await tester.pumpWidget(
        _host(ResponsiveSegmentedButton(child: arrows), width: 160, scale: 2),
      );
      expect(
        tester
            .widget<SegmentedButton<int>>(find.byType(SegmentedButton<int>))
            .direction,
        Axis.horizontal,
      );
      expect(tester.takeException(), isNull);
    },
  );

  testWidgets(
    'preserves multi-selection, empty selection, disabled options, tooltips and style',
    (tester) async {
      var selected = <int>{};
      final style = SegmentedButton.styleFrom(
        selectedBackgroundColor: Colors.orange,
      );
      const selectedIcon = Icon(Icons.done_all, size: 26);
      await tester.pumpWidget(
        _host(
          StatefulBuilder(
            builder: (context, setState) => ResponsiveSegmentedButton<int>(
              child: SegmentedButton<int>(
                segments: const [
                  ButtonSegment(
                    value: 1,
                    label: Text('Entrance manhole'),
                    tooltip: 'Place entrance',
                  ),
                  ButtonSegment(
                    value: 2,
                    label: Text('Exit manhole'),
                    tooltip: 'Place exit',
                    enabled: false,
                  ),
                  ButtonSegment(value: 3, label: Text('Other manhole')),
                ],
                selected: selected,
                onSelectionChanged: (value) => setState(() => selected = value),
                multiSelectionEnabled: true,
                emptySelectionAllowed: true,
                style: style,
                selectedIcon: selectedIcon,
              ),
            ),
          ),
        ),
      );

      final control = tester.widget<SegmentedButton<int>>(
        find.byType(SegmentedButton<int>),
      );
      expect(control.direction, Axis.vertical);
      expect(control.style, same(style));
      expect(control.selectedIcon, same(selectedIcon));
      expect(control.multiSelectionEnabled, isTrue);
      expect(control.emptySelectionAllowed, isTrue);
      expect(find.byTooltip('Place entrance'), findsOneWidget);
      expect(find.byTooltip('Place exit'), findsOneWidget);
      await tester.tap(find.text('Entrance manhole'));
      await tester.pumpAndSettle();
      expect(selected, {1});
      await tester.tap(find.text('Exit manhole'));
      await tester.pumpAndSettle();
      expect(selected, {1});
      await tester.tap(find.text('Other manhole'));
      await tester.pumpAndSettle();
      expect(selected, {1, 3});
      await tester.tap(find.text('Other manhole'));
      await tester.pumpAndSettle();
      await tester.tap(find.text('Entrance manhole'));
      await tester.pumpAndSettle();
      expect(selected, isEmpty);
      expect(tester.takeException(), isNull);
    },
  );

  testWidgets(
    'keeps a wholly disabled control disabled in the stacked layout',
    (tester) async {
      await tester.pumpWidget(
        _host(
          ResponsiveSegmentedButton<int>(
            child: SegmentedButton<int>(
              segments: const [
                ButtonSegment(value: 1, label: Text('Entrance manhole')),
                ButtonSegment(value: 2, label: Text('Exit manhole')),
              ],
              selected: const {1},
            ),
          ),
        ),
      );
      expect(
        tester
            .widget<SegmentedButton<int>>(find.byType(SegmentedButton<int>))
            .direction,
        Axis.vertical,
      );
      expect(
        tester
            .widgetList<TextButton>(find.byType(TextButton))
            .every((button) => button.onPressed == null),
        isTrue,
      );
      expect(tester.takeException(), isNull);
    },
  );
}
