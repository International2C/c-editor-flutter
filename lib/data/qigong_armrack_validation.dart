import 'package:c_editor/data/level_parser.dart';
import 'package:c_editor/data/pvz_models.dart';
import 'package:c_editor/data/registry/module_registry.dart';
import 'package:c_editor/data/repository/reference_repository.dart';
import 'package:c_editor/data/repository/zombie_properties_repository.dart';
import 'package:c_editor/data/rtid_parser.dart';
import 'package:collection/collection.dart';

/// Resource checks for the weapon stands placed by the Qigong Zomboss.
abstract final class QigongArmrackValidation {
  static const _armrackGroup = 'KONGFU_ARMRACK';
  static const _bossModule = 'ZombossLastStandMinigameProperties';
  static const _qigongClass = 'ZombieZombossQigong';
  static const _qigongTypes = {
    'kongfu_zomboss_qigong',
    'kongfu_zomboss_qigong_vacation',
    'kongfu_zomboss_qigong_12TH',
    'kongfu_zomboss_qigong_12th',
  };

  static bool needsArmrackResources(
    PvzLevelFile levelFile, {
    LevelDefinitionData? levelDef,
  }) {
    levelDef ??= LevelParser.parseLevel(levelFile).levelDef;
    if (levelDef == null) return false;
    final modules = levelDef.modules
        .map((rtid) => _resolveModule(levelFile, rtid))
        .nonNulls
        .toList();
    if (!modules.any(
      (module) =>
          module.$1 == _bossModule &&
          _isQigong(levelFile, module.$2?['ZombossTypeName']),
    )) {
      return false;
    }

    // Appearance can be changed independently of the actual stage class.
    if (LevelParser.resolveStagePropertiesObjclass(levelDef, levelFile) ==
        'KongFuStageProperties') {
      return false;
    }
    if (_loadsArmrack(LevelParser.resolveStageObjdata(levelDef, levelFile))) {
      return false;
    }
    for (final (objClass, data) in modules) {
      if (objClass == 'ArmrackProperties') return false;
      // LevelModuleProperties::GatherResourceRequirements gathers this exact
      // top-level list for every mounted module, not just the stage or boss.
      if (ModuleRegistry.registry.containsKey(objClass) &&
          _loadsArmrack(data)) {
        return false;
      }
    }
    return true;
  }

  static bool _loadsArmrack(Map? data) {
    final groups = data?['ResourceGroupNames'];
    return groups is List && groups.contains(_armrackGroup);
  }

  static bool _isQigong(PvzLevelFile levelFile, dynamic name) {
    if (name is! String || name.isEmpty) return false;
    final info = RtidParser.parse(name);
    final alias = info?.alias ?? name;
    // A local ZombieType can replace the behavior of an otherwise stock name.
    if (info == null || info.source == 'CurrentLevel') {
      final type = levelFile.objects.firstWhereOrNull(
        (obj) =>
            obj.objClass == 'ZombieType' &&
            (obj.aliases?.contains(alias) == true ||
                (obj.objData is Map && obj.objData['TypeName'] == alias)),
      );
      if (type?.objData is Map) {
        return type!.objData['ZombieClass'] == _qigongClass;
      }
      if (info?.source == 'CurrentLevel') return false;
    }
    if (info != null && info.source != 'ZombieTypes') return false;
    return _qigongTypes.contains(alias) ||
        ZombiePropertiesRepository.getZombieClassByAlias(alias) == _qigongClass;
  }

  static (String, Map?)? _resolveModule(PvzLevelFile levelFile, String rtid) {
    final info = RtidParser.parse(rtid);
    if (info == null) return null;
    PvzObject? object;
    if (info.source == 'CurrentLevel') {
      object = levelFile.objects.firstWhereOrNull(
        (obj) => obj.aliases?.contains(info.alias) == true,
      );
    } else if (info.source == 'LevelModules') {
      object = ReferenceRepository.instance.objectForAlias(info.alias);
      if (object == null) {
        final entry = ModuleRegistry.registry.entries.firstWhereOrNull(
          (entry) => entry.value.defaultAlias == info.alias,
        );
        return entry == null ? null : (entry.key, null);
      }
    }
    if (object == null) return null;
    final data = object.objData;
    return (object.objClass, data is Map ? data : null);
  }
}
