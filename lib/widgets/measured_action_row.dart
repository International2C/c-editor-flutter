import 'dart:math' as math;

import 'package:flutter/material.dart';
import 'package:flutter/rendering.dart';

/// Only request intrinsic widths from ordinary layout and text widgets.
/// Builders and custom content retain the caller's conservative breakpoint.
bool canMeasureActionRowContent(Widget? widget) {
  if (widget == null) return true;
  if (widget is Text) {
    final span = widget.textSpan;
    return span == null || _hasNoPlaceholders(span);
  }
  if (widget is RichText) return _hasNoPlaceholders(widget.text);
  if (widget is Icon) return true;
  if (widget is SizedBox) {
    if (widget.width?.isFinite == true) return true;
    return canMeasureActionRowContent(widget.child);
  }
  if (widget is Padding) return canMeasureActionRowContent(widget.child);
  if (widget is Align) return canMeasureActionRowContent(widget.child);
  if (widget is Flexible) return canMeasureActionRowContent(widget.child);
  if (widget is DefaultTextStyle) {
    return canMeasureActionRowContent(widget.child);
  }
  if (widget is DecoratedBox) return canMeasureActionRowContent(widget.child);
  if (widget is Semantics) return canMeasureActionRowContent(widget.child);
  if (widget is Flex) {
    return widget.children.every(canMeasureActionRowContent);
  }
  return false;
}

bool _hasNoPlaceholders(InlineSpan span) =>
    span is! PlaceholderSpan &&
    span.visitChildren((child) => child is! PlaceholderSpan);

/// Lays out the actual action first, including its theme, padding and tap target.
/// Text uses the remaining width only when both children fit without squeezing.
class MeasuredActionRow extends MultiChildRenderObjectWidget {
  MeasuredActionRow({
    super.key,
    required Widget content,
    required Widget action,
    required this.spacing,
    required this.compactActionAlignment,
  }) : super(children: [content, action]);

  final double spacing;
  final AlignmentGeometry compactActionAlignment;

  @override
  RenderObject createRenderObject(BuildContext context) => _RenderActionRow(
    spacing,
    compactActionAlignment,
    Directionality.of(context),
  );

  @override
  void updateRenderObject(
    BuildContext context,
    covariant RenderObject renderObject,
  ) {
    (renderObject as _RenderActionRow)
      ..spacing = spacing
      ..compactActionAlignment = compactActionAlignment
      ..textDirection = Directionality.of(context);
  }
}

class _ActionRowParentData extends ContainerBoxParentData<RenderBox> {}

class _RenderActionRow extends RenderBox
    with
        ContainerRenderObjectMixin<RenderBox, _ActionRowParentData>,
        RenderBoxContainerDefaultsMixin<RenderBox, _ActionRowParentData> {
  _RenderActionRow(
    this._spacing,
    this._compactActionAlignment,
    this._textDirection,
  );

  double _spacing;
  set spacing(double value) {
    if (_spacing == value) return;
    _spacing = value;
    markNeedsLayout();
  }

  AlignmentGeometry _compactActionAlignment;
  set compactActionAlignment(AlignmentGeometry value) {
    if (_compactActionAlignment == value) return;
    _compactActionAlignment = value;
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
    if (child.parentData is! _ActionRowParentData) {
      child.parentData = _ActionRowParentData();
    }
  }

  @override
  void performLayout() {
    final content = firstChild!;
    final action = lastChild!;
    final width = constraints.maxWidth;
    final loose = constraints.loosen();
    action.layout(loose, parentUsesSize: true);
    final contentWidth = content.getMaxIntrinsicWidth(double.infinity);
    final inline =
        contentWidth.ceilToDouble() + _spacing + action.size.width <= width;
    content.layout(
      BoxConstraints.tightFor(
        width: inline
            ? math.max(0, width - _spacing - action.size.width)
            : width,
      ).enforce(loose),
      parentUsesSize: true,
    );
    final height = inline
        ? math.max(content.size.height, action.size.height)
        : content.size.height + _spacing / 2 + action.size.height;
    size = constraints.constrain(Size(width, height));
    final contentData = content.parentData! as _ActionRowParentData;
    final actionData = action.parentData! as _ActionRowParentData;
    if (inline) {
      contentData.offset = Offset(
        _textDirection == TextDirection.ltr ? 0 : action.size.width + _spacing,
        (size.height - content.size.height) / 2,
      );
      actionData.offset = Offset(
        _textDirection == TextDirection.ltr ? width - action.size.width : 0,
        (size.height - action.size.height) / 2,
      );
    } else {
      contentData.offset = Offset.zero;
      final alignment = _compactActionAlignment.resolve(_textDirection);
      actionData.offset = Offset(
        (width - action.size.width) * (alignment.x + 1) / 2,
        content.size.height + _spacing / 2,
      );
    }
  }

  @override
  void paint(PaintingContext context, Offset offset) =>
      defaultPaint(context, offset);

  @override
  bool hitTestChildren(BoxHitTestResult result, {required Offset position}) =>
      defaultHitTestChildren(result, position: position);
}
