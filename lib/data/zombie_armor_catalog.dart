import 'dart:convert';

import 'package:c_editor/data/asset_loader.dart';
import 'package:c_editor/data/pvz_models.dart';
import 'package:c_editor/data/rtid_parser.dart';
import 'package:c_editor/l10n/resource_names.dart';
import 'package:flutter/widgets.dart';

typedef ZombieArmorStickerCatalog = ({
  List<ZombieArmorOption> gameOptions,
  Map<String, List<String>> stickerNameKeys,
});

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
  ) async => (await loadStickerCatalog(bundle)).gameOptions;

  static Future<ZombieArmorStickerCatalog> loadStickerCatalog(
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
    final zombieOrder = <String, int>{};
    final owners = <PvzObject, int>{};
    final firstStickerWearers = <String, int>{};
    void recordStickerWearer(String? icon, int index) {
      if (icon != null) firstStickerWearers.putIfAbsent(icon, () => index);
    }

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
      final id = zombies[index]['id'];
      if (id is! String) continue;
      zombieOrder.putIfAbsent(id, () => index);
      for (final icon in nativeArmorIconsForWearer(id)) {
        recordStickerWearer(icon, index);
      }
      final type = types[id];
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
          if (armor == null) continue;
          owners.putIfAbsent(armor.object, () => index);
          recordStickerWearer(armor.icon, index);
        }
      }
      final helmet = _legacyHelmet(
        options,
        props['Helm'],
        typeData,
        rigLayers[typeData['AnimRigClass']],
      );
      if (helmet != null) owners.putIfAbsent(helmet.object, () => index);
      final animation = typeData['PopAnim'];
      final appearance = legacyHelmetAppearance(
        props['Helm'],
        zombieTypeName: id,
        animation: animation is String ? animation : null,
      );
      recordStickerWearer(appearance?.icon ?? helmet?.icon, index);
    }

    // Some native armor never appears as a property-sheet reference.
    for (final option in options) {
      if (owners.containsKey(option.object)) continue;
      final type = option._isRomanHelmet
          ? 'RomanHelmet'
          : option.data['ArmorType'];
      final wearer = _armorImages[type]?.wearer;
      if (zombieOrder[wearer] case final index?) owners[option.object] = index;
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
    for (final option in options) {
      if (owners[option.object] case final index?) {
        recordStickerWearer(option.icon, index);
      }
    }
    for (final image in _armorImages.values) {
      if (zombieOrder[image.wearer] case final index?) {
        recordStickerWearer(image.icon, index);
      }
    }
    return (
      gameOptions: options,
      stickerNameKeys: _stickerNameKeys(options, firstStickerWearers),
    );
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

  static ({String nameKey, String? icon})? legacyHelmetAppearance(
    Object? rawHelmet, {
    String? zombieTypeName,
    String? animation,
  }) {
    if (rawHelmet is! String) return null;
    final code = rawHelmet.trim().toLowerCase();
    final appearance = animation != null && animation.isNotEmpty
        ? animation
        : zombieTypeName;
    // Several rigs reuse a Helm code for equipment with different artwork.
    final type = switch ((code, appearance)) {
      (
        'helmet',
        'POPANIM_ZOMBIE_ZOMBIE_KONGFU_BASIC' || 'kongfu_basic_armor3',
      ) =>
        'KongfuMarshalHelmet',
      ('helmet', 'POPANIM_ZOMBIE_ZOMBIE_DINO_EGGSHELL' || 'dino_eggshell') =>
        'Eggshell',
      ('crown', 'POPANIM_ZOMBIE_ZOMBIE_ROMAN_BASIC' || 'roman_armor3') =>
        'RomanHelmet',
      ('cone', 'POPANIM_ZOMBIE_ZOMBIE_CORPORATE_BASIC' || 'zcorp_armor1') =>
        'ZCorpConeDefault',
      ('bucket', 'POPANIM_ZOMBIE_ZOMBIE_CORPORATE_BASIC' || 'zcorp_armor2') =>
        'ZCorpBucketDefault',
      (
        'crown',
        'POPANIM_ZOMBIE_ZOMBIE_DINO_BASIC' ||
            'dino_armor3' ||
            'new_pvp_dino_armor3',
      ) =>
        'Skull',
      _ => _legacyHelmetTypes[code],
    };
    if (type == null) return null;
    final icon = switch ((type, appearance)) {
      (
        'MiningTool',
        'POPANIM_ZOMBIE_ZOMBIE_MODERN_MINER_UNCHARED' || 'uncharted_miner',
      ) =>
        'MiningToolUncharted',
      ('Shovel', 'POPANIM_ZOMBIE_ZOMBIE_ROMEO' || 'renai_romeo') =>
        'ShovelRomeo',
      (
        'Stick',
        'POPANIM_ZOMBIE_ZOMBIE_JOURNEY_TO_THE_WEST_MINER' ||
            'journey_to_the_west_miner',
      ) =>
        'StickJourneyToTheWest',
      _ => _variantIcons.contains(type) ? type : _armorImages[type]?.icon,
    };
    return (nameKey: 'armor_$type', icon: icon);
  }

  static Iterable<String> nativeArmorIconsForWearer(String typeName) =>
      _nativeArmorIconsByWearer[typeName] ?? const [];

  static const _nativeArmorIconsByWearer = <String, List<String>>{
    'camel_segment': [
      'CamelSignBlankDefault',
      'CamelSignHeadDefault',
      'CamelSignMiddleDefault',
      'CamelSignTailDefault',
    ],
    'dark_armor3': ['ShoulderArmorDefault'],
    'fairy_tale_armed_gargantuar': ['FairyTaleArmedGargantuarArmor'],
    'giftbox': ['GiftBox'],
    'giftbox_armor1': ['GiftBox'],
    'giftbox_armor2': ['GiftBox'],
    'gladiator_zombie': ['GladiatorShield'],
    'new_pvp_gladiator_zombie': ['GladiatorShield'],
    'Goalkeeper_Zombie': ['GoalkeeperGlove'],
    'moon_ship5000': ['CosmicEnergyShield'],
    'poncho': ['Poncho'],
    'poncho_plate': ['Poncho', 'PonchoPlate'],
    'roman_shield_top': ['RomanShieldTop'],
    'roman_segment': ['RomanShieldMain'],
  };

  static const _legacyHelmetTypes = {
    'box': 'Box',
    'brick': 'Brick',
    'bucket': 'Bucket',
    'coaltruck': 'CoalTruck',
    'cone': 'Cone',
    'cowboyhat': 'CowboyHat',
    'crown': 'Crown',
    'gliding': 'Gliding',
    'helmet': 'Helmet',
    'iceblock': 'Iceblock',
    'ladder': 'Ladder',
    'meteorite': 'Meteorite',
    'miningtool': 'MiningTool',
    'sarcophagus': 'Sarcophagus',
    'screendoor': 'ScreenDoor',
    'shell': 'Shell',
    'shovel': 'Shovel',
    'skihat': 'SkiHat',
    'stick': 'Stick',
    'surfboard': 'Surfboard',
  };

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
  static Map<String, List<String>> _stickerNameKeys(
    List<ZombieArmorOption> gameOptions,
    Map<String, int> firstStickerWearers,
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
    for (final MapEntry(key: type, value: image) in _armorImages.entries) {
      if (!gameTypes.contains(type)) {
        (keysByIcon[image.icon] ??= {}).add('armor_$type');
      }
    }
    for (final variant in _variantIcons) {
      (keysByIcon[variant] ??= {}).add('armor_$variant');
    }
    final keys = {
      for (final MapEntry(key: icon, value: keys) in keysByIcon.entries)
        icon: keys.toList(),
      ..._stickerOnlyNameKeys,
    };
    final registrationOrder = {
      for (final (index, icon) in keys.keys.indexed) icon: index,
    };
    final icons = keys.keys.toList()
      ..sort((a, b) {
        final first = firstStickerWearers[a];
        final second = firstStickerWearers[b];
        if (first == second) {
          return registrationOrder[a]!.compareTo(registrationOrder[b]!);
        }
        if (first == null) return 1;
        if (second == null) return -1;
        return first.compareTo(second);
      });
    return {for (final icon in icons) icon: keys[icon]!};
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
    final code = localizationKey?.substring('armor_'.length);
    return _variantIcons.contains(code)
        ? code
        : _armorImages[data['ArmorType']]?.icon;
  }

  static const _variantIcons = {
    'CamelSignBlankDefault',
    'CamelSignHeadDefault',
    'CamelSignMiddleDefault',
    'CamelSignTailDefault',
    'ExplosionProofArmor',
    'RomanHelmet',
    'VeteranNewspaperDefault',
    'ZCorpConeDefault',
    'ZCorpBucketDefault',
  };

  static const _armorImages = <String, ({String icon, String? wearer})>{
    'Cone': (icon: 'Cone', wearer: 'tutorial_armor1'),
    'BasicCone': (icon: 'Cone', wearer: 'tutorial_armor1'),
    'Bucket': (icon: 'Bucket', wearer: 'tutorial_armor2'),
    'BasicBucket': (icon: 'Bucket', wearer: 'tutorial_armor2'),
    'Brick': (icon: 'Brick', wearer: 'tutorial_armor4'),
    'ComplexBrick': (icon: 'Brick', wearer: 'tutorial_armor4'),
    'CowboyHat': (icon: 'CowboyHat', wearer: 'cowboy'),
    'Sarcophagus': (icon: 'Sarcophagus', wearer: 'pharaoh'),
    'CamelSign': (icon: 'CamelSignBlankDefault', wearer: 'camel_segment'),
    'Poncho': (icon: 'Poncho', wearer: 'poncho'),
    'PonchoPlate': (icon: 'PonchoPlate', wearer: 'poncho_plate'),
    'Crown': (icon: 'Crown', wearer: 'dark_armor3'),
    'RomanHelmet': (icon: 'RomanHelmet', wearer: 'roman_armor3'),
    'Iceblock': (icon: 'Iceblock', wearer: 'iceage_armor3'),
    'ShoulderArmor': (icon: 'ShoulderArmorDefault', wearer: 'dark_armor3'),
    'Skull': (icon: 'Skull', wearer: 'dino_armor3'),
    'Ballon': (icon: 'Balloon', wearer: 'modern_balloon'),
    'Balloon': (icon: 'Balloon', wearer: 'modern_balloon'),
    'Surfboard': (icon: 'Surfboard', wearer: 'beach_surfer'),
    'SurfboardSurfing': (icon: 'Surfboard', wearer: 'beach_surfer'),
    'Shovel': (icon: 'Shovel', wearer: 'lostcity_excavator'),
    'ScreenDoor': (icon: 'ScreenDoor', wearer: 'ScreenDoor'),
    'Ladder': (icon: 'Ladder', wearer: 'ladder'),
    'Shell': (icon: 'Shell', wearer: 'beach_shell'),
    'SkiHat': (icon: 'Sled', wearer: 'sled_armor'),
    'Sled': (icon: 'Sled', wearer: 'sled_armor'),
    'Gliding': (icon: 'Gliding', wearer: 'renai_gliding'),
    'GiftBox': (icon: 'GiftBox', wearer: 'giftbox'),
    'Eggshell': (icon: 'Eggshell', wearer: 'dino_eggshell'),
    'GargantuarClockwork': (
      icon: 'GargantuarClockwork',
      wearer: 'nutcracker_gargantuar',
    ),
    'Newspaper': (icon: 'Newspaper', wearer: 'modern_newspaper'),
    'BunnyEars': (icon: 'BunnyEars', wearer: 'spring'),
    'QinJingkeMap': (icon: 'QinJingkeMap', wearer: 'qin_jingke'),
    'QinJingkeDagger': (icon: 'QinJingkeDagger', wearer: null),
    'CoalCart': (icon: 'CoalCart', wearer: 'steam_coal_miner'),
    'CoalTruck': (icon: 'CoalCart', wearer: 'steam_coal_miner'),
    'RomanGargantuarHelm': (
      icon: 'RomanGargantuarHelm',
      wearer: 'roman_gargantuar',
    ),
    'RomanShieldMain': (icon: 'RomanShieldMain', wearer: 'roman_shield_top'),
    'RomanShieldTop': (icon: 'RomanShieldTop', wearer: 'roman_shield_top'),
    'Laptop': (icon: 'Laptop', wearer: 'zcorp_helpdesk'),
    'NutCrackerBody': (icon: 'NutCrackerBody', wearer: 'nutcracker'),
    'NutCrackerArm': (icon: 'NutCrackerArm', wearer: null),
    'NutCrackerWindUpKey': (icon: 'NutCrackerWindUpKey', wearer: null),
    'Pogo': (icon: 'Pogo', wearer: 'pogo'),
    'CosmicEnergyShield': (icon: 'CosmicEnergyShield', wearer: 'moon_ship5000'),
    'Meteorite': (icon: 'Meteorite', wearer: 'moon_armor3'),
    'Stick': (icon: 'Stick', wearer: 'treasureyeti'),
    'Box': (icon: 'Box', wearer: 'Neuropathy'),
    'MiningTool': (icon: 'MiningTool', wearer: 'modern_miner'),
    'KongfuMarshalHelmet': (
      icon: 'KongfuMarshalHelmet',
      wearer: 'kongfu_basic_armor3',
    ),
  };

  static const _stickerOnlyNameKeys = {
    'FairyTaleArmedGargantuarArmor': ['armor_FairyTaleArmedGargantuarArmor'],
    'GladiatorShield': ['armor_GladiatorShield'],
    'GoalkeeperGlove': ['armor_GoalkeeperGlove'],
    'MiningToolUncharted': ['armor_MiningTool'],
    'ShovelRomeo': ['armor_Shovel'],
    'StickJourneyToTheWest': ['armor_Stick'],
  };
}
