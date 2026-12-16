import 'package:flutter/material.dart';
import 'package:flutter/rendering.dart';

/// Keeps cards in each visual row equally tall while retaining natural widths
/// and wrapping. Each row uses its own tallest card, including scaled text.
class OverviewEqualHeightWrap extends Wrap {
  const OverviewEqualHeightWrap({
    super.key,
    required super.children,
    super.spacing = 12,
    super.runSpacing = 10,
  });

  @override
  RenderWrap createRenderObject(BuildContext context) => _EqualHeightRenderWrap(
    spacing: spacing,
    runSpacing: runSpacing,
    textDirection: Directionality.of(context),
  );
}

class _EqualHeightRenderWrap extends RenderWrap {
  _EqualHeightRenderWrap({
    required super.spacing,
    required super.runSpacing,
    required super.textDirection,
  });

  @override
  void performLayout() {
    super.performLayout();

    // Wrap has already measured every card with its natural height and placed
    // each row. Stretch within those rows without a second frame or intrinsic
    // measurement, so builders, icons and scroll positions remain supported.
    final run = <RenderBox>[];
    double? runTop;
    var runHeight = 0.0;

    void stretchRun() {
      for (final child in run) {
        child.layout(
          BoxConstraints.tight(Size(child.size.width, runHeight)),
          parentUsesSize: true,
        );
      }
      run.clear();
      runHeight = 0;
    }

    var child = firstChild;
    while (child != null) {
      final top = (child.parentData! as WrapParentData).offset.dy;
      if (runTop != null && top != runTop) stretchRun();
      runTop = top;
      run.add(child);
      if (child.size.height > runHeight) runHeight = child.size.height;
      child = childAfter(child);
    }
    stretchRun();
  }
}
