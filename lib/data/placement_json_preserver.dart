import 'dart:convert';

/// Retains unmodeled level fields while placement editors copy or move items.
class PlacementJsonPreserver<T extends Object> {
  PlacementJsonPreserver({
    required Map<String, dynamic> moduleJson,
    required Iterable<T> items,
    required this.fieldName,
    required Set<String> itemFields,
    Set<String> moduleFields = const {},
  }) : _moduleExtras = _clone(moduleJson)
         ..removeWhere(
           (key, _) => key == fieldName || moduleFields.contains(key),
         ) {
    final rawItems = moduleJson[fieldName];
    if (rawItems is! List) return;
    final objects = items.toList();
    for (var i = 0; i < objects.length && i < rawItems.length; i++) {
      final raw = rawItems[i];
      if (raw is! Map) continue;
      _itemExtras[objects[i]] = _clone(
        Map<String, dynamic>.from(raw),
      )..removeWhere((key, value) => itemFields.contains(key) && value is! Map);
    }
  }

  final String fieldName;
  final Map<String, dynamic> _moduleExtras;
  final Map<T, Map<String, dynamic>> _itemExtras = Map.identity();

  static Map<String, dynamic> _clone(Map<String, dynamic> value) =>
      jsonDecode(jsonEncode(value)) as Map<String, dynamic>;

  void copyExtras(T source, T copy) {
    _itemExtras[copy] = _clone(_itemExtras[source] ?? {});
  }

  /// Recursively merges coordinate objects while replacing arrays as a whole.
  static Map<String, dynamic> _merge(Map original, Map changed) {
    final out = _clone(Map<String, dynamic>.from(original));
    for (final entry in changed.entries) {
      final previous = out[entry.key];
      out[entry.key as String] = previous is Map && entry.value is Map
          ? _merge(previous, entry.value as Map)
          : entry.value;
    }
    return out;
  }

  Map<String, dynamic> encodeItem(T item, Map<String, dynamic> itemJson) =>
      _merge(_itemExtras[item] ?? {}, itemJson);

  Map<String, dynamic> encode({
    required Map<String, dynamic> moduleJson,
    required Iterable<T> items,
    required Map<String, dynamic> Function(T item) itemJson,
  }) => {
    ..._moduleExtras,
    ...moduleJson,
    fieldName: [for (final item in items) encodeItem(item, itemJson(item))],
  };
}
