// Preserve the original tile's legacy colour API as well as its newer colours.
// ignore_for_file: deprecated_member_use

import 'dart:math' as math;

import 'package:flutter/material.dart';

/// Keeps the original tile on wide surfaces and gives its text the available
/// width on compact surfaces by placing the control below the description.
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
      final fontSize = theme.textTheme.bodyLarge?.fontSize ?? 16;
      final scale = MediaQuery.textScalerOf(context).scale(fontSize) / fontSize;
      if (!constraints.hasBoundedWidth ||
          constraints.maxWidth >= breakpoint * math.max(1, scale)) {
        return tile;
      }

      final listTheme = ListTileTheme.of(context);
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
      final subtitleStyle =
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
                  style: subtitleStyle,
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
