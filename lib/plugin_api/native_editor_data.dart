import 'dart:convert';

import 'package:crypto/crypto.dart';
import 'package:flutter/services.dart';
import 'package:flutter/widgets.dart';

import '../data/asset_loader.dart';
import '../data/repository/plant_repository.dart';
import '../data/repository/zombie_repository.dart';
import '../l10n/app_localizations.dart';

/// Raw game resources supplied by this installation of the editor.
///
/// This exports source data and editor category metadata, without interpreting
/// combat values or projecting data into a plugin-specific schema.
class PluginEditorDataService {
  PluginEditorDataService({
    Future<String> Function(String path)? loadResource,
    Future<List<String>> Function()? availableAssets,
  }) : _loadResource = loadResource ?? loadJsonString,
       _availableAssets = availableAssets ?? _editorAssets;

  final Future<String> Function(String path) _loadResource;
  final Future<List<String>> Function() _availableAssets;
  Future<String>? _pending;
  String? _cached;

  static const resourcePaths = <String, String>{
    'plants': 'assets/resources/Plants.json',
    'zombies': 'assets/resources/Zombies.json',
    'plantTypes': 'assets/reference/PlantTypes.json',
    'zombieTypes': 'assets/reference/ZombieTypes.json',
    'propertySheets': 'assets/reference/PropertySheets.json',
    'armorTypes': 'assets/reference/ArmorTypes.json',
    'resilienceConfig': 'assets/reference/ResilienceConfig.json',
    'projectileTypes': 'assets/reference/ProjectileTypes.json',
    'plantWorldAssignments': 'assets/resources/PlantWorldAssignments.json',
  };

  static Future<List<String>> _editorAssets() async =>
      (await AssetManifest.loadFromAssetBundle(rootBundle)).listAssets();

  /// Each editor installation's immutable asset bundle is decoded only once.
  /// Failed loads are not cached, so an interrupted load can be retried.
  Future<String> readJson() async {
    final cached = _cached;
    if (cached != null) return cached;
    final pending = _pending ??= _read();
    try {
      return await pending;
    } finally {
      if (identical(_pending, pending)) _pending = null;
    }
  }

  Future<String> _read() async {
    try {
      final resources = <String, dynamic>{};
      final items = await Future.wait(
        resourcePaths.entries.map((entry) async {
          final data = jsonDecode(await _loadResource(entry.value));
          _validate(entry.key, data);
          return MapEntry(entry.key, data);
        }),
      );
      resources.addEntries(items);
      resources['referenceIndexes'] = {
        for (final key in [
          'plantTypes',
          'zombieTypes',
          'propertySheets',
          'armorTypes',
          'resilienceConfig',
          'projectileTypes',
        ])
          key: _referenceIndex(resources[key]),
      };
      final names = <String, dynamic>{};
      for (final locale in ['zh', 'en', 'ru']) {
        try {
          final data = jsonDecode(
            await _loadResource('assets/l10n/resource_$locale.json'),
          );
          if (data is! Map) throw const FormatException();
          names[locale] = data;
        } catch (_) {
          if (locale == 'zh') rethrow;
          names[locale] = <String, dynamic>{};
        }
      }
      resources['names'] = names;
      final assets =
          (await _availableAssets())
              .where(
                (path) =>
                    path.startsWith('assets/images/plants/') ||
                    path.startsWith('assets/images/zombies/'),
              )
              .toList()
            ..sort();
      resources['availableAssets'] = assets;
      final labels = <String, AppLocalizations>{
        for (final locale in ['zh', 'en', 'ru'])
          locale: lookupAppLocalizations(Locale(locale)),
      };
      final plants = <Map<String, String>>[];
      final worlds = <String, dynamic>{};
      for (final tag in PlantTag.values) {
        if (tag == PlantTag.all) continue;
        final row = <String, String>{
          'id': tag.name,
          'group': tag.category.name,
          'icon': tag.iconAssetPath ?? '',
          for (final locale in labels.keys)
            locale: tag.localizedLabel(labels[locale]!),
        };
        plants.add(row);
        if (tag.category == PlantCategory.world) {
          final code = tag.name.substring(5).replaceAll('_', '').toLowerCase();
          worlds[code] = {
            for (final locale in labels.keys) locale: row[locale],
          };
        }
      }
      final zombies = <Map<String, String>>[];
      for (final tag in ZombieTag.values) {
        if (tag == ZombieTag.all) continue;
        zombies.add({
          'id': tag.name,
          'group': tag.category.name,
          'icon': tag.iconAssetPath ?? '',
          for (final locale in labels.keys)
            locale: tag.localizedLabel(labels[locale]!),
        });
      }
      resources['categories'] = {'plants': plants, 'zombies': zombies};
      resources['worldLabels'] = worlds;
      final encoded = jsonEncode(resources);
      final revision = sha256.convert(utf8.encode(encoded)).toString();
      final result =
          '{"status":"ok","format":"c-editor-data","version":1,'
          '"revision":"$revision","resources":$encoded}';
      _cached = result;
      return result;
    } on FormatException {
      return jsonEncode({'status': 'error', 'code': 'invalidData'});
    } catch (_) {
      return jsonEncode({'status': 'error', 'code': 'unavailable'});
    }
  }

  static void _validate(String key, dynamic data) {
    if (key == 'plants' || key == 'zombies') {
      if (data is! List) throw const FormatException();
    } else if (key == 'plantWorldAssignments') {
      if (data is! Map) throw const FormatException();
    } else if (data is! Map || data['objects'] is! List) {
      throw const FormatException();
    }
  }

  /// Positions within the untouched reference `objects` array. Building this
  /// generic alias lookup natively avoids repeatedly indexing large resources
  /// in an interpreted caller; values and object classes remain in the source.
  static Map<String, int> _referenceIndex(dynamic root) {
    final index = <String, int>{};
    final objects = (root as Map)['objects'] as List;
    for (var position = 0; position < objects.length; position++) {
      final record = objects[position];
      if (record is! Map) continue;
      final aliases = <String>[];
      final rawAliases = record['aliases'];
      if (rawAliases is List) {
        for (final alias in rawAliases) {
          if (alias is String && alias.isNotEmpty) aliases.add(alias);
        }
      }
      final data = record['objdata'];
      final typeName = data is Map ? data['TypeName'] : null;
      if (typeName is String && typeName.isNotEmpty) aliases.add(typeName);
      for (final alias in aliases) {
        index.putIfAbsent(alias, () => position);
        index.putIfAbsent(alias.toLowerCase(), () => position);
      }
    }
    return index;
  }
}

final _editorData = PluginEditorDataService();

@visibleForTesting
PluginEditorDataService? pluginEditorDataServiceOverride;

/// A JSON envelope containing the current editor's game data and categories.
/// Ordinary load failures resolve to an error envelope, including in EVC.
Future<String> pluginReadEditorDataJson() =>
    (pluginEditorDataServiceOverride ?? _editorData).readJson();
