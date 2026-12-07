import 'dart:convert';
import 'dart:io';

import 'package:c_editor/data/custom_stage_level_utils.dart';
import 'package:c_editor/data/pvz_models.dart';
import 'package:c_editor/data/repository/stage_catalog_repository.dart';
import 'package:flutter_test/flutter_test.dart';

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();

  test(
    'SnowModern custom stages export the official Feastivus music suffix',
    () async {
      await StageCatalogRepository.init();
      final reference =
          jsonDecode(
                File('assets/reference/LevelModules.json').readAsStringSync(),
              )
              as Map;
      final official =
          (reference['objects'] as List).singleWhere(
                (object) => (object['aliases'] as List? ?? []).contains(
                  'SnowModernStage',
                ),
              )
              as Map;
      final base = StageCatalogRepository.stageBaseOptions().singleWhere(
        (option) => option.alias == 'SnowModernStage',
      );
      expect(official['objdata']['MusicSuffix'], 'Feastivus');
      expect(base.objdata, official['objdata']);

      final level = PvzLevelFile(objects: []);
      CustomStageLevelUtils.createCustomStage(
        levelFile: level,
        alias: 'CustomSnowModern',
        baseOption: base,
      );
      final restored = PvzLevelFile.fromJson(
        jsonDecode(jsonEncode(level.toJson())) as Map<String, dynamic>,
      ).objects.single;
      expect(restored.objClass, official['objclass']);
      expect(restored.objData, official['objdata']);

      final customized = Map<String, dynamic>.from(restored.objData as Map);
      customized['MusicSuffix'] = 'Modern';
      CustomStageLevelUtils.syncHiddenFieldsFromTemplate(
        objdata: customized,
        objclass: base.objclass,
        template: StageCatalogRepository.templateObjdataForStageObject(
          objclass: base.objclass,
          objdata: customized,
        ),
      );
      expect(customized['MusicSuffix'], 'Modern');
      expect(base.objdata['MusicSuffix'], 'Feastivus');
    },
  );
}
