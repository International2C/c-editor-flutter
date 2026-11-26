import 'package:c_editor/widgets/editor_components.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

Widget _item(String name, double height) => Card(
  key: ValueKey(name),
  child: SizedBox(width: 100, height: height, child: Text(name)),
);

Widget _app(
  Widget child, {
  TextDirection direction = TextDirection.ltr,
  double width = 240,
  double textScale = 1,
}) => MaterialApp(
  builder: (context, child) => MediaQuery(
    data: MediaQuery.of(
      context,
    ).copyWith(textScaler: TextScaler.linear(textScale)),
    child: child!,
  ),
  home: Scaffold(
    body: Directionality(
      textDirection: direction,
      child: Align(
        alignment: Alignment.topLeft,
        child: SizedBox(width: width, child: child),
      ),
    ),
  ),
);

Finder _addCard() =>
    find.descendant(of: find.byType(AddItemCard), matching: find.byType(Card));

void main() {
  testWidgets('add card retains group dimensions when it wraps alone', (
    tester,
  ) async {
    await tester.pumpWidget(
      _app(
        EditorItemCardGrid(
          children: [
            _item('short', 90),
            _item('tall', 180),
            AddItemCard(onPressed: () {}),
          ],
        ),
      ),
    );
    final short = tester.getRect(find.byKey(const ValueKey('short')));
    final tall = tester.getRect(find.byKey(const ValueKey('tall')));
    final add = tester.getRect(_addCard());
    expect(short.size, tall.size);
    expect(add.size, tall.size);
    expect(add.top, greaterThanOrEqualTo(tall.bottom));
    expect(tester.takeException(), isNull);
  });

  testWidgets('cards grow and shrink together in the same layout frame', (
    tester,
  ) async {
    var expanded = false;
    await tester.pumpWidget(
      _app(
        StatefulBuilder(
          builder: (context, setState) => Column(
            children: [
              TextButton(
                onPressed: () => setState(() => expanded = !expanded),
                child: const Text('resize'),
              ),
              EditorItemCardGrid(
                children: [
                  _item('content', expanded ? 220 : 100),
                  AddItemCard(onPressed: () {}),
                ],
              ),
            ],
          ),
        ),
      ),
    );
    Size contentSize() => tester.getSize(find.byKey(const ValueKey('content')));
    final initial = contentSize();
    expect(tester.getSize(_addCard()), initial);
    await tester.tap(find.text('resize'));
    await tester.pump();
    expect(contentSize().height, greaterThan(initial.height));
    expect(tester.getSize(_addCard()), contentSize());
    await tester.tap(find.text('resize'));
    await tester.pump();
    expect(contentSize(), initial);
    expect(tester.getSize(_addCard()), initial);
    expect(tester.takeException(), isNull);
  });

  testWidgets('RTL cards keep their order and the full add card is tappable', (
    tester,
  ) async {
    var adds = 0;
    await tester.pumpWidget(
      _app(
        EditorItemCardGrid(
          children: [
            _item('content', 200),
            AddItemCard(onPressed: () => adds++),
          ],
        ),
        direction: TextDirection.rtl,
        width: 340,
      ),
    );
    final content = tester.getRect(find.byKey(const ValueKey('content')));
    final add = tester.getRect(_addCard());
    expect(content.center.dx, greaterThan(add.center.dx));
    expect(add.size, content.size);
    await tester.tapAt(add.bottomLeft + const Offset(16, -20));
    await tester.pump();
    expect(adds, 1);
    expect(tester.takeException(), isNull);
  });

  for (final textScale in [1.0, 2.0]) {
    testWidgets(
      'side actions stay separated from artwork and full labels at ${textScale}x',
      (tester) async {
        tester.view.physicalSize = const Size(500, 1600);
        tester.view.devicePixelRatio = 1;
        addTearDown(tester.view.reset);
        var copies = 0;
        var deletions = 0;
        Widget item(String key, String name) => Card(
          key: ValueKey(key),
          child: SizedBox(
            width: 140,
            child: EditorItemCardBody(
              icon: const ColoredBox(color: Colors.green),
              onCopy: () => copies++,
              onDelete: () => deletions++,
              child: Padding(
                padding: const EdgeInsets.symmetric(horizontal: 8),
                child: Text(name),
              ),
            ),
          ),
        );
        const longName =
            'Long translated item name that wraps over several lines';
        await tester.pumpWidget(
          _app(
            EditorItemCardGrid(
              children: [
                item('shortActions', 'Short'),
                item('longActions', longName),
                AddItemCard(onPressed: () {}),
              ],
            ),
            width: 312,
            textScale: textScale,
          ),
        );
        final short = find.byKey(const ValueKey('shortActions'));
        final long = find.byKey(const ValueKey('longActions'));
        expect(tester.getSize(short), tester.getSize(long));
        expect(tester.getSize(_addCard()), tester.getSize(long));
        final copyButtons = <Rect>[];
        for (final card in [short, long]) {
          final copy = find.descendant(
            of: card,
            matching: find.byKey(const ValueKey('placementCopy')),
          );
          final delete = find.descendant(
            of: card,
            matching: find.byKey(const ValueKey('placementDelete')),
          );
          final copyRect = tester.getRect(copy);
          final deleteRect = tester.getRect(delete);
          copyButtons.add(copyRect);
          expect(copyRect.size, const Size(40, 40));
          expect(deleteRect.size, const Size(40, 40));
          expect(deleteRect.left, closeTo(copyRect.left, 0.1));
          expect(deleteRect.top - copyRect.bottom, closeTo(12, 0.1));
          final body = tester.widget<EditorItemCardBody>(
            find.descendant(
              of: card,
              matching: find.byType(EditorItemCardBody),
            ),
          );
          final artwork = tester.getRect(
            find.descendant(of: card, matching: find.byWidget(body.icon)),
          );
          expect(copyRect.left - artwork.right, greaterThanOrEqualTo(11.9));
          expect(copyRect.overlaps(artwork), isFalse);
          expect(deleteRect.overlaps(artwork), isFalse);
        }
        expect(copyButtons.first.top, closeTo(copyButtons.last.top, 0.1));
        expect(
          tester.getRect(find.text(longName)).top - copyButtons.last.bottom,
          greaterThanOrEqualTo(52),
        );
        await tester.tapAt(copyButtons.first.topLeft + const Offset(2, 2));
        await tester.tap(
          find.descendant(
            of: short,
            matching: find.byKey(const ValueKey('placementDelete')),
          ),
        );
        expect(copies, 1);
        expect(deletions, 1);
        expect(tester.takeException(), isNull);
      },
    );
  }
}
