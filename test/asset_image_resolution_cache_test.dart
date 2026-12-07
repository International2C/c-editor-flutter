import 'package:c_editor/widgets/asset_image.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

const _statue = 'assets/images/griditems/renai_statue_zombie1.webp';

Finder _imageIn(Key key) =>
    find.descendant(of: find.byKey(key), matching: find.byType(Image));

Future<void> _waitForImages(WidgetTester tester, List<Key> keys) async {
  for (var attempt = 0; attempt < 100; attempt++) {
    await tester.runAsync(
      () => Future<void>.delayed(const Duration(milliseconds: 10)),
    );
    await tester.pump();
    if (keys.every((key) => _imageIn(key).evaluate().length == 1)) return;
  }
  fail('Expected every asset widget to finish resolving its image.');
}

void _expectStatue(WidgetTester tester, Key key) {
  final image = tester.widget<Image>(_imageIn(key));
  expect(image.image, isA<AssetImage>());
  expect((image.image as AssetImage).assetName, _statue, reason: '$key');
}

Widget _app(List<Widget> images) => MaterialApp(
  home: Scaffold(
    body: Center(child: Row(children: images)),
  ),
);

void main() {
  testWidgets(
    'cache reuses a warmed asset for fresh null and empty alternatives',
    (tester) async {
      const warm = ValueKey('warm-statue');
      await tester.pumpWidget(
        _app(const [
          AssetImageWidget(
            key: warm,
            assetPath: _statue,
            width: 48,
            height: 48,
          ),
        ]),
      );
      await _waitForImages(tester, const [warm]);
      _expectStatue(tester, warm);

      // Dispose the first state. All following images must resolve anew from
      // the public widget lifecycle, rather than retaining its resolved path.
      await tester.pumpWidget(const SizedBox.shrink());
      await tester.pump();

      const first = ValueKey('fresh-null-statue-1');
      const second = ValueKey('fresh-null-statue-2');
      const empty = ValueKey('fresh-empty-statue');
      await tester.pumpWidget(
        _app(const [
          AssetImageWidget(
            key: first,
            assetPath: _statue,
            width: 48,
            height: 48,
          ),
          AssetImageWidget(
            key: second,
            assetPath: _statue,
            width: 48,
            height: 48,
          ),
          AssetImageWidget(
            key: empty,
            assetPath: _statue,
            altCandidates: [],
            width: 48,
            height: 48,
          ),
        ]),
      );
      await _waitForImages(tester, const [first, second, empty]);
      for (final key in [first, second, empty]) {
        _expectStatue(tester, key);
      }
      expect(tester.takeException(), isNull);
    },
  );
}
