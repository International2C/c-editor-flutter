import 'dart:convert';

import 'package:c_editor/bundled_plugins/level_test_cplugin/lib/src/level_test_localizations.dart';
import 'package:c_editor/bundled_plugins/level_test_cplugin/lib/src/registration.dart';
import 'package:c_editor/plugins/plugin_host_impl.dart';
import 'package:c_editor/plugins/plugin_screen_registry.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';

Map<String, String>? _arbAssets;

/// Call from setUpAll so widget tests never wait for asset I/O in fake async.
Future<void> loadLevelTestAssets() async {
  TestWidgetsFlutterBinding.ensureInitialized();
  if (_arbAssets != null) return;
  final assets = <String, String>{};
  for (final language in const ['en', 'ru', 'zh']) {
    final path = 'l10n/$language.arb';
    assets[path] = await rootBundle.loadString(
      'lib/bundled_plugins/level_test_cplugin/assets/$path',
    );
  }
  _arbAssets = Map<String, String>.unmodifiable(assets);
}

Map<String, String> _loadedAssets() =>
    _arbAssets ?? (throw StateError('Call loadLevelTestAssets in setUpAll'));

PluginHostImpl createLevelTestHost({
  PluginScreenRegistry? registry,
  Map<String, String> arbOverrides = const {},
}) {
  final assets = {..._loadedAssets(), ...arbOverrides};
  return PluginHostImpl(
    pluginId: kLevelTestingModPluginId,
    assets: MemoryCPluginAssets({
      for (final entry in assets.entries)
        entry.key: Uint8List.fromList(utf8.encode(entry.value)),
    }),
    registry: registry ?? PluginScreenRegistry(),
  );
}

LevelTestLocalizations levelTestL10n([String locale = 'en']) =>
    LevelTestLocalizations.fromArbAssets(locale, _loadedAssets());
