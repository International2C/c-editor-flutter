import 'package:c_editor/data/pvz_models.dart';
import 'package:c_editor/l10n/app_localizations.dart';
import 'package:c_editor/screens/editor/tabs/wave_timeline_tab.dart';
import 'package:c_editor/widgets/editor_object_alias.dart';
import 'package:c_editor/widgets/persistent_scrollbar_scroll_behavior.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

const _alias = 'WaveManagerProps';

class _Fixture {
  _Fixture() {
    final manager = WaveManagerData(
      waveCount: 40,
      waves: List.generate(40, (_) => <String>[]),
    );
    final object = PvzObject(
      aliases: [_alias],
      objClass: 'WaveManagerProperties',
      objData: manager.toJson(),
    );
    level = PvzLevelFile(objects: [object]);
    parsed = ParsedLevelData(
      waveManager: manager,
      waveManagerAlias: _alias,
      objectMap: {_alias: object},
    );
  }

  final bucket = PageStorageBucket();
  late final PvzLevelFile level;
  late final ParsedLevelData parsed;
  late StateSetter rebuild;
  bool visible = true;

  void show(bool value) => rebuild(() => visible = value);
}

Finder get _list => find.byKey(const PageStorageKey('waveTimelineScrollView'));
Finder get _aliasField => find.descendant(
  of: find.byType(EditorAliasInputField),
  matching: find.byType(TextField),
);

ScrollController _vertical(WidgetTester tester) =>
    tester.widget<ListView>(_list).controller!;

void _checkHorizontal(WidgetTester tester) {
  final field = tester.widget<TextField>(_aliasField);
  final controller = field.scrollController!;
  expect(controller.keepScrollOffset, isFalse);
  expect(controller.hasClients, isTrue);
  expect(controller.offset, closeTo(0, .001));
  expect(controller.position.maxScrollExtent, closeTo(0, .001));
  expect(field.controller!.text, _alias);
  final editable = tester.state<EditableTextState>(
    find.descendant(of: _aliasField, matching: find.byType(EditableText)),
  );
  expect(editable.renderEditable.offset.pixels, closeTo(0, .001));
}

Future<_Fixture> _pumpTimeline(WidgetTester tester) async {
  tester.view.physicalSize = const Size(480, 900);
  tester.view.devicePixelRatio = 1;
  addTearDown(tester.view.reset);
  final fixture = _Fixture();
  await tester.pumpWidget(
    MaterialApp(
      theme: ThemeData(platform: TargetPlatform.windows),
      scrollBehavior: const PersistentScrollbarScrollBehavior(),
      locale: const Locale('en'),
      localizationsDelegates: AppLocalizations.localizationsDelegates,
      supportedLocales: AppLocalizations.supportedLocales,
      home: PageStorage(
        bucket: fixture.bucket,
        child: StatefulBuilder(
          builder: (context, rebuild) {
            fixture.rebuild = rebuild;
            return fixture.visible
                ? Scaffold(
                    body: WaveTimelineTab(
                      levelFile: fixture.level,
                      parsed: fixture.parsed,
                      onChanged: () {},
                      onEditEvent: (_, _) async {},
                      onAddEvent: (_) {},
                      onEditWaveManagerSettings: () {},
                    ),
                  )
                : const SizedBox.expand();
          },
        ),
      ),
    ),
  );
  await tester.pumpAndSettle();
  expect(_aliasField, findsOneWidget);
  _checkHorizontal(tester);
  return fixture;
}

Future<void> _returnToTop(WidgetTester tester) async {
  final vertical = _vertical(tester);
  final animation = vertical.animateTo(
    0,
    duration: const Duration(milliseconds: 800),
    curve: Curves.linear,
  );
  var framesWithAlias = 0;
  // Do not settle in one step: the old bug was a spring animation that
  // eventually reached zero, so an end-state-only check would miss it.
  for (var frame = 0; frame < 80; frame++) {
    await tester.pump(const Duration(milliseconds: 16));
    if (_aliasField.evaluate().isNotEmpty) {
      _checkHorizontal(tester);
      framesWithAlias++;
    }
  }
  await animation;
  expect(framesWithAlias, greaterThan(0));
  expect(vertical.offset, closeTo(0, .001));
  expect(tester.takeException(), isNull);
}

void main() {
  testWidgets(
    'recycled timeline alias never restores vertical pixels horizontally',
    (tester) async {
      await _pumpTimeline(tester);
      final originalHorizontal = tester
          .widget<TextField>(_aliasField)
          .scrollController!;
      final vertical = _vertical(tester);
      expect(vertical.keepScrollOffset, isTrue);
      expect(vertical.position.maxScrollExtent, greaterThan(1500));
      vertical.jumpTo(1500);
      await tester.pumpAndSettle();
      expect(
        _aliasField,
        findsNothing,
        reason: 'the unfocused alias must be recycled',
      );
      expect(
        () => originalHorizontal.addListener(() {}),
        throwsFlutterError,
        reason: 'the field owns and disposes its horizontal controller',
      );

      await _returnToTop(tester);
      expect(
        tester.widget<TextField>(_aliasField).scrollController,
        isNot(same(originalHorizontal)),
      );
      _checkHorizontal(tester);
    },
  );

  testWidgets('the timeline still restores its vertical PageStorage offset', (
    tester,
  ) async {
    final fixture = await _pumpTimeline(tester);
    final originalVertical = _vertical(tester);
    originalVertical.jumpTo(1500);
    await tester.pumpAndSettle();
    expect(originalVertical.offset, closeTo(1500, .001));
    fixture.show(false);
    await tester.pumpAndSettle();
    expect(find.byType(WaveTimelineTab), findsNothing);
    fixture.show(true);
    await tester.pumpAndSettle();
    final restoredVertical = _vertical(tester);
    expect(restoredVertical, isNot(same(originalVertical)));
    expect(restoredVertical.keepScrollOffset, isTrue);
    expect(restoredVertical.offset, closeTo(1500, .001));
    await _returnToTop(tester);
    _checkHorizontal(tester);
  });
}
