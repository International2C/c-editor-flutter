import 'dart:async';
import 'dart:convert';
import 'dart:math' as math;
import 'dart:ui' as ui;

import 'package:audioplayers/audioplayers.dart';
import 'package:flutter/material.dart';
import 'package:flutter/scheduler.dart';
import 'package:flutter/services.dart';

import '../plugins/plugin_host_impl.dart';
import '../plugins/plugin_screen_registry.dart';
import 'c_plugin_host.dart';

/// An accessible native 0..1 slider for plugin-owned preferences.
Widget pluginValueSlider(
  String label,
  double value,
  ValueChanged<double> onChanged,
) => Semantics(
  label: label,
  child: Slider(
    value: value.isFinite ? value.clamp(0.0, 1.0) : 0,
    min: 0,
    max: 1,
    divisions: 100,
    label: '${((value.isFinite ? value : 0).clamp(0.0, 1.0) * 100).round()}%',
    onChanged: onChanged,
  ),
);

/// Render a plugin-owned animated image. A changed [token] restarts playback.
/// Non-looping images hold their last frame after its full display duration.
Widget pluginAnimatedImage(
  CPluginHost host,
  String path,
  double width,
  double height,
  bool loop,
  String token, [
  String layoutJson = '',
]) {
  Map<String, dynamic> layout = const {};
  try {
    final decoded = layoutJson.isEmpty ? null : jsonDecode(layoutJson);
    if (decoded is Map<String, dynamic>) layout = decoded;
  } catch (_) {
    // Invalid optional layout retains full-frame rendering.
  }
  return _PluginAnimatedImage(
    key: ValueKey('${host.pluginId}:$token'),
    host: host,
    path: path,
    width: width,
    height: height,
    loop: loop,
    sourceRect: _sourceRect(layout['sourceRect']),
    sourceCanvas: _sourceCanvas(layout['sourceCanvas']),
    sourceOffset: _sourceOffset(layout['sourceOffset']),
    endFrame: _endFrame(layout['endFrame']),
  );
}

/// Marks a real widget rectangle as an origin for a scene's `fromAnchor`.
/// Place anchors below [pluginSceneLayer]; ids are local to that layer. While
/// an active scene uses an anchor, its child is hidden without changing layout.
Widget pluginSceneAnchor(String id, Widget child) =>
    _PluginSceneAnchor(id: id, child: child);

/// Plays a native, plugin-owned scene described by JSON, above the root overlay.
///
/// Empty JSON disables the scene. Each nonempty scene has a unique `token`,
/// `durationMs`, optional `blocking` (default true), `scrimColor` (ARGB),
/// `volume` (0..1), `layers`, and `sounds`. Layer coordinates `x`/`y` are
/// screen fractions; width/height are logical pixels. Supported layer types:
/// `image` (`path`, `loop`, `waitForComplete`, `sourceRect` in source pixels,
/// optional `sourceCanvas:[width,height]` and `sourceOffset:[left,top]`),
/// `text`, `ribbon`, and `glow`.
/// Layers accept `startMs`, `endMs`, `fromAnchor`, `travelMs`, `color`, `text`,
/// `fontSize`, and `rotation` (radians). Sounds accept `path`, `startMs`, volume.
///
/// Non-looping images with `waitForComplete:true` extend the minimum duration
/// until every frame (including the last frame's duration) has played once.
/// Scene `fadeOutMs` fades the complete overlay after all completion waits.
/// A scene cannot be skipped by taps, focus keyboard events, or route back.
/// Route disposal, plugin unload, or a new token cancels all media/callbacks.
Widget pluginSceneLayer(
  CPluginHost host,
  Widget child,
  String sceneJson,
  VoidCallback onComplete,
) => _PluginSceneLayer(
  host: host,
  sceneJson: sceneJson,
  onComplete: onComplete,
  child: child,
);

/// Native resources subscribe to the owner's registry without extending the
/// public host interface. The epoch prevents stale EVC callbacks after unload.
class _MediaLifetime {
  _MediaLifetime(CPluginHost host, this.onCancel) {
    if (host is PluginHostImpl) {
      _registry = host.registry;
      _pluginId = host.pluginId;
      _epoch = host.mediaEpoch;
      active = _registry!.mediaEpochForPlugin(_pluginId!) == _epoch;
      if (active) {
        _registry!.addListener(_changed);
      } else {
        _registry = null;
      }
    }
  }

  final VoidCallback onCancel;
  PluginScreenRegistry? _registry;
  String? _pluginId, _epoch;
  bool active = true;

  void _changed() {
    if (_registry!.mediaEpochForPlugin(_pluginId!) != _epoch) {
      dispose();
      onCancel();
    }
  }

  void dispose() {
    active = false;
    _registry?.removeListener(_changed);
    _registry = null;
  }
}

class _PluginAnimatedImage extends StatefulWidget {
  const _PluginAnimatedImage({
    super.key,
    required this.host,
    required this.path,
    required this.width,
    required this.height,
    required this.loop,
    this.playing = true,
    this.playbackRate = 1,
    this.sourceRect,
    this.sourceCanvas,
    this.sourceOffset = Offset.zero,
    this.endFrame,
    this.onComplete,
  });

  final CPluginHost host;
  final String path;
  final double width, height;
  final bool loop, playing;
  final double playbackRate;
  final Rect? sourceRect;
  final Size? sourceCanvas;
  final Offset sourceOffset;
  final int? endFrame;
  final VoidCallback? onComplete;

  @override
  State<_PluginAnimatedImage> createState() => _PluginAnimatedImageState();
}

class _PluginAnimatedImageState extends State<_PluginAnimatedImage> {
  late _MediaLifetime _lifetime;
  ui.Codec? _codec;
  ui.Image? _frame;
  Timer? _timer;
  // The binding supplies a monotonic native stopwatch and a virtual one in tests.
  final Stopwatch _playbackClock = WidgetsBinding.instance.samplingClock
      .stopwatch();
  Duration _frameDuration = Duration.zero;
  int _frameDeadline = 0;
  int _generation = 0, _frameIndex = 0;
  bool _finished = false, _frameScheduled = false;

  int get _frameCount =>
      math.min(_codec!.frameCount, widget.endFrame ?? _codec!.frameCount);

  @override
  void initState() {
    super.initState();
    _lifetime = _MediaLifetime(widget.host, _cancel);
    unawaited(_load());
  }

  void _cancel() {
    _generation++;
    _timer?.cancel();
    _playbackClock
      ..stop()
      ..reset();
    _frameDeadline = 0;
    _frameScheduled = false;
    _codec?.dispose();
    _codec = null;
    final previous = _frame;
    _frame = null;
    previous?.dispose();
    if (mounted) setState(() {});
  }

  Future<void> _load() async {
    if (!_lifetime.active) return;
    final generation = ++_generation;
    try {
      final bytes = await widget.host.assets.readBytes(widget.path);
      if (!_valid(generation)) return;
      final codec = await ui.instantiateImageCodec(Uint8List.fromList(bytes));
      if (!_valid(generation)) {
        codec.dispose();
        return;
      }
      _codec = codec;
      await _next(generation);
    } catch (error, stack) {
      if (!_valid(generation)) return;
      debugPrint('Plugin image ${widget.path}: $error\n$stack');
      // A broken asset must not permanently trap a blocking scene.
      _finish();
    }
  }

  bool _valid(int generation) =>
      mounted && _lifetime.active && generation == _generation;

  Future<void> _next(int generation) async {
    final codec = _codec;
    if (codec == null || !_valid(generation)) return;
    try {
      final frame = await codec.getNextFrame();
      if (!_valid(generation)) {
        frame.image.dispose();
        return;
      }
      final old = _frame;
      setState(() {
        _frame = frame.image;
        _frameIndex++;
        _frameScheduled = false;
        _frameDuration = frame.duration > Duration.zero
            ? frame.duration
            : const Duration(milliseconds: 16);
      });
      old?.dispose();
      if (widget.playing) _schedule();
    } catch (error) {
      if (_valid(generation)) _finish();
    }
  }

  void _schedule() {
    _timer?.cancel();
    if (_finished || _codec == null || _frame == null) return;
    if (widget.loop && _codec!.frameCount == 1) return;
    _playbackClock.start();
    if (!_frameScheduled) {
      final duration = math.max(
        1000,
        (_frameDuration.inMicroseconds / widget.playbackRate.clamp(.05, 100))
            .round(),
      );
      _frameDeadline += duration;
      // Decode time must not accumulate between frames. The last frame still
      // receives its full display duration even when decoding falls behind.
      if (!widget.loop && _frameIndex >= _frameCount) {
        _frameDeadline = math.max(
          _frameDeadline,
          _playbackClock.elapsedMicroseconds + duration,
        );
      }
      _frameScheduled = true;
    }
    _timer = Timer(
      Duration(
        microseconds: math.max(
          0,
          _frameDeadline - _playbackClock.elapsedMicroseconds,
        ),
      ),
      () {
        if (!_valid(_generation) || !widget.playing) return;
        if (_frameIndex >= _frameCount && !widget.loop) {
          _finish();
        } else {
          unawaited(_next(_generation));
        }
      },
    );
  }

  void _finish() {
    if (_finished) return;
    _finished = true;
    _playbackClock.stop();
    widget.onComplete?.call();
  }

  @override
  void didUpdateWidget(_PluginAnimatedImage oldWidget) {
    super.didUpdateWidget(oldWidget);
    if (oldWidget.path != widget.path || oldWidget.host != widget.host) {
      _lifetime.dispose();
      _cancel();
      _lifetime = _MediaLifetime(widget.host, _cancel);
      _frameIndex = 0;
      _finished = false;
      unawaited(_load());
    } else if (oldWidget.playing != widget.playing) {
      if (widget.playing) {
        _schedule();
      } else {
        _timer?.cancel();
        _playbackClock.stop();
      }
    }
  }

  @override
  void dispose() {
    _lifetime.dispose();
    _generation++;
    _timer?.cancel();
    _playbackClock.stop();
    _codec?.dispose();
    _frame?.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) =>
      widget.sourceRect == null && widget.sourceCanvas == null
      ? RawImage(
          image: _frame,
          width: widget.width,
          height: widget.height,
          fit: BoxFit.contain,
          filterQuality: FilterQuality.medium,
        )
      : CustomPaint(
          size: Size(widget.width, widget.height),
          painter: _ImageRegionPainter(
            _frame,
            widget.sourceRect,
            widget.sourceCanvas,
            widget.sourceOffset,
          ),
        );
}

class _ImageRegionPainter extends CustomPainter {
  const _ImageRegionPainter(
    this.image,
    this.sourceRect,
    this.sourceCanvas,
    this.sourceOffset,
  );
  final ui.Image? image;
  final Rect? sourceRect;
  final Size? sourceCanvas;
  final Offset sourceOffset;

  @override
  void paint(Canvas canvas, Size size) {
    final frame = image;
    if (frame == null || size.isEmpty) return;
    final bounds = Rect.fromLTWH(
      0,
      0,
      frame.width.toDouble(),
      frame.height.toDouble(),
    );
    final clipped = sourceRect?.intersect(bounds) ?? bounds;
    // Invalid or wholly out-of-image regions preserve ordinary full-frame fit.
    final source = clipped.isEmpty ? bounds : clipped;
    final canvasSize = sourceCanvas ?? source.size;
    final fitted = applyBoxFit(BoxFit.contain, canvasSize, size);
    final canvasRect = Alignment.center.inscribe(
      fitted.destination,
      Offset.zero & size,
    );
    final scale = canvasRect.width / canvasSize.width;
    final target = sourceCanvas == null
        ? canvasRect
        : Rect.fromLTWH(
            canvasRect.left + sourceOffset.dx * scale,
            canvasRect.top + sourceOffset.dy * scale,
            source.width * scale,
            source.height * scale,
          );
    canvas.save();
    canvas.clipRect(Offset.zero & size);
    canvas.drawImageRect(
      frame,
      source,
      target,
      Paint()..filterQuality = FilterQuality.medium,
    );
    canvas.restore();
  }

  @override
  bool shouldRepaint(_ImageRegionPainter oldDelegate) =>
      oldDelegate.image != image ||
      oldDelegate.sourceRect != sourceRect ||
      oldDelegate.sourceCanvas != sourceCanvas ||
      oldDelegate.sourceOffset != sourceOffset;
}

class _SceneAnchors extends InheritedWidget {
  const _SceneAnchors({
    required this.anchors,
    required this.hidden,
    required super.child,
  });
  final Map<String, BuildContext> anchors;
  final Set<String> hidden;

  @override
  bool updateShouldNotify(_SceneAnchors oldWidget) =>
      !identical(anchors, oldWidget.anchors) ||
      hidden.length != oldWidget.hidden.length ||
      !hidden.containsAll(oldWidget.hidden);
}

class _PluginSceneAnchor extends StatefulWidget {
  const _PluginSceneAnchor({required this.id, required this.child});
  final String id;
  final Widget child;
  @override
  State<_PluginSceneAnchor> createState() => _PluginSceneAnchorState();
}

class _PluginSceneAnchorState extends State<_PluginSceneAnchor> {
  Map<String, BuildContext>? _anchors;

  void _unregister(String id) {
    if (_anchors?[id] == context) _anchors?.remove(id);
  }

  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    _unregister(widget.id);
    _anchors = context
        .dependOnInheritedWidgetOfExactType<_SceneAnchors>()
        ?.anchors;
    _anchors?[widget.id] = context;
  }

  @override
  void didUpdateWidget(_PluginSceneAnchor oldWidget) {
    super.didUpdateWidget(oldWidget);
    _unregister(oldWidget.id);
    _anchors?[widget.id] = context;
  }

  @override
  void dispose() {
    _unregister(widget.id);
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final hidden =
        context
            .dependOnInheritedWidgetOfExactType<_SceneAnchors>()
            ?.hidden
            .contains(widget.id) ??
        false;
    return Visibility(
      visible: !hidden,
      maintainState: true,
      maintainAnimation: true,
      maintainSize: true,
      child: widget.child,
    );
  }
}

double _number(Map<String, dynamic> json, String name, double fallback) {
  final value = json[name];
  return value is num && value.isFinite ? value.toDouble() : fallback;
}

int _millis(Map<String, dynamic> json, String name, [int fallback = 0]) =>
    _number(json, name, fallback.toDouble()).clamp(0, 3600000).round();

Color _color(Map<String, dynamic> json, String name, int fallback) =>
    Color(json[name] is int ? json[name] as int : fallback);

List<Map<String, dynamic>> _objects(dynamic value) => value is List
    ? value.whereType<Map<String, dynamic>>().toList(growable: false)
    : const [];

Rect? _sourceRect(dynamic value) {
  if (value is! List ||
      value.length != 4 ||
      value.any((item) => item is! num || !item.isFinite)) {
    return null;
  }
  final coordinates = value.cast<num>();
  if (coordinates[2] <= 0 || coordinates[3] <= 0) return null;
  return Rect.fromLTWH(
    coordinates[0].toDouble(),
    coordinates[1].toDouble(),
    coordinates[2].toDouble(),
    coordinates[3].toDouble(),
  );
}

Size? _sourceCanvas(dynamic value) {
  if (value is! List || value.length != 2) return null;
  final width = value[0], height = value[1];
  if (width is! num ||
      height is! num ||
      !width.isFinite ||
      !height.isFinite ||
      width <= 0 ||
      height <= 0) {
    return null;
  }
  return Size(width.toDouble(), height.toDouble());
}

Offset _sourceOffset(dynamic value) {
  if (value is! List || value.length != 2) return Offset.zero;
  final x = value[0], y = value[1];
  if (x is! num || y is! num || !x.isFinite || !y.isFinite) {
    return Offset.zero;
  }
  return Offset(x.toDouble(), y.toDouble());
}

int? _endFrame(dynamic value) => value is int && value > 0 ? value : null;

class _PluginSceneLayer extends StatefulWidget {
  const _PluginSceneLayer({
    required this.host,
    required this.child,
    required this.sceneJson,
    required this.onComplete,
  });
  final CPluginHost host;
  final Widget child;
  final String sceneJson;
  final VoidCallback onComplete;
  @override
  State<_PluginSceneLayer> createState() => _PluginSceneLayerState();
}

class _PluginSceneLayerState extends State<_PluginSceneLayer> {
  final Map<String, BuildContext> _anchors = {};
  final Set<int> _pendingImages = {};
  final Set<int> _startedSounds = {};
  final Set<int> _pendingSounds = {};
  final Set<AudioPlayer> _players = {};
  final FocusNode _focus = FocusNode(debugLabel: 'Plugin scene');
  late _MediaLifetime _lifetime;
  late final Ticker _ticker;
  OverlayEntry? _entry;
  FocusNode? _previousFocus;
  Map<String, dynamic>? _scene;
  List<Map<String, dynamic>> _layers = [], _sounds = [];
  Map<String, Rect> _origins = {};
  String? _token;
  int _elapsed = 0, _generation = 0;
  int? _fadeStarted;
  bool _active = false, _completionQueued = false;

  bool get _blocking => _active && _scene?['blocking'] != false;

  @override
  void initState() {
    super.initState();
    _lifetime = _MediaLifetime(widget.host, _unloaded);
    // A covered owner route has TickerMode disabled. Scenes deliberately live
    // in the root overlay and must continue above child routes.
    _ticker = Ticker(_tick);
    _readScene();
  }

  @override
  void didUpdateWidget(_PluginSceneLayer oldWidget) {
    super.didUpdateWidget(oldWidget);
    if (oldWidget.host != widget.host) {
      _lifetime.dispose();
      _cancel();
      _token = null;
      _lifetime = _MediaLifetime(widget.host, _unloaded);
    }
    if (oldWidget.sceneJson != widget.sceneJson ||
        oldWidget.host != widget.host) {
      _readScene();
    }
  }

  void _unloaded() {
    _cancel();
    if (mounted) setState(() {});
  }

  void _readScene() {
    Map<String, dynamic>? scene;
    try {
      final decoded = widget.sceneJson.trim().isEmpty
          ? null
          : jsonDecode(widget.sceneJson);
      if (decoded is Map<String, dynamic> && decoded.isNotEmpty) {
        scene = decoded;
      }
    } catch (error) {
      debugPrint('Invalid plugin scene: $error');
    }
    if (scene == null) {
      _cancel();
      _token = null;
      return;
    }
    final token = scene['token']?.toString() ?? widget.sceneJson;
    if (token == _token || !_lifetime.active) return;
    _cancel();
    _token = token;
    _scene = scene;
    _layers = _objects(scene['layers']);
    _sounds = _objects(scene['sounds']);
    final generation = _generation;
    WidgetsBinding.instance.addPostFrameCallback((_) {
      if (!mounted || !_lifetime.active || generation != _generation) return;
      final overlay = Overlay.of(context, rootOverlay: true);
      final overlayBox = overlay.context.findRenderObject() as RenderBox;
      _origins = {
        for (final entry in _anchors.entries)
          if (entry.value.mounted &&
              entry.value.findRenderObject() is RenderBox)
            entry.key: _rect(
              entry.value.findRenderObject()! as RenderBox,
              overlayBox,
            ),
      };
      _pendingImages.addAll([
        for (var index = 0; index < _layers.length; index++)
          if (_layers[index]['type'] == 'image' &&
              _layers[index]['loop'] != true &&
              _layers[index]['waitForComplete'] == true)
            index,
      ]);
      _pendingSounds.addAll([
        for (var index = 0; index < _sounds.length; index++)
          if (_sounds[index]['waitForComplete'] == true) index,
      ]);
      setState(() => _active = true);
      _entry = OverlayEntry(builder: _buildOverlay);
      overlay.insert(_entry!);
      if (_blocking) {
        _previousFocus = FocusManager.instance.primaryFocus;
        _focus.requestFocus();
      }
      _ticker.start();
      _playSounds(generation);
    });
  }

  Rect _rect(RenderBox box, RenderBox overlayBox) => Rect.fromPoints(
    overlayBox.globalToLocal(box.localToGlobal(Offset.zero)),
    overlayBox.globalToLocal(
      box.localToGlobal(box.size.bottomRight(Offset.zero)),
    ),
  );

  void _tick(Duration elapsed) {
    if (!_active || !_lifetime.active) return;
    _elapsed = elapsed.inMilliseconds;
    _entry?.markNeedsBuild();
    _playSounds(_generation);
    _maybeFinish();
  }

  void _imageFinished(int index, int generation) {
    if (!_active || generation != _generation || !_lifetime.active) return;
    _pendingImages.remove(index);
    _maybeFinish();
  }

  void _maybeFinish() {
    if (_elapsed < _millis(_scene!, 'durationMs') ||
        _pendingImages.isNotEmpty ||
        _pendingSounds.isNotEmpty ||
        _completionQueued) {
      return;
    }
    final fade = _millis(_scene!, 'fadeOutMs');
    if (fade > 0) {
      _fadeStarted ??= _elapsed;
      _entry?.markNeedsBuild();
      if (_elapsed - _fadeStarted! < fade) return;
    }
    _completionQueued = true;
    final generation = _generation;
    WidgetsBinding.instance.addPostFrameCallback((_) {
      if (!mounted || generation != _generation || !_lifetime.active) return;
      _cancel();
      setState(() {});
      widget.onComplete();
    });
  }

  void _playSounds(int generation) {
    for (var index = 0; index < _sounds.length; index++) {
      final sound = _sounds[index];
      if (_elapsed < _millis(sound, 'startMs') ||
          _startedSounds.contains(index)) {
        continue;
      }
      _startedSounds.add(index);
      unawaited(_play(sound, index, generation));
    }
  }

  Future<void> _play(
    Map<String, dynamic> sound,
    int index,
    int generation,
  ) async {
    final volume = (_number(_scene!, 'volume', 1) * _number(sound, 'volume', 1))
        .clamp(0.0, 1.0)
        .toDouble();
    if (volume == 0 || sound['path'] is! String) {
      _pendingSounds.remove(index);
      return;
    }
    AudioPlayer? player;
    StreamSubscription<void>? completion;
    try {
      final path = sound['path'] as String;
      final bytes = await widget.host.assets.readBytes(path);
      if (!mounted ||
          !_active ||
          !_lifetime.active ||
          generation != _generation) {
        return;
      }
      player = AudioPlayer();
      // Scene sounds never expose a progress bar. Avoid per-frame native
      // position polling and its callbacks during owner disposal.
      player.positionUpdater = null;
      _players.add(player);
      final activePlayer = player;
      void finishSound() {
        final owned = _players.remove(activePlayer);
        unawaited(completion?.cancel());
        if (owned) unawaited(_disposePlayer(activePlayer));
        if (_active && generation == _generation && _lifetime.active) {
          _pendingSounds.remove(index);
          _maybeFinish();
        }
      }

      completion = player.onPlayerComplete.listen(
        (_) => finishSound(),
        onError: (Object error, StackTrace stack) {
          debugPrint('Plugin audio event: $error');
          finishSound();
        },
      );
      final mimeType = path.toLowerCase().endsWith('.wav')
          ? 'audio/wav'
          : path.toLowerCase().endsWith('.ogg')
          ? 'audio/ogg'
          : null;
      await player.play(
        BytesSource(Uint8List.fromList(bytes), mimeType: mimeType),
        volume: volume,
      );
      if (!_active || generation != _generation || !_lifetime.active) {
        await completion.cancel();
        if (_players.remove(player)) await _disposePlayer(player);
      }
    } catch (error) {
      // A device/browser codec rejection must not abort a plugin scene.
      debugPrint('Plugin sound ${sound['path']}: $error');
      await completion?.cancel();
      if (player != null && _players.remove(player)) {
        await _disposePlayer(player);
      }
      if (_active && generation == _generation && _lifetime.active) {
        _pendingSounds.remove(index);
        _maybeFinish();
      }
    }
  }

  Future<void> _disposePlayer(AudioPlayer player) async {
    try {
      await player.dispose();
    } catch (error) {
      debugPrint('Plugin audio disposal: $error');
    }
  }

  void _cancel() {
    _generation++;
    _ticker.stop();
    _entry?.remove();
    _entry?.dispose();
    _entry = null;
    _active = false;
    _elapsed = 0;
    _fadeStarted = null;
    _completionQueued = false;
    _pendingImages.clear();
    _startedSounds.clear();
    _pendingSounds.clear();
    for (final player in _players) {
      unawaited(_disposePlayer(player));
    }
    _players.clear();
    if (_focus.hasFocus) {
      _focus.unfocus();
      if (_previousFocus?.context != null) _previousFocus!.requestFocus();
    }
    _previousFocus = null;
  }

  Widget _buildOverlay(BuildContext context) {
    final generation = _generation;
    final size = MediaQuery.sizeOf(context);
    final fade = _millis(_scene!, 'fadeOutMs');
    final opacity = _fadeStarted == null || fade == 0
        ? 1.0
        : (1 - (_elapsed - _fadeStarted!) / fade).clamp(0.0, 1.0);
    return Positioned.fill(
      child: Opacity(
        key: const ValueKey('plugin-scene-group'),
        opacity: opacity,
        child: Focus(
          focusNode: _focus,
          onKeyEvent: (_, _) =>
              _blocking ? KeyEventResult.handled : KeyEventResult.ignored,
          child: DefaultTextStyle(
            style: Theme.of(context).textTheme.bodyMedium ?? const TextStyle(),
            child: Stack(
              children: [
                if (_blocking)
                  ModalBarrier(
                    dismissible: false,
                    color: _color(_scene!, 'scrimColor', 0xBB000000),
                  ),
                if (!_blocking)
                  Positioned.fill(
                    child: IgnorePointer(
                      child: ColoredBox(
                        color: _color(_scene!, 'scrimColor', 0),
                      ),
                    ),
                  ),
                ...[
                  for (var index = 0; index < _layers.length; index++)
                    if (_elapsed >= _millis(_layers[index], 'startMs') &&
                        (_layers[index]['endMs'] == null ||
                            _elapsed < _millis(_layers[index], 'endMs') ||
                            _pendingImages.contains(index)))
                      _buildLayer(_layers[index], index, generation, size),
                ],
              ],
            ),
          ),
        ),
      ),
    );
  }

  Widget _buildLayer(
    Map<String, dynamic> layer,
    int index,
    int generation,
    Size size,
  ) {
    final width = _number(layer, 'width', 240).clamp(1.0, 10000.0).toDouble();
    final height = _number(layer, 'height', 240).clamp(1.0, 10000.0).toDouble();
    final target = Rect.fromCenter(
      center: Offset(
        _number(layer, 'x', .5) * size.width,
        _number(layer, 'y', .5) * size.height,
      ),
      width: width,
      height: height,
    );
    final travel = _millis(layer, 'travelMs');
    final elapsed = _elapsed - _millis(layer, 'startMs');
    final progress = travel == 0
        ? 1.0
        : (elapsed / travel).clamp(0.0, 1.0).toDouble();
    final origin = _origins[layer['fromAnchor']];
    final rect = origin == null
        ? target
        : Rect.lerp(origin, target, Curves.easeInOutCubic.transform(progress))!;
    final color = _color(layer, 'color', 0xFFFFC44D);
    final text = FittedBox(
      fit: BoxFit.scaleDown,
      child: SizedBox(
        width: width,
        child: Text(
          layer['text']?.toString() ?? '',
          textAlign: TextAlign.center,
          style: TextStyle(
            color: _color(layer, 'textColor', 0xFFFFFFFF),
            fontSize: _number(layer, 'fontSize', 40),
            fontWeight: FontWeight.w700,
            height: 1.15,
            shadows: const [
              Shadow(
                color: Colors.black54,
                blurRadius: 5,
                offset: Offset(0, 2),
              ),
            ],
          ),
        ),
      ),
    );
    final Widget content;
    switch (layer['type']) {
      case 'image':
        content = _PluginAnimatedImage(
          key: ValueKey('$generation:$index:${layer['path']}'),
          host: widget.host,
          path: layer['path']?.toString() ?? '',
          width: width,
          height: height,
          loop: layer['loop'] == true,
          playing: progress >= 1,
          playbackRate: _number(layer, 'playbackRate', 1),
          sourceRect: _sourceRect(layer['sourceRect']),
          sourceCanvas: _sourceCanvas(layer['sourceCanvas']),
          sourceOffset: _sourceOffset(layer['sourceOffset']),
          endFrame: _endFrame(layer['endFrame']),
          onComplete: () => _imageFinished(index, generation),
        );
      case 'ribbon':
        content = CustomPaint(
          painter: _RibbonPainter(color),
          child: Center(
            child: Padding(
              padding: const EdgeInsets.symmetric(horizontal: 28, vertical: 8),
              child: text,
            ),
          ),
        );
      case 'glow':
        content = CustomPaint(painter: _GlowPainter(color, elapsed / 3000));
      default:
        content = Center(child: text);
    }
    final fadeIn = _millis(layer, 'fadeInMs');
    final fadeOut = _millis(layer, 'fadeOutMs');
    final end = layer['endMs'] == null
        ? _millis(_scene!, 'durationMs')
        : _millis(layer, 'endMs');
    final alpha = math
        .min(
          fadeIn == 0 ? 1.0 : (elapsed / fadeIn).clamp(0.0, 1.0),
          fadeOut == 0 || end <= 0 || _pendingImages.contains(index)
              ? 1.0
              : ((end - _elapsed) / fadeOut).clamp(0.0, 1.0),
        )
        .toDouble();
    final entrance = (elapsed / math.max(1, fadeIn == 0 ? 400 : fadeIn)).clamp(
      0.0,
      1.0,
    );
    final scaleFrom = _number(layer, 'scaleFrom', 1).clamp(.01, 100);
    final scale =
        scaleFrom +
        (1 - scaleFrom) * Curves.easeOutCubic.transform(entrance.toDouble());
    return Positioned.fromRect(
      key: ValueKey('plugin-scene-layer:$index'),
      rect: rect,
      child: IgnorePointer(
        child: Opacity(
          opacity: alpha,
          child: Transform.scale(
            scale: scale,
            child: Transform.rotate(
              angle:
                  _number(layer, 'rotation', 0) +
                  _number(layer, 'spinTurns', 0) *
                      2 *
                      math.pi *
                      elapsed /
                      math.max(1, end - _millis(layer, 'startMs')),
              child: content,
            ),
          ),
        ),
      ),
    );
  }

  @override
  void dispose() {
    _lifetime.dispose();
    _cancel();
    _ticker.dispose();
    _focus.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) => _SceneAnchors(
    anchors: _anchors,
    hidden: {
      if (_active)
        for (final layer in _layers)
          if (layer['fromAnchor'] is String) layer['fromAnchor'] as String,
    },
    child: PopScope<Object?>(canPop: !_blocking, child: widget.child),
  );
}

class _RibbonPainter extends CustomPainter {
  const _RibbonPainter(this.color);
  final Color color;
  @override
  void paint(Canvas canvas, Size size) {
    final notch = math.min(22.0, size.width / 8);
    final path = Path()
      ..moveTo(0, 0)
      ..lineTo(size.width, 0)
      ..lineTo(size.width - notch, size.height / 2)
      ..lineTo(size.width, size.height)
      ..lineTo(0, size.height)
      ..lineTo(notch, size.height / 2)
      ..close();
    canvas.drawShadow(path, Colors.black, 10, false);
    canvas.drawPath(path, Paint()..color = color);
  }

  @override
  bool shouldRepaint(_RibbonPainter oldDelegate) => oldDelegate.color != color;
}

class _GlowPainter extends CustomPainter {
  const _GlowPainter(this.color, this.turns);
  final Color color;
  final double turns;
  @override
  void paint(Canvas canvas, Size size) {
    final center = size.center(Offset.zero);
    final radius = math.min(size.width, size.height) / 2;
    canvas.drawCircle(
      center,
      radius,
      Paint()
        ..shader = ui.Gradient.radial(center, radius, [
          color.withValues(alpha: .75),
          color.withValues(alpha: 0),
        ]),
    );
    canvas.save();
    canvas.translate(center.dx, center.dy);
    canvas.rotate(turns * math.pi / 3);
    for (var index = 0; index < 12; index++) {
      canvas.rotate(math.pi / 6);
      final ray = Path()
        ..moveTo(-radius * .05, 0)
        ..lineTo(-radius * .09, -radius)
        ..lineTo(radius * .09, -radius)
        ..lineTo(radius * .05, 0)
        ..close();
      canvas.drawPath(
        ray,
        Paint()
          ..shader = ui.Gradient.linear(Offset.zero, Offset(0, -radius), [
            color.withValues(alpha: .32),
            color.withValues(alpha: 0),
          ]),
      );
    }
    canvas.restore();
  }

  @override
  bool shouldRepaint(_GlowPainter oldDelegate) =>
      oldDelegate.color != color || oldDelegate.turns != turns;
}
