import 'dart:math' as math;

import 'package:flutter/material.dart';

/// Gives each option enough room for its label, including at larger text sizes.
///
/// The original control is used when its equal-width segments fit horizontally.
/// Otherwise the same segments are stacked, retaining their selection behavior,
/// tooltips, enabled state and styling.
class ResponsiveSegmentedButton<T> extends StatelessWidget {
  const ResponsiveSegmentedButton({super.key, required this.child});

  final SegmentedButton<T> child;

  @override
  Widget build(BuildContext context) => LayoutBuilder(
    builder: (context, constraints) {
      if (!constraints.hasBoundedWidth || child.direction == Axis.vertical) {
        return child;
      }

      final measurements = _SegmentMeasurements(context, child.style);
      final insets = child.expandedInsets ?? EdgeInsets.zero;
      final availableWidth = math.max(
        0.0,
        constraints.maxWidth - insets.horizontal,
      );
      final widths = <double>[];
      final labelInsets = <double>[];
      final selectedIcon =
          child.selectedIcon ??
          SegmentedButtonTheme.of(context).selectedIcon ??
          const Icon(Icons.check);

      for (final segment in child.segments) {
        var width = 0.0;
        var labelInset = 0.0;
        // Reserve the selected indicator before it appears, so changing the
        // selection does not change the orientation of the whole control.
        for (final selected in [false, true]) {
          final states = <WidgetState>{
            if (selected) WidgetState.selected,
            if (!segment.enabled || child.onSelectionChanged == null)
              WidgetState.disabled,
          };
          final label = segment.label ?? segment.icon;
          final icon = selected && child.showSelectedIcon
              ? selectedIcon
              : segment.label == null
              ? null
              : segment.icon;
          final padding = measurements.padding(states, hasIcon: icon != null);
          final iconWidth = icon == null
              ? 0.0
              : measurements.width(icon, states, null, true);
          final gap = icon == null ? 0.0 : measurements.iconGap;
          final inset = padding.horizontal + iconWidth + gap;
          width = math.max(
            width,
            math.max(
              measurements.minimumWidth,
              measurements.width(label, states) + inset,
            ),
          );
          labelInset = math.max(labelInset, inset);
        }
        widths.add(width);
        labelInsets.add(labelInset);
      }

      final requiredWidth = widths.reduce(math.max) * child.segments.length;
      if (availableWidth >= requiredWidth.ceilToDouble()) return child;

      // A vertical SegmentedButton with expandedInsets expands along its new
      // main axis (height), which is unbounded inside editor scroll views.
      // Keep the original insets outside and constrain each label instead. The
      // latter also allows a long phrase to wrap within the full control width.
      return Padding(
        padding: insets,
        child: SizedBox(
          width: double.infinity,
          child: SegmentedButton<T>(
            key: child.key,
            direction: Axis.vertical,
            segments: [
              for (var index = 0; index < child.segments.length; index++)
                ButtonSegment<T>(
                  value: child.segments[index].value,
                  label: child.segments[index].label == null
                      ? null
                      : ConstrainedBox(
                          constraints: BoxConstraints(
                            maxWidth: math.max(
                              0.0,
                              availableWidth - labelInsets[index],
                            ),
                          ),
                          child: child.segments[index].label!,
                        ),
                  icon: child.segments[index].icon,
                  tooltip: child.segments[index].tooltip,
                  enabled: child.segments[index].enabled,
                ),
            ],
            selected: child.selected,
            onSelectionChanged: child.onSelectionChanged,
            multiSelectionEnabled: child.multiSelectionEnabled,
            emptySelectionAllowed: child.emptySelectionAllowed,
            style: child.style,
            showSelectedIcon: child.showSelectedIcon,
            selectedIcon: child.selectedIcon,
          ),
        ),
      );
    },
  );
}

class _SegmentMeasurements {
  _SegmentMeasurements(this.context, this.style);

  final BuildContext context;
  final ButtonStyle? style;

  late final theme = Theme.of(context);
  late final themeStyle = SegmentedButtonTheme.of(context).style;
  late final textButtonStyle = const TextButton(
    onPressed: null,
    child: SizedBox.shrink(),
  ).defaultStyleOf(context);
  late final textScaler = MediaQuery.textScalerOf(context);
  late final textDirection = Directionality.of(context);
  late final density =
      style?.visualDensity ?? themeStyle?.visualDensity ?? theme.visualDensity;

  // SegmentedButton uses TextButton's minimum width for its individual options.
  double get minimumWidth => math.max(
    0.0,
    (textButtonStyle.minimumSize?.resolve(const {})?.width ?? 64) +
        density.baseSizeAdjustment.dx,
  );

  double get _iconTextScale =>
      textScaler.scale(style?.textStyle?.resolve(const {})?.fontSize ?? 14) /
      14;

  double get iconGap => 8 - 4 * (_iconTextScale.clamp(1.0, 2.0) - 1);

  EdgeInsets padding(Set<WidgetState> states, {required bool hasIcon}) {
    final EdgeInsetsGeometry padding;
    // Match the icon padding that SegmentedButton applies to TextButton.
    if (hasIcon) {
      padding = ButtonStyleButton.scaledPadding(
        theme.useMaterial3
            ? const EdgeInsetsDirectional.fromSTEB(12, 8, 16, 8)
            : const EdgeInsets.all(8),
        const EdgeInsets.symmetric(horizontal: 4),
        const EdgeInsets.symmetric(horizontal: 4),
        _iconTextScale,
      );
    } else {
      padding =
          style?.padding?.resolve(states) ??
          themeStyle?.padding?.resolve(states) ??
          textButtonStyle.padding?.resolve(states) ??
          EdgeInsets.zero;
    }
    return padding
        .add(
          EdgeInsets.symmetric(
            horizontal: math.max(0.0, density.baseSizeAdjustment.dx),
          ),
        )
        .resolve(textDirection);
  }

  TextStyle _textStyle(Set<WidgetState> states) =>
      style?.textStyle?.resolve(states) ??
      themeStyle?.textStyle?.resolve(states) ??
      theme.textTheme.labelLarge ??
      const TextStyle(fontSize: 14);

  double width(
    Widget? widget,
    Set<WidgetState> states, [
    TextStyle? inheritedStyle,
    bool isIcon = false,
  ]) {
    if (widget == null) return 0;
    final labelStyle = inheritedStyle ?? _textStyle(states);
    if (widget is Text) {
      var effectiveStyle = labelStyle.merge(widget.style);
      if (MediaQuery.boldTextOf(context)) {
        effectiveStyle = effectiveStyle.copyWith(fontWeight: FontWeight.bold);
      }
      final painter = TextPainter(
        text: TextSpan(
          style: effectiveStyle,
          text: widget.data,
          children: widget.textSpan == null ? null : [widget.textSpan!],
        ),
        textDirection: widget.textDirection ?? textDirection,
        textScaler: widget.textScaler ?? textScaler,
        locale: widget.locale ?? Localizations.maybeLocaleOf(context),
      )..layout();
      final result = painter.maxIntrinsicWidth;
      painter.dispose();
      return result;
    }
    if (widget is RichText) {
      final painter = TextPainter(
        text: widget.text,
        textDirection: widget.textDirection ?? textDirection,
        textScaler: widget.textScaler,
        locale: widget.locale ?? Localizations.maybeLocaleOf(context),
      )..layout();
      final result = painter.maxIntrinsicWidth;
      painter.dispose();
      return result;
    }
    if (widget is Icon) {
      final size =
          widget.size ??
          style?.iconSize?.resolve(states) ??
          themeStyle?.iconSize?.resolve(states) ??
          18;
      return (widget.applyTextScaling ??
              IconTheme.of(context).applyTextScaling ??
              false)
          ? textScaler.scale(size)
          : size;
    }
    if (widget is SizedBox && widget.width != null) return widget.width!;
    if (widget is Padding) {
      return widget.padding.resolve(textDirection).horizontal +
          width(widget.child, states, labelStyle, isIcon);
    }
    if (widget is DefaultTextStyle) {
      return width(
        widget.child,
        states,
        labelStyle.merge(widget.style),
        isIcon,
      );
    }
    if (widget is ProxyWidget) {
      return width(widget.child, states, labelStyle, isIcon);
    }
    if (widget is SingleChildRenderObjectWidget) {
      return width(widget.child, states, labelStyle, isIcon);
    }
    // Custom icon widgets (such as language flags) usually have a fixed width.
    // Unknown labels receive a conservative text-scaled budget instead.
    return isIcon ? 24 : textScaler.scale(labelStyle.fontSize ?? 14) * 8;
  }
}
