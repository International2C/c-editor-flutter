import 'dart:async';
import 'dart:math' as math;
import 'dart:ui' show PointerDeviceKind;

import 'package:flutter/material.dart';
import 'package:flutter/gestures.dart' show DragStartBehavior;
import 'package:flutter/rendering.dart';

import '../screens/select/plant_selection_screen.dart';
import '../screens/select/zombie_selection_screen.dart';
import '../l10n/app_localizations.dart';
import '../widgets/app_message.dart';

/// Changes the selected-control accent while preserving the editor's typography,
/// brightness, disabled states and all unrelated theme settings.
Widget pluginAccentTheme(Widget child, Color accent) => Builder(
  builder: (context) {
    final theme = Theme.of(context);
    final onAccent = accent.computeLuminance() > 0.179
        ? Colors.black
        : Colors.white;
    final checkboxAccent = _whiteCheckboxAccent(accent);
    WidgetStateProperty<Color?> selectedFill(
      WidgetStateProperty<Color?>? original, [
      Color? selectedColor,
    ]) => WidgetStateProperty.resolveWith((states) {
      if (!states.contains(WidgetState.disabled) &&
          states.contains(WidgetState.selected)) {
        return selectedColor ?? accent;
      }
      return original?.resolve(states);
    });
    return Theme(
      data: theme.copyWith(
        colorScheme: theme.colorScheme.copyWith(
          primary: accent,
          onPrimary: onAccent,
          secondary: accent,
          onSecondary: onAccent,
        ),
        checkboxTheme: theme.checkboxTheme.copyWith(
          fillColor: selectedFill(
            theme.checkboxTheme.fillColor,
            checkboxAccent,
          ),
          checkColor: WidgetStateProperty.resolveWith((states) {
            if (states.contains(WidgetState.disabled)) {
              return theme.checkboxTheme.checkColor?.resolve(states);
            }
            return Colors.white;
          }),
        ),
        radioTheme: theme.radioTheme.copyWith(
          fillColor: selectedFill(theme.radioTheme.fillColor),
        ),
        switchTheme: theme.switchTheme.copyWith(
          // The editor's enabled switches use a white thumb. Its color must
          // not follow onPrimary, which may be black for a light accent.
          thumbColor: selectedFill(theme.switchTheme.thumbColor, Colors.white),
          trackColor: selectedFill(theme.switchTheme.trackColor),
        ),
        sliderTheme: theme.sliderTheme.copyWith(
          activeTrackColor: accent,
          inactiveTrackColor: accent.withValues(alpha: 0.24),
          thumbColor: accent,
          overlayColor: accent.withValues(alpha: 0.12),
          valueIndicatorColor: accent,
          valueIndicatorTextStyle: theme.textTheme.labelLarge?.copyWith(
            color: onAccent,
          ),
        ),
      ),
      child: child,
    );
  },
);

// Keep the editor's familiar white checkbox mark, including on pastel accents.
// Only the checkbox fill is darkened; other controls retain the supplied accent.
Color _whiteCheckboxAccent(Color accent) {
  final opaque = accent.withValues(alpha: 1);
  double contrast(Color color) => 1.05 / (color.computeLuminance() + 0.05);
  if (contrast(opaque) >= 3) return opaque;
  final hsl = HSLColor.fromColor(opaque);
  double low = 0, high = hsl.lightness;
  for (int i = 0; i < 24; i++) {
    final middle = (low + high) / 2;
    if (contrast(hsl.withLightness(middle).toColor()) >= 3) {
      low = middle;
    } else {
      high = middle;
    }
  }
  return hsl.withLightness(low).toColor();
}

/// Wrapped text whose individual lines share the same center alignment.
Widget pluginCenteredText(
  String text,
  double fontSize,
  Color color,
  bool bold,
) => Text(
  text,
  textAlign: TextAlign.center,
  softWrap: true,
  style: TextStyle(
    fontSize: fontSize,
    height: 1.25,
    color: color,
    fontWeight: bold ? FontWeight.w600 : FontWeight.w400,
  ),
);

/// Centers a wrapping heading with an optional, independently tappable hint.
/// Hints use the native tooltip on hover or tap and scroll above the heading
/// when long. Only a lack of space above permits positioning below the icon.
Widget pluginHintHeading(
  String title,
  String hint,
  double fontSize,
  Color color,
  bool bold,
) => _PluginHintHeading(
  title: title,
  hint: hint,
  fontSize: fontSize,
  color: color,
  bold: bold,
);

final _hintTapRegionGroup = Object();

class _PluginHintHeading extends StatefulWidget {
  const _PluginHintHeading({
    required this.title,
    required this.hint,
    required this.fontSize,
    required this.color,
    required this.bold,
  });

  final String title, hint;
  final double fontSize;
  final Color color;
  final bool bold;

  @override
  State<_PluginHintHeading> createState() => _PluginHintHeadingState();
}

class _PluginHintHeadingState extends State<_PluginHintHeading> {
  final _anchorKey = GlobalKey();

  Offset _position(TooltipPositionContext position) {
    final top = position.target.dy - position.targetSize.height / 2;
    final above = top - 8 - position.tooltipSize.height >= 10;
    return positionDependentBox(
      size: position.overlaySize,
      childSize: position.tooltipSize,
      target: Offset(
        position.target.dx,
        above ? top : position.target.dy + position.targetSize.height / 2,
      ),
      verticalOffset: 8,
      preferBelow: !above,
    );
  }

  Widget _hintBody(BuildContext context, TextStyle style) {
    final media = MediaQuery.of(context);
    final box = _anchorKey.currentContext?.findRenderObject() as RenderBox?;
    final top = box?.localToGlobal(Offset.zero).dy ?? media.size.height / 2;
    final bottom = top + (box?.size.height ?? 24);
    // Reserve the icon gap, overlay margin, padding and rich-text descent.
    final above = top - media.padding.top - 8 - 12 - 28;
    final below =
        media.size.height - media.padding.bottom - bottom - 8 - 12 - 28;
    final line = media.textScaler.scale(14) * 1.35;
    final available = above >= line ? above : below;
    final height = math.max(1.0, math.min(340.0, available));
    final width = math.max(1.0, math.min(360.0, media.size.width - 56));
    return TapRegion(
      groupId: _hintTapRegionGroup,
      child: ConstrainedBox(
        constraints: BoxConstraints(maxWidth: width, maxHeight: height),
        child: SingleChildScrollView(
          primary: false,
          child: Text(widget.hint, softWrap: true, style: style),
        ),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final title = pluginCenteredText(
      widget.title,
      widget.fontSize,
      widget.color,
      widget.bold,
    );
    if (widget.hint.trim().isEmpty) return Center(child: title);
    final theme = Theme.of(context);
    final style =
        (theme.tooltipTheme.textStyle ??
                theme.textTheme.bodyMedium ??
                const TextStyle())
            .copyWith(
              fontSize: 14,
              height: 1.35,
              color:
                  theme.tooltipTheme.textStyle?.color ??
                  theme.colorScheme.onInverseSurface,
            );
    return Center(
      child: Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          Flexible(child: title),
          const SizedBox(width: 4),
          TapRegion(
            groupId: _hintTapRegionGroup,
            onTapOutside: (_) => Tooltip.dismissAllToolTips(),
            child: Tooltip(
              preferBelow: false,
              verticalOffset: 8,
              positionDelegate: _position,
              triggerMode: TooltipTriggerMode.tap,
              waitDuration: const Duration(milliseconds: 300),
              showDuration: const Duration(seconds: 30),
              enableTapToDismiss: false,
              ignorePointer: false,
              excludeFromSemantics: true,
              onTriggered: Tooltip.dismissAllToolTips,
              padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 10),
              decoration:
                  theme.tooltipTheme.decoration ??
                  BoxDecoration(
                    color: theme.colorScheme.inverseSurface,
                    borderRadius: BorderRadius.circular(6),
                  ),
              textStyle: style,
              richMessage: WidgetSpan(
                child: Builder(builder: (context) => _hintBody(context, style)),
              ),
              child: Semantics(
                label: widget.hint,
                button: true,
                child: SizedBox(
                  key: _anchorKey,
                  width: 24,
                  height: 24,
                  child: Icon(
                    Icons.help_outline,
                    size: 18,
                    color: widget.color,
                  ),
                ),
              ),
            ),
          ),
        ],
      ),
    );
  }
}

/// Measures wrapping text with the same typography and scaler as native labels.
double pluginTextHeight(
  BuildContext context,
  String text,
  double maxWidth,
  double fontSize,
  bool bold,
) {
  final painter = TextPainter(
    text: TextSpan(
      text: text,
      // The caller may build its Scaffold below this context. Material uses
      // bodyMedium inside that Scaffold, including its letter spacing.
      style:
          (Theme.of(context).textTheme.bodyMedium ??
                  DefaultTextStyle.of(context).style)
              .merge(
                TextStyle(
                  fontSize: fontSize,
                  height: 1.25,
                  fontWeight: bold ? FontWeight.w600 : FontWeight.w400,
                ),
              ),
    ),
    textDirection: Directionality.of(context),
    textScaler: MediaQuery.textScalerOf(context),
  )..layout(maxWidth: maxWidth.isFinite && maxWidth > 0 ? maxWidth : 1);
  final height = painter.height;
  painter.dispose();
  return height;
}

/// Keeps a leading widget and wrapping text close together as a centered group.
Widget pluginInlineLabel(
  Widget leading,
  String text,
  double fontSize,
  Color color,
  bool bold,
  double gap,
) => Center(
  child: Row(
    mainAxisSize: MainAxisSize.min,
    children: [
      leading,
      if (gap > 0) SizedBox(width: gap),
      Flexible(
        child: Text(
          text,
          textAlign: TextAlign.center,
          softWrap: true,
          style: TextStyle(
            fontSize: fontSize,
            height: 1.25,
            color: color,
            fontWeight: bold ? FontWeight.w600 : FontWeight.w400,
          ),
        ),
      ),
    ],
  ),
);

/// A native search input whose hint and entered text wrap without shrinking.
Widget pluginSearchField(
  TextEditingController controller,
  String hint,
  Color textColor,
  Color fillColor,
  bool enabled,
  String clearLabel,
  ValueChanged<String> onChanged,
  VoidCallback onClear,
) => ValueListenableBuilder<TextEditingValue>(
  valueListenable: controller,
  builder: (context, value, child) {
    final style = TextStyle(color: textColor, fontSize: 14, height: 1.25);
    const shape = OutlineInputBorder(
      borderRadius: BorderRadius.all(Radius.circular(24)),
      borderSide: BorderSide.none,
    );
    return TextField(
      controller: controller,
      enabled: enabled,
      minLines: 1,
      maxLines: null,
      keyboardType: TextInputType.text,
      textInputAction: TextInputAction.search,
      textAlignVertical: TextAlignVertical.center,
      style: style,
      onChanged: onChanged,
      decoration: InputDecoration(
        hintText: hint,
        hintStyle: style,
        hintMaxLines: null,
        maintainHintSize: false,
        filled: true,
        fillColor: fillColor,
        border: shape,
        enabledBorder: shape,
        focusedBorder: shape,
        disabledBorder: shape,
        contentPadding: const EdgeInsets.symmetric(
          horizontal: 16,
          vertical: 12,
        ),
        prefixIcon: Icon(Icons.search, size: 21, color: textColor),
        prefixIconConstraints: const BoxConstraints(
          minWidth: 48,
          minHeight: 44,
        ),
        suffixIcon: value.text.isEmpty
            ? null
            : pluginIconAction('close', clearLabel, textColor, onClear),
        suffixIconConstraints: const BoxConstraints(
          minWidth: 40,
          minHeight: 44,
        ),
      ),
    );
  },
);

/// Show the editor's theme-aware, screen-centered confirmation message.
void pluginShowNotice(BuildContext context, String message) {
  AppMessage.show(context, message, icon: Icons.check_circle);
}

IconData _pluginGlyphData(String glyph) => switch (glyph) {
  'arrow_back' => Icons.arrow_back,
  'help_outline' => Icons.help_outline,
  'history' => Icons.history,
  'storage' => Icons.storage,
  'fact_check' => Icons.fact_check,
  'checklist' => Icons.checklist,
  'settings' => Icons.settings,
  'refresh' => Icons.refresh,
  'visibility' => Icons.visibility,
  'visibility_off' => Icons.visibility_off,
  'close' => Icons.close,
  'arrow_upward' => Icons.arrow_upward,
  'arrow_downward' => Icons.arrow_downward,
  'remove' => Icons.remove,
  'add' => Icons.add,
  'delete' => Icons.delete,
  'chevron_right' => Icons.chevron_right,
  'save' => Icons.save,
  'file_upload' => Icons.file_upload,
  'file_download' => Icons.file_download,
  'folder_open' => Icons.folder_open,
  'filter_list' => Icons.filter_list,
  'grid_view' => Icons.grid_view,
  'view_list' => Icons.view_list,
  'search' => Icons.search,
  'check' => Icons.check,
  'expand_more' => Icons.expand_more,
  'expand_less' => Icons.expand_less,
  'sort' => Icons.sort,
  'info_outline' => Icons.info_outline,
  'casino' => Icons.casino,
  'speed' => Icons.speed,
  'volume_up' => Icons.volume_up,
  _ => Icons.extension,
};

/// A centered Material glyph with no button behavior or image padding.
Widget pluginGlyph(String glyph, double size, Color color) => SizedBox.square(
  dimension: size,
  child: Icon(_pluginGlyphData(glyph), size: size, color: color),
);

/// A native, consistently centered forty-pixel icon action.
Widget pluginIconAction(
  String glyph,
  String tooltip,
  Color color,
  VoidCallback onTap,
) => SizedBox.square(
  dimension: 40,
  child: IconButton(
    tooltip: tooltip,
    onPressed: onTap,
    color: color,
    iconSize: 22,
    padding: EdgeInsets.zero,
    alignment: Alignment.center,
    hoverColor: Colors.transparent,
    focusColor: Colors.transparent,
    splashColor: Colors.transparent,
    highlightColor: Colors.transparent,
    constraints: const BoxConstraints.tightFor(width: 40, height: 40),
    style: IconButton.styleFrom(
      overlayColor: Colors.transparent,
      splashFactory: NoSplash.splashFactory,
      padding: EdgeInsets.zero,
      minimumSize: const Size.square(40),
      maximumSize: const Size.square(40),
      tapTargetSize: MaterialTapTargetSize.shrinkWrap,
      alignment: Alignment.center,
    ),
    icon: pluginGlyph(glyph, 22, color),
  ),
);

/// A compact toolbar overflow menu whose entries remain actionable when locked.
Widget pluginToolbarMenu(
  String tooltip,
  Color color,
  List<String> titles,
  bool unavailable,
  ValueChanged<int> onSelected, [
  List<String> glyphs = const [],
]) => Builder(
  builder: (context) {
    final foreground = unavailable ? Theme.of(context).disabledColor : color;
    return SizedBox.square(
      dimension: 40,
      child: PopupMenuButton<int>(
        tooltip: tooltip,
        iconSize: 22,
        padding: EdgeInsets.zero,
        style: IconButton.styleFrom(
          overlayColor: Colors.transparent,
          splashFactory: NoSplash.splashFactory,
          padding: EdgeInsets.zero,
          minimumSize: const Size.square(40),
          maximumSize: const Size.square(40),
          tapTargetSize: MaterialTapTargetSize.shrinkWrap,
        ),
        icon: Icon(Icons.more_vert, size: 22, color: foreground),
        onSelected: onSelected,
        itemBuilder: (_) => [
          for (var index = 0; index < titles.length; index++)
            PopupMenuItem<int>(
              value: index,
              child: Row(
                children: [
                  if (index < glyphs.length) ...[
                    Icon(
                      _pluginGlyphData(glyphs[index]),
                      size: 22,
                      color: unavailable
                          ? Theme.of(context).disabledColor
                          : null,
                    ),
                    const SizedBox(width: 12),
                  ],
                  Flexible(
                    child: Text(
                      titles[index],
                      style: unavailable
                          ? TextStyle(color: Theme.of(context).disabledColor)
                          : null,
                    ),
                  ),
                ],
              ),
            ),
        ],
      ),
    );
  },
);

/// A themed selectable card with a framed caller-supplied illustration.
Widget pluginOptionCard(
  Widget leading,
  String title,
  String description,
  bool selected,
  Color accent,
  VoidCallback onTap,
) => Builder(
  builder: (context) {
    final theme = Theme.of(context);
    final colors = theme.colorScheme;
    final shape = RoundedRectangleBorder(
      borderRadius: BorderRadius.circular(12),
      side: BorderSide(
        color: selected ? accent : colors.outlineVariant,
        width: selected ? 2 : 1,
      ),
    );
    return Semantics(
      button: true,
      selected: selected,
      child: Card(
        margin: const EdgeInsets.symmetric(vertical: 4),
        elevation: 0,
        surfaceTintColor: Colors.transparent,
        color: colors.surface,
        shape: shape,
        clipBehavior: Clip.antiAlias,
        child: InkWell(
          onTap: onTap,
          customBorder: shape,
          overlayColor: const WidgetStatePropertyAll(Colors.transparent),
          splashFactory: NoSplash.splashFactory,
          child: Padding(
            padding: const EdgeInsets.all(12),
            child: Row(
              children: [
                Container(
                  width: 64,
                  height: 64,
                  padding: const EdgeInsets.all(5),
                  decoration: BoxDecoration(
                    shape: BoxShape.circle,
                    color: colors.surfaceContainerHighest,
                    border: Border.all(
                      color: selected
                          ? accent
                          : colors.outlineVariant.withValues(alpha: 0.7),
                    ),
                    boxShadow: [
                      BoxShadow(
                        color: colors.shadow.withValues(alpha: 0.12),
                        blurRadius: 6,
                        offset: const Offset(0, 2),
                      ),
                    ],
                  ),
                  child: ClipOval(child: leading),
                ),
                const SizedBox(width: 12),
                Expanded(
                  child: Column(
                    mainAxisSize: MainAxisSize.min,
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        title,
                        style: theme.textTheme.titleMedium?.copyWith(
                          fontWeight: FontWeight.w600,
                          color: colors.onSurface,
                        ),
                      ),
                      if (description.isNotEmpty) ...[
                        const SizedBox(height: 4),
                        Text(
                          description,
                          style: theme.textTheme.bodyMedium?.copyWith(
                            color: colors.onSurfaceVariant,
                          ),
                        ),
                      ],
                    ],
                  ),
                ),
                const SizedBox(width: 8),
                Icon(
                  selected
                      ? Icons.radio_button_checked
                      : Icons.radio_button_unchecked,
                  color: selected ? accent : colors.onSurfaceVariant,
                  size: 22,
                ),
              ],
            ),
          ),
        ),
      ),
    );
  },
);

/// Refreshes a mounted child at most four times a second while active.
Widget pluginPeriodicRefresh(Widget child, bool active, VoidCallback onTick) =>
    _PluginPeriodicRefresh(active: active, onTick: onTick, child: child);

class _PluginPeriodicRefresh extends StatefulWidget {
  const _PluginPeriodicRefresh({
    required this.child,
    required this.active,
    required this.onTick,
  });

  final Widget child;
  final bool active;
  final VoidCallback onTick;

  @override
  State<_PluginPeriodicRefresh> createState() => _PluginPeriodicRefreshState();
}

class _PluginPeriodicRefreshState extends State<_PluginPeriodicRefresh> {
  Timer? _timer;

  @override
  void initState() {
    super.initState();
    _syncTimer();
  }

  @override
  void didUpdateWidget(_PluginPeriodicRefresh oldWidget) {
    super.didUpdateWidget(oldWidget);
    if (oldWidget.active != widget.active) _syncTimer();
  }

  void _syncTimer() {
    _timer?.cancel();
    _timer = widget.active
        ? Timer.periodic(const Duration(milliseconds: 250), (_) {
            if (mounted && widget.active) widget.onTick();
          })
        : null;
  }

  @override
  void dispose() {
    _timer?.cancel();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) => widget.child;
}

/// A native tri-state checkbox. State 2 denotes a partially selected group.
Widget pluginCheckboxOption(String title, int state, VoidCallback onTap) =>
    Material(
      type: MaterialType.transparency,
      child: CheckboxListTile(
        value: state == 2 ? null : state == 1,
        tristate: true,
        onChanged: (_) => onTap(),
        title: Text(title),
        controlAffinity: ListTileControlAffinity.leading,
        contentPadding: EdgeInsets.zero,
      ),
    );

/// Shows an informational dialog with one explicit close action.
void pluginAlert(
  BuildContext context,
  String title,
  String message,
  String closeLabel,
) {
  unawaited(
    showDialog<void>(
      context: context,
      builder: (dialogContext) => AlertDialog(
        title: title.trim().isEmpty ? null : Text(title),
        content: message.trim().isEmpty ? null : Text(message),
        actions: [
          FilledButton(
            onPressed: () => Navigator.of(dialogContext).pop(),
            child: Text(closeLabel),
          ),
        ],
      ),
    ),
  );
}

enum _PluginSettingsExitChoice { save, discard }

/// Native settings exit protection with Save, Discard and Cancel actions.
///
/// Clean settings leave directly. Dirty settings save automatically when
/// [autosave] is enabled; otherwise they use the editor's three-action dialog.
Widget pluginSettingsExitGuard(
  Widget child,
  bool dirty,
  bool autosave,
  String title,
  String message,
  String saveLabel,
  String discardLabel,
  String cancelLabel,
  Future<void> Function() onSave,
  Future<void> Function() onDiscard, [
  bool busy = false,
]) => _PluginSettingsExitGuard(
  dirty: dirty,
  autosave: autosave,
  title: title,
  message: message,
  saveLabel: saveLabel,
  discardLabel: discardLabel,
  cancelLabel: cancelLabel,
  onSave: onSave,
  onDiscard: onDiscard,
  busy: busy,
  child: child,
);

class _PluginSettingsExitGuard extends StatefulWidget {
  const _PluginSettingsExitGuard({
    required this.child,
    required this.dirty,
    required this.autosave,
    required this.title,
    required this.message,
    required this.saveLabel,
    required this.discardLabel,
    required this.cancelLabel,
    required this.onSave,
    required this.onDiscard,
    required this.busy,
  });

  final Widget child;
  final bool dirty, autosave, busy;
  final String title, message, saveLabel, discardLabel, cancelLabel;
  final Future<void> Function() onSave, onDiscard;

  @override
  State<_PluginSettingsExitGuard> createState() =>
      _PluginSettingsExitGuardState();
}

class _PluginSettingsExitGuardState extends State<_PluginSettingsExitGuard> {
  bool _leaving = false;
  bool _bypass = false;
  bool _exitRequested = false;
  bool _leaveQueued = false;

  void _requestLeave() {
    if (_leaving || _bypass || _leaveQueued) return;
    if (widget.busy) {
      _exitRequested = true;
      return;
    }
    _leaveQueued = true;
    final owner = ModalRoute.of(context);
    // A fast save can finish before its busy state ever reaches this widget.
    // Read dirty/busy only after the plugin's pending rebuild has been painted.
    WidgetsBinding.instance.addPostFrameCallback((_) {
      _leaveQueued = false;
      if (mounted && owner?.isCurrent == true && owner?.isActive == true) {
        unawaited(_leave());
      }
    });
    WidgetsBinding.instance.ensureVisualUpdate();
  }

  @override
  void didUpdateWidget(covariant _PluginSettingsExitGuard oldWidget) {
    super.didUpdateWidget(oldWidget);
    // A completed exit may have been deferred by another route. Fresh edits
    // on returning to settings must restore protection for the new changes.
    if (!oldWidget.dirty && widget.dirty) _bypass = false;
    if (!_exitRequested || widget.busy) return;
    _exitRequested = false;
    // A separately started save must publish its clean state before leaving.
    // A failed save remains dirty and waits for an explicit retry.
    if (widget.dirty) return;
    final owner = ModalRoute.of(context);
    WidgetsBinding.instance.addPostFrameCallback((_) {
      if (mounted &&
          !widget.busy &&
          owner?.isCurrent == true &&
          owner?.isActive == true) {
        unawaited(_leave());
      }
    });
  }

  Future<_PluginSettingsExitChoice?> _ask() =>
      showDialog<_PluginSettingsExitChoice>(
        context: context,
        builder: (dialogContext) => AlertDialog(
          title: widget.title.trim().isEmpty ? null : Text(widget.title),
          content: widget.message.trim().isEmpty ? null : Text(widget.message),
          actions: [
            FilledButton(
              style: FilledButton.styleFrom(
                backgroundColor: Theme.of(dialogContext).colorScheme.error,
                foregroundColor: Colors.white,
              ),
              onPressed: () => Navigator.of(
                dialogContext,
              ).pop(_PluginSettingsExitChoice.discard),
              child: Text(widget.discardLabel),
            ),
            TextButton(
              onPressed: () => Navigator.of(dialogContext).pop(),
              child: Text(widget.cancelLabel),
            ),
            FilledButton(
              onPressed: () => Navigator.of(
                dialogContext,
              ).pop(_PluginSettingsExitChoice.save),
              child: Text(widget.saveLabel),
            ),
          ],
        ),
      );

  Future<void> _leave() async {
    if (_leaving || _bypass) return;
    if (widget.busy) {
      _exitRequested = true;
      return;
    }
    final owner = ModalRoute.of(context);
    final navigator = Navigator.of(context);
    var popScheduled = false;
    setState(() => _leaving = true);
    try {
      if (widget.dirty) {
        final choice = widget.autosave
            ? _PluginSettingsExitChoice.save
            : await _ask();
        if (choice == null) return;
        if (choice == _PluginSettingsExitChoice.save) {
          await widget.onSave();
        } else {
          await widget.onDiscard();
        }
      }
      if (!mounted) return;
      setState(() => _bypass = true);
      popScheduled = true;
      WidgetsBinding.instance.addPostFrameCallback((_) {
        if (!mounted) return;
        // Saving may open another page, or a callback may already have left.
        // Only the route that began this transaction may be popped here.
        if (owner?.isCurrent == true && owner?.isActive == true) {
          navigator.pop();
        }
        if (mounted) setState(() => _leaving = false);
      });
    } catch (_) {
      if (mounted) _showPluginSaveFailure(context);
    } finally {
      if (!popScheduled && mounted) setState(() => _leaving = false);
    }
  }

  @override
  Widget build(BuildContext context) => PopScope<Object?>(
    canPop: _bypass,
    onPopInvokedWithResult: (didPop, result) {
      if (!didPop) _requestLeave();
    },
    child: ExcludeFocus(
      excluding: _leaving || widget.busy,
      child: AbsorbPointer(
        absorbing: _leaving || widget.busy,
        child: widget.child,
      ),
    ),
  );
}

void _showPluginSaveFailure(BuildContext context) {
  AppMessage.show(
    context,
    AppLocalizations.of(context)?.saveFail ?? 'Save failed',
    icon: Icons.error_outline,
  );
}

/// An editor-style radio option with a title and wrapping explanation.
Widget pluginChoiceOption(
  String title,
  String description,
  bool selected,
  VoidCallback onTap,
) => RadioGroup<bool>(
  groupValue: selected,
  onChanged: (_) => onTap(),
  child: RadioListTile<bool>(
    value: true,
    title: Text(title),
    subtitle: Text(description),
    contentPadding: EdgeInsets.zero,
  ),
);

/// Opens the editor's actual selector, with the same fonts, tooltips and order.
///
/// Single selection returns a one-element list. Canceling does not call
/// [onSelected]. Multi-selection keeps the editor's select-all and confirm FABs.
void pluginPickEntities(
  BuildContext context,
  String memoryKey,
  bool zombies,
  List<String> initialIds,
  List<String> excludedIds,
  bool multiple,
  ValueChanged<List<String>> onSelected,
) {
  final navigator = Navigator.of(context);
  navigator.push<void>(
    MaterialPageRoute<void>(
      builder: (selectionContext) {
        void selected(List<String> ids) {
          Navigator.of(selectionContext).pop();
          onSelected(List<String>.of(ids));
        }

        void back() => Navigator.of(selectionContext).pop();
        if (zombies) {
          return ZombieSelectionScreen(
            multiSelect: multiple,
            initialSelectedIds: initialIds,
            excludeIds: excludedIds,
            stateBucketId: 'plugin:$memoryKey',
            onZombieSelected: (id) => selected([id]),
            onMultiZombieSelected: selected,
            onBack: back,
          );
        }
        return PlantSelectionScreen(
          isMultiSelect: multiple,
          initialSelectedIds: initialIds,
          excludeIds: excludedIds,
          stateBucketId: 'plugin:$memoryKey',
          onPlantSelected: (id) => selected([id]),
          onMultiPlantSelected: selected,
          onBack: back,
        );
      },
    ),
  );
}

Future<bool> _pluginConfirm(
  BuildContext context,
  String title,
  String message,
  String cancelLabel,
  String confirmLabel,
) async =>
    await showDialog<bool>(
      context: context,
      builder: (dialogContext) => AlertDialog(
        title: title.trim().isEmpty ? null : Text(title),
        content: message.trim().isEmpty ? null : Text(message),
        actions: [
          TextButton(
            onPressed: () => Navigator.of(dialogContext).pop(false),
            child: Text(cancelLabel),
          ),
          FilledButton(
            onPressed: () => Navigator.of(dialogContext).pop(true),
            child: Text(confirmLabel),
          ),
        ],
      ),
    ) ??
    false;

/// Confirms a plugin action before running its optional asynchronous work.
void pluginConfirmAction(
  BuildContext context,
  String title,
  String message,
  String cancelLabel,
  String confirmLabel,
  Future<void> Function() onConfirmed,
) {
  unawaited(() async {
    if (await _pluginConfirm(
      context,
      title,
      message,
      cancelLabel,
      confirmLabel,
    )) {
      await onConfirmed();
    }
  }());
}

/// Intercepts route back, awaits leave work, and optionally asks confirmation.
///
/// Use Navigator.maybePop for an explicit back button. Navigator.pop is a
/// deliberate bypass in Flutter and should be reserved for confirmed exits.
Widget pluginExitGuard(
  Widget child,
  bool needsConfirm,
  String title,
  String message,
  String cancelLabel,
  String confirmLabel,
  Future<void> Function() onLeave,
) => _PluginExitGuard(
  needsConfirm: needsConfirm,
  title: title,
  message: message,
  cancelLabel: cancelLabel,
  confirmLabel: confirmLabel,
  onLeave: onLeave,
  child: child,
);

class _PluginExitGuard extends StatefulWidget {
  const _PluginExitGuard({
    required this.child,
    required this.needsConfirm,
    required this.title,
    required this.message,
    required this.cancelLabel,
    required this.confirmLabel,
    required this.onLeave,
  });

  final Widget child;
  final bool needsConfirm;
  final String title, message, cancelLabel, confirmLabel;
  final Future<void> Function() onLeave;

  @override
  State<_PluginExitGuard> createState() => _PluginExitGuardState();
}

class _PluginExitGuardState extends State<_PluginExitGuard> {
  bool _leaving = false;
  bool _bypass = false;

  Future<void> _leave() async {
    if (_leaving || _bypass) return;
    final owner = ModalRoute.of(context);
    final navigator = Navigator.of(context);
    var popScheduled = false;
    setState(() => _leaving = true);
    try {
      if (widget.needsConfirm &&
          !await _pluginConfirm(
            context,
            widget.title,
            widget.message,
            widget.cancelLabel,
            widget.confirmLabel,
          )) {
        return;
      }
      await widget.onLeave();
      if (!mounted) return;
      setState(() => _bypass = true);
      popScheduled = true;
      WidgetsBinding.instance.addPostFrameCallback((_) {
        if (!mounted) return;
        if (owner?.isCurrent == true && owner?.isActive == true) {
          navigator.pop();
        }
        if (mounted) setState(() => _leaving = false);
      });
    } catch (_) {
      if (mounted) _showPluginSaveFailure(context);
    } finally {
      if (!popScheduled && mounted) setState(() => _leaving = false);
    }
  }

  @override
  Widget build(BuildContext context) => PopScope<Object?>(
    canPop: _bypass,
    onPopInvokedWithResult: (didPop, result) {
      if (!didPop) unawaited(_leave());
    },
    child: widget.child,
  );
}

/// A controlled header that collapses by dragging its native handle upwards.
///
/// [onChanged] requests a new value; the plugin owns and persists the value.
Widget pluginCollapsibleHeader(
  String memoryKey,
  Widget expanded,
  Widget collapsed,
  bool isCollapsed,
  String expandLabel,
  String collapseLabel,
  ValueChanged<bool> onChanged,
) => _PluginCollapsibleHeader(
  key: ValueKey(memoryKey),
  expanded: expanded,
  collapsed: collapsed,
  isCollapsed: isCollapsed,
  expandLabel: expandLabel,
  collapseLabel: collapseLabel,
  onChanged: onChanged,
);

class _PluginCollapsibleHeader extends StatefulWidget {
  const _PluginCollapsibleHeader({
    required super.key,
    required this.expanded,
    required this.collapsed,
    required this.isCollapsed,
    required this.expandLabel,
    required this.collapseLabel,
    required this.onChanged,
  });

  final Widget expanded;
  final Widget collapsed;
  final bool isCollapsed;
  final String expandLabel;
  final String collapseLabel;
  final ValueChanged<bool> onChanged;

  @override
  State<_PluginCollapsibleHeader> createState() =>
      _PluginCollapsibleHeaderState();
}

class _PluginCollapsibleHeaderState extends State<_PluginCollapsibleHeader> {
  double? _height;
  double _expandedHeight = 0;
  double _collapsedHeight = 0;
  double _maximumContentHeight = double.infinity;
  bool _ownRequest = false;

  @override
  void didUpdateWidget(covariant _PluginCollapsibleHeader oldWidget) {
    super.didUpdateWidget(oldWidget);
    if (oldWidget.isCollapsed != widget.isCollapsed && !_ownRequest) {
      _height = null;
    }
    _ownRequest = false;
  }

  double get _maximum => math.min(_expandedHeight, _maximumContentHeight);

  double get _minimum => math.min(_collapsedHeight, _maximum);

  void _expandedSizeChanged(Size size) {
    if (_expandedHeight == size.height) return;
    _expandedHeight = size.height;
    if (_height != null) setState(() {});
  }

  void _collapsedSizeChanged(Size size) {
    if (_collapsedHeight == size.height) return;
    _collapsedHeight = size.height;
    if (_height != null) setState(() {});
  }

  void _request(bool collapsed) {
    _ownRequest = collapsed != widget.isCollapsed;
    widget.onChanged(collapsed);
  }

  void _toggle() {
    setState(() => _height = null);
    _request(!widget.isCollapsed);
  }

  void _dragStart(DragStartDetails details) {
    _height = (_height ?? (widget.isCollapsed ? _minimum : _maximum))
        .clamp(_minimum, _maximum)
        .toDouble();
  }

  void _dragUpdate(DragUpdateDetails details) {
    if (_maximum <= 0) return;
    setState(() {
      _height = ((_height ?? _maximum) + details.delta.dy)
          .clamp(_minimum, _maximum)
          .toDouble();
    });
  }

  void _dragEnd(DragEndDetails details) {
    final height = _height;
    if (height == null) return;
    if (height <= _minimum + 0.5) {
      setState(() => _height = null);
      _request(true);
    } else {
      // A partial height is retained instead of snapping after pointer release.
      if (height >= _maximum - 0.5) {
        setState(() => _height = null);
      }
      _request(false);
    }
  }

  @override
  Widget build(BuildContext context) => LayoutBuilder(
    builder: (context, constraints) {
      final handleHeight = constraints.hasBoundedHeight
          ? math.min(24.0, constraints.maxHeight)
          : 24.0;
      _maximumContentHeight = constraints.hasBoundedHeight
          ? math.max(0.0, constraints.maxHeight - handleHeight)
          : double.infinity;
      return _buildHeader(context, handleHeight);
    },
  );

  Widget _buildHeader(BuildContext context, double handleHeight) {
    final colors = Theme.of(context).colorScheme;
    final label = widget.isCollapsed
        ? widget.expandLabel
        : widget.collapseLabel;
    final expanded = _PluginMeasureSize(
      onSize: _expandedSizeChanged,
      child: ConstrainedBox(
        constraints: BoxConstraints(maxHeight: _maximumContentHeight),
        child: widget.expanded,
      ),
    );
    final collapsed = _PluginMeasureSize(
      onSize: _collapsedSizeChanged,
      child: ConstrainedBox(
        constraints: BoxConstraints(maxHeight: _maximumContentHeight),
        child: widget.collapsed,
      ),
    );
    Widget content = widget.isCollapsed ? collapsed : expanded;
    if (_height != null) {
      content = ClipRect(
        child: SizedBox(
          // Keep the user's partial height for a restored viewport, but never
          // let it push the handle outside a smaller window or keyboard area.
          height: _height!.clamp(_minimum, _maximum).toDouble(),
          child: OverflowBox(
            alignment: Alignment.topCenter,
            minHeight: 0,
            maxHeight: double.infinity,
            child: expanded,
          ),
        ),
      );
    }
    return Column(
      mainAxisSize: MainAxisSize.min,
      children: [
        Stack(
          children: [
            content,
            if (!widget.isCollapsed || _height != null)
              Offstage(child: collapsed),
            if (widget.isCollapsed && _height == null)
              Offstage(child: expanded),
          ],
        ),
        Semantics(
          label: label,
          button: true,
          expanded: !widget.isCollapsed,
          onTap: _toggle,
          child: MouseRegion(
            cursor: SystemMouseCursors.resizeUpDown,
            child: Tooltip(
              message: label,
              child: GestureDetector(
                behavior: HitTestBehavior.opaque,
                dragStartBehavior: DragStartBehavior.down,
                onTap: _toggle,
                onVerticalDragStart: _dragStart,
                onVerticalDragUpdate: _dragUpdate,
                onVerticalDragEnd: _dragEnd,
                child: Container(
                  width: double.infinity,
                  height: handleHeight,
                  color: colors.surfaceContainerHighest,
                  child: Row(
                    mainAxisAlignment: MainAxisAlignment.center,
                    children: [
                      Container(
                        width: 44,
                        height: 4,
                        decoration: BoxDecoration(
                          color: colors.onSurfaceVariant,
                          borderRadius: BorderRadius.circular(4),
                        ),
                      ),
                      const SizedBox(width: 8),
                      Icon(
                        widget.isCollapsed
                            ? Icons.expand_more
                            : Icons.expand_less,
                        size: 18,
                        color: colors.onSurfaceVariant,
                      ),
                    ],
                  ),
                ),
              ),
            ),
          ),
        ),
      ],
    );
  }
}

class _PluginMeasureSize extends SingleChildRenderObjectWidget {
  const _PluginMeasureSize({required this.onSize, required super.child});
  final ValueChanged<Size> onSize;

  @override
  RenderObject createRenderObject(BuildContext context) =>
      _PluginMeasureRenderBox(onSize);

  @override
  void updateRenderObject(
    BuildContext context,
    covariant _PluginMeasureRenderBox renderObject,
  ) {
    renderObject.onSize = onSize;
  }
}

class _PluginMeasureRenderBox extends RenderProxyBox {
  _PluginMeasureRenderBox(this.onSize);
  ValueChanged<Size> onSize;
  Size? _previous;

  @override
  void performLayout() {
    super.performLayout();
    if (size == _previous) return;
    _previous = size;
    final measured = size;
    WidgetsBinding.instance.addPostFrameCallback((_) {
      if (attached) onSize(measured);
    });
  }
}

/// A native constraint callback for interpreted plugin widgets.
///
/// These opt-in viewports do not alter existing editor screens.
Widget pluginResponsiveLayout(
  Widget Function(double width, double height) builder,
) => LayoutBuilder(
  builder: (context, constraints) {
    final screen = MediaQuery.sizeOf(context);
    final width = constraints.hasBoundedWidth
        ? constraints.maxWidth
        : screen.width;
    final height = constraints.hasBoundedHeight
        ? constraints.maxHeight
        : screen.height;
    return builder(width, height);
  },
);

/// Paints [loading] before building a cold, synchronous plugin page.
///
/// When [defer] is true, the destination's entrance transition finishes and a
/// real loading frame is painted before [builder] runs. Warm callers can pass
/// false to build immediately. No timer or fixed delay is added. Leaving before
/// preparation starts cancels it; later rebuilds use the latest builder.
Widget pluginDeferredContent(
  Widget loading,
  Widget Function() builder,
  bool defer,
) => _PluginDeferredContent(loading: loading, builder: builder, defer: defer);

class _PluginDeferredContent extends StatefulWidget {
  const _PluginDeferredContent({
    required this.loading,
    required this.builder,
    required this.defer,
  });

  final Widget loading;
  final Widget Function() builder;
  final bool defer;

  @override
  State<_PluginDeferredContent> createState() => _PluginDeferredContentState();
}

class _PluginDeferredContentState extends State<_PluginDeferredContent> {
  ModalRoute<dynamic>? _route;
  Animation<double>? _animation;
  bool _framePending = false;
  bool _ready = false;

  @override
  void initState() {
    super.initState();
    _ready = !widget.defer;
  }

  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    final route = ModalRoute.of(context);
    if (_route != route) {
      _animation?.removeStatusListener(_onAnimationStatus);
      _route = route;
      _animation = route?.animation;
      _animation?.addStatusListener(_onAnimationStatus);
    }
    _afterLoadingFrame();
  }

  @override
  void didUpdateWidget(covariant _PluginDeferredContent oldWidget) {
    super.didUpdateWidget(oldWidget);
    if (!widget.defer) {
      _ready = true;
      _animation?.removeStatusListener(_onAnimationStatus);
    }
  }

  void _onAnimationStatus(AnimationStatus status) {
    if (status == AnimationStatus.completed) _afterLoadingFrame();
  }

  void _afterLoadingFrame() {
    if (_ready || _framePending || _route?.isCurrent == false) return;
    if (_animation != null && _animation!.status != AnimationStatus.completed) {
      return;
    }
    _framePending = true;
    WidgetsBinding.instance.addPostFrameCallback((_) {
      _framePending = false;
      if (!mounted || _ready || _route?.isCurrent == false) return;
      if (_animation != null &&
          _animation!.status != AnimationStatus.completed) {
        return;
      }
      _animation?.removeStatusListener(_onAnimationStatus);
      setState(() => _ready = true);
    });
    WidgetsBinding.instance.ensureVisualUpdate();
  }

  @override
  void dispose() {
    _animation?.removeStatusListener(_onAnimationStatus);
    super.dispose();
  }

  @override
  Widget build(BuildContext context) =>
      _ready ? widget.builder() : widget.loading;
}

/// A real draggable horizontal scrollbar, sized from the actual viewport.
Widget pluginHorizontalViewport(
  String memoryKey,
  Widget child,
  double contentWidth,
  double initialOffset,
  ValueChanged<double> onOffset,
) => _PluginViewport(
  key: ValueKey(memoryKey),
  memoryKey: memoryKey,
  initialOffset: initialOffset,
  onOffset: onOffset,
  axis: Axis.horizontal,
  measurementKey: contentWidth,
  buildScrollable: (controller) => SingleChildScrollView(
    controller: controller,
    scrollDirection: Axis.horizontal,
    child: SizedBox(width: contentWidth, child: child),
  ),
);

/// A horizontal viewport with the editor's light scrollbar for accent bars.
Widget pluginAccentHorizontalViewport(
  String memoryKey,
  Widget child,
  double contentWidth,
  double initialOffset,
  ValueChanged<double> onOffset,
) => _PluginViewport(
  key: ValueKey(memoryKey),
  memoryKey: memoryKey,
  initialOffset: initialOffset,
  onOffset: onOffset,
  axis: Axis.horizontal,
  measurementKey: contentWidth,
  onAccentBar: true,
  buildScrollable: (controller) => SingleChildScrollView(
    controller: controller,
    scrollDirection: Axis.horizontal,
    child: SizedBox(width: contentWidth, child: child),
  ),
);

/// A native lazy list with an independently restored scroll position.
Widget pluginListViewport(
  String memoryKey,
  int count,
  double itemExtent,
  double initialOffset,
  ValueChanged<double> onOffset,
  Widget Function(int index) itemBuilder,
) => _PluginViewport(
  key: ValueKey(memoryKey),
  memoryKey: memoryKey,
  initialOffset: initialOffset,
  onOffset: onOffset,
  axis: Axis.vertical,
  measurementKey: (count, itemExtent),
  buildScrollable: (controller) => ListView.builder(
    controller: controller,
    padding: EdgeInsets.zero,
    itemExtent: itemExtent > 0 ? itemExtent : null,
    itemCount: count,
    itemBuilder: (context, index) => itemBuilder(index),
  ),
);

/// A native lazy grid which adapts its column count to the available width.
Widget pluginGridViewport(
  String memoryKey,
  int count,
  double maxTileWidth,
  double tileHeight,
  double initialOffset,
  ValueChanged<double> onOffset,
  Widget Function(int index) itemBuilder,
) => _PluginViewport(
  key: ValueKey(memoryKey),
  memoryKey: memoryKey,
  initialOffset: initialOffset,
  onOffset: onOffset,
  axis: Axis.vertical,
  measurementKey: (count, maxTileWidth, tileHeight),
  buildScrollable: (controller) => GridView.builder(
    controller: controller,
    padding: const EdgeInsets.fromLTRB(12, 16, 12, 16),
    itemCount: count,
    gridDelegate: SliverGridDelegateWithMaxCrossAxisExtent(
      maxCrossAxisExtent: math.max(32, maxTileWidth),
      mainAxisExtent: math.max(32, tileHeight),
      mainAxisSpacing: 8,
      crossAxisSpacing: 8,
    ),
    itemBuilder: (context, index) => itemBuilder(index),
  ),
);

class _PluginDragScrollBehavior extends MaterialScrollBehavior {
  const _PluginDragScrollBehavior();

  @override
  Set<PointerDeviceKind> get dragDevices => const {
    PointerDeviceKind.touch,
    PointerDeviceKind.mouse,
    PointerDeviceKind.stylus,
    PointerDeviceKind.invertedStylus,
    PointerDeviceKind.trackpad,
  };

  // Each helper owns exactly one explicit scrollbar and controller.
  @override
  Widget buildScrollbar(
    BuildContext context,
    Widget child,
    ScrollableDetails details,
  ) => child;
}

class _PluginViewport extends StatefulWidget {
  const _PluginViewport({
    required super.key,
    required this.memoryKey,
    required this.initialOffset,
    required this.onOffset,
    required this.axis,
    required this.buildScrollable,
    required this.measurementKey,
    this.onAccentBar = false,
  });

  final String memoryKey;
  final double initialOffset;
  final ValueChanged<double> onOffset;
  final Axis axis;
  final Widget Function(ScrollController controller) buildScrollable;
  final bool onAccentBar;
  final Object measurementKey;

  @override
  State<_PluginViewport> createState() => _PluginViewportState();
}

class _PluginViewportState extends State<_PluginViewport> {
  late final ScrollController _controller;
  double _pendingOffset = 0;
  double? _reportedOffset;
  bool _needsScrollbar = false;
  bool _metricsPending = false;
  BoxConstraints? _previousConstraints;

  @override
  void initState() {
    super.initState();
    final initial = widget.initialOffset;
    _pendingOffset = initial.isFinite && initial >= 0 ? initial : 0;
    _controller = ScrollController(initialScrollOffset: _pendingOffset);
    _controller.addListener(_rememberNativeOffset);
    WidgetsBinding.instance.addPostFrameCallback((_) {
      if (!mounted || !_controller.hasClients) return;
      final position = _controller.position;
      final clamped = position.pixels.clamp(
        position.minScrollExtent,
        position.maxScrollExtent,
      );
      if (clamped != position.pixels) _controller.jumpTo(clamped);
    });
  }

  void _rememberNativeOffset() {
    // Keep the final pixels even if the scrollable detaches before our dispose.
    // This is a native assignment only; it never crosses the EVC boundary.
    if (_controller.hasClients) _pendingOffset = _controller.offset;
  }

  bool _scrollEnded(ScrollEndNotification notification) {
    if (notification.depth != 0 || !_controller.hasClients) return false;
    _pendingOffset = _controller.offset;
    // Record once at rest, never per pointer/frame and never via setState.
    _flush();
    return false;
  }

  bool _metricsChanged(ScrollMetricsNotification notification) {
    if (notification.depth != 0) return false;
    _checkMetricsAfterLayout();
    return false;
  }

  void _checkMetricsAfterLayout() {
    if (_metricsPending) return;
    _metricsPending = true;
    // Metrics are published during layout. Apply the gutter on the next frame,
    // retaining the same controller and scrollable across size/content changes.
    WidgetsBinding.instance.addPostFrameCallback((_) {
      _metricsPending = false;
      if (!mounted || !_controller.hasClients) return;
      final position = _controller.position;
      final needed = position.maxScrollExtent - position.minScrollExtent > 0.5;
      if (needed != _needsScrollbar) {
        setState(() => _needsScrollbar = needed);
      }
    });
    WidgetsBinding.instance.ensureVisualUpdate();
  }

  @override
  void didUpdateWidget(covariant _PluginViewport oldWidget) {
    super.didUpdateWidget(oldWidget);
    // Content may now fit at full width even if the previous gutter forces an
    // extra wrapped row/grid line. Probe without it, preserving scroll/focus.
    if (oldWidget.measurementKey != widget.measurementKey) {
      _needsScrollbar = false;
      _checkMetricsAfterLayout();
    }
  }

  void _flush() {
    if (_reportedOffset == _pendingOffset) return;
    _reportedOffset = _pendingOffset;
    widget.onOffset(_pendingOffset);
  }

  @override
  void dispose() {
    try {
      if (_controller.hasClients) _pendingOffset = _controller.offset;
      _flush();
    } finally {
      _controller.removeListener(_rememberNativeOffset);
      _controller.dispose();
      super.dispose();
    }
  }

  @override
  Widget build(BuildContext context) => LayoutBuilder(builder: _buildViewport);

  Widget _buildViewport(BuildContext context, BoxConstraints constraints) {
    if (_previousConstraints != constraints) {
      _previousConstraints = constraints;
      _needsScrollbar = false;
      _checkMetricsAfterLayout();
    }
    final horizontal = widget.axis == Axis.horizontal;
    final viewport = SizedBox.expand(
      child: ScrollConfiguration(
        behavior: const _PluginDragScrollBehavior(),
        child: Scrollbar(
          controller: _controller,
          thumbVisibility: _needsScrollbar,
          trackVisibility: _needsScrollbar,
          interactive: true,
          thickness: widget.onAccentBar ? 6 : 9,
          radius: Radius.circular(widget.onAccentBar ? 4 : 6),
          scrollbarOrientation: horizontal
              ? ScrollbarOrientation.bottom
              : ScrollbarOrientation.right,
          notificationPredicate: (notification) => notification.depth == 0,
          child: NotificationListener<ScrollMetricsNotification>(
            onNotification: _metricsChanged,
            child: NotificationListener<ScrollEndNotification>(
              onNotification: _scrollEnded,
              child: Padding(
                padding: !_needsScrollbar
                    ? EdgeInsets.zero
                    : horizontal
                    ? const EdgeInsets.only(bottom: 14)
                    : const EdgeInsets.only(right: 14),
                child: widget.buildScrollable(_controller),
              ),
            ),
          ),
        ),
      ),
    );
    if (!widget.onAccentBar) return viewport;
    return ScrollbarTheme(
      data: ScrollbarThemeData(
        thumbColor: WidgetStatePropertyAll(
          Colors.white.withValues(alpha: 0.75),
        ),
        trackColor: WidgetStatePropertyAll(
          Colors.white.withValues(alpha: 0.18),
        ),
        trackBorderColor: const WidgetStatePropertyAll(Colors.transparent),
      ),
      child: viewport,
    );
  }
}
