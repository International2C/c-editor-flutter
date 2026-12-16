import 'package:flutter/foundation.dart';
import 'package:shared_preferences/shared_preferences.dart';

/// Preferences-only character favorites, shared by native and plugin views.
/// Loading this store never initializes the character catalogue.
class CharacterFavorites {
  CharacterFavorites(this.preferenceKey);

  final String preferenceKey;
  final List<String> ids = [];
  final ValueNotifier<int> revision = ValueNotifier(0);
  SharedPreferences? _preferences;
  Future<void>? _loading;
  Future<void> _writes = Future<void>.value();

  Future<void> load() async {
    final pending = _loading;
    if (pending != null) return pending;
    final operation = _read();
    _loading = operation;
    try {
      await operation;
    } finally {
      if (identical(_loading, operation)) _loading = null;
    }
  }

  Future<void> _read() async {
    final preferences = await SharedPreferences.getInstance();
    if (identical(preferences, _preferences)) return;
    final stored =
        (preferences.getStringList(preferenceKey) ?? const <String>[])
            .toSet()
            .toList();
    _preferences = preferences;
    if (!listEquals(ids, stored)) {
      ids
        ..clear()
        ..addAll(stored);
      revision.value++;
    }
  }

  /// Serialize writes so overlapping views cannot overwrite each other's IDs.
  Future<void> toggle(String id) {
    final operation = _writes.then((_) async {
      await load();
      final updated = List<String>.of(ids);
      if (updated.contains(id)) {
        updated.remove(id);
      } else {
        updated.add(id);
      }
      if (!await _preferences!.setStringList(preferenceKey, updated)) {
        throw StateError('Character favorites could not be saved');
      }
      ids
        ..clear()
        ..addAll(updated);
      revision.value++;
    });
    // A failed write is reported to its caller without blocking later writes.
    _writes = operation.then<void>(
      (_) {},
      onError: (Object _, StackTrace _) {},
    );
    return operation;
  }
}
