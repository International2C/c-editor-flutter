import 'dart:convert';

import 'package:c_editor/data/pvz_alias_utils.dart';
import 'package:c_editor/data/pvz_models.dart';
import 'package:c_editor/data/repository/reference_repository.dart';
import 'package:c_editor/data/rtid_parser.dart';

abstract final class CannonModuleUtils {
  /// Makes an active built-in cannon reference editable without overwriting an
  /// existing local alias. Both the live definition and saved JSON are relinked.
  static String? ensureEditableReference({
    required PvzLevelFile levelFile,
    required LevelDefinitionData levelDef,
    required String rtid,
  }) {
    final info = RtidParser.parse(rtid);
    if (info == null || !levelDef.modules.contains(rtid)) return null;
    const classes = {
      'CannonMinigameProperties',
      'PirateCannonTutorialProperties',
    };
    if (info.source == 'CurrentLevel') {
      final matches = levelFile.objects.where(
        (o) => o.aliases?.contains(info.alias) == true,
      );
      return matches.length == 1 && classes.contains(matches.single.objClass)
          ? rtid
          : null;
    }
    if (info.source != 'LevelModules') return null;
    final template = ReferenceRepository.instance.objectForAlias(info.alias);
    if (template == null || !classes.contains(template.objClass)) return null;
    final alias = PvzAliasUtils.uniqueAlias(levelFile, info.alias);
    final localRtid = RtidParser.build(alias, 'CurrentLevel');
    levelFile.objects.add(
      PvzObject(
        aliases: [alias],
        objClass: template.objClass,
        objData: jsonDecode(jsonEncode(template.objData)),
      ),
    );
    for (var index = 0; index < levelDef.modules.length; index++) {
      if (levelDef.modules[index] == rtid) levelDef.modules[index] = localRtid;
    }
    // Changing only Modules also retains future/unknown definition properties.
    for (final object in levelFile.objects) {
      if (object.objClass == 'LevelDefinition' && object.objData is Map) {
        object.objData = {
          ...Map<String, dynamic>.from(object.objData as Map),
          'Modules': [...levelDef.modules],
        };
        break;
      }
    }
    return localRtid;
  }
}
