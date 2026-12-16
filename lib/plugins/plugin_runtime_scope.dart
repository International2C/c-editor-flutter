import 'package:c_editor/plugins/plugin_config_store.dart';
import 'package:c_editor/plugins/plugin_screen_registry.dart';
import 'package:dart_eval/dart_eval.dart';

final _owners = Expando<_PluginRuntimeScope>('plugin runtime owner');

class _PluginRuntimeScope {
  _PluginRuntimeScope(this.id, this.generation, this.registry)
    : epoch = registry?.mediaEpochForPlugin(id);
  final String id;
  final int generation;
  final PluginScreenRegistry? registry;
  final String? epoch;
}

void bindPluginRuntimeScope(
  Runtime runtime,
  String pluginId, [
  PluginScreenRegistry? registry,
]) {
  _owners[runtime] = _PluginRuntimeScope(
    pluginId,
    PluginConfigStore.instance.generationFor(pluginId),
    registry,
  );
}

/// Pending native callbacks must not reenter a runtime revoked by uninstall.
/// Unbound runtimes are useful for standalone compiler/tests and remain valid.
bool isPluginRuntimeScopeCurrent(Runtime runtime) {
  final owner = _owners[runtime];
  return owner == null ||
      (owner.generation == PluginConfigStore.instance.generationFor(owner.id) &&
          (owner.registry == null ||
              owner.registry!.mediaEpochForPlugin(owner.id) == owner.epoch));
}

/// Native chooser state must not leak between plugins or uninstall/reinstall.
String scopedPluginSelectionMemoryKey(Runtime runtime, String key) {
  final owner = _owners[runtime];
  return owner == null ? key : '${owner.id}::${owner.generation}::$key';
}
