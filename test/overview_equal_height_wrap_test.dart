import 'package:c_editor/screens/level_overview/overview_equal_height_wrap.dart';
import 'package:c_editor/screens/level_overview/overview_info_chip.dart';
import 'package:flutter/material.dart';
import 'package:flutter/rendering.dart';
import 'package:flutter_test/flutter_test.dart';

const _wrapKey = ValueKey('equal-height-wrap');

Widget _app({
  required double width,
  required List<Widget> children,
  double textScale = 1,
  double spacing = 12,
  double runSpacing = 10,
}) => MaterialApp(
  builder: (context, child) => MediaQuery(
    data: MediaQuery.of(
      context,
    ).copyWith(textScaler: TextScaler.linear(textScale)),
    child: child!,
  ),
  home: Scaffold(
    body: SingleChildScrollView(
      child: Align(
        alignment: Alignment.topLeft,
        child: SizedBox(
          width: width,
          child: OverviewEqualHeightWrap(
            key: _wrapKey,
            spacing: spacing,
            runSpacing: runSpacing,
            children: children,
          ),
        ),
      ),
    ),
  ),
);

Widget _card({
  required Key key,
  required String label,
  double? width,
  VoidCallback? onTap,
}) {
  final card = Container(
    key: key,
    width: width,
    padding: const EdgeInsets.all(12),
    color: Colors.green.shade100,
    child: Text(label, style: const TextStyle(fontSize: 16, height: 1.2)),
  );
  return onTap == null ? card : InkWell(onTap: onTap, child: card);
}

void _expectSameRow(Rect first, Rect second) {
  expect(first.top, closeTo(second.top, 0.01));
  expect(first.bottom, closeTo(second.bottom, 0.01));
}

void _expectTextFullyVisible(WidgetTester tester, String label) {
  final paragraph = tester.renderObject<RenderParagraph>(find.text(label));
  expect(paragraph.didExceedMaxLines, isFalse);
  final boxes = paragraph.getBoxesForSelection(
    TextSelection(baseOffset: 0, extentOffset: label.length),
  );
  expect(boxes, isNotEmpty);
  // Glyph selection boxes and paragraph sizes round at different subpixel
  // boundaries. Allow half a logical pixel while still checking every glyph.
  const glyphRoundingTolerance = 0.5;
  for (final box in boxes) {
    expect(box.left, greaterThanOrEqualTo(-glyphRoundingTolerance));
    expect(
      box.right,
      lessThanOrEqualTo(paragraph.size.width + glyphRoundingTolerance),
    );
    expect(box.top, greaterThanOrEqualTo(-glyphRoundingTolerance));
    expect(
      box.bottom,
      lessThanOrEqualTo(paragraph.size.height + glyphRoundingTolerance),
    );
  }
}

void main() {
  testWidgets('short and multiline cards share a bottom without equal widths', (
    tester,
  ) async {
    const shortKey = ValueKey('short-card');
    const longKey = ValueKey('long-card');
    await tester.pumpWidget(
      _app(
        width: 700,
        children: [
          _card(key: shortKey, label: 'One'),
          _card(key: longKey, label: 'Longer heading\nSecond line'),
        ],
      ),
    );

    final short = tester.getRect(find.byKey(shortKey));
    final long = tester.getRect(find.byKey(longKey));
    _expectSameRow(short, long);
    expect(short.width, lessThan(long.width));
    expect(long.left - short.right, closeTo(12, 0.01));
    expect(
      tester.getSize(find.byKey(_wrapKey)).height,
      closeTo(long.height, 0.01),
    );
    _expectTextFullyVisible(tester, 'Longer heading\nSecond line');
    expect(tester.takeException(), isNull);
  });

  testWidgets('each wrapped row uses its own tallest card and run spacing', (
    tester,
  ) async {
    final keys = [
      for (var index = 0; index < 4; index++) ValueKey('card-$index'),
    ];
    const labels = ['One', 'Two\nlines', 'Three', 'Four'];
    await tester.pumpWidget(
      _app(
        width: 320,
        spacing: 16,
        runSpacing: 19,
        children: [
          for (var index = 0; index < keys.length; index++)
            _card(key: keys[index], label: labels[index], width: 140),
        ],
      ),
    );

    final cards = [for (final key in keys) tester.getRect(find.byKey(key))];
    _expectSameRow(cards[0], cards[1]);
    _expectSameRow(cards[2], cards[3]);
    expect(cards[2].height, lessThan(cards[0].height));
    expect(cards[1].left - cards[0].right, closeTo(16, 0.01));
    expect(cards[3].left - cards[2].right, closeTo(16, 0.01));
    expect(cards[2].top - cards[0].bottom, closeTo(19, 0.01));
    final wrap = tester.getRect(find.byKey(_wrapKey));
    expect(wrap.bottom, closeTo(cards[3].bottom, 0.01));
    expect(wrap.height, closeTo(cards[0].height + 19 + cards[2].height, 0.01));
    expect(tester.takeException(), isNull);
  });

  testWidgets('320px chips keep all localized text visible at 2x text', (
    tester,
  ) async {
    tester.view.devicePixelRatio = 1;
    tester.view.physicalSize = const Size(320, 1200);
    addTearDown(tester.view.reset);
    const labels = [
      'Очень длинное описание поворота статуи и задержки перед следующим действием',
      '下一次旋转前的等待时间和完整的中文说明文字',
      '3',
    ];
    final keys = [
      for (var index = 0; index < labels.length; index++)
        ValueKey('localized-chip-$index'),
    ];
    await tester.pumpWidget(
      _app(
        width: 320,
        textScale: 2,
        children: [
          for (var index = 0; index < labels.length; index++)
            OverviewInfoChip(
              key: keys[index],
              icon: index == 0 ? Icons.rotate_right : null,
              label: labels[index],
              color: Colors.green,
            ),
        ],
      ),
    );

    final wrap = tester.getRect(find.byKey(_wrapKey));
    for (var index = 0; index < labels.length; index++) {
      final card = tester.getRect(find.byKey(keys[index]));
      expect(card.left, greaterThanOrEqualTo(wrap.left - 0.1));
      expect(card.right, lessThanOrEqualTo(wrap.right + 0.1));
      expect(card.bottom, lessThanOrEqualTo(wrap.bottom + 0.1));
      _expectTextFullyVisible(tester, labels[index]);
    }
    final longText = tester.renderObject<RenderParagraph>(find.text(labels[0]));
    expect(longText.textScaler.scale(13), 26);
    expect(
      longText.getMaxIntrinsicWidth(double.infinity),
      greaterThan(longText.size.width),
    );
    expect(find.byIcon(Icons.rotate_right), findsOneWidget);
    expect(tester.takeException(), isNull);
  });

  testWidgets('resize recomputes row heights and preserves card hit testing', (
    tester,
  ) async {
    tester.view.devicePixelRatio = 1;
    tester.view.physicalSize = const Size(800, 1200);
    addTearDown(tester.view.reset);
    final keys = [
      for (var index = 0; index < 4; index++) ValueKey('card-$index'),
    ];
    const labels = ['One', 'Two\nlines', 'Three\nmore\nlines', 'Four'];
    final taps = List.filled(keys.length, 0);
    final children = [
      for (var index = 0; index < keys.length; index++)
        _card(
          key: keys[index],
          label: labels[index],
          width: 140,
          onTap: () => taps[index]++,
        ),
    ];
    final layouts = [
      (
        500.0,
        <List<int>>[
          [0, 1, 2],
          [3],
        ],
      ),
      (
        310.0,
        <List<int>>[
          [0, 1],
          [2, 3],
        ],
      ),
      (
        150.0,
        <List<int>>[
          [0],
          [1],
          [2],
          [3],
        ],
      ),
      (
        500.0,
        <List<int>>[
          [0, 1, 2],
          [3],
        ],
      ),
    ];
    List<Rect>? initialCards;
    var expectedTaps = 0;
    for (final (width, rows) in layouts) {
      await tester.pumpWidget(_app(width: width, children: children));
      final cards = [for (final key in keys) tester.getRect(find.byKey(key))];
      for (var rowIndex = 0; rowIndex < rows.length; rowIndex++) {
        final row = rows[rowIndex];
        for (var index = 1; index < row.length; index++) {
          _expectSameRow(cards[row.first], cards[row[index]]);
          expect(
            cards[row[index]].left - cards[row[index - 1]].right,
            closeTo(12, 0.01),
          );
        }
        if (rowIndex > 0) {
          expect(
            cards[row.first].top - cards[rows[rowIndex - 1].first].bottom,
            closeTo(10, 0.01),
          );
        }
      }
      if (initialCards == null) {
        initialCards = cards;
      } else if (width == 500) {
        expect(cards, initialCards);
      } else {
        expect(cards[0].height, lessThan(initialCards[0].height));
      }
      if (width == 150) {
        expect(cards[0].height, lessThan(cards[1].height));
        expect(cards[1].height, lessThan(cards[2].height));
      }

      await tester.tap(find.byKey(keys.last));
      await tester.pump();
      expect(taps.last, ++expectedTaps);
      expect(taps.take(3), everyElement(0));
      expect(tester.takeException(), isNull);
    }
  });
}
