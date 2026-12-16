import 'dart:async';

import 'package:c_editor/data/interface_menu_config.dart';
import 'package:shared_preferences/shared_preferences.dart';

const pluginAutosaveTargetsPreferenceKey = 'plugin_autosave_targets_v1';
final _pluginPreferencePurges = StreamController<String>.broadcast(sync: true);

Stream<String> get pluginPreferencePurges => _pluginPreferencePurges.stream;

void notifyPluginPreferencesCleared(String pluginId) =>
    _pluginPreferencePurges.add(pluginId);

Set<String> withoutPluginAutosaveTargets(
  Iterable<String> saved,
  String pluginId,
) => saved.where((key) => !key.startsWith('$pluginId::')).toSet();

List<InterfaceMenuActionPreference> withoutPluginMenuActions(
  Iterable<InterfaceMenuActionPreference> saved,
  String pluginId,
) => saved
    .where((action) => !action.id.startsWith('plugin::$pluginId::'))
    .toList();

/// Removes only this plugin's host preferences, retaining other contributions.
Future<void> clearPluginHostPreferences(
  SharedPreferences prefs,
  String pluginId,
) async {
  final autosave = withoutPluginAutosaveTargets(
    prefs.getStringList(pluginAutosaveTargetsPreferenceKey) ?? const [],
    pluginId,
  );
  await prefs.setStringList(
    pluginAutosaveTargetsPreferenceKey,
    autosave.toList()..sort(),
  );
  for (final surface in InterfaceMenuSurface.values) {
    final key = interfaceMenuPreferenceKey(surface);
    final saved = prefs.getStringList(key);
    if (saved == null) continue;
    await prefs.setStringList(
      key,
      saved.where((value) => !value.startsWith('plugin::$pluginId::')).toList(),
    );
  }
}
