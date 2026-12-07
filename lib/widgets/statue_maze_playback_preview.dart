import 'dart:math' as math;

import 'package:c_editor/l10n/app_localizations.dart';
import 'package:c_editor/widgets/asset_image.dart';
import 'package:flutter/material.dart';

/// A finite, read-only view of the statue array. Numbers identify statues;
/// hidden zombie locations are chosen by the game and are not part of JSON.
class StatueMazePlaybackPreview extends StatefulWidget {
  const StatueMazePlaybackPreview({
    super.key,
    required this.matrixSize,
    required this.rows,
    required this.columns,
    required this.displayTime,
    required this.steps,
  });

  final int matrixSize;
  final int rows;
  final int columns;
  final num displayTime;
  final List<dynamic> steps;

  @override
  State<StatueMazePlaybackPreview> createState() =>
      _StatueMazePlaybackPreviewState();
}

class _StatueMazePlaybackPreviewState extends State<StatueMazePlaybackPreview>
    with SingleTickerProviderStateMixin {
  late final AnimationController _controller;
  late _StatueTimeline _timeline;
  bool _hasPlayed = false;

  @override
  void initState() {
    super.initState();
    _timeline = _StatueTimeline(widget.displayTime, widget.steps);
    _controller = AnimationController(
      vsync: this,
      duration: _timeline.duration,
      animationBehavior: AnimationBehavior.preserve,
    );
  }

  @override
  void didUpdateWidget(covariant StatueMazePlaybackPreview oldWidget) {
    super.didUpdateWidget(oldWidget);
    final timeline = _StatueTimeline(widget.displayTime, widget.steps);
    if (oldWidget.matrixSize != widget.matrixSize ||
        oldWidget.rows != widget.rows ||
        oldWidget.columns != widget.columns ||
        !_timeline.sameAs(timeline)) {
      _controller.stop();
      _timeline = timeline;
      _hasPlayed = false;
      _controller.duration = timeline.duration;
      _controller.value = 0;
    }
  }

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  void _play() {
    setState(() {
      _hasPlayed = true;
      if (_controller.value >= 1) {
        _controller.forward(from: 0);
      } else {
        _controller.forward();
      }
    });
  }

  void _pause() => setState(() {
    _controller.stop();
  });

  void _replay() => setState(() {
    _hasPlayed = true;
    _controller.forward(from: 0);
  });

  @override
  Widget build(BuildContext context) {
    final l10n = AppLocalizations.of(context)!;
    final rows = widget.rows.clamp(1, 20).toInt();
    final columns = widget.columns.clamp(1, 20).toInt();
    final size = widget.matrixSize.clamp(2, 5).toInt();
    return AnimatedBuilder(
      animation: _controller,
      builder: (context, _) {
        final canPlay = _timeline.steps.isNotEmpty;
        return Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            Center(
              child: ConstrainedBox(
                constraints: const BoxConstraints(maxWidth: 500),
                child: AspectRatio(
                  key: const ValueKey('overviewStatueMazeGrid'),
                  aspectRatio: columns / rows,
                  child: _StatueArray(
                    rows: rows,
                    columns: columns,
                    size: size,
                    angle: _hasPlayed
                        ? _timeline.angleAt(
                            _controller.value * _timeline.totalSeconds,
                          )
                        : 0,
                  ),
                ),
              ),
            ),
            const SizedBox(height: 8),
            Wrap(
              alignment: WrapAlignment.center,
              spacing: 8,
              runSpacing: 4,
              children: [
                IconButton(
                  key: const ValueKey('overviewStatueMazePlay'),
                  tooltip: l10n.overviewPreviewPlay,
                  onPressed: canPlay && !_controller.isAnimating ? _play : null,
                  icon: const Icon(Icons.play_arrow),
                ),
                IconButton(
                  key: const ValueKey('overviewStatueMazePause'),
                  tooltip: l10n.overviewPreviewPause,
                  onPressed: _controller.isAnimating ? _pause : null,
                  icon: const Icon(Icons.pause),
                ),
                IconButton(
                  key: const ValueKey('overviewStatueMazeReplay'),
                  tooltip: l10n.overviewPreviewReplay,
                  onPressed: canPlay ? _replay : null,
                  icon: const Icon(Icons.replay),
                ),
              ],
            ),
          ],
        );
      },
    );
  }
}

class _StatueArray extends StatelessWidget {
  const _StatueArray({
    required this.rows,
    required this.columns,
    required this.size,
    required this.angle,
  });

  final int rows;
  final int columns;
  final int size;
  final double angle;

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    const border = Color(0xFF6B899A);
    // The game's array is centered on the normal 9-by-5 board even when the
    // surrounding lawn has a sixth row or a tenth column.
    final offsetColumn = (9 - size) ~/ 2;
    final offsetRow = (5 - size) ~/ 2;
    final center = (size - 1) / 2;
    final cosine = math.cos(angle);
    final sine = math.sin(angle);
    return LayoutBuilder(
      builder: (context, constraints) {
        final width = constraints.maxWidth / columns;
        final height = constraints.maxHeight / rows;
        return Container(
          decoration: BoxDecoration(
            color: theme.brightness == Brightness.dark
                ? const Color(0xFF31383B)
                : const Color(0xFFD7ECF1),
            borderRadius: BorderRadius.circular(6),
          ),
          foregroundDecoration: BoxDecoration(
            borderRadius: BorderRadius.circular(6),
            border: Border.all(color: border),
          ),
          clipBehavior: Clip.antiAlias,
          child: Stack(
            children: [
              Positioned.fill(
                child: Column(
                  children: [
                    for (var row = 0; row < rows; row++)
                      Expanded(
                        child: Row(
                          children: [
                            for (var column = 0; column < columns; column++)
                              Expanded(
                                child: Container(
                                  margin: const EdgeInsets.all(0.5),
                                  decoration: BoxDecoration(
                                    border: Border.all(
                                      color: border,
                                      width: 0.5,
                                    ),
                                  ),
                                ),
                              ),
                          ],
                        ),
                      ),
                  ],
                ),
              ),
              for (var index = 0; index < size * size; index++)
                Positioned(
                  key: ValueKey('statueMazePreviewStatue-$index'),
                  left:
                      (offsetColumn +
                          center +
                          (index % size - center) * cosine -
                          (index ~/ size - center) * sine) *
                      width,
                  top:
                      (offsetRow +
                          center +
                          (index % size - center) * sine +
                          (index ~/ size - center) * cosine) *
                      height,
                  width: width,
                  height: height,
                  child: Padding(
                    padding: const EdgeInsets.all(2),
                    child: Stack(
                      fit: StackFit.expand,
                      children: [
                        const AssetImageWidget(
                          assetPath:
                              'assets/images/griditems/renai_statue_zombie1.webp',
                          fit: BoxFit.contain,
                        ),
                        Align(
                          alignment: Alignment.bottomRight,
                          child: SizedBox(
                            width: 17,
                            height: 17,
                            child: FittedBox(
                              fit: BoxFit.scaleDown,
                              child: DecoratedBox(
                                decoration: BoxDecoration(
                                  color: theme.colorScheme.surface,
                                  borderRadius: BorderRadius.circular(4),
                                  border: Border.all(
                                    color: theme.colorScheme.onSurface
                                        .withValues(alpha: 0.35),
                                  ),
                                ),
                                child: Padding(
                                  padding: const EdgeInsets.symmetric(
                                    horizontal: 3,
                                    vertical: 1,
                                  ),
                                  child: Text(
                                    '${index + 1}',
                                    style: TextStyle(
                                      fontSize: 10,
                                      color: theme.colorScheme.onSurface,
                                      fontWeight: FontWeight.bold,
                                    ),
                                  ),
                                ),
                              ),
                            ),
                          ),
                        ),
                      ],
                    ),
                  ),
                ),
            ],
          ),
        );
      },
    );
  }
}

// Keep both native Duration and JavaScript's integer microsecond conversions
// within an exact finite range, including malformed imported extremes.
const _maxTimelineSeconds = 9007199254.0;

double _seconds(dynamic value, double fallback) =>
    value is num && value.isFinite && value >= 0
    ? math.min(value.toDouble(), _maxTimelineSeconds)
    : fallback;

class _StatueStep {
  const _StatueStep(this.wait, this.rotation, this.direction);

  final double wait;
  final double rotation;
  final int direction;

  bool sameAs(_StatueStep other) =>
      wait == other.wait &&
      rotation == other.rotation &&
      direction == other.direction;
}

class _StatueTimeline {
  _StatueTimeline(num displayTime, List<dynamic> rawSteps)
    : display = _seconds(displayTime, 3),
      steps = [
        for (final raw in rawSteps)
          if (raw is Map)
            _StatueStep(
              _seconds(raw['WaitDuration'], 2),
              _seconds(raw['RotateTime'], 1.5),
              switch (raw['Type']?.toString().toLowerCase() ?? 'c') {
                'c' => 1,
                'ac' => -1,
                _ => 0,
              },
            ),
      ];

  final double display;
  final List<_StatueStep> steps;

  double get totalSeconds => math.min(
    _maxTimelineSeconds,
    steps.fold(display, (total, step) => total + step.wait),
  );

  Duration get duration => Duration(
    microseconds: (totalSeconds * Duration.microsecondsPerSecond).round(),
  );

  bool sameAs(_StatueTimeline other) {
    if (display != other.display || steps.length != other.steps.length) {
      return false;
    }
    for (var i = 0; i < steps.length; i++) {
      if (!steps[i].sameAs(other.steps[i])) return false;
    }
    return true;
  }

  double angleAt(double elapsed) {
    if (elapsed < display) return 0;
    var angle = 0.0;
    var start = display;
    for (var index = 0; index < steps.length; index++) {
      final step = steps[index];
      final end = start + step.wait;
      final offset = index == steps.length - 1 || elapsed < end
          ? math.min(math.max(elapsed - start, 0.0), step.wait)
          : step.wait;
      final progress = step.rotation == 0
          ? 1.0
          : (offset / step.rotation).clamp(0.0, 1.0).toDouble();
      angle +=
          step.direction * math.pi / 2 * Curves.easeInOut.transform(progress);
      if (index == steps.length - 1 || elapsed < end) return angle;
      start = end;
    }
    return angle;
  }
}
