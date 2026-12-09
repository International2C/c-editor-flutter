import 'package:c_editor/bundled_plugins/level_test_cplugin/lib/src/registration.dart'
    show kLevelTestingModPluginId;
import 'package:c_editor/data/interface_menu_config.dart';
import 'package:c_editor/plugin_api/c_plugin_host.dart';
import 'package:c_editor/plugins/plugin_manager.dart';
import 'package:c_editor/plugins/plugin_screen_registry.dart';

String workspacePluginActionId(PluginUiElement element) {
  // Preserve the bundled action's established saved placements.
  if (element.pluginId == kLevelTestingModPluginId &&
      element.id == 'level_testing_mod_overflow') {
    return InterfaceMenuActionIds.levelTestingMod;
  }
  return 'plugin::${element.key}';
}

PluginScreenRegistry? _activeRegistry() =>
    PluginManager.isInitialized ? PluginManager.instance.screenRegistry : null;

PluginUiElement? workspacePluginMenuElement(
  String actionId, {
  PluginScreenRegistry? registry,
}) {
  final activeRegistry = registry ?? _activeRegistry();
  if (activeRegistry == null) return null;
  for (final element in activeRegistry.elementsForSlot(
    CPluginUiSlots.levelListOverflow,
  )) {
    if (workspacePluginActionId(element) == actionId) return element;
  }
  return null;
}

/// Appends new contributions while preserving positions of disabled entries.
List<InterfaceMenuActionPreference> workspacePluginMenuActions(
  List<InterfaceMenuActionPreference> saved, {
  PluginScreenRegistry? registry,
}) {
  final actions = [...saved];
  final seen = saved.map((action) => action.id).toSet();
  final activeRegistry = registry ?? _activeRegistry();
  if (activeRegistry == null) return actions;
  for (final element in activeRegistry.elementsForSlot(
    CPluginUiSlots.levelListOverflow,
  )) {
    final id = workspacePluginActionId(element);
    if (seen.add(id)) {
      actions.add(
        InterfaceMenuActionPreference(
          id: id,
          placement: InterfaceMenuPlacement.overflow,
        ),
      );
    }
  }
  return actions;
}
