import 'dart:async';

import 'package:flutter/gestures.dart';
import 'package:flutter/material.dart';
import 'package:c_editor/l10n/app_localizations.dart';

const placementDragFeedbackSize = 48.0;
const placementDragDelay = Duration(milliseconds: 180);

class _PlacementDragData {
  const _PlacementDragData(this.scope, this.item);
  final Object scope;
  final Object item;
}

/// Shared drag session for a placement page, including edge scrolling.
class PlacementDragScrollArea extends StatefulWidget {
  const PlacementDragScrollArea({super.key, required this.child});
  final Widget child;

  @override
  State<PlacementDragScrollArea> createState() =>
      _PlacementDragScrollAreaState();
}

class _PlacementDragScrollAreaState extends State<PlacementDragScrollArea> {
  final _targets = <_PlacementDropTargetState>{};
  final _activeDrag = ValueNotifier<_PlacementDragData?>(null);
  _PlacementDragData? _drag;
  _PlacementDropTargetState? _hover;
  ScrollableState? _scrollable;
  Offset? _pointer;
  VoidCallback? _onEnded;
  Timer? _timer;

  RenderBox? get _viewport {
    final box = _scrollable?.context.findRenderObject();
    return box is RenderBox && box.attached && box.hasSize ? box : null;
  }

  void begin(
    _PlacementDragData data,
    Offset? pointer,
    ScrollableState? scrollable,
    VoidCallback onEnded,
  ) {
    cancel();
    _drag = data;
    _pointer = pointer;
    _scrollable = scrollable;
    _onEnded = onEnded;
    _activeDrag.value = data;
    _updateHover();
  }

  _PlacementDropTargetState? _targetAtPointer() {
    final pointer = _pointer;
    final data = _drag;
    if (pointer == null || data == null) return null;
    final viewport = _viewport;
    if (viewport != null &&
        !(Offset.zero & viewport.size).contains(
          viewport.globalToLocal(pointer),
        )) {
      return null;
    }
    for (final target in _targets) {
      if (!target.mounted || !identical(target.widget.scope, data.scope)) {
        continue;
      }
      final box = target.context.findRenderObject();
      if (box is RenderBox &&
          box.attached &&
          box.hasSize &&
          (Offset.zero & box.size).contains(box.globalToLocal(pointer))) {
        return target;
      }
    }
    return null;
  }

  void _setHover(_PlacementDropTargetState? target) {
    if (identical(_hover, target)) return;
    _hover?.highlight(false);
    _hover = target;
    _hover?.highlight(true);
  }

  void _updateHover() => _setHover(_targetAtPointer());

  void update(Offset pointer) {
    if (_drag == null) return;
    _pointer = pointer;
    _updateHover();
    _timer ??= Timer.periodic(const Duration(milliseconds: 16), (_) {
      final viewport = _viewport;
      final scrollable = _scrollable;
      if (!mounted ||
          _drag == null ||
          viewport == null ||
          scrollable == null ||
          !scrollable.mounted ||
          _pointer == null) {
        return;
      }
      final point = viewport.globalToLocal(_pointer!);
      if (point.dx < 0 || point.dx > viewport.size.width) return;
      final edge = (viewport.size.height / 5).clamp(1.0, 64.0);
      final velocity = point.dy < edge
          ? -((edge - point.dy) / edge).clamp(0.0, 1.0)
          : point.dy > viewport.size.height - edge
          ? ((point.dy - viewport.size.height + edge) / edge).clamp(0.0, 1.0)
          : 0.0;
      if (velocity == 0) return;
      final position = scrollable.position;
      final next = (position.pixels + velocity * 12).clamp(
        position.minScrollExtent,
        position.maxScrollExtent,
      );
      if (next == position.pixels) return;
      position.jumpTo(next);
      WidgetsBinding.instance.addPostFrameCallback((_) {
        if (mounted && _drag != null) _updateHover();
      });
    });
  }

  void finish(_PlacementDragData data) {
    final current = _drag;
    if (current == null ||
        !identical(current.scope, data.scope) ||
        !identical(current.item, data.item)) {
      return;
    }
    // Resolve the actual cell again: scrolling under a stationary pointer does
    // not refresh Flutter's cached DragTarget until the pointer moves.
    final target = _targetAtPointer();
    cancel();
    if (target != null && target.mounted) {
      target.widget.onMove(data.item, target.widget.column, target.widget.row);
    }
  }

  void cancel() {
    _timer?.cancel();
    _timer = null;
    _drag = null;
    _activeDrag.value = null;
    _pointer = null;
    _scrollable = null;
    _setHover(null);
    final ended = _onEnded;
    _onEnded = null;
    ended?.call();
  }

  @override
  void dispose() {
    _timer?.cancel();
    _targets.clear();
    _activeDrag.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) =>
      _PlacementDragScope(host: this, child: widget.child);
}

class _PlacementDragScope extends InheritedWidget {
  const _PlacementDragScope({required this.host, required super.child});
  final _PlacementDragScrollAreaState host;
  static _PlacementDragScrollAreaState? maybeOf(BuildContext context) =>
      context.dependOnInheritedWidgetOfExactType<_PlacementDragScope>()?.host;
  @override
  bool updateShouldNotify(_PlacementDragScope oldWidget) =>
      host != oldWidget.host;
}

/// Marks every visible representation of the exact placement being moved.
/// Cards keep their text readable, with a green outline, tint, and status tag.
/// Grid sources only fade so the tag cannot obscure small neighbouring cells.
class PlacementDragSourceFeedback extends StatelessWidget {
  const PlacementDragSourceFeedback({
    super.key,
    required this.active,
    required this.child,
    this.showStatus = true,
  });

  final bool active;
  final Widget child;
  final bool showStatus;

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final green = theme.brightness == Brightness.dark
        ? const Color(0xFF81C784)
        : const Color(0xFF2E7D32);
    return Stack(
      fit: StackFit.passthrough,
      clipBehavior: Clip.none,
      children: [
        DecoratedBox(
          position: DecorationPosition.foreground,
          decoration: BoxDecoration(
            color: active && showStatus ? green.withValues(alpha: 0.08) : null,
            borderRadius: BorderRadius.circular(12),
            border: active && showStatus
                ? Border.all(color: green, width: 2)
                : null,
          ),
          child: Opacity(
            opacity: active && !showStatus ? 0.4 : 1,
            child: child,
          ),
        ),
        if (active && showStatus)
          PositionedDirectional(
            top: -12,
            start: 12,
            end: 12,
            child: Align(
              alignment: AlignmentDirectional.centerEnd,
              child: IgnorePointer(
                child: Semantics(
                  liveRegion: true,
                  child: Material(
                    key: const ValueKey('placementDragStatus'),
                    color: Color.alphaBlend(
                      green.withValues(alpha: 0.12),
                      theme.colorScheme.surface,
                    ),
                    shape: RoundedRectangleBorder(
                      borderRadius: BorderRadius.circular(8),
                      side: BorderSide(color: green),
                    ),
                    child: Padding(
                      padding: const EdgeInsets.symmetric(
                        horizontal: 8,
                        vertical: 3,
                      ),
                      child: Row(
                        mainAxisSize: MainAxisSize.min,
                        children: [
                          Icon(Icons.open_with, size: 16, color: green),
                          const SizedBox(width: 4),
                          Flexible(
                            child: Text(
                              AppLocalizations.of(context)?.placementDragging ??
                                  'Dragging',
                              maxLines: 1,
                              overflow: TextOverflow.ellipsis,
                              style: theme.textTheme.labelSmall?.copyWith(
                                color: green,
                                fontWeight: FontWeight.w600,
                              ),
                            ),
                          ),
                        ],
                      ),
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

/// Keeps the source in place while dragging a small icon rather than its card.
class PlacementDraggable extends StatefulWidget {
  const PlacementDraggable({
    super.key,
    required this.scope,
    required this.item,
    required this.feedback,
    required this.child,
    this.onDragStateChanged,
  });
  final Object scope;
  final Object item;
  final Widget feedback;
  final Widget child;
  final ValueChanged<bool>? onDragStateChanged;
  @override
  State<PlacementDraggable> createState() => _PlacementDraggableState();
}

class _PlacementDraggableState extends State<PlacementDraggable> {
  Offset? _pointer;
  _PlacementDragScrollAreaState? _host;
  bool _dragging = false;

  void _endVisual() {
    if (!mounted || !_dragging) return;
    setState(() => _dragging = false);
    widget.onDragStateChanged?.call(false);
  }

  @override
  Widget build(BuildContext context) {
    final data = _PlacementDragData(widget.scope, widget.item);
    final host = _PlacementDragScope.maybeOf(context);
    final showStatus =
        context.findAncestorWidgetOfExactType<PlacementDropTarget>() == null;
    final source = host == null
        ? PlacementDragSourceFeedback(
            active: _dragging,
            showStatus: showStatus,
            child: widget.child,
          )
        : ValueListenableBuilder<_PlacementDragData?>(
            valueListenable: host._activeDrag,
            child: widget.child,
            builder: (context, active, child) => PlacementDragSourceFeedback(
              active:
                  _dragging ||
                  (active != null &&
                      identical(active.scope, widget.scope) &&
                      identical(active.item, widget.item)),
              showStatus: showStatus,
              child: child!,
            ),
          );
    return Listener(
      onPointerDown: (event) => _pointer = event.position,
      onPointerCancel: (_) {
        if (_host?.mounted == true) _host?.cancel();
        _endVisual();
      },
      child: LongPressDraggable<_PlacementDragData>(
        data: data,
        delay: placementDragDelay,
        maxSimultaneousDrags: 1,
        rootOverlay: true,
        dragAnchorStrategy: pointerDragAnchorStrategy,
        onDragStarted: () {
          _host = _PlacementDragScope.maybeOf(context);
          _host?.begin(data, _pointer, Scrollable.maybeOf(context), _endVisual);
          setState(() => _dragging = true);
          widget.onDragStateChanged?.call(true);
        },
        onDragUpdate: (details) => _host?.update(details.globalPosition),
        onDragEnd: (_) {
          if (_host?.mounted == true) _host?.finish(data);
          _endVisual();
        },
        feedback: Transform.translate(
          offset: const Offset(
            -placementDragFeedbackSize / 2,
            -placementDragFeedbackSize / 2,
          ),
          child: SizedBox(
            key: const ValueKey('placementDragFeedback'),
            width: placementDragFeedbackSize,
            height: placementDragFeedbackSize,
            child: Material(
              type: MaterialType.transparency,
              child: widget.feedback,
            ),
          ),
        ),
        child: source,
      ),
    );
  }
}

class PlacementDropTarget extends StatefulWidget {
  const PlacementDropTarget({
    super.key,
    required this.scope,
    required this.column,
    required this.row,
    required this.onMove,
    required this.child,
  });
  final Object scope;
  final int column;
  final int row;
  final void Function(Object item, int column, int row) onMove;
  final Widget child;
  @override
  State<PlacementDropTarget> createState() => _PlacementDropTargetState();
}

class _PlacementDropTargetState extends State<PlacementDropTarget> {
  _PlacementDragScrollAreaState? _host;
  bool _highlighted = false;

  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    final host = _PlacementDragScope.maybeOf(context);
    if (host == _host) return;
    _host?._targets.remove(this);
    _host = host;
    _host?._targets.add(this);
  }

  void highlight(bool value) {
    if (mounted && _highlighted != value) setState(() => _highlighted = value);
  }

  @override
  void dispose() {
    _host?._targets.remove(this);
    super.dispose();
  }

  @override
  Widget build(BuildContext context) => DragTarget<_PlacementDragData>(
    onWillAcceptWithDetails: (details) =>
        identical(details.data.scope, widget.scope),
    onAcceptWithDetails: (details) {
      if (_host != null) {
        _host!.finish(details.data);
      } else {
        widget.onMove(details.data.item, widget.column, widget.row);
      }
    },
    builder: (context, candidates, rejected) {
      final active = _host == null ? candidates.isNotEmpty : _highlighted;
      return DecoratedBox(
        position: DecorationPosition.foreground,
        decoration: BoxDecoration(
          color: active
              ? Theme.of(context).colorScheme.primary.withValues(alpha: 0.12)
              : null,
          border: active
              ? Border.all(
                  color: Theme.of(context).colorScheme.primary,
                  width: 2,
                )
              : null,
        ),
        child: widget.child,
      );
    },
  );
}

/// Claims a hold over actions before a surrounding card can start dragging.
/// Ordinary taps still reach the individual buttons.
class PlacementActionDragGuard extends StatelessWidget {
  const PlacementActionDragGuard({super.key, required this.child});

  final Widget child;

  @override
  Widget build(BuildContext context) => RawGestureDetector(
    behavior: HitTestBehavior.opaque,
    excludeFromSemantics: true,
    gestures: {
      LongPressGestureRecognizer:
          GestureRecognizerFactoryWithHandlers<LongPressGestureRecognizer>(
            () => LongPressGestureRecognizer(duration: placementDragDelay),
            (recognizer) => recognizer.onLongPress = () {},
          ),
    },
    child: child,
  );
}

class PlacementCopyButton extends StatelessWidget {
  const PlacementCopyButton({
    super.key,
    required this.onPressed,
    this.size = 28,
    this.iconSize,
    this.backgroundColor,
  });
  final VoidCallback onPressed;
  final double size;
  final double? iconSize;
  final Color? backgroundColor;
  @override
  Widget build(BuildContext context) => SizedBox(
    width: size,
    height: size,
    child: IconButton(
      key: const ValueKey('placementCopy'),
      tooltip: AppLocalizations.of(context)?.copy ?? 'Copy',
      onPressed: onPressed,
      icon: Icon(
        Icons.copy_outlined,
        size: iconSize ?? (size >= 40 ? 24 : (size < 28 ? 16 : 18)),
      ),
      padding: EdgeInsets.zero,
      constraints: BoxConstraints.tightFor(width: size, height: size),
      style: IconButton.styleFrom(
        foregroundColor: Theme.of(context).colorScheme.onSurfaceVariant,
        backgroundColor: backgroundColor,
        shape: backgroundColor == null ? null : const CircleBorder(),
        tapTargetSize: MaterialTapTargetSize.shrinkWrap,
      ),
    ),
  );
}

/// Place inside a Card so its copy action has a separate footer below the art.
class PlacementCardActions extends StatelessWidget {
  const PlacementCardActions({
    super.key,
    required this.onCopy,
    required this.child,
  });
  final VoidCallback onCopy;
  final Widget child;
  @override
  Widget build(BuildContext context) => Column(
    mainAxisSize: MainAxisSize.min,
    crossAxisAlignment: CrossAxisAlignment.stretch,
    mainAxisAlignment: MainAxisAlignment.spaceBetween,
    children: [
      child,
      Padding(
        padding: const EdgeInsets.fromLTRB(4, 8, 4, 4),
        child: Align(
          alignment: AlignmentDirectional.centerEnd,
          child: PlacementCopyButton(onPressed: onCopy, size: 48),
        ),
      ),
    ],
  );
}
