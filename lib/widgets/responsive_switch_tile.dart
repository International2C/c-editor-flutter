// Preserve the original tile's legacy colour API as well as its newer colours.
// ignore_for_file: deprecated_member_use

import 'dart:math' as math;

import 'package:flutter/material.dart';

/// Whether ordinary text and a switch fit without wrapping the text.
/// Unknown widgets return null so callers can retain their conservative layout.
bool? switchContentFitsInline(
  BuildContext context, {
  required Widget? content,
  required Widget control,
  required double maxWidth,
  double spacing = 0,
  TextStyle? textStyle,
}) {
  var theme = Theme.of(context);
  var switchTheme = SwitchTheme.of(context);
  var hasExplicitSwitchTheme =
      context.getInheritedWidgetOfExactType<SwitchTheme>() != null;
  Widget? current = control;
  while (true) {
    if (current is Theme) {
      theme = current.data;
      if (!hasExplicitSwitchTheme) switchTheme = theme.switchTheme;
      current = current.child;
    } else if (current is SwitchTheme) {
      switchTheme = current.data;
      hasExplicitSwitchTheme = true;
      current = current.child;
    } else if (current is ExcludeFocus) {
      current = current.child;
    } else {
      break;
    }
  }
  if (current is! Switch || theme.getAdaptation<SwitchThemeData>() != null) {
    return null;
  }
  final width = _switchContentWidth(
    context,
    content,
    textStyle ?? DefaultTextStyle.of(context).style,
  );
  if (width == null) return null;
  final padding =
      current.padding ??
      switchTheme.padding ??
      (theme.useMaterial3
          ? const EdgeInsets.symmetric(horizontal: 4)
          : EdgeInsets.zero);
  // Reserve the larger Material footprint for adaptive switches as well.
  final controlWidth = 60.0 + padding.horizontal;
  return width + spacing + controlWidth <= maxWidth;
}

double? _switchContentWidth(
  BuildContext context,
  Widget? content,
  TextStyle style,
) {
  if (content == null) return 0;
  InlineSpan span;
  var scaler = MediaQuery.textScalerOf(context);
  var direction = Directionality.of(context);
  var locale = Localizations.maybeLocaleOf(context);
  if (content is Text) {
    var effectiveStyle = style.merge(content.style);
    if (MediaQuery.boldTextOf(context)) {
      effectiveStyle = effectiveStyle.merge(
        const TextStyle(fontWeight: FontWeight.bold),
      );
    }
    span = content.data != null
        ? TextSpan(text: content.data, style: effectiveStyle)
        : TextSpan(style: effectiveStyle, children: [content.textSpan!]);
    scaler =
        content.textScaler ??
        (content.textScaleFactor == null
            ? scaler
            : TextScaler.linear(content.textScaleFactor!));
    direction = content.textDirection ?? direction;
    locale = content.locale ?? locale;
  } else if (content is RichText) {
    span = content.text;
    scaler = content.textScaler;
    direction = content.textDirection ?? direction;
    locale = content.locale ?? locale;
  } else if (content is DefaultTextStyle) {
    return _switchContentWidth(context, content.child, content.style);
  } else if (content is Padding) {
    final width = _switchContentWidth(context, content.child, style);
    return width == null ? null : width + content.padding.horizontal;
  } else if (content is Flexible) {
    return _switchContentWidth(context, content.child, style);
  } else if (content is Flex) {
    var width = 0.0;
    for (final child in content.children) {
      final childWidth = _switchContentWidth(context, child, style);
      if (childWidth == null) return null;
      width = content.direction == Axis.horizontal
          ? width + childWidth
          : math.max(width, childWidth);
    }
    return content.direction == Axis.horizontal
        ? width + content.spacing * math.max(0, content.children.length - 1)
        : width;
  } else if (content is Icon) {
    final iconTheme = IconTheme.of(context);
    final size = content.size ?? iconTheme.size ?? 24.0;
    return (content.applyTextScaling ?? iconTheme.applyTextScaling ?? false)
        ? scaler.scale(size)
        : size;
  } else if (content is SizedBox && content.child == null) {
    return content.width ?? 0;
  } else {
    return null;
  }
  if (span is PlaceholderSpan ||
      !span.visitChildren((child) => child is! PlaceholderSpan)) {
    return null;
  }
  if (span.toPlainText().contains('\n')) return double.infinity;
  final painter = TextPainter(
    text: span,
    textDirection: direction,
    textScaler: scaler,
    locale: locale,
    maxLines: 1,
  );
  try {
    painter.layout();
    return painter.maxIntrinsicWidth;
  } finally {
    painter.dispose();
  }
}

/// Gives text its full width when it cannot share a row with the control.
class ResponsiveSwitchTile extends StatelessWidget {
  const ResponsiveSwitchTile({
    super.key,
    required this.tile,
    this.breakpoint = 520,
    this.adaptive = false,
  });

  final SwitchListTile tile;
  final double breakpoint;
  final bool adaptive;

  Widget _control() {
    if (adaptive) {
      return ExcludeFocus(
        child: Switch.adaptive(
          value: tile.value,
          onChanged: tile.onChanged,
          activeColor: tile.activeColor,
          activeThumbColor: tile.activeThumbColor,
          activeTrackColor: tile.activeTrackColor,
          inactiveThumbColor: tile.inactiveThumbColor,
          inactiveTrackColor: tile.inactiveTrackColor,
          activeThumbImage: tile.activeThumbImage,
          inactiveThumbImage: tile.inactiveThumbImage,
          onActiveThumbImageError: tile.onActiveThumbImageError,
          onInactiveThumbImageError: tile.onInactiveThumbImageError,
          thumbColor: tile.thumbColor,
          trackColor: tile.trackColor,
          trackOutlineColor: tile.trackOutlineColor,
          thumbIcon: tile.thumbIcon,
          materialTapTargetSize:
              tile.materialTapTargetSize ?? MaterialTapTargetSize.shrinkWrap,
          dragStartBehavior: tile.dragStartBehavior,
          mouseCursor: tile.mouseCursor,
          overlayColor: tile.overlayColor,
          splashRadius: tile.splashRadius,
          autofocus: tile.autofocus,
          onFocusChange: tile.onFocusChange,
          applyCupertinoTheme: tile.applyCupertinoTheme,
        ),
      );
    }
    return ExcludeFocus(
      child: Switch(
        value: tile.value,
        onChanged: tile.onChanged,
        activeColor: tile.activeColor,
        activeThumbColor: tile.activeThumbColor,
        activeTrackColor: tile.activeTrackColor,
        inactiveThumbColor: tile.inactiveThumbColor,
        inactiveTrackColor: tile.inactiveTrackColor,
        activeThumbImage: tile.activeThumbImage,
        inactiveThumbImage: tile.inactiveThumbImage,
        onActiveThumbImageError: tile.onActiveThumbImageError,
        onInactiveThumbImageError: tile.onInactiveThumbImageError,
        thumbColor: tile.thumbColor,
        trackColor: tile.trackColor,
        trackOutlineColor: tile.trackOutlineColor,
        thumbIcon: tile.thumbIcon,
        materialTapTargetSize:
            tile.materialTapTargetSize ?? MaterialTapTargetSize.shrinkWrap,
        dragStartBehavior: tile.dragStartBehavior,
        mouseCursor: tile.mouseCursor,
        overlayColor: tile.overlayColor,
        splashRadius: tile.splashRadius,
        autofocus: tile.autofocus,
        onFocusChange: tile.onFocusChange,
      ),
    );
  }

  @override
  Widget build(BuildContext context) => LayoutBuilder(
    builder: (context, constraints) {
      final theme = Theme.of(context);
      final listTheme = ListTileTheme.of(context);
      final fontSize = theme.textTheme.bodyLarge?.fontSize ?? 16;
      final scale = MediaQuery.textScalerOf(context).scale(fontSize) / fontSize;
      if (!constraints.hasBoundedWidth) return tile;
      final dense = tile.dense ?? listTheme.dense ?? false;
      final titleStyle =
          (listTheme.titleTextStyle ??
                  (theme.useMaterial3 || listTheme.style == ListTileStyle.drawer
                      ? theme.textTheme.bodyLarge
                      : theme.textTheme.titleMedium))
              ?.copyWith(fontSize: dense ? 13 : null);
      final subtitleStyle =
          (listTheme.subtitleTextStyle ?? theme.textTheme.bodyMedium)?.copyWith(
            fontSize: dense ? 12 : null,
          );
      final padding =
          tile.contentPadding ??
          listTheme.contentPadding ??
          (theme.useMaterial3
              ? const EdgeInsetsDirectional.only(start: 16, end: 24)
              : const EdgeInsets.symmetric(horizontal: 16));
      final density =
          tile.visualDensity ?? listTheme.visualDensity ?? theme.visualDensity;
      final gap =
          (listTheme.horizontalTitleGap ?? 16.0) + density.horizontal * 2;
      final secondaryWidth = _switchContentWidth(
        context,
        tile.secondary,
        DefaultTextStyle.of(context).style,
      );
      final availableWidth =
          constraints.maxWidth -
          padding.horizontal -
          (tile.secondary == null
              ? 0.0
              : math.max(
                      listTheme.minLeadingWidth ??
                          (theme.useMaterial3 ? 24.0 : 40.0),
                      secondaryWidth ?? 0.0,
                    ) +
                    gap);
      final titleFits = switchContentFitsInline(
        context,
        content: tile.title,
        control: _control(),
        maxWidth: availableWidth,
        spacing: gap,
        textStyle: titleStyle,
      );
      final subtitleFits = switchContentFitsInline(
        context,
        content: tile.subtitle,
        control: _control(),
        maxWidth: availableWidth,
        spacing: gap,
        textStyle: subtitleStyle,
      );
      final fits =
          secondaryWidth == null || titleFits == null || subtitleFits == null
          ? null
          : titleFits && subtitleFits;
      if (fits ?? constraints.maxWidth >= breakpoint * math.max(1, scale)) {
        return tile;
      }

      final affinity =
          tile.controlAffinity ??
          listTheme.controlAffinity ??
          ListTileControlAffinity.platform;
      final selectedColour =
          tile.activeThumbColor ??
          tile.activeColor ??
          SwitchTheme.of(
            context,
          ).thumbColor?.resolve({if (tile.selected) WidgetState.selected}) ??
          theme.colorScheme.secondary;
      final compactSubtitleStyle =
          listTheme.subtitleTextStyle ??
          theme.textTheme.bodyMedium?.copyWith(
            color: tile.onChanged == null
                ? theme.disabledColor
                : theme.colorScheme.onSurfaceVariant,
          );

      return MergeSemantics(
        child: ListTile(
          key: tile.key,
          contentPadding: tile.contentPadding,
          enabled: tile.onChanged != null,
          onTap: tile.onChanged == null
              ? null
              : () => tile.onChanged!(!tile.value),
          selected: tile.selected,
          selectedColor: selectedColour,
          selectedTileColor: tile.selectedTileColor,
          tileColor: tile.tileColor,
          dense: tile.dense,
          shape: tile.shape,
          visualDensity: tile.visualDensity,
          autofocus: tile.autofocus,
          focusNode: tile.focusNode,
          statesController: tile.statesController,
          onFocusChange: tile.onFocusChange,
          enableFeedback: tile.enableFeedback,
          minVerticalPadding: tile.minVerticalPadding,
          minTileHeight: tile.minTileHeight,
          hoverColor: tile.hoverColor,
          internalAddSemanticForOnTap: tile.internalAddSemanticForOnTap,
          title: Column(
            mainAxisSize: MainAxisSize.min,
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              if (tile.secondary != null) ...[
                if (constraints.maxWidth < 320) ...[
                  Align(
                    alignment: AlignmentDirectional.centerStart,
                    child: tile.secondary!,
                  ),
                  if (tile.title != null) const SizedBox(height: 8),
                  if (tile.title != null) tile.title!,
                ] else
                  Row(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      tile.secondary!,
                      const SizedBox(width: 12),
                      if (tile.title != null) Expanded(child: tile.title!),
                    ],
                  ),
              ] else if (tile.title != null)
                tile.title!,
              if (tile.subtitle != null) ...[
                const SizedBox(height: 4),
                DefaultTextStyle.merge(
                  style: compactSubtitleStyle,
                  child: tile.subtitle!,
                ),
              ],
              const SizedBox(height: 4),
              Align(
                alignment: affinity == ListTileControlAffinity.leading
                    ? AlignmentDirectional.centerStart
                    : AlignmentDirectional.centerEnd,
                child: _control(),
              ),
            ],
          ),
        ),
      );
    },
  );
}
