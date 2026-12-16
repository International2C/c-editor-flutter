import 'dart:convert';
import 'package:flutter/foundation.dart';
import 'package:flutter/services.dart';
import '../pvz_models.dart';
import '../rtid_parser.dart';

class ZombiePropertiesRepository {
  ZombiePropertiesRepository._();
  static final ZombiePropertiesRepository instance =
      ZombiePropertiesRepository._();

  final Map<String, ZombieStats> _statsCache = {};
  final Map<String, String> _aliasToTypeCache = {};
  final Map<String, String> _aliasToZombieClassCache = {};
  final Map<String, PvzObject> _originalTypeJson = {};
  final Map<String, PvzObject> _originalPropsJson = {};
  final Map<String, PvzObject> _propertySheetsByAlias = {};
  final Map<String, List<String>> _resourceGroupsByZombie = {};
  final Set<String> _allResourceGroups = {};
  bool _isInitialized = false;

  static Future<void> init() async {
    if (instance._isInitialized) return;
    try {
      final propertySheets = await _loadReferenceFile(
        'assets/reference/PropertySheets.json',
      );
      final propsFileMap = _byFirstAlias(propertySheets);
      for (final sheet in propertySheets) {
        for (final alias in sheet.aliases ?? const <String>[]) {
          instance._propertySheetsByAlias.putIfAbsent(alias, () => sheet);
        }
      }
      final typeObjects = await _loadReferenceFile(
        'assets/reference/ZombieTypes.json',
      );
      // Keep resource evidence from every entry, including repeated aliases
      // that the template lookup intentionally resolves to the first source.
      for (final object in typeObjects) {
        instance._indexResourceGroups(object);
      }
      final typesFileMap = _byFirstAlias(typeObjects);

      for (final entry in typesFileMap.entries) {
        final alias = entry.key;
        final obj = entry.value;
        try {
          if (obj.objData is! Map<String, dynamic>) continue;
          final typeData = ZombieTypeData.fromJson(
            obj.objData as Map<String, dynamic>,
          );
          final typeName = typeData.typeName;
          if (typeName.isEmpty) continue;
          final zombieClass =
              (obj.objData as Map<String, dynamic>)['ZombieClass']
                  ?.toString()
                  .trim() ??
              '';
          if (zombieClass.isNotEmpty) {
            for (final candidate in <String>{
              alias,
              typeName,
              ...?obj.aliases,
            }) {
              final normalized = candidate.trim();
              if (normalized.isNotEmpty) {
                instance._aliasToZombieClassCache.putIfAbsent(
                  normalized,
                  () => zombieClass,
                );
              }
            }
          }
          if (instance._aliasToTypeCache.containsKey(alias) ||
              instance._aliasToTypeCache.containsKey(typeName)) {
            continue;
          }

          instance._aliasToTypeCache[alias] = typeName;
          instance._aliasToTypeCache[typeName] = typeName;
          instance._originalTypeJson[typeName] = obj;

          final propsAlias = RtidParser.parse(typeData.properties)?.alias ?? '';
          final propsObj = propsFileMap[propsAlias];
          if (propsObj != null && propsObj.objData is Map<String, dynamic>) {
            instance._originalPropsJson[typeName] = propsObj;
            instance._statsCache[typeName] = ZombieStats.fromPropertySheet(
              typeName,
              propsObj.objData as Map<String, dynamic>,
            );
          }
        } catch (_) {}
      }
      instance._isInitialized = true;
    } catch (_) {}
  }

  static Future<List<PvzObject>> _loadReferenceFile(String path) async {
    try {
      final jsonStr = await rootBundle.loadString(path);
      final Map<String, dynamic> root =
          jsonDecode(jsonStr) as Map<String, dynamic>;
      return (root['objects'] as List<dynamic>? ?? [])
          .map((e) => PvzObject.fromJson(e as Map<String, dynamic>))
          .toList();
    } catch (_) {
      return [];
    }
  }

  static Map<String, PvzObject> _byFirstAlias(List<PvzObject> objects) {
    final result = <String, PvzObject>{};
    for (final object in objects) {
      final alias = object.aliases?.isNotEmpty == true
          ? object.aliases!.first
          : 'unknown';
      result.putIfAbsent(alias, () => object);
    }
    return result;
  }

  void _indexResourceGroups(PvzObject object) {
    final data = object.objData;
    if (object.objClass != 'ZombieType' || data is! Map) return;
    final groups = <String>{};
    final raw = data['ResourceGroups'];
    if (raw is List) {
      for (final group in raw.whereType<String>()) {
        final normalized = group.trim();
        if (normalized.isNotEmpty) groups.add(normalized);
      }
    }
    _allResourceGroups.addAll(groups);
    final orderedGroups = List<String>.unmodifiable(groups);
    for (final name in <String>[
      ...?object.aliases,
      if (data['TypeName'] is String) data['TypeName'] as String,
    ]) {
      final normalized = name.trim();
      if (normalized.isNotEmpty) {
        _resourceGroupsByZombie.putIfAbsent(normalized, () => orderedGroups);
      }
    }
  }

  /// Exact resource groups declared by a bundled ZombieType, in source order.
  /// Accepts any declared alias, TypeName, or a ZombieTypes RTID.
  static List<String> resourceGroupsForZombie(String aliasOrTypeName) {
    final normalized =
        (RtidParser.parse(aliasOrTypeName)?.alias ?? aliasOrTypeName).trim();
    return instance._resourceGroupsByZombie[normalized] ?? const [];
  }

  /// Resource groups from every bundled ZombieType, including repeated aliases.
  static Set<String> get allResourceGroups =>
      Set<String>.unmodifiable(instance._allResourceGroups);

  @visibleForTesting
  static void resetForTest() {
    instance._isInitialized = false;
    instance._statsCache.clear();
    instance._aliasToTypeCache.clear();
    instance._aliasToZombieClassCache.clear();
    instance._originalTypeJson.clear();
    instance._originalPropsJson.clear();
    instance._propertySheetsByAlias.clear();
    instance._resourceGroupsByZombie.clear();
    instance._allResourceGroups.clear();
  }

  static String getTypeNameByAlias(String alias) {
    return instance._aliasToTypeCache[alias] ?? alias;
  }

  /// Returns the exact ZombieClass declared by the matching ZombieType.
  ///
  /// The mapping comes from the same bundled ZombieTypes reference already
  /// used for zombie templates and follows that repository's source priority.
  static String? getZombieClassByAlias(String alias) {
    final normalized = alias.trim();
    if (normalized.isEmpty) return null;
    return instance._aliasToZombieClassCache[normalized] ??
        instance._aliasToZombieClassCache[getTypeNameByAlias(normalized)];
  }

  static ZombieStats getStats(String typeName) {
    return instance._statsCache[typeName] ??
        ZombieStats(
          id: typeName,
          hp: 0.0,
          cost: 0,
          weight: 0,
          speed: 0.0,
          eatDPS: 0.0,
          sizeType: 'unknown',
        );
  }

  static bool isValidAlias(String alias) {
    return instance._aliasToTypeCache.containsKey(alias);
  }

  static bool hasResolvedPropertySheet(String aliasOrTypeName) {
    final rtidAlias = RtidParser.parse(aliasOrTypeName)?.alias;
    final typeName = getTypeNameByAlias(rtidAlias ?? aliasOrTypeName);
    return instance._originalPropsJson.containsKey(typeName);
  }

  /// True when the bundled reference resolves an effective WavePointCost for
  /// this zombie. An omitted field uses the runtime default of 100. Weight is
  /// intentionally not checked here: Weight = 0 is valid data, although the
  /// legacy Wave Generator will not randomly select that pool entry.
  static bool canSpawnFromPoints(String aliasOrTypeName) {
    final rtidAlias = RtidParser.parse(aliasOrTypeName)?.alias;
    final typeName = getTypeNameByAlias(rtidAlias ?? aliasOrTypeName);
    final stats = getStats(typeName);
    return stats.cost >= 1;
  }

  static Map<String, PvzObject>? getTemplateJson(String typeName) {
    final t = instance._originalTypeJson[typeName];
    final p = instance._originalPropsJson[typeName];
    if (t == null || p == null) return null;
    return {'type': t, 'props': p};
  }

  static PvzObject? getOriginalTypeObject(String typeName) {
    return instance._originalTypeJson[typeName];
  }

  static PvzObject? getOriginalPropertyObject(String typeName) {
    return instance._originalPropsJson[typeName];
  }

  static PvzObject? getPropertySheetByAlias(String alias) =>
      instance._propertySheetsByAlias[alias];

  static Map<String, dynamic>? cloneOriginalTypeData(String typeName) {
    final data = instance._originalTypeJson[typeName]?.objData;
    if (data is! Map) return null;
    return _cloneMap(data);
  }

  static Map<String, dynamic>? cloneOriginalPropertyData(String typeName) {
    final data = instance._originalPropsJson[typeName]?.objData;
    if (data is! Map) return null;
    return _cloneMap(data);
  }

  static Map<String, dynamic> _cloneMap(Map data) {
    return Map<String, dynamic>.from(
      jsonDecode(jsonEncode(data)) as Map<String, dynamic>,
    );
  }

  /// Whether the base zombie's default property sheet defines a [Resilience]
  /// shield (distinct from [ZombieTypeData.resistences]).
  static bool supportsResilienceShield(String typeName) {
    final props = instance._originalPropsJson[typeName];
    if (props?.objData is! Map<String, dynamic>) return false;
    return (props!.objData as Map<String, dynamic>).containsKey('Resilience');
  }

  static bool get isInitialized => instance._isInitialized;
}
