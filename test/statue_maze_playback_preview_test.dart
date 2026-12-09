import 'package:c_editor/l10n/app_localizations.dart';
import 'package:c_editor/widgets/statue_maze_playback_preview.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

const _playKey = ValueKey('overviewStatueMazePlay');
const _pauseKey = ValueKey('overviewStatueMazePause');
const _replayKey = ValueKey('overviewStatueMazeReplay');

List<dynamic> _steps({
  String direction = 'c',
  num wait = 0.4,
  num rotate = 0.2,
}) => [
  {'Type': direction, 'WaitDuration': wait, 'RotateTime': rotate},
];

Future<void> _pumpPreview(
  WidgetTester tester, {
  int size = 3,
  num displayTime = 0.1,
  List<dynamic>? steps,
}) async {
  tester.view.devicePixelRatio = 1;
  tester.view.physicalSize = const Size(800, 900);
  await tester.pumpWidget(
    MaterialApp(
      locale: const Locale('en'),
      localizationsDelegates: AppLocalizations.localizationsDelegates,
      supportedLocales: AppLocalizations.supportedLocales,
      home: Scaffold(
        body: Center(
          child: SizedBox(
            width: 600,
            child: StatueMazePlaybackPreview(
              key: const ValueKey('playback'),
              matrixSize: size,
              rows: 5,
              columns: 9,
              displayTime: displayTime,
              steps: steps ?? _steps(),
            ),
          ),
        ),
      ),
    ),
  );
  await tester.pumpAndSettle();
}

Map<int, Offset> _centers(WidgetTester tester, int size) => {
  for (var index = 0; index < size * size; index++)
    index: tester.getCenter(
      find.byKey(ValueKey('statueMazePreviewStatue-$index')),
    ),
};

void _expectAt(Offset actual, Offset expected) {
  expect(actual.dx, closeTo(expected.dx, 0.5));
  expect(actual.dy, closeTo(expected.dy, 0.5));
}

bool _enabled(WidgetTester tester, Key key) =>
    tester.widget<IconButton>(find.byKey(key)).onPressed != null;

Future<void> _play(WidgetTester tester) async {
  expect(_enabled(tester, _playKey), isTrue);
  await tester.tap(find.byKey(_playKey));
  await tester.pump();
}

Future<void> _pause(WidgetTester tester) async {
  expect(_enabled(tester, _pauseKey), isTrue);
  await tester.tap(find.byKey(_pauseKey));
  await tester.pump();
}

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();

  tearDown(() {
    final view =
        TestWidgetsFlutterBinding.instance.platformDispatcher.views.single;
    view.resetPhysicalSize();
    view.resetDevicePixelRatio();
  });

  testWidgets('the grid does not autoplay and empty steps disable playback', (
    tester,
  ) async {
    await _pumpPreview(tester);
    final initial = _centers(tester, 3);
    expect(initial[0]!.dx, lessThan(initial[1]!.dx));
    expect(initial[0]!.dy, closeTo(initial[1]!.dy, 0.5));
    expect(_enabled(tester, _playKey), isTrue);
    expect(_enabled(tester, _pauseKey), isFalse);
    await tester.pump(const Duration(seconds: 2));
    expect(_centers(tester, 3), initial);

    await _pumpPreview(tester, steps: []);
    expect(_enabled(tester, _playKey), isFalse);
    expect(_enabled(tester, _pauseKey), isFalse);
    expect(_enabled(tester, _replayKey), isFalse);
    expect(tester.takeException(), isNull);
  });

  testWidgets('zero-duration preview waits for play and turns exactly once', (
    tester,
  ) async {
    await _pumpPreview(
      tester,
      displayTime: 0,
      steps: _steps(wait: 0, rotate: 0),
    );
    final initial = _centers(tester, 3);
    expect(initial[0]!.dx, lessThan(initial[1]!.dx));
    expect(initial[0]!.dy, closeTo(initial[1]!.dy, 0.5));
    await tester.pump(const Duration(seconds: 1));
    expect(_centers(tester, 3), initial);

    await _play(tester);
    _expectAt(_centers(tester, 3)[0]!, initial[2]!);
    expect(_enabled(tester, _pauseKey), isFalse);
    await tester.pumpAndSettle();
    await tester.pump(const Duration(seconds: 1));
    _expectAt(_centers(tester, 3)[0]!, initial[2]!);
    expect(tester.binding.transientCallbackCount, 0);
    expect(tester.takeException(), isNull);
  });

  for (final (direction, destination) in [('c', 2), ('ac', 6)]) {
    testWidgets('$direction rotates one quarter turn within total step time', (
      tester,
    ) async {
      await _pumpPreview(tester, steps: _steps(direction: direction));
      final initial = _centers(tester, 3);
      await _play(tester);
      await tester.pump(const Duration(milliseconds: 90));
      _expectAt(_centers(tester, 3)[0]!, initial[0]!);
      await tester.pump(const Duration(milliseconds: 260));
      _expectAt(_centers(tester, 3)[0]!, initial[destination]!);
      // DisplayTime=.1 + WaitDuration=.4; RotateTime=.2 is contained in that
      // step, rather than adding a second delay after its total duration.
      expect(_enabled(tester, _pauseKey), isTrue);
      await tester.pump(const Duration(milliseconds: 200));
      expect(_enabled(tester, _pauseKey), isFalse);
      _expectAt(_centers(tester, 3)[0]!, initial[destination]!);
      expect(tester.takeException(), isNull);
    });
  }

  testWidgets('pausing the initial reveal freezes its remaining wait', (
    tester,
  ) async {
    await _pumpPreview(
      tester,
      displayTime: 0.4,
      steps: _steps(wait: 0.8, rotate: 0.6),
    );
    final initial = _centers(tester, 3);
    await _play(tester);
    await tester.pump(const Duration(milliseconds: 200));
    await _pause(tester);
    final paused = _centers(tester, 3);
    expect(paused, initial);
    await tester.pump(const Duration(seconds: 1));
    expect(_centers(tester, 3), paused);

    await _play(tester);
    await tester.pump(const Duration(milliseconds: 100));
    expect(_centers(tester, 3), paused);
    await tester.pump(const Duration(milliseconds: 350));
    expect(_centers(tester, 3)[0]!.dx, greaterThan(initial[0]!.dx));
    await tester.pump(const Duration(seconds: 1));
    expect(_enabled(tester, _pauseKey), isFalse);
    expect(tester.takeException(), isNull);
  });

  testWidgets('pausing during a turn freezes movement until playback resumes', (
    tester,
  ) async {
    await _pumpPreview(
      tester,
      displayTime: 0,
      steps: _steps(wait: 0.8, rotate: 0.6),
    );
    final initial = _centers(tester, 3);
    await _play(tester);
    await tester.pump(const Duration(milliseconds: 250));
    await _pause(tester);
    final paused = _centers(tester, 3);
    expect(paused[0]!.dx, greaterThan(initial[0]!.dx));
    expect(paused[0]!.dx, lessThan(initial[2]!.dx));
    await tester.pump(const Duration(seconds: 1));
    expect(_centers(tester, 3), paused);
    await _play(tester);
    await tester.pump(const Duration(seconds: 1));
    _expectAt(_centers(tester, 3)[0]!, initial[2]!);
    expect(_enabled(tester, _pauseKey), isFalse);
    expect(tester.takeException(), isNull);
  });

  testWidgets('replay returns to the initial layout and starts a fresh run', (
    tester,
  ) async {
    await _pumpPreview(tester);
    final initial = _centers(tester, 3);
    await _play(tester);
    await tester.pump(const Duration(milliseconds: 600));
    _expectAt(_centers(tester, 3)[0]!, initial[2]!);
    await tester.tap(find.byKey(_replayKey));
    await tester.pump();
    expect(_centers(tester, 3), initial);
    expect(_enabled(tester, _pauseKey), isTrue);
    await tester.pump(const Duration(milliseconds: 600));
    _expectAt(_centers(tester, 3)[0]!, initial[2]!);
    expect(tester.takeException(), isNull);
  });

  testWidgets(
    'changing a round and disposing during playback stops its clock',
    (tester) async {
      await _pumpPreview(tester, displayTime: 0.4);
      await _play(tester);
      await tester.pump(const Duration(milliseconds: 100));
      // Reusing the widget key exercises didUpdateWidget, while the actual
      // overview separately exercises disposal when switching keyed rounds.
      await _pumpPreview(tester, size: 2, steps: _steps(direction: 'ac'));
      final initial = _centers(tester, 2);
      expect(_enabled(tester, _pauseKey), isFalse);
      expect(
        find.byKey(const ValueKey('statueMazePreviewStatue-8')),
        findsNothing,
      );
      await tester.pump(const Duration(seconds: 2));
      expect(_centers(tester, 2), initial);
      await _play(tester);
      await tester.pump(const Duration(milliseconds: 100));
      await tester.pumpWidget(const SizedBox());
      await tester.pump(const Duration(seconds: 2));
      expect(tester.takeException(), isNull);
    },
  );

  testWidgets(
    'non-finite and malformed timings do not create an endless ticker',
    (tester) async {
      await _pumpPreview(
        tester,
        displayTime: double.nan,
        steps: [
          null,
          'bad step',
          {
            'Type': 'c',
            'WaitDuration': double.infinity,
            'RotateTime': double.nan,
          },
          {'Type': 'ac', 'WaitDuration': -1, 'RotateTime': -2},
        ],
      );
      for (final position in _centers(tester, 3).values) {
        expect(position.dx.isFinite && position.dy.isFinite, isTrue);
      }
      if (_enabled(tester, _playKey)) {
        await _play(tester);
        await tester.pumpAndSettle();
      }
      expect(_enabled(tester, _pauseKey), isFalse);
      await tester.pumpWidget(const SizedBox());
      await tester.pump(const Duration(seconds: 2));
      expect(tester.takeException(), isNull);
    },
  );
}
