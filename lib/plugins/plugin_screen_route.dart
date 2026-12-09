import 'package:flutter/material.dart';
import 'package:c_editor/plugin_api/c_plugin_host.dart';
import 'package:c_editor/screens/export/export_engine.dart';
import 'package:c_editor/bundled_plugins/level_test_cplugin/lib/src/registration.dart'
    show
        kLevelTestingModPluginId,
        kLevelTestingModScreenId,
        kLevelTestingModOverflowId,
        showLevelTestPackageUnavailableDialog;

/// Paints the destination before a plugin can perform synchronous setup.
///
/// Imported runtimes are already loaded when their screens are registered, but
/// a contributed builder may still construct a large data model. Running it in
/// the route's first build hides both the navigation and any plugin loading UI.
/// Returns whether a destination route was opened.
Future<bool> openPluginScreen(
  BuildContext context, {
  required String title,
  required CPluginScreenBuilder builder,
  String? pluginId,
  String? entryId,
}) async {
  if (!supportsApkTestPlatform &&
      pluginId == kLevelTestingModPluginId &&
      (entryId == kLevelTestingModScreenId ||
          entryId == kLevelTestingModOverflowId)) {
    await showLevelTestPackageUnavailableDialog(context);
    return false;
  }
  await Navigator.of(context).push<void>(
    MaterialPageRoute<void>(
      builder: (_) => _PluginScreenEntry(title: title, builder: builder),
    ),
  );
  return true;
}

class _PluginScreenEntry extends StatefulWidget {
  const _PluginScreenEntry({required this.title, required this.builder});

  final String title;
  final CPluginScreenBuilder builder;

  @override
  State<_PluginScreenEntry> createState() => _PluginScreenEntryState();
}

class _PluginScreenEntryState extends State<_PluginScreenEntry> {
  Animation<double>? _animation;
  late final Widget _content;
  bool _scheduled = false;
  bool _framePending = false;
  bool _ready = false;

  @override
  void initState() {
    super.initState();
    // Keep the plugin subtree stable when the loading wrapper rebuilds. Builder
    // still gives plugins a destination context and normal inherited updates.
    _content = Builder(builder: widget.builder);
  }

  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    if (_scheduled) return;
    _scheduled = true;
    _animation = ModalRoute.of(context)?.animation;
    _animation?.addStatusListener(_onAnimationStatus);
    if (_animation == null || _animation!.status == AnimationStatus.completed) {
      _afterLoadingFrame();
    }
  }

  void _onAnimationStatus(AnimationStatus status) {
    if (status != AnimationStatus.completed) return;
    _afterLoadingFrame();
  }

  void _afterLoadingFrame() {
    if (_ready || _framePending) return;
    _framePending = true;
    // Finish the entrance transition and paint its loading frame before the
    // following frame invokes plugin code. No timer or artificial delay.
    WidgetsBinding.instance.addPostFrameCallback((_) {
      _framePending = false;
      if (!mounted) return;
      final route = ModalRoute.of(context);
      if (route?.isActive == false ||
          (_animation != null &&
              _animation!.status != AnimationStatus.completed)) {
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
  Widget build(BuildContext context) {
    if (_ready) return _content;
    return Scaffold(
      appBar: AppBar(title: Text(widget.title)),
      body: const Center(child: CircularProgressIndicator()),
    );
  }
}
