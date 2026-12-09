import 'dart:convert';

import 'package:flutter/services.dart';
import 'package:c_editor/data/pvz_models.dart';

/// Original arena configuration, copied into a level before customization.
abstract final class GladiatorRowConfigRepository {
  static final Map<String, Map<String, dynamic>> _configs = {};
  static Future<void>? _loading;

  static Future<void> init() => _loading ??= _load();

  static Future<void> _load() async {
    final root =
        jsonDecode(
              await rootBundle.loadString(
                'assets/reference/PropertySheets.json',
              ),
            )
            as Map<String, dynamic>;
    for (final raw in root['objects'] as List? ?? const []) {
      final object = PvzObject.fromJson(Map<String, dynamic>.from(raw as Map));
      if (object.objClass != 'GladiatorRowModuleProperties' ||
          object.objData is! Map) {
        continue;
      }
      for (final alias in object.aliases ?? const <String>[]) {
        _configs[alias] = Map<String, dynamic>.from(object.objData as Map);
      }
    }
  }

  static Map<String, dynamic>? config(String alias) {
    final value = _configs[alias];
    return value == null
        ? null
        : jsonDecode(jsonEncode(value)) as Map<String, dynamic>;
  }
}
