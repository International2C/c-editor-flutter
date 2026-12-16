import 'dart:convert';

import 'package:c_editor/data/custom_zombie_level_utils.dart';
import 'package:c_editor/data/custom_zombie_property_sync.dart';
import 'package:c_editor/data/pvz_models.dart';
import 'package:c_editor/data/repository/zombie_properties_repository.dart';
import 'package:flutter_test/flutter_test.dart';

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();
  setUpAll(ZombiePropertiesRepository.init);

  test('helmet health edit and clear preserve unrelated raw fields', () {
    final original = <String, dynamic>{
      'Hitpoints': 330,
      'Helm': 'legacy_helmet',
      'HelmHitpoints': 90,
      'ZombieArmorProps': [
        'RTID(HelmetDefault@ArmorTypes)',
        'RTID(HelmetDefault@CurrentLevel)',
      ],
      'Resilience': {'WeakType': 9, 'UnknownField': true},
      'UnknownField': ['custom'],
    };
    final props = PvzObject(
      aliases: ['RacerProps'],
      objClass: 'SpecializedZombiePropertySheet',
      objData: original,
    );
    final level = PvzLevelFile(objects: [props]);

    CustomZombiePropertySync.patchArmor(
      propsObj: props,
      fields: const {'HelmHitpoints': 91.25},
    );
    final reopened = _roundTrip(level).objects.single;
    expect(reopened.objClass, props.objClass);
    expect(reopened.aliases, props.aliases);
    expect(reopened.objData, {...original, 'HelmHitpoints': 91.25});

    CustomZombiePropertySync.patchArmor(
      propsObj: reopened,
      fields: const {'Helm': null, 'HelmHitpoints': null},
    );
    expect(
      reopened.objData,
      {...original}
        ..removeWhere((key, _) => key == 'Helm' || key == 'HelmHitpoints'),
    );
  });

  test(
    'armor clone keeps specialized fields and reference order on reopen',
    () {
      final template = PvzObject(
        aliases: ['HelmetDefault'],
        objClass: 'NewspaperArmorPropertySheet',
        objData: {
          'ArmorType': 'Newspaper',
          'ClassName': 'ZombieArmorNewspaper',
          'BaseHealth': 60,
          'ArmorLayerHealth': [40, 20],
          'FireLayer': 'newspaper_fire',
          'UnknownSpecialField': {'sound': 'drop'},
        },
      );
      final level = PvzLevelFile(
        objects: [
          PvzObject(
            aliases: ['HelmetDefault'],
            objClass: 'ArmorPropertySheet',
            objData: {'ArmorType': 'Bucket'},
          ),
          PvzObject(
            aliases: ['HelmetDefault_1'],
            objClass: 'ZombieType',
            objData: {},
          ),
        ],
      );

      final clone = CustomZombieLevelUtils.cloneArmor(
        levelFile: level,
        template: template,
        alias: 'HelmetDefault',
        fields: const {'BaseHealth': 162.5},
      )!;
      expect(level.objects.length, 2);
      expect(clone.aliases, ['HelmetDefault_2']);
      expect(clone.objClass, template.objClass);
      expect(clone.objData, {...template.objData, 'BaseHealth': 162.5});
      expect(
        clone.objData['ArmorLayerHealth'],
        isNot(same(template.objData['ArmorLayerHealth'])),
      );

      final props = PvzObject(
        objClass: 'ZombiePropertySheet',
        objData: {'Helm': 'bucket'},
      );
      final refs = <Object?>[
        'RTID(HelmetDefault@ArmorTypes)',
        'RTID(HelmetDefault@CurrentLevel)',
        'RTID(HelmetDefault_2@CurrentLevel)',
        'RTID(unavailable@CustomArmorCatalog)',
      ];
      CustomZombiePropertySync.patchArmor(
        propsObj: props,
        armorReferences: refs,
      );
      level.objects.addAll([props, clone]);
      final reopened = _roundTrip(level).objects;
      expect(reopened[2].objData, {'Helm': 'bucket', 'ZombieArmorProps': refs});
      expect(reopened[3].toJson(), clone.toJson());
      expect(template.objData['BaseHealth'], 60);

      CustomZombiePropertySync.patchArmor(
        propsObj: props,
        armorReferences: const [],
      );
      expect(props.objData, {'Helm': 'bucket', 'ZombieArmorProps': []});
      expect(level.objects, contains(clone));
    },
  );

  test('ordinary sync preserves raw armor and resilience keys', () {
    const typeName = 'iceage_hunter_elite';
    expect(
      ZombiePropertiesRepository.supportsResilienceShield(typeName),
      isTrue,
    );
    final type = PvzObject(
      objClass: 'ZombieType',
      objData: {
        'TypeName': typeName,
        'Properties': 'RTID(EliteProps@CurrentLevel)',
        'Resistences': [0.25],
      },
    );
    final props = PvzObject(
      aliases: ['EliteProps'],
      objClass: 'ZombieIceAgeHunterEliteProps',
      objData: {
        'Hitpoints': 500,
        'Resilience': {'WeakType': 4, 'UnknownField': 50},
        'ZombieArmorProps': [],
      },
    );
    final initialResilience = props.objData['Resilience'];

    void sync() => CustomZombiePropertySync.sync(
      typeObj: type,
      propsObj: props,
      typeData: ZombieTypeData.fromJson(type.objData as Map<String, dynamic>),
      propsData: ZombiePropertySheetData.fromJson(
        props.objData as Map<String, dynamic>,
      ),
      resistances: const [0, 0, 0, 0, 0, 0, 0],
      patchResilience: false,
    );

    sync();
    expect(type.objData['Resistences'], [0.25]);
    expect(props.objData['Resilience'], initialResilience);
    expect(props.objData['ZombieArmorProps'], isEmpty);
    expect(props.objData, isNot(contains('Helm')));
    expect(props.objData, isNot(contains('HelmHitpoints')));

    (props.objData as Map).remove('Resilience');
    sync();
    expect(props.objData, isNot(contains('Resilience')));
  });
}

PvzLevelFile _roundTrip(PvzLevelFile level) => PvzLevelFile.fromJson(
  jsonDecode(jsonEncode(level.toJson())) as Map<String, dynamic>,
);
