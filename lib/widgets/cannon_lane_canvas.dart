import 'dart:math' as math;

import 'package:c_editor/l10n/app_localizations.dart';
import 'package:flutter/material.dart';

/// An absolute board-coordinate editor. The playfield origin is supplied by the
/// caller: the 800×600 coordinate frame is not itself a 9×5 lawn.
class CannonLaneCanvas extends StatelessWidget {
  const CannonLaneCanvas({
    super.key,
    required this.points,
    required this.onAdd,
    required this.onDeletePoint,
    this.playfieldBounds,
    this.rows = 5,
  }) : assert(rows > 0);

  final List<dynamic> points;
  final ValueChanged<Offset> onAdd;
  final ValueChanged<int> onDeletePoint;
  final Rect? playfieldBounds;
  final int rows;

  @override
  Widget build(BuildContext context) {
    final coordinates = <_LanePoint>[];
    for (final (index, raw) in points.indexed) {
      if (raw is! Map) continue;
      final x = raw['x'];
      final y = raw['y'];
      if (x is num && y is num && x.isFinite && y.isFinite) {
        coordinates.add(_LanePoint(index, Offset(x.toDouble(), y.toDouble())));
      }
    }
    var left = 0.0;
    var top = 0.0;
    var right = 800.0;
    var bottom = 600.0;
    for (final point in coordinates) {
      left = math.min(left, point.position.dx);
      top = math.min(top, point.position.dy);
      right = math.max(right, point.position.dx);
      bottom = math.max(bottom, point.position.dy);
    }
    final field = playfieldBounds;
    final hasField = field != null && field.isFinite && !field.isEmpty;
    if (hasField) {
      left = math.min(left, field.left);
      top = math.min(top, field.top);
      right = math.max(right, field.right);
      bottom = math.max(bottom, field.bottom);
    }
    final bounds = Rect.fromLTRB(left, top, right, bottom);
    final colors = Theme.of(context).colorScheme;
    final green = Theme.of(context).brightness == Brightness.dark
        ? Colors.green.shade400
        : Colors.green.shade700;
    final fieldLineColor = Theme.of(context).brightness == Brightness.dark
        ? const Color(0xFFB0BEC5)
        : const Color(0xFF546E7A);
    final viewport = MediaQuery.sizeOf(context);
    // Divide before subtracting to keep finite imports near double.maxFinite
    // renderable. Extreme aspect ratios still receive a useful editing surface.
    final ratio = ((right / 2 - left / 2) / (bottom / 2 - top / 2))
        .clamp(.75, 2.0)
        .toDouble();
    final maxHeight = math.min(450.0, math.max(80.0, viewport.height * .5));
    return LayoutBuilder(
      builder: (context, constraints) {
        final availableWidth = constraints.hasBoundedWidth
            ? constraints.maxWidth
            : viewport.width;
        final width = math.min(
          math.min(900.0, availableWidth),
          maxHeight * ratio,
        );
        final size = Size(width, width / ratio);
        final mapped = [
          for (final point in coordinates)
            _LanePoint(point.index, _project(point.position, bounds, size)),
        ];
        final mappedField = hasField
            ? Rect.fromPoints(
                _project(field.topLeft, bounds, size),
                _project(field.bottomRight, bounds, size),
              )
            : null;
        return Center(
          child: SizedBox(
            width: width,
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                Text(
                  'x: ${_coordinateLabel(left)}–${_coordinateLabel(right)}   '
                  'y: ${_coordinateLabel(top)}–${_coordinateLabel(bottom)}',
                ),
                if (hasField) ...[
                  const SizedBox(height: 4),
                  Wrap(
                    crossAxisAlignment: WrapCrossAlignment.center,
                    spacing: 6,
                    children: [
                      Icon(Icons.crop_square, color: fieldLineColor, size: 18),
                      Text(AppLocalizations.of(context)!.cannonPlayfield),
                    ],
                  ),
                ],
                const SizedBox(height: 8),
                SizedBox(
                  width: size.width,
                  height: size.height,
                  child: GestureDetector(
                    key: const ValueKey('cannonLaneGrid'),
                    behavior: HitTestBehavior.opaque,
                    onTapUp: (event) {
                      _LanePoint? hit;
                      var distance = 18.0 * 18;
                      // Later markers are painted last, so ties select the one
                      // visible on top, without adding an extra coordinate.
                      for (final point in mapped.reversed) {
                        final squared = (point.position - event.localPosition)
                            .distanceSquared;
                        if (squared < distance) {
                          hit = point;
                          distance = squared;
                        }
                      }
                      if (hit != null) {
                        onDeletePoint(hit.index);
                        return;
                      }
                      final x = (event.localPosition.dx / size.width).clamp(
                        0.0,
                        1.0,
                      );
                      final y = (event.localPosition.dy / size.height).clamp(
                        0.0,
                        1.0,
                      );
                      onAdd(
                        Offset(
                          bounds.left * (1 - x) + bounds.right * x,
                          bounds.top * (1 - y) + bounds.bottom * y,
                        ),
                      );
                    },
                    child: Stack(
                      clipBehavior: Clip.none,
                      children: [
                        Positioned.fill(
                          child: CustomPaint(
                            painter: _LaneGridPainter(
                              bounds,
                              colors,
                              playfield: mappedField,
                            ),
                          ),
                        ),
                        if (mappedField != null)
                          Positioned.fromRect(
                            rect: mappedField,
                            child: IgnorePointer(
                              child: DecoratedBox(
                                key: const ValueKey('cannonLanePlayfield'),
                                decoration: BoxDecoration(
                                  color: green.withValues(alpha: .10),
                                  border: Border.all(
                                    color: fieldLineColor,
                                    width: 1.5,
                                  ),
                                ),
                                child: CustomPaint(
                                  painter: _PlayfieldGridPainter(
                                    rows,
                                    fieldLineColor,
                                  ),
                                ),
                              ),
                            ),
                          ),
                        Positioned.fill(
                          child: CustomPaint(
                            painter: _LanePathPainter(mapped, colors),
                          ),
                        ),
                      ],
                    ),
                  ),
                ),
              ],
            ),
          ),
        );
      },
    );
  }
}

class _LanePoint {
  const _LanePoint(this.index, this.position);
  final int index;
  final Offset position;
}

String _coordinateLabel(double coordinate) => coordinate.abs() >= 1000000
    ? coordinate.toStringAsPrecision(3)
    : coordinate == coordinate.roundToDouble()
    ? coordinate.toStringAsFixed(0)
    : coordinate.toStringAsFixed(1);

/// At ordinary zoom this is a 64-pixel grid; extreme imports use a bounded
/// number of whole-grid multiples instead of drawing millions of grid lines.
Iterable<double> _coordinateTicks(double minimum, double maximum) sync* {
  final units = ((maximum / 64 - minimum / 64) / 48).ceilToDouble();
  final step = math.max(1.0, units) * 64;
  var tick = (minimum / step).ceilToDouble() * step;
  for (var count = 0; count < 50 && tick <= maximum; count++) {
    yield tick;
    tick += step;
  }
}

double _canvasCoordinate(double value, double minimum, double maximum) {
  final range = maximum - minimum;
  return range.isFinite
      ? (value - minimum) / range
      : (value / 2 - minimum / 2) / (maximum / 2 - minimum / 2);
}

Offset _project(Offset point, Rect bounds, Size size) => Offset(
  _canvasCoordinate(point.dx, bounds.left, bounds.right) * size.width,
  _canvasCoordinate(point.dy, bounds.top, bounds.bottom) * size.height,
);

class _LaneGridPainter extends CustomPainter {
  _LaneGridPainter(this.bounds, this.colors, {this.playfield});
  final Rect bounds;
  final ColorScheme colors;
  final Rect? playfield;
  @override
  void paint(Canvas canvas, Size size) {
    canvas.drawRect(
      Offset.zero & size,
      Paint()..color = colors.surfaceContainerHighest,
    );
    final grid = Paint()
      ..color = colors.outline.withValues(alpha: .4)
      ..strokeWidth = 1;
    // The 64-unit coordinate grid is useful outside the lawn. Inside it, show
    // only the actual tile divisions so the 76-unit rows remain unambiguous.
    final exterior = playfield == null
        ? null
        : (Path()
            ..fillType = PathFillType.evenOdd
            ..addRect(Offset.zero & size)
            ..addRect(playfield!));
    void referenceLine(Offset start, Offset end) {
      canvas.save();
      if (exterior != null) canvas.clipPath(exterior);
      canvas.drawLine(start, end, grid);
      canvas.restore();
    }

    void label(String value, Offset offset) {
      final text = TextPainter(
        text: TextSpan(
          text: value,
          style: TextStyle(color: colors.onSurfaceVariant, fontSize: 10),
        ),
        textDirection: TextDirection.ltr,
      )..layout();
      text.paint(
        canvas,
        Offset(
          offset.dx.clamp(0, math.max(0, size.width - text.width)).toDouble(),
          offset.dy.clamp(0, math.max(0, size.height - text.height)).toDouble(),
        ),
      );
      text.dispose();
    }

    var previousLabelX = double.negativeInfinity;
    for (final value in _coordinateTicks(bounds.left, bounds.right)) {
      final x =
          _canvasCoordinate(value, bounds.left, bounds.right) * size.width;
      referenceLine(Offset(x, 0), Offset(x, size.height));
      if (x - previousLabelX >= 42) {
        label(_coordinateLabel(value), Offset(x + 2, 2));
        previousLabelX = x;
      }
    }
    var previousLabelY = double.negativeInfinity;
    for (final value in _coordinateTicks(bounds.top, bounds.bottom)) {
      final y =
          _canvasCoordinate(value, bounds.top, bounds.bottom) * size.height;
      referenceLine(Offset(0, y), Offset(size.width, y));
      if (y - previousLabelY >= 18) {
        label(_coordinateLabel(value), Offset(2, y + 2));
        previousLabelY = y;
      }
    }
  }

  @override
  bool shouldRepaint(covariant _LaneGridPainter oldDelegate) =>
      oldDelegate.bounds != bounds ||
      oldDelegate.colors != colors ||
      oldDelegate.playfield != playfield;
}

class _LanePathPainter extends CustomPainter {
  _LanePathPainter(this.points, this.colors);
  final List<_LanePoint> points;
  final ColorScheme colors;
  @override
  void paint(Canvas canvas, Size size) {
    final path = Path();
    for (var index = 0; index < points.length; index++) {
      final point = points[index].position;
      if (index == 0) {
        path.moveTo(point.dx, point.dy);
      } else {
        path.lineTo(point.dx, point.dy);
      }
    }
    canvas.drawPath(
      path,
      Paint()
        ..color = colors.primary
        ..style = PaintingStyle.stroke
        ..strokeWidth = 2,
    );
    for (final point in points) {
      canvas.drawCircle(point.position, 10, Paint()..color = colors.primary);
      final text = TextPainter(
        text: TextSpan(
          text: '${point.index + 1}',
          style: TextStyle(
            color: colors.onPrimary,
            fontSize: 11,
            fontWeight: FontWeight.bold,
          ),
        ),
        textDirection: TextDirection.ltr,
      )..layout();
      text.paint(
        canvas,
        point.position - Offset(text.width / 2, text.height / 2),
      );
      text.dispose();
    }
  }

  @override
  bool shouldRepaint(covariant _LanePathPainter oldDelegate) => true;
}

class _PlayfieldGridPainter extends CustomPainter {
  _PlayfieldGridPainter(this.rows, this.color);
  final int rows;
  final Color color;

  @override
  void paint(Canvas canvas, Size size) {
    final line = Paint()
      ..color = color.withValues(alpha: .85)
      ..strokeWidth = 1;
    void dashedLine(Offset start, Offset end) {
      final delta = end - start;
      final length = delta.distance;
      if (length <= 0) return;
      final direction = delta / length;
      for (var distance = 0.0; distance < length; distance += 7) {
        canvas.drawLine(
          start + direction * distance,
          start + direction * math.min(distance + 4, length),
          line,
        );
      }
    }

    for (var column = 1; column < 9; column++) {
      final x = size.width * column / 9;
      dashedLine(Offset(x, 0), Offset(x, size.height));
    }
    for (var row = 1; row < rows; row++) {
      final y = size.height * row / rows;
      dashedLine(Offset(0, y), Offset(size.width, y));
    }
  }

  @override
  bool shouldRepaint(covariant _PlayfieldGridPainter oldDelegate) =>
      oldDelegate.rows != rows || oldDelegate.color != color;
}
