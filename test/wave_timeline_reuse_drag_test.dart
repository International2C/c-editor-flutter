import 'package:c_editor/data/pvz_models.dart';
import 'package:c_editor/data/rtid_parser.dart';
import 'package:c_editor/l10n/app_localizations.dart';
import 'package:c_editor/screens/editor/tabs/wave_timeline_tab.dart';
import 'package:c_editor/widgets/app_ui_scaler.dart';
import 'package:flutter/gestures.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

PvzObject _event(String alias) => PvzObject(
  aliases: [alias],
  objClass: 'SpawnZombiesJitteredWaveActionProps',
  objData: const <String, dynamic>{'Zombies': <dynamic>[]},
);

Widget _buildTab({
  required WaveManagerData waveManager,
  required List<PvzObject> objects,
  required Map<String, PvzObject> objectMap,
  double uiScale = 1,
}) {
  return MaterialApp(
    locale: const Locale('en'),
    supportedLocales: AppLocalizations.supportedLocales,
    localizationsDelegates: AppLocalizations.localizationsDelegates,
    builder: uiScale == 1
        ? null
        : (context, child) =>
              AppUiScaler(scale: uiScale, wrapMessenger: false, child: child!),
    home: Scaffold(
      body: WaveTimelineTab(
        levelFile: PvzLevelFile(
          objects: [
            ...objects,
            PvzObject(
              aliases: const ['WaveManager'],
              objClass: 'WaveManagerProperties',
              objData: waveManager.toJson(),
            ),
          ],
        ),
        parsed: ParsedLevelData(waveManager: waveManager, objectMap: objectMap),
        onChanged: () {},
        onEditEvent: (_, _) async {},
        onAddEvent: (_) {},
        onEditWaveManagerSettings: () {},
      ),
    ),
  );
}

Finder _timelineList() =>
    find.byKey(const PageStorageKey('waveTimelineScrollView'));

ScrollController _timelineController(WidgetTester tester) =>
    tester.widget<ListView>(_timelineList()).controller!;

List<int> _visibleWaves(WidgetTester tester, int count) {
  final viewport = tester.getRect(_timelineList());
  return [
    for (var wave = 1; wave <= count; wave++)
      if (find
              .byKey(ValueKey('waveTimelineDropTarget-$wave'))
              .evaluate()
              .isNotEmpty &&
          tester
              .getRect(find.byKey(ValueKey('waveTimelineDropTarget-$wave')))
              .overlaps(viewport))
        wave,
  ];
}

int? _waveAtPointer(WidgetTester tester, int count, Offset pointer) {
  for (final wave in _visibleWaves(tester, count)) {
    if (tester
        .getRect(find.byKey(ValueKey('waveTimelineDropTarget-$wave')))
        .contains(pointer)) {
      return wave;
    }
  }
  return null;
}

void main() {
  testWidgets('starting and hovering a drag keeps later wave geometry stable', (
    tester,
  ) async {
    tester.view.physicalSize = const Size(420, 700);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.reset);
    final objects = [
      for (var wave = 1; wave <= 24; wave++) ...[
        _event('Wave${wave}EventA'),
        _event('Wave${wave}EventB'),
      ],
    ];
    final waveManager = WaveManagerData(
      waveCount: 24,
      waves: [
        for (var wave = 1; wave <= 24; wave++)
          [
            'RTID(Wave${wave}EventA@CurrentLevel)',
            'RTID(Wave${wave}EventB@CurrentLevel)',
          ],
      ],
    );
    await tester.pumpWidget(
      _buildTab(
        waveManager: waveManager,
        objects: objects,
        objectMap: {for (final event in objects) event.aliases!.first: event},
      ),
    );
    await tester.pumpAndSettle();
    final row = find.byKey(const ValueKey('waveTimelineDropTarget-8'));
    await tester.scrollUntilVisible(
      row,
      250,
      scrollable: find
          .descendant(of: _timelineList(), matching: find.byType(Scrollable))
          .first,
    );
    await Scrollable.ensureVisible(tester.element(row), alignment: 0.45);
    await tester.pumpAndSettle();
    final controller = _timelineController(tester);
    final offset = controller.offset;
    final rowTop = tester.getTopLeft(row).dy;
    final chip = find.text('Wave8EventB').first;
    final chipTop = tester.getTopLeft(chip).dy;
    final gesture = await tester.startGesture(
      tester.getCenter(chip),
      kind: PointerDeviceKind.touch,
    );
    await tester.pump(const Duration(milliseconds: 250));
    expect(controller.offset, closeTo(offset, 0.1));
    expect(tester.getTopLeft(row).dy, closeTo(rowTop, 0.1));
    expect(
      tester.getTopLeft(find.text('Wave8EventB').first).dy,
      closeTo(chipTop, 0.1),
    );
    final beforeFirst = find.byKey(
      const ValueKey('waveTimelineInsertSlot-8-0'),
    );
    await gesture.moveTo(tester.getCenter(beforeFirst));
    await tester.pump(const Duration(milliseconds: 150));
    expect(tester.getTopLeft(row).dy, closeTo(rowTop, 0.1));
    for (var frame = 0; frame < 30; frame++) {
      await tester.pump(const Duration(milliseconds: 16));
    }
    expect(
      controller.offset,
      closeTo(offset, 0.1),
      reason: 'a stationary drag away from viewport edges must not scroll',
    );
    await gesture.up();
    await tester.pumpAndSettle();
    expect(waveManager.waves[7], [
      'RTID(Wave8EventB@CurrentLevel)',
      'RTID(Wave8EventA@CurrentLevel)',
    ]);
    expect(tester.takeException(), isNull);
  });

  for (final scenario in const [
    (direction: 1, scale: 1.0, sourceWave: 5),
    (direction: -1, scale: 1.5, sourceWave: 30),
  ]) {
    testWidgets(
      'drag scrolls ${scenario.direction > 0 ? 'down' : 'up'} to an offscreen wave at ${scenario.scale}x and drops under the stationary pointer',
      (tester) async {
        tester.view.physicalSize = const Size(420, 700);
        tester.view.devicePixelRatio = 1;
        addTearDown(tester.view.reset);
        const count = 50;
        final objects = [
          for (var wave = 1; wave <= count; wave++) _event('Event$wave'),
        ];
        final waveManager = WaveManagerData(
          waveCount: count,
          waves: [
            for (var wave = 1; wave <= count; wave++)
              ['RTID(Event$wave@CurrentLevel)'],
          ],
        );
        await tester.pumpWidget(
          _buildTab(
            waveManager: waveManager,
            objects: objects,
            objectMap: {
              for (final event in objects) event.aliases!.first: event,
            },
            uiScale: scenario.scale,
          ),
        );
        await tester.pumpAndSettle();
        final source = find.byKey(
          ValueKey('waveTimelineDropTarget-${scenario.sourceWave}'),
        );
        await tester.scrollUntilVisible(
          source,
          300,
          scrollable: find
              .descendant(
                of: _timelineList(),
                matching: find.byType(Scrollable),
              )
              .first,
        );
        await Scrollable.ensureVisible(tester.element(source), alignment: 0.5);
        await tester.pumpAndSettle();
        final controller = _timelineController(tester);
        final initialOffset = controller.offset;
        final visible = _visibleWaves(tester, count);
        final viewport = tester.getRect(_timelineList());
        final pointer = Offset(
          viewport.left + viewport.width * 0.55,
          scenario.direction > 0 ? viewport.bottom - 12 : viewport.top + 12,
        );
        final gesture = await tester.startGesture(
          tester.getCenter(find.text('Event${scenario.sourceWave}').first),
          kind: PointerDeviceKind.touch,
        );
        await tester.pump(const Duration(milliseconds: 250));
        await gesture.moveTo(pointer);
        int? destination;
        for (var frame = 0; frame < 180; frame++) {
          await tester.pump(const Duration(milliseconds: 16));
          final current = _waveAtPointer(tester, count, pointer);
          if (current != null &&
              (scenario.direction > 0
                  ? current > visible.last
                  : current < visible.first)) {
            destination = current;
            break;
          }
        }
        expect(
          destination,
          isNotNull,
          reason:
              'holding an event at the edge must reach a wave outside the initial viewport',
        );
        expect(
          (controller.offset - initialOffset) * scenario.direction,
          greaterThan(0),
        );
        // Release without another move: the target must be resolved after scrolling.
        await gesture.up();
        await tester.pumpAndSettle();
        final rtid = 'RTID(Event${scenario.sourceWave}@CurrentLevel)';
        expect(waveManager.waves[scenario.sourceWave - 1], isEmpty);
        expect(waveManager.waves[destination! - 1], contains(rtid));
        expect(
          waveManager.waves
              .expand((wave) => wave)
              .where((event) => event == rtid),
          hasLength(1),
        );
        final stoppedOffset = controller.offset;
        await tester.pump(const Duration(milliseconds: 500));
        expect(controller.offset, closeTo(stoppedOffset, 0.1));
        expect(tester.takeException(), isNull);
      },
    );
  }

  testWidgets('reuse existing event adds RTID reference to wave', (
    tester,
  ) async {
    tester.view.physicalSize = const Size(900, 1200);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.resetPhysicalSize);
    addTearDown(tester.view.resetDevicePixelRatio);

    const alias = 'SharedEvent';
    final event = _event(alias);
    final rtid = RtidParser.build(alias, 'CurrentLevel');
    final waveManager = WaveManagerData(
      waveCount: 2,
      waves: [
        [rtid],
        <String>[],
      ],
    );

    await tester.pumpWidget(
      _buildTab(
        waveManager: waveManager,
        objects: [event],
        objectMap: {alias: event},
      ),
    );
    await tester.pumpAndSettle();

    await tester.tap(find.byKey(const ValueKey('waveTimelineWaveNumberTap-2')));
    await tester.pumpAndSettle();
    expect(find.text('Reuse event'), findsOneWidget);

    final addButton = find.byKey(const ValueKey('waveManageAddEventButton'));
    final reuseButton = find.byKey(
      const ValueKey('waveManageReuseEventButton'),
    );
    expect(tester.getRect(addButton).top, tester.getRect(reuseButton).top);
    expect(
      tester.getRect(addButton).right,
      lessThan(tester.getRect(reuseButton).left),
    );

    await tester.tap(find.text('Reuse event'));
    await tester.pumpAndSettle();
    expect(find.text('Reuse event for wave 2'), findsOneWidget);
    expect(find.text(alias), findsWidgets);

    await tester.tap(find.text(alias).first);
    await tester.pumpAndSettle();

    expect(waveManager.waves[1], [rtid]);
    expect(waveManager.waves[0], [rtid]);
  });

  testWidgets('long-press drag moves event across waves', (tester) async {
    tester.view.physicalSize = const Size(900, 1200);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.resetPhysicalSize);
    addTearDown(tester.view.resetDevicePixelRatio);

    const alias = 'MoveMe';
    final event = _event(alias);
    final rtid = RtidParser.build(alias, 'CurrentLevel');
    final waveManager = WaveManagerData(
      waveCount: 2,
      waves: [
        [rtid],
        <String>[],
      ],
    );

    await tester.pumpWidget(
      _buildTab(
        waveManager: waveManager,
        objects: [event],
        objectMap: {alias: event},
      ),
    );
    await tester.pumpAndSettle();

    final chip = find.text(alias).first;
    final target = find.byKey(const ValueKey('waveTimelineDropTarget-2'));
    expect(target, findsOneWidget);
    final gesture = await tester.startGesture(
      tester.getCenter(chip),
      kind: PointerDeviceKind.touch,
    );
    await tester.pump(const Duration(milliseconds: 250));
    await gesture.moveTo(tester.getCenter(target));
    await tester.pump();
    await gesture.up();
    await tester.pumpAndSettle();

    expect(waveManager.waves[0], isEmpty);
    expect(waveManager.waves[1], [rtid]);
  });

  testWidgets('overlapping slots on the last event prefer appending', (
    tester,
  ) async {
    tester.view.physicalSize = const Size(900, 1200);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.reset);

    final sourceEvent = _event('MoveMe');
    final lastEvent = _event('LastEvent');
    final sourceRtid = RtidParser.build('MoveMe', 'CurrentLevel');
    final lastRtid = RtidParser.build('LastEvent', 'CurrentLevel');
    final waveManager = WaveManagerData(
      waveCount: 2,
      waves: [
        [sourceRtid],
        [lastRtid],
      ],
    );
    await tester.pumpWidget(
      _buildTab(
        waveManager: waveManager,
        objects: [sourceEvent, lastEvent],
        objectMap: {'MoveMe': sourceEvent, 'LastEvent': lastEvent},
      ),
    );
    await tester.pumpAndSettle();

    final gesture = await tester.startGesture(
      tester.getCenter(find.text('MoveMe').first),
      kind: PointerDeviceKind.touch,
    );
    await tester.pump(const Duration(milliseconds: 250));
    final beforeLast = find.byKey(const ValueKey('waveTimelineInsertSlot-2-0'));
    final append = find.byKey(const ValueKey('waveTimelineInsertSlot-2-end'));
    final overlap = tester
        .getRect(beforeLast)
        .intersect(tester.getRect(append));
    expect(overlap.height, greaterThan(0));
    await gesture.moveTo(overlap.center);
    await tester.pump();
    final appendIndicator = tester.widget<AnimatedContainer>(
      find.descendant(of: append, matching: find.byType(AnimatedContainer)),
    );
    expect(appendIndicator.constraints!.maxHeight, 4);
    await gesture.up();
    await tester.pumpAndSettle();

    expect(waveManager.waves[0], isEmpty);
    expect(waveManager.waves[1], [lastRtid, sourceRtid]);
    expect(tester.takeException(), isNull);
  });

  testWidgets('long-press drag reorders events inside a wave', (tester) async {
    tester.view.physicalSize = const Size(900, 1200);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.resetPhysicalSize);
    addTearDown(tester.view.resetDevicePixelRatio);

    const aliasA = 'EventA';
    const aliasB = 'EventB';
    final eventA = _event(aliasA);
    final eventB = _event(aliasB);
    final rtidA = RtidParser.build(aliasA, 'CurrentLevel');
    final rtidB = RtidParser.build(aliasB, 'CurrentLevel');
    final waveManager = WaveManagerData(
      waveCount: 1,
      waves: [
        [rtidA, rtidB],
      ],
    );

    await tester.pumpWidget(
      _buildTab(
        waveManager: waveManager,
        objects: [eventA, eventB],
        objectMap: {aliasA: eventA, aliasB: eventB},
      ),
    );
    await tester.pumpAndSettle();

    final chipB = find.text(aliasB).first;
    final gesture = await tester.startGesture(
      tester.getCenter(chipB),
      kind: PointerDeviceKind.touch,
    );
    await tester.pump(const Duration(milliseconds: 250));
    // Slots appear after drag starts.
    await tester.pump();
    final slotBeforeA = find.byKey(
      const ValueKey('waveTimelineInsertSlot-1-0'),
    );
    expect(slotBeforeA, findsOneWidget);
    await gesture.moveTo(tester.getCenter(slotBeforeA));
    await tester.pump();
    await gesture.up();
    await tester.pumpAndSettle();

    expect(waveManager.waves[0], [rtidB, rtidA]);
  });

  testWidgets(
    'copy reference to selected waves skips waves that already have it',
    (tester) async {
      tester.view.physicalSize = const Size(900, 1200);
      tester.view.devicePixelRatio = 1;
      addTearDown(tester.view.resetPhysicalSize);
      addTearDown(tester.view.resetDevicePixelRatio);

      const alias = 'SharedEvent';
      final event = _event(alias);
      final rtid = RtidParser.build(alias, 'CurrentLevel');
      final waveManager = WaveManagerData(
        waveCount: 3,
        waves: [
          [rtid],
          <String>[],
          [rtid],
        ],
      );

      await tester.pumpWidget(
        _buildTab(
          waveManager: waveManager,
          objects: [event],
          objectMap: {alias: event},
        ),
      );
      await tester.pumpAndSettle();

      await tester.tap(
        find.byKey(const ValueKey('waveTimelineWaveNumberTap-1')),
      );
      await tester.pumpAndSettle();
      await tester.tap(find.text(alias).last);
      await tester.pumpAndSettle();
      await tester.tap(find.byKey(const ValueKey('waveEventCopyButton')));
      await tester.pumpAndSettle();
      await tester.tap(find.text('Copy reference'));
      await tester.pumpAndSettle();

      expect(find.text('Select target waves'), findsOneWidget);
      expect(find.text('Already contains this event'), findsNWidgets(2));
      for (var wave = 1; wave <= 3; wave++) {
        await tester.tap(find.byKey(ValueKey('waveCopyTarget-$wave')));
        await tester.pump();
      }
      await tester.tap(find.byKey(const ValueKey('waveCopyTargetConfirm')));
      await tester.pumpAndSettle();

      expect(waveManager.waves[0], [rtid]);
      expect(waveManager.waves[1], [rtid]);
      expect(waveManager.waves[2], [rtid]);
    },
  );
}
