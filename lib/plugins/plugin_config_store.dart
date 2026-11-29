import 'dart:convert';

import 'package:shared_preferences/shared_preferences.dart';
import 'package:c_editor/plugins/plugin_config_store_io.dart'
    if (dart.library.html) 'package:c_editor/plugins/plugin_config_store_web.dart'
    as config_io;

/// UTF-8 JSON config files for plugins (`config.json` per plugin id).
///
/// Native (with a level library): `{library}/.plugin_config/{pluginId}/config.json`
/// Web / no library: SharedPreferences key `cplugin_config::{pluginId}`
///
/// Values may contain any Unicode (English, Russian, Chinese, …).
class PluginConfigStore {
  PluginConfigStore._();
  static final PluginConfigStore instance = PluginConfigStore._();

  static const _prefsPrefix = 'cplugin_config::';
  final Map<String, int> _generations = {};
  final Map<String, Future<void>> _pending = {};

  int generationFor(String pluginId) => _generations[_requireId(pluginId)] ?? 0;

  bool _isCurrent(String id, int? generation) =>
      generation == null || generation == (_generations[id] ?? 0);

  Future<T> _serialize<T>(String id, Future<T> Function() work) {
    final previous = _pending[id] ?? Future<void>.value();
    final result = previous.then((_) => work());
    final tail = result.then<void>(
      (_) {},
      onError: (Object _, StackTrace _) {},
    );
    _pending[id] = tail;
    tail.then((_) {
      if (identical(_pending[id], tail)) _pending.remove(id);
    });
    return result;
  }

  /// Reads the plugin config as a JSON object string (`{}` when missing).
  Future<String> readJson(String pluginId, {int? generation}) async {
    final id = _requireId(pluginId);
    return _serialize(id, () async {
      if (!_isCurrent(id, generation)) return '{}';
      final fromFile = await config_io.readConfigFile(id);
      final prefs = await SharedPreferences.getInstance();
      if (!_isCurrent(id, generation)) return '{}';
      return fromFile ?? prefs.getString('$_prefsPrefix$id') ?? '{}';
    });
  }

  /// Parses [readJson] into a map (empty object on missing/invalid).
  Future<Map<String, dynamic>> readMap(String pluginId) async {
    final raw = await readJson(pluginId);
    try {
      final decoded = jsonDecode(raw);
      if (decoded is Map<String, dynamic>) {
        return Map<String, dynamic>.from(decoded);
      }
      if (decoded is Map) {
        return decoded.map((k, v) => MapEntry(k.toString(), v));
      }
    } catch (_) {}
    return <String, dynamic>{};
  }

  /// Replaces the plugin config with a UTF-8 JSON object string.
  Future<void> writeJson(
    String pluginId,
    String json, {
    int? generation,
  }) async {
    final id = _requireId(pluginId);
    return _serialize(id, () async {
      if (!_isCurrent(id, generation)) return;
      final normalized = _normalizeObjectJson(json);
      final wroteFile = await config_io.writeConfigFile(id, normalized);
      final prefs = await SharedPreferences.getInstance();
      if (wroteFile) {
        await prefs.remove('$_prefsPrefix$id');
      } else if (!await prefs.setString('$_prefsPrefix$id', normalized)) {
        throw StateError('Failed to save plugin config for $id');
      }
    });
  }

  /// Writes a map as indented UTF-8 JSON.
  Future<void> writeMap(String pluginId, Map<String, dynamic> map) async {
    await writeJson(pluginId, const JsonEncoder.withIndent('  ').convert(map));
  }

  Future<void> clear(String pluginId, {int? generation}) async {
    final id = _requireId(pluginId);
    return _serialize(id, () async {
      if (!_isCurrent(id, generation)) return;
      await config_io.deleteConfigFile(id);
      final prefs = await SharedPreferences.getInstance();
      await prefs.remove('$_prefsPrefix$id');
    });
  }

  /// Revokes old hosts immediately and clears after any in-flight write ends.
  /// Reinstalling creates a host with the new generation; upgrades do not purge.
  Future<void> purge(String pluginId) {
    final id = _requireId(pluginId);
    _generations[id] = (_generations[id] ?? 0) + 1;
    return clear(id);
  }

  String _requireId(String pluginId) {
    final id = pluginId.trim();
    if (!RegExp(r'^[a-zA-Z0-9][a-zA-Z0-9._-]*$').hasMatch(id) ||
        id.contains('..')) {
      throw ArgumentError('Invalid pluginId: $pluginId');
    }
    return id;
  }

  String _normalizeObjectJson(String json) {
    final decoded = jsonDecode(json);
    if (decoded is! Map) {
      throw const FormatException('Plugin config must be a JSON object');
    }
    final map = decoded is Map<String, dynamic>
        ? decoded
        : decoded.map((k, v) => MapEntry(k.toString(), v));
    return const JsonEncoder.withIndent('  ').convert(map);
  }
}
