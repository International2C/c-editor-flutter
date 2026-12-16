import 'dart:math' as math;

import 'package:flutter/rendering.dart';
import 'package:flutter/widgets.dart';

/// Wraps editor item cards in equally sized cells, including the add card.
///
/// Card contents determine the size during layout, so translated labels and
/// larger text can grow the entire group without a second frame or fixed height.
class EditorItemCardGrid extends MultiChildRenderObjectWidget {
  const EditorItemCardGrid({
    super.key,
    super.children,
    this.spacing = 8,
    this.runSpacing = 8,
  }) : assert(spacing >= 0),
       assert(runSpacing >= 0);

  final double spacing;
  final double runSpacing;

  @override
  RenderObject createRenderObject(BuildContext context) =>
      _RenderItemCardGrid(spacing, runSpacing, Directionality.of(context));

  @override
  void updateRenderObject(BuildContext context, RenderObject renderObject) {
    (renderObject as _RenderItemCardGrid)
      ..spacing = spacing
      ..runSpacing = runSpacing
      ..textDirection = Directionality.of(context);
  }
}

class _ItemCardParentData extends ContainerBoxParentData<RenderBox> {}

class _RenderItemCardGrid extends RenderBox
    with
        ContainerRenderObjectMixin<RenderBox, _ItemCardParentData>,
        RenderBoxContainerDefaultsMixin<RenderBox, _ItemCardParentData> {
  _RenderItemCardGrid(this._spacing, this._runSpacing, this._textDirection);

  double _spacing;
  set spacing(double value) {
    if (_spacing == value) return;
    _spacing = value;
    markNeedsLayout();
  }

  double _runSpacing;
  set runSpacing(double value) {
    if (_runSpacing == value) return;
    _runSpacing = value;
    markNeedsLayout();
  }

  TextDirection _textDirection;
  set textDirection(TextDirection value) {
    if (_textDirection == value) return;
    _textDirection = value;
    markNeedsLayout();
  }

  @override
  void setupParentData(RenderBox child) {
    if (child.parentData is! _ItemCardParentData) {
      child.parentData = _ItemCardParentData();
    }
  }

  ({Size cell, int columns, Size size}) _measure(
    BoxConstraints constraints, {
    required bool dry,
  }) {
    var width = 0.0;
    var height = 0.0;
    final loose = BoxConstraints(maxWidth: constraints.maxWidth);
    var child = firstChild;
    while (child != null) {
      final Size measured;
      if (dry) {
        measured = child.getDryLayout(loose);
      } else {
        child.layout(loose, parentUsesSize: true);
        measured = child.size;
      }
      width = math.max(width, measured.width);
      height = math.max(height, measured.height);
      child = childAfter(child);
    }
    if (childCount == 0) {
      return (cell: Size.zero, columns: 1, size: constraints.smallest);
    }
    final columns = constraints.hasBoundedWidth && width + _spacing > 0
        ? ((constraints.maxWidth + _spacing) / (width + _spacing))
              .floor()
              .clamp(1, childCount)
        : childCount;
    final rows = (childCount / columns).ceil();
    return (
      cell: Size(width, height),
      columns: columns,
      size: constraints.constrain(
        Size(
          columns * width + (columns - 1) * _spacing,
          rows * height + (rows - 1) * _runSpacing,
        ),
      ),
    );
  }

  @override
  Size computeDryLayout(BoxConstraints constraints) =>
      _measure(constraints, dry: true).size;

  @override
  void performLayout() {
    final measured = _measure(constraints, dry: false);
    size = measured.size;
    final cell = measured.cell;
    // Leave height unbounded so content changes still invalidate this parent.
    // Tight heights would make each card a relayout boundary and retain an old
    // cell height when text grows or an item changes.
    final uniform = BoxConstraints(
      minWidth: cell.width,
      maxWidth: cell.width,
      minHeight: cell.height,
    );
    var index = 0;
    var child = firstChild;
    while (child != null) {
      child.layout(uniform, parentUsesSize: true);
      final column = index % measured.columns;
      final row = index ~/ measured.columns;
      final dx = column * (cell.width + _spacing);
      (child.parentData! as _ItemCardParentData).offset = Offset(
        _textDirection == TextDirection.rtl ? size.width - cell.width - dx : dx,
        row * (cell.height + _runSpacing),
      );
      child = childAfter(child);
      index++;
    }
  }

  @override
  void paint(PaintingContext context, Offset offset) =>
      defaultPaint(context, offset);

  @override
  bool hitTestChildren(BoxHitTestResult result, {required Offset position}) =>
      defaultHitTestChildren(result, position: position);
}
