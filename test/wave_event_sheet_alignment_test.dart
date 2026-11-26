import 'package:c_editor/data/pvz_models.dart';
import 'package:c_editor/l10n/app_localizations.dart';
import 'package:c_editor/screens/editor/tabs/wave_timeline_tab.dart';
import 'package:c_editor/widgets/app_ui_scaler.dart';
import 'package:c_editor/widgets/persistent_scrollbar_scroll_behavior.dart';
import 'package:flutter/gestures.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

Future<void> _openSheet(
  WidgetTester tester, {
  required Size size,
  int count = 3,
  double textScale = 1,
  double uiScale = 1,
  ScrollbarThemeData? scrollbarTheme,
}) async {
  tester.view.physicalSize = size;
  tester.view.devicePixelRatio = 1;
  addTearDown(tester.view.reset);
  final notifier = ValueNotifier<({int waveIndex, String? rtid})?>(null);
  addTearDown(notifier.dispose);
  final events = [
    for (var index = 0; index < count; index++)
      PvzObject(
        aliases: ['Wave1Event$index'],
        objClass: 'SpawnZombiesJitteredWaveActionProps',
        objData: {'Zombies': <dynamic>[]},
      ),
  ];
  final manager = WaveManagerData(
    waveCount: 1,
    waves: [
      [
        for (final event in events)
          'RTID(${event.aliases!.first}@CurrentLevel)',
      ],
    ],
  );
  await tester.pumpWidget(
    MaterialApp(
      theme: ThemeData(
        platform: TargetPlatform.windows,
        scrollbarTheme: scrollbarTheme,
      ),
      scrollBehavior: const PersistentScrollbarScrollBehavior(),
      locale: const Locale('en'),
      localizationsDelegates: AppLocalizations.localizationsDelegates,
      supportedLocales: AppLocalizations.supportedLocales,
      builder: (context, child) => MediaQuery(
        data: MediaQuery.of(
          context,
        ).copyWith(textScaler: TextScaler.linear(textScale)),
        child: AppUiScaler(scale: uiScale, wrapMessenger: false, child: child!),
      ),
      home: Scaffold(
        body: WaveTimelineTab(
          levelFile: PvzLevelFile(objects: events),
          parsed: ParsedLevelData(
            waveManager: manager,
            objectMap: {
              for (final event in events) event.aliases!.first: event,
            },
          ),
          onChanged: () {},
          onEditEvent: (_, _) async {},
          onAddEvent: (_) {},
          onEditWaveManagerSettings: () {},
          openWaveSheetNotifier: notifier,
        ),
      ),
    ),
  );
  await tester.pumpAndSettle();
  notifier.value = (waveIndex: 1, rtid: null);
  await tester.pumpAndSettle();
}

Finder get _sheet => find.byKey(const ValueKey('waveManageSheet'));
Finder get _list => find.byKey(const ValueKey('waveManageEventList'));
Finder get _wholeScroll => find.byKey(const ValueKey('waveManageSheetScroll'));

Finder _bar(Finder scrollView) => find.descendant(
  of: scrollView,
  matching: find.byWidgetPredicate(
    (widget) => widget is Scrollbar && widget.thumbVisibility == true,
  ),
);

void _centered(Rect content, Rect surface) {
  expect(content.center.dx, closeTo(surface.center.dx, .1));
  expect(
    content.left - surface.left,
    closeTo(surface.right - content.right, .1),
  );
}

void _checkManageAlignment(
  WidgetTester tester, {
  bool heading = true,
  bool actions = true,
  bool cards = true,
}) {
  final surface = tester.getRect(_sheet);
  Rect? headingRect;
  if (heading) {
    headingRect = tester.getRect(
      find.byKey(const ValueKey('waveManageHeading')),
    );
    _centered(headingRect, surface);
  }
  if (actions) {
    final actionsRect = tester.getRect(
      find.byKey(const ValueKey('waveManageActions')),
    );
    final add = tester.getRect(
      find.byKey(const ValueKey('waveManageAddEventButton')),
    );
    final reuse = tester.getRect(
      find.byKey(const ValueKey('waveManageReuseEventButton')),
    );
    final delete = tester.getRect(
      find.byKey(const ValueKey('waveManageDeleteWaveButton')),
    );
    _centered(actionsRect, surface);
    _centered(add.expandToInclude(reuse), surface);
    _centered(delete, surface);
    if (headingRect != null) {
      expect(headingRect.left, closeTo(actionsRect.left, .1));
    }
  }
  if (!cards) return;
  final scroll = _list.evaluate().isNotEmpty ? _list : _wholeScroll;
  final viewport = tester.getRect(scroll);
  final visibleCards = find.byWidgetPredicate((widget) {
    final key = widget.key;
    return widget is Card &&
        key is ValueKey<String> &&
        key.value.startsWith('waveManageEvent-');
  });
  var checked = 0;
  for (final element in visibleCards.evaluate()) {
    final card = tester.getRect(find.byWidget(element.widget));
    if (!card.overlaps(viewport)) continue;
    _centered(card, surface);
    checked++;
  }
  expect(checked, greaterThan(0));
  expect(_bar(scroll), findsOneWidget);
}

void main() {
  for (final scenario in [
    (size: const Size(420, 900), scale: 1.0),
    (size: const Size(1272, 972), scale: 1.0),
    (size: const Size(1272, 1200), scale: 1.7),
  ]) {
    testWidgets('a non-scrolling wave list stays centered at ${scenario.size} '
        'UI scale ${scenario.scale}', (tester) async {
      await _openSheet(
        tester,
        size: scenario.size,
        count: 2,
        uiScale: scenario.scale,
      );
      final controller = tester.widget<ListView>(_list).controller!;
      expect(controller.position.maxScrollExtent, 0);
      _checkManageAlignment(tester);
      // Content reserves equal channels beside the list, even while the
      // persistent scrollbar has no thumb to paint for a short wave.
      final bar = tester.getRect(_bar(_list));
      final card = tester.getRect(
        find.byKey(const ValueKey('waveManageEvent-0')),
      );
      expect(card.left, greaterThan(bar.left));
      expect(card.right, lessThan(bar.right));
      expect(tester.takeException(), isNull);
    });
  }

  testWidgets('scrolling and hovering do not shift cards or fixed actions', (
    tester,
  ) async {
    await _openSheet(
      tester,
      size: const Size(900, 1000),
      count: 25,
      scrollbarTheme: ScrollbarThemeData(
        thickness: WidgetStateProperty.resolveWith(
          (states) => states.contains(WidgetState.hovered) ? 32 : 8,
        ),
        crossAxisMargin: 3,
      ),
    );
    final controller = tester.widget<ListView>(_list).controller!;
    expect(controller.position.maxScrollExtent, greaterThan(0));
    _checkManageAlignment(tester);
    final actionsBefore = tester.getRect(
      find.byKey(const ValueKey('waveManageActions')),
    );
    final firstBefore = tester.getRect(
      find.byKey(const ValueKey('waveManageEvent-0')),
    );
    final barBefore = tester.getRect(_bar(_list));
    expect(firstBefore.left - barBefore.left, closeTo(42, .1));
    final mouse = await tester.createGesture(kind: PointerDeviceKind.mouse);
    addTearDown(mouse.removePointer);
    await mouse.addPointer(
      location: Offset(barBefore.right - 5, barBefore.top + 30),
    );
    await tester.pumpAndSettle();
    expect(
      tester.getRect(find.byKey(const ValueKey('waveManageEvent-0'))),
      firstBefore,
    );
    _checkManageAlignment(tester);
    await tester.drag(_list, const Offset(0, -900));
    await tester.pumpAndSettle();
    // A sheet can consume the drag to expand before its list starts moving.
    // Set a nonzero list position after that transition to check both states.
    controller.jumpTo(controller.position.maxScrollExtent / 2);
    await tester.pumpAndSettle();
    expect(controller.offset, greaterThan(0));
    _checkManageAlignment(tester);
    final actionsAfter = tester.getRect(
      find.byKey(const ValueKey('waveManageActions')),
    );
    expect(actionsAfter.left, closeTo(actionsBefore.left, .1));
    expect(actionsAfter.right, closeTo(actionsBefore.right, .1));
    expect(actionsAfter.bottom, closeTo(actionsBefore.bottom, .1));
    expect(tester.takeException(), isNull);
  });

  testWidgets('the short-window whole-sheet scroll stays centered', (
    tester,
  ) async {
    await _openSheet(
      tester,
      size: const Size(420, 300),
      count: 4,
      textScale: 1.3,
    );
    expect(_wholeScroll, findsOneWidget);
    _checkManageAlignment(tester, actions: false);
    final controller = tester
        .widget<CustomScrollView>(_wholeScroll)
        .controller!;
    expect(controller.position.maxScrollExtent, greaterThan(0));
    controller.jumpTo(controller.position.maxScrollExtent / 2);
    await tester.pumpAndSettle();
    _checkManageAlignment(tester, heading: false, actions: false);
    await tester.drag(_wholeScroll, const Offset(0, -1200));
    await tester.pumpAndSettle();
    _checkManageAlignment(tester, heading: false, cards: false);
    expect(
      find.byKey(const ValueKey('waveManageDeleteWaveButton')).hitTestable(),
      findsOneWidget,
    );
    expect(tester.takeException(), isNull);
  });

  testWidgets('an empty short sheet centers its heading and footer', (
    tester,
  ) async {
    await _openSheet(
      tester,
      size: const Size(360, 300),
      count: 0,
      textScale: 1.4,
    );
    expect(_wholeScroll, findsOneWidget);
    _checkManageAlignment(tester, actions: false, cards: false);
    await tester.drag(_wholeScroll, const Offset(0, -900));
    await tester.pumpAndSettle();
    _checkManageAlignment(tester, heading: false, cards: false);
    expect(tester.takeException(), isNull);
  });

  for (final size in [const Size(420, 900), const Size(360, 340)]) {
    testWidgets('event action sheet keeps the same center at $size', (
      tester,
    ) async {
      await _openSheet(tester, size: size, count: 1, textScale: 1.4);
      await tester.tap(find.byKey(const ValueKey('waveManageEvent-0')));
      await tester.pumpAndSettle();
      final scroll = find.byKey(const ValueKey('waveEventActionSheetScroll'));
      final surface = tester.getRect(find.byType(BottomSheet).last);
      void check() {
        _centered(
          tester.getRect(find.byKey(const ValueKey('waveEventActionHeading'))),
          surface,
        );
        _centered(
          tester.getRect(find.byKey(const ValueKey('waveEventRemoveButton'))),
          surface,
        );
        final rename = tester.getRect(
          find.byKey(const ValueKey('waveEventRenameButton')),
        );
        final copy = tester.getRect(
          find.byKey(const ValueKey('waveEventCopyButton')),
        );
        final move = tester.getRect(
          find.byKey(const ValueKey('waveEventMoveButton')),
        );
        _centered(rename.expandToInclude(copy).expandToInclude(move), surface);
      }

      check();
      expect(_bar(scroll), findsOneWidget);
      await tester.ensureVisible(
        find.byKey(const ValueKey('waveEventRemoveButton')),
      );
      await tester.pumpAndSettle();
      check();
      expect(tester.takeException(), isNull);
    });
  }
}
