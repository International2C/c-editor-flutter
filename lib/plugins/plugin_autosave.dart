import 'package:c_editor/plugins/plugin_manager.dart';
import 'package:c_editor/plugins/plugin_screen_registry.dart';

/// Only active registrations appear in UI. Saved preferences stay independent.
List<PluginAutosaveTarget> activePluginAutosaveTargets({
  PluginScreenRegistry? registry,
}) =>
    registry?.autosaveTargets ??
    (PluginManager.isInitialized
        ? PluginManager.instance.screenRegistry.autosaveTargets
        : const []);
