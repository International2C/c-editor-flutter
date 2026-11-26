import 'dart:convert';

import 'package:c_editor/data/pvz_alias_utils.dart';
import 'package:c_editor/data/module_removal_plan.dart';
import 'package:c_editor/data/pvz_models.dart';
import 'package:c_editor/data/registry/module_registry.dart';
import 'package:c_editor/data/rtid_parser.dart';

abstract final class ModuleInstanceUtils {
  /// Resolves one concrete CurrentLevel module. An invalid or mismatched RTID
  /// never falls back to another object of the same objclass.
  static PvzObject? findCurrentLevelObject({
    required PvzLevelFile levelFile,
    required String rtid,
    required String expectedObjClass,
  }) {
    final info = RtidParser.parse(rtid);
    if (info?.source != 'CurrentLevel') return null;
    for (final object in levelFile.objects) {
      if (object.objClass == expectedObjClass &&
          object.aliases?.contains(info!.alias) == true) {
        return object;
      }
    }
    return null;
  }

  /// Deep-copies one concrete repeatable CurrentLevel module and inserts its
  /// new reference immediately after the source reference.
  static String? duplicateCurrentLevelModule({
    required PvzLevelFile levelFile,
    required LevelDefinitionData levelDef,
    required String rtid,
    required ModuleMetadata metadata,
  }) {
    if (!metadata.allowMultiple) return null;
    final source = findCurrentLevelObject(
      levelFile: levelFile,
      rtid: rtid,
      expectedObjClass: metadata.objClass,
    );
    if (source == null) return null;

    final alias = PvzAliasUtils.uniqueAlias(
      levelFile,
      metadata.effectiveAlias,
      numberSeparator: metadata.duplicateAliasNumberSeparator,
    );
    final duplicateRtid = RtidParser.build(alias, 'CurrentLevel');
    final moduleIndex = levelDef.modules.indexOf(rtid);
    levelDef.modules.insert(
      moduleIndex < 0 ? levelDef.modules.length : moduleIndex + 1,
      duplicateRtid,
    );
    final sourceIndex = levelFile.objects.indexOf(source);
    levelFile.objects.insert(
      sourceIndex + 1,
      PvzObject(
        aliases: [alias],
        objClass: source.objClass,
        objData: jsonDecode(jsonEncode(source.objData)),
      ),
    );
    return duplicateRtid;
  }

  /// Removes one module-list entry and its unshared local object. When requested,
  /// also removes its owned, unshared containers/configurations. The deletion
  /// plan is recalculated here so a stale preview cannot delete newly shared data.
  static PvzObject? removeModule({
    required PvzLevelFile levelFile,
    required LevelDefinitionData levelDef,
    required String rtid,
    bool removeRelated = false,
  }) {
    final plan = ModuleRemovalPlan.forModule(
      levelFile: levelFile,
      levelDef: levelDef,
      rtid: rtid,
      includeRelated: removeRelated,
    );
    levelDef.modules.remove(rtid);
    levelFile.objects.removeWhere(plan.objectsToRemove.contains);
    return plan.moduleObject;
  }
}
