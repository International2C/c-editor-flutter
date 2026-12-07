import 'dart:convert';

import 'package:c_editor/data/asset_loader.dart';
import 'package:c_editor/data/pvz_models.dart';
import 'package:c_editor/data/rtid_parser.dart';
import 'package:c_editor/l10n/resource_names.dart';
import 'package:flutter/widgets.dart';

class ZombieArmorOption {
  const ZombieArmorOption({
    required this.alias,
    required this.object,
    required this.isLocal,
  });

  final String alias;
  final PvzObject object;
  final bool isLocal;

  Map get data => object.objData as Map;
  String get source => isLocal ? 'CurrentLevel' : 'ArmorTypes';
  String get rtid => RtidParser.build(alias, source);

  static Future<List<ZombieArmorOption>> loadGameOptions(
    AssetBundle bundle,
  ) async {
    final sources = await Future.wait([
      bundle.loadString('assets/reference/ArmorTypes.json'),
      bundle.loadString('assets/reference/ZombieTypes.json'),
      bundle.loadString('assets/reference/PropertySheets.json'),
      loadJsonString('assets/resources/Zombies.json', bundle: bundle),
    ]);
    List<PvzObject> objects(String source) => PvzLevelFile.fromJson(
      jsonDecode(source) as Map<String, dynamic>,
    ).objects;
    final armorObjects = objects(sources[0]);
    final options = _options(armorObjects, isLocal: false);
    final types = _indexAliases(objects(sources[1]), includeTypeName: true);
    final properties = _indexAliases(objects(sources[2]));
    final zombies = (jsonDecode(sources[3]) as List).whereType<Map>().toList();
    final owners = <PvzObject, int>{};
    final armorByAlias = <String, ZombieArmorOption>{};
    for (final option in options) {
      armorByAlias.putIfAbsent(option.alias, () => option);
    }
    final rigLayers = <String, Set<String>>{};
    for (final object in armorObjects) {
      final toggles = object.objData is Map
          ? (object.objData as Map)['ToggleLayers']
          : null;
      if (toggles is! Map) continue;
      for (final entry in toggles.entries) {
        if (entry.key is String && entry.value is List) {
          (rigLayers[entry.key as String] ??= {}).addAll(
            (entry.value as List).whereType<String>(),
          );
        }
      }
    }

    for (var index = 0; index < zombies.length; index++) {
      final type = types[zombies[index]['id']];
      final typeData = type?.objData;
      if (typeData is! Map) continue;
      final rawProps = typeData['Properties'];
      final props = rawProps is String
          ? properties[RtidParser.parse(rawProps)?.alias ?? rawProps]?.objData
          : null;
      if (props is! Map) continue;
      final references = props['ZombieArmorProps'];
      if (references is List) {
        for (final reference in references.whereType<String>()) {
          final info = RtidParser.parse(reference);
          if (info?.source != 'ArmorTypes') continue;
          final armor = armorByAlias[info!.alias];
          if (armor != null) owners.putIfAbsent(armor.object, () => index);
        }
      }
      final helmet = _legacyHelmet(
        options,
        props['Helm'],
        typeData,
        rigLayers[typeData['AnimRigClass']],
      );
      if (helmet != null) owners.putIfAbsent(helmet.object, () => index);
    }

    // Some armor is created by the zombie's native class rather than a JSON
    // attachment. Its existing representative icon identifies the wearer.
    for (final option in options) {
      if (owners.containsKey(option.object)) continue;
      final icon = option.icon;
      if (icon == null) continue;
      final representative = icon.replaceFirst(RegExp(r'_almanac$'), '');
      final index = zombies.indexWhere((zombie) {
        final id = zombie['id'];
        final image = zombie['icon'];
        return id == icon ||
            image == 'zombie_$icon.webp' ||
            (representative != icon &&
                id is String &&
                id.startsWith('${representative}_'));
      });
      if (index >= 0) owners[option.object] = index;
    }
    final originalOrder = {
      for (var index = 0; index < options.length; index++)
        options[index]: index,
    };
    options.sort((a, b) {
      final order = (owners[a.object] ?? zombies.length).compareTo(
        owners[b.object] ?? zombies.length,
      );
      return order != 0
          ? order
          : originalOrder[a]!.compareTo(originalOrder[b]!);
    });
    return options;
  }

  static Map<String, PvzObject> _indexAliases(
    List<PvzObject> objects, {
    bool includeTypeName = false,
  }) {
    final result = <String, PvzObject>{};
    for (final object in objects) {
      for (final alias in object.aliases ?? const <String>[]) {
        result.putIfAbsent(alias, () => object);
      }
      final data = object.objData;
      if (includeTypeName && data is Map && data['TypeName'] is String) {
        result.putIfAbsent(data['TypeName'] as String, () => object);
      }
    }
    return result;
  }

  static ZombieArmorOption? _legacyHelmet(
    List<ZombieArmorOption> options,
    Object? rawHelmet,
    Map typeData,
    Set<String>? rigLayers,
  ) {
    if (rawHelmet is! String || rawHelmet.isEmpty) return null;
    final helmet = rawHelmet.toLowerCase();
    final context = [
      typeData['TypeName'],
      typeData['AnimRigClass'],
    ].whereType<String>().map((value) => value.toLowerCase()).join(' ');
    ZombieArmorOption? best;
    var bestScore = -1;
    for (final option in options) {
      final type = option.data['ArmorType'];
      if (type is! String) continue;
      final normalized = type.toLowerCase();
      if (normalized != helmet && normalized != 'complex$helmet') continue;
      // A named variant (for example ZCorpConeDefault) belongs to the rig or
      // type with the same prefix, not every zombie that wears a cone.
      final suffix = '${type}Default';
      final prefix = option.alias.endsWith(suffix)
          ? option.alias.substring(0, option.alias.length - suffix.length)
          : '';
      final variant =
          prefix.isNotEmpty && context.contains(prefix.toLowerCase());
      final layers = option.data['ArmorLayers'];
      final matchingLayers = layers is List && rigLayers != null
          ? layers.whereType<String>().where(rigLayers.contains).length
          : 0;
      final canonical = option.alias.toLowerCase() == '${helmet}default';
      final score =
          (variant ? 10000 : 0) + matchingLayers * 100 + (canonical ? 1 : 0);
      if (score > bestScore) {
        best = option;
        bestScore = score;
      }
    }
    return best;
  }

  static List<ZombieArmorOption> levelOptions(PvzLevelFile level) =>
      _options(level.objects, isLocal: true);

  static List<ZombieArmorOption> _options(
    List<PvzObject> objects, {
    required bool isLocal,
  }) => [
    for (final object in objects)
      if (_isArmor(object))
        for (final alias in object.aliases ?? const <String>[])
          if (alias.isNotEmpty &&
              (isLocal || alias != 'ArmorPropertySheetTemplate'))
            ZombieArmorOption(alias: alias, object: object, isLocal: isLocal),
  ];

  static bool _isArmor(PvzObject object) {
    final data = object.objData;
    return data is Map &&
        ((data['ArmorType'] is String &&
                (data.containsKey('BaseHealth') ||
                    data.containsKey('ArmorFlags') ||
                    data.containsKey('ArmorLayers'))) ||
            object.objClass.endsWith('ArmorPropertySheet') ||
            object.objClass == 'CoalCartDefaultPropertySheet' ||
            object.objClass == 'ZombieEnergyShieldArmorProps');
  }

  static ZombieArmorOption? resolve(
    Object? reference,
    List<ZombieArmorOption> options,
  ) {
    if (reference is! String) return null;
    final info = RtidParser.parse(reference);
    if (info == null) return null;
    final source = info.source == '.' ? 'CurrentLevel' : info.source;
    for (final option in options) {
      if (option.alias == info.alias && option.source == source) {
        return option;
      }
    }
    return null;
  }

  String displayName(BuildContext context) {
    final key = localizationKey;
    return key == null
        ? alias
        : ResourceNames.lookupOrFallback(context, key, alias);
  }

  String? get localizationKey {
    final type = data['ArmorType'];
    if (type is! String) return null;
    if (_isRomanHelmet) return 'armor_RomanHelmet';

    final templateAlias = isLocal ? alias.replaceFirst(_copySuffix, '') : alias;
    for (final MapEntry(key: originalAlias, value: expectedType)
        in _namedVariants.entries) {
      if (type == expectedType &&
          (templateAlias == originalAlias ||
              (isLocal && templateAlias.endsWith('_$originalAlias')))) {
        return 'armor_$originalAlias';
      }
    }
    return 'armor_$type';
  }

  /// Names per sticker image, using the same icons and labels as the picker.
  static Map<String, List<String>> stickerNameKeys(
    List<ZombieArmorOption> gameOptions,
  ) {
    final keysByIcon = <String, Set<String>>{};
    final gameTypes = <Object?>{};
    for (final option in gameOptions) {
      gameTypes.add(option.data['ArmorType']);
      final icon = option.icon;
      final key = option.localizationKey;
      if (icon != null && key != null) {
        (keysByIcon[icon] ??= {}).add(key);
      }
    }
    for (final MapEntry(key: type, value: icon) in _iconsByType.entries) {
      if (!gameTypes.contains(type)) {
        (keysByIcon[icon] ??= {}).add('armor_$type');
      }
    }
    return {
      for (final MapEntry(key: icon, value: keys) in keysByIcon.entries)
        icon: keys.toList(),
      ..._stickerOnlyNameKeys,
    };
  }

  static final _copySuffix = RegExp(r'(?:_\d+)+$');

  static const _namedVariants = {
    'CamelSignBlankDefault': 'CamelSign',
    'CamelSignHeadDefault': 'CamelSign',
    'CamelSignMiddleDefault': 'CamelSign',
    'CamelSignTailDefault': 'CamelSign',
    'GargantuarClockworkWhiteDefault': 'GargantuarClockwork',
    'VeteranNewspaperDefault': 'Newspaper',
    'ExplosionProofArmor': 'Newspaper',
    'NewspaperMemoDefault': 'Newspaper',
    'ZCorpConeDefault': 'Cone',
    'ZCorpBucketDefault': 'Bucket',
  };

  bool get _isRomanHelmet =>
      data['ArmorType'] == 'Crown' &&
      data['ArmorLayers'] is List &&
      (data['ArmorLayers'] as List).contains('zombie_roman_helmet_norm');

  String? get icon {
    final type = data['ArmorType'];
    if (type == 'Newspaper' && localizationKey == 'armor_ExplosionProofArmor') {
      return 'explosion_proof';
    }
    if (_isRomanHelmet) return 'roman_armor3';
    return _iconsByType[type];
  }

  static const _iconsByType = {
    'Cone': 'tutorial_armor1',
    'BasicCone': 'tutorial_armor1',
    'Bucket': 'tutorial_armor2',
    'BasicBucket': 'tutorial_armor2',
    'Brick': 'tutorial_armor4',
    'ComplexBrick': 'tutorial_armor4',
    'CowboyHat': 'cowboy',
    'Sarcophagus': 'pharaoh',
    'CamelSign': 'camel_almanac',
    'Poncho': 'poncho',
    'PonchoPlate': 'poncho_plate',
    'Crown': 'dark_armor3',
    'Iceblock': 'iceage_armor3',
    'ShoulderArmor': 'dark_armor3',
    'Skull': 'dino_armor3',
    'Ballon': 'modern_balloon',
    'Balloon': 'modern_balloon',
    'Surfboard': 'beach_surfer',
    'SurfboardSurfing': 'beach_surfer',
    'Shovel': 'lostcity_excavator',
    'ScreenDoor': 'ScreenDoor',
    'Ladder': 'ladder',
    'Shell': 'beach_shell',
    'Sled': 'sled_armor',
    'Gliding': 'renai_gliding',
    'GiftBox': 'giftbox',
    'Eggshell': 'dino_eggshell',
    'GargantuarClockwork': 'nutcracker_gargantuar',
    'Newspaper': 'modern_newspaper',
    'BunnyEars': 'spring',
    'QinJingkeMap': 'qin_jingke',
    'QinJingkeDagger': 'QinJingkeDagger',
    'CoalCart': 'steam_coal_miner',
    'CoalTruck': 'steam_coal_miner',
    'RomanGargantuarHelm': 'roman_gargantuar',
    'RomanShieldMain': 'roman_shield_almanac',
    'RomanShieldTop': 'roman_shield_top',
    'Laptop': 'zcorp_helpdesk',
    'NutCrackerBody': 'nutcracker',
    'NutCrackerArm': 'NutCrackerArm',
    'NutCrackerWindUpKey': 'NutCrackerWindUpKey',
    'Pogo': 'pogo',
    'CosmicEnergyShield': 'moon_ship5000',
    'Meteorite': 'moon_armor3',
    'Stick': 'treasureyeti',
  };

  static const _stickerOnlyNameKeys = {
    'fairy_tale_armed_gargantuar': ['armor_FairyTaleArmedGargantuarArmor'],
    'gladiator_zombie': ['armor_GladiatorShield'],
    'Goalkeeper_Zombie': ['armor_GoalkeeperGlove'],
    'kongfu_basic_armor3': ['armor_KongfuMarshalHelmet'],
  };
}
