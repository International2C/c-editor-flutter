import 'dart:convert';

import 'package:c_editor/data/level_parser.dart';
import 'package:c_editor/data/pvz_models.dart';
import 'package:c_editor/data/repository/gladiator_row_config_repository.dart';
import 'package:c_editor/data/rtid_parser.dart';

const _gladiatorClass = 'GladiatorRowModuleProperties';
const _defaultConfigAlias = 'DefaultGladiatorRowConfig';

Map<String, dynamic> _clone(Map data) =>
    jsonDecode(jsonEncode(data)) as Map<String, dynamic>;

PvzObject? gladiatorBaseConfigObject(PvzLevelFile level, PvzObject module) {
  final data = module.objData;
  final info = data is Map && data['BaseConfig'] is String
      ? RtidParser.parse(data['BaseConfig'] as String)
      : null;
  if (info?.source != 'CurrentLevel') return null;
  for (final object in level.objects) {
    if (!identical(object, module) &&
        object.objClass == _gladiatorClass &&
        object.objData is Map &&
        object.aliases?.contains(info!.alias) == true) {
      return object;
    }
  }
  return null;
}

Map<String, dynamic> gladiatorBaseConfigData(
  PvzLevelFile level,
  PvzObject module,
) {
  final local = gladiatorBaseConfigObject(level, module);
  if (local != null) return _clone(local.objData as Map);
  final raw = module.objData as Map;
  final info = RtidParser.parse(raw['BaseConfig'] as String? ?? '');
  return GladiatorRowConfigRepository.config(
        info?.alias ?? _defaultConfigAlias,
      ) ??
      {
        ...GladiatorRowModulePropertiesData.optionDefaults,
        'ZombieWinPunishmentZombiePool': [
          {'ZombieTypeName': 'mummy', 'Weight': 1},
        ],
      };
}

Set<String> _globalFields() =>
    {
      ...?GladiatorRowConfigRepository.config(_defaultConfigAlias)?.keys,
      ...GladiatorRowModulePropertiesData.optionDefaults.keys,
      'ZombieWinPunishmentZombiePool',
    }..removeAll({
      'GameplayVersion',
      'ResourceGroupNames',
      'Encounters',
      'BaseConfig',
    });

/// Migrates fields emitted by older editors into the game's BaseConfig object.
/// Returns the local configuration, creating it only when overrides need moving.
PvzObject? autocorrectGladiatorBaseConfig(
  PvzLevelFile level,
  PvzObject module,
) {
  final raw = module.objData as Map;
  final globals = _globalFields().where(raw.containsKey).toList();
  if (globals.isEmpty) return gladiatorBaseConfigObject(level, module);
  final config = ensureEditableGladiatorBaseConfig(level, module);
  final configData = config.objData as Map;
  for (final field in globals) {
    configData[field] = jsonDecode(jsonEncode(raw.remove(field)));
  }
  return config;
}

PvzObject ensureEditableGladiatorBaseConfig(
  PvzLevelFile level,
  PvzObject module,
) {
  final local = gladiatorBaseConfigObject(level, module);
  if (local != null) return local;
  final data = gladiatorBaseConfigData(level, module);
  final moduleAlias = module.aliases?.first ?? 'GladiatorRowModule';
  final baseAlias = moduleAlias.startsWith('GladiatorRowModule')
      ? moduleAlias.replaceFirst('GladiatorRowModule', 'GladiatorRowConfig')
      : '${moduleAlias}Config';
  final used = {for (final object in level.objects) ...?object.aliases};
  var alias = baseAlias;
  for (var suffix = 1; used.contains(alias); suffix++) {
    alias = '$baseAlias$suffix';
  }
  final config = PvzObject(
    aliases: [alias],
    objClass: _gladiatorClass,
    objData: data,
  );
  level.objects.add(config);
  (module.objData as Map)['BaseConfig'] = RtidParser.build(
    alias,
    'CurrentLevel',
  );
  return config;
}

GladiatorRowModulePropertiesData readGladiatorRowObjectData(
  PvzLevelFile level,
  PvzObject module,
) => GladiatorRowModulePropertiesData.fromJson({
  ...gladiatorBaseConfigData(level, module),
  ...Map<String, dynamic>.from(module.objData as Map),
});

/// Stored Wave is zero-based; the timeline labels its first wave as 1.
List<GladiatorEncounterData> gladiatorEncountersForWave(
  GladiatorRowModulePropertiesData data,
  int timelineWave,
) => data.encounters.where((e) => e.wave == timelineWave - 1).toList();

GladiatorRowModulePropertiesData? readGladiatorRowModuleData(
  PvzLevelFile level,
) {
  final parsed = LevelParser.parseLevel(level);
  for (final rtid in parsed.levelDef?.modules ?? const <String>[]) {
    final info = RtidParser.parse(rtid);
    final object = parsed.objectMap[info?.alias];
    if (info?.source == 'CurrentLevel' &&
        object?.objClass == _gladiatorClass &&
        object?.objData is Map) {
      return readGladiatorRowObjectData(level, object!);
    }
  }
  for (final object in level.objects) {
    if (object.objClass == _gladiatorClass &&
        object.objData is Map &&
        ((object.objData as Map).containsKey('Encounters') ||
            (object.objData as Map).containsKey('BaseConfig'))) {
      return readGladiatorRowObjectData(level, object);
    }
  }
  return null;
}
