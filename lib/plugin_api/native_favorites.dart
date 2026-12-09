import 'package:flutter/foundation.dart' show ValueListenable;
import 'dart:async';
import 'dart:convert';

import 'package:flutter/material.dart';

import '../data/repository/plant_repository.dart';
import '../data/repository/zombie_repository.dart';
import '../l10n/app_localizations.dart';
import '../widgets/app_message.dart';

String _snapshot() => jsonEncode({
  'status': 'ok',
  'plants': List<String>.of(PlantRepository().favoriteIds),
  'zombies': List<String>.of(ZombieRepository().favoriteIds),
  'revision':
      '${PlantRepository().favoritesRevision.value}:${ZombieRepository().favoritesRevision.value}',
});

/// Reads editor-wide favorites without loading either character catalogue.
/// These preferences belong to the editor and survive plugin removal.
Future<String> pluginReadEditorFavoritesJson() async {
  try {
    await Future.wait([
      PlantRepository().loadFavorites(),
      ZombieRepository().loadFavorites(),
    ]);
    return _snapshot();
  } catch (_) {
    return jsonEncode({'status': 'error', 'code': 'favorites_unavailable'});
  }
}

/// Reports the initial favorites and subsequent changes after a painted frame.
/// The native bridge supplies [isActive] to revoke callbacks on plugin unload.
Widget pluginWatchEditorFavorites(
  Widget child,
  void Function(String snapshot) onChanged, [
  bool Function()? isActive,
]) => _PluginFavoritesWatch(
  onChanged: onChanged,
  isActive: isActive,
  child: child,
);

class _PluginFavoritesWatch extends StatefulWidget {
  const _PluginFavoritesWatch({
    required this.child,
    required this.onChanged,
    this.isActive,
  });

  final Widget child;
  final ValueChanged<String> onChanged;
  final bool Function()? isActive;

  @override
  State<_PluginFavoritesWatch> createState() => _PluginFavoritesWatchState();
}

class _PluginFavoritesWatchState extends State<_PluginFavoritesWatch> {
  bool _ready = false;
  bool _pending = false;
  String? _queuedSnapshot;
  String _last = '';

  @override
  void initState() {
    super.initState();
    PlantRepository().favoritesRevision.addListener(_changed);
    ZombieRepository().favoritesRevision.addListener(_changed);
    unawaited(_load());
  }

  Future<void> _load() async {
    final initial = await pluginReadEditorFavoritesJson();
    if (!mounted || widget.isActive?.call() == false) return;
    _ready = true;
    _queue(initial);
  }

  void _changed() {
    if (_ready) _queue();
  }

  void _queue([String? snapshot]) {
    _queuedSnapshot = snapshot;
    if (_pending) return;
    _pending = true;
    WidgetsBinding.instance.addPostFrameCallback((_) {
      _pending = false;
      if (!mounted || widget.isActive?.call() == false) return;
      final value = _queuedSnapshot ?? _snapshot();
      if (value == _last) return;
      _last = value;
      widget.onChanged(value);
    });
    WidgetsBinding.instance.ensureVisualUpdate();
  }

  @override
  void dispose() {
    PlantRepository().favoritesRevision.removeListener(_changed);
    ZombieRepository().favoritesRevision.removeListener(_changed);
    super.dispose();
  }

  @override
  Widget build(BuildContext context) => widget.child;
}

ValueListenable<int>? _revisionFor(String kind) {
  if (kind == 'plants') return PlantRepository().favoritesRevision;
  if (kind == 'zombies') return ZombieRepository().favoritesRevision;
  return null;
}

Future<void> _loadKind(String kind) => kind == 'plants'
    ? PlantRepository().loadFavorites()
    : ZombieRepository().loadFavorites();

bool _isFavorite(String kind, String id) => kind == 'plants'
    ? PlantRepository().isFavorite(id)
    : ZombieRepository().isFavorite(id);

/// Adds editor-wide favorite behavior to a bounded character portrait.
/// A normal tap remains available to the portrait or its surrounding tile.
/// [kind] is `plants` or `zombies`; unsupported kinds leave [child] unchanged.
Widget pluginFavoriteAvatar(
  Widget child,
  String kind,
  String id, [
  bool Function()? isActive,
]) => _revisionFor(kind) == null || id.isEmpty
    ? child
    : _PluginFavoriteAvatar(
        kind: kind,
        id: id,
        isActive: isActive,
        child: child,
      );

class _PluginFavoriteAvatar extends StatefulWidget {
  const _PluginFavoriteAvatar({
    required this.child,
    required this.kind,
    required this.id,
    this.isActive,
  });

  final Widget child;
  final String kind;
  final String id;
  final bool Function()? isActive;

  @override
  State<_PluginFavoriteAvatar> createState() => _PluginFavoriteAvatarState();
}

class _PluginFavoriteAvatarState extends State<_PluginFavoriteAvatar> {
  bool _busy = false;

  @override
  void initState() {
    super.initState();
    _revisionFor(widget.kind)!.addListener(_changed);
    unawaited(_load());
  }

  Future<void> _load() async {
    try {
      await _loadKind(widget.kind);
      _changed();
    } catch (_) {
      // A later user action retries preferences without blocking the portrait.
    }
  }

  void _changed() {
    if (mounted && widget.isActive?.call() != false) setState(() {});
  }

  @override
  void didUpdateWidget(covariant _PluginFavoriteAvatar oldWidget) {
    super.didUpdateWidget(oldWidget);
    if (oldWidget.kind != widget.kind) {
      _revisionFor(oldWidget.kind)!.removeListener(_changed);
      _revisionFor(widget.kind)!.addListener(_changed);
      unawaited(_load());
    }
  }

  Future<void> _toggle() async {
    if (_busy || widget.isActive?.call() == false) return;
    _busy = true;
    final kind = widget.kind;
    final id = widget.id;
    try {
      await _loadKind(kind);
      if (!mounted || widget.isActive?.call() == false) return;
      if (kind == 'plants') {
        await PlantRepository().toggleFavorite(id);
      } else {
        await ZombieRepository().toggleFavorite(id);
      }
      if (!mounted || widget.isActive?.call() == false) return;
      final l10n = AppLocalizations.of(context);
      final favorite = _isFavorite(kind, id);
      AppMessage.show(
        context,
        favorite
            ? (l10n?.addedToFavorites ?? 'Added to favorites')
            : (l10n?.removedFromFavorites ?? 'Removed from favorites'),
        icon: favorite ? Icons.star : Icons.star_border,
      );
    } catch (_) {
      if (mounted && widget.isActive?.call() != false) {
        AppMessage.show(
          context,
          AppLocalizations.of(context)?.error ?? 'Error',
        );
      }
    } finally {
      _busy = false;
    }
  }

  @override
  void dispose() {
    _revisionFor(widget.kind)!.removeListener(_changed);
    super.dispose();
  }

  @override
  Widget build(BuildContext context) => GestureDetector(
    behavior: HitTestBehavior.translucent,
    onLongPress: _toggle,
    child: Stack(
      clipBehavior: Clip.none,
      children: [
        widget.child,
        if (_isFavorite(widget.kind, widget.id))
          Positioned(
            right: -2,
            top: -2,
            child: IgnorePointer(
              child: Container(
                decoration: BoxDecoration(
                  color: Theme.of(context).colorScheme.surface,
                  shape: BoxShape.circle,
                  border: Border.all(
                    color: const Color(0xFFFFC107),
                    width: 0.5,
                  ),
                ),
                padding: const EdgeInsets.all(2),
                child: const Icon(
                  Icons.star,
                  size: 12,
                  color: Color(0xFFFFC107),
                ),
              ),
            ),
          ),
      ],
    ),
  );
}
