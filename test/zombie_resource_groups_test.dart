import 'dart:convert';

import 'package:c_editor/data/repository/custom_stage_preset_repository.dart';
import 'package:c_editor/data/repository/stage_catalog_repository.dart';
import 'package:c_editor/data/repository/zombie_properties_repository.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';

const _typesPath = 'assets/reference/ZombieTypes.json';
const _propertiesPath = 'assets/reference/PropertySheets.json';

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();

  setUp(() {
    ZombiePropertiesRepository.resetForTest();
    StageCatalogRepository.resetForTest();
    CustomStagePresetRepository.resetForTest();
    rootBundle.evict(_typesPath);
    rootBundle.evict(_propertiesPath);
  });

  tearDown(() {
    TestDefaultBinaryMessengerBinding.instance.defaultBinaryMessenger
        .setMockMessageHandler('flutter/assets', null);
    rootBundle.evict(_typesPath);
    rootBundle.evict(_propertiesPath);
    ZombiePropertiesRepository.resetForTest();
    StageCatalogRepository.resetForTest();
    CustomStagePresetRepository.resetForTest();
  });

  test('global imports include every raw zombie resource group', () async {
    final raw = jsonDecode(await rootBundle.loadString(_typesPath)) as Map;
    final expected = <String>{};
    for (final object in raw['objects'] as List) {
      final data = (object as Map)['objdata'];
      if (data is! Map || data['ResourceGroups'] is! List) continue;
      expected.addAll(
        (data['ResourceGroups'] as List)
            .whereType<String>()
            .map((group) => group.trim())
            .where((group) => group.isNotEmpty),
      );
    }

    // Stage initialization must be sufficient for the global resource picker.
    await StageCatalogRepository.init();

    expect(expected, isNotEmpty);
    expect(ZombiePropertiesRepository.isInitialized, isTrue);
    expect(ZombiePropertiesRepository.allResourceGroups, expected);
    expect(StageCatalogRepository.knownResourceGroups, containsAll(expected));

    final stageGroups = <String>{};
    for (final section in StageCatalogRepository.sections) {
      for (final stage in section.implementations) {
        for (final key in ['ResourceGroupNames', 'GroupsToUnloadForAds']) {
          final groups = stage.objdata[key];
          if (groups is List) stageGroups.addAll(groups.whereType<String>());
        }
      }
    }
    expect(stageGroups, isNotEmpty);
    expect(
      StageCatalogRepository.knownResourceGroups,
      containsAll(stageGroups),
    );
    expect(CustomStagePresetRepository.resourceGroups, isNotEmpty);
    expect(
      StageCatalogRepository.knownResourceGroups,
      containsAll(CustomStagePresetRepository.resourceGroups),
    );
  });

  test('selected zombies use exact reference groups in source order', () async {
    await ZombiePropertiesRepository.init();

    expect(
      ZombiePropertiesRepository.resourceGroupsForZombie('camel_onehump_touch'),
      [
        'ZombieEgyptCamelGroup',
        'ZombieEgyptBasicGroup',
        'ZombieEgyptCamelTouchGroup',
      ],
    );
    expect(
      ZombiePropertiesRepository.resourceGroupsForZombie('kongfu_selfexplode'),
      [
        'ZombieKongFuSelfExplodeGroup',
        'PlantCherryBombAudio',
        'PlantCherryBomb',
      ],
    );
    for (final name in [
      'iceage_fat_weasel',
      'iceage_fat_weasel_elite',
      ' RTID(iceage_fat_weasel_elite@ZombieTypes) ',
    ]) {
      expect(ZombiePropertiesRepository.resourceGroupsForZombie(name), [
        'ZombieIceageWeaselHoarderGroup',
      ], reason: name);
    }
    // This type shares the pirate_imp alias with an earlier source entry.
    expect(
      ZombiePropertiesRepository.resourceGroupsForZombie('pvp_cannonimp'),
      ['ZombiePirateImpGroup'],
    );
    expect(
      ZombiePropertiesRepository.resourceGroupsForZombie('unknown_zombie'),
      isEmpty,
    );
    expect(ZombiePropertiesRepository.resourceGroupsForZombie(' '), isEmpty);
  });

  test(
    'indexes all aliases and types without losing duplicate-entry groups',
    () async {
      final fixture = {
        'objects': [
          {
            'objclass': 'ZombieType',
            'aliases': [' shared_alias ', 'secondary_alias'],
            'objdata': {
              'TypeName': 'shared_type',
              'ResourceGroups': [
                ' First ',
                '',
                'Second',
                'First',
                '  ',
                7,
                null,
              ],
            },
          },
          {
            'objclass': 'ZombieType',
            'aliases': [' shared_alias ', 'later_alias'],
            'objdata': {
              'TypeName': 'later_type',
              'ResourceGroups': ['LastOnly', 'Second'],
            },
          },
          {
            'objclass': 'ZombieType',
            'objdata': {
              'TypeName': 'type_only',
              'ResourceGroups': ['NoAlias'],
            },
          },
          {
            'objclass': 'ZombieType',
            'aliases': ['no_groups'],
            'objdata': {'TypeName': 'no_groups'},
          },
        ],
      };
      TestDefaultBinaryMessengerBinding.instance.defaultBinaryMessenger
          .setMockMessageHandler('flutter/assets', (message) async {
            final path = utf8.decode(message!.buffer.asUint8List());
            if (path == _typesPath) return _jsonBytes(fixture);
            if (path == _propertiesPath) return _jsonBytes({'objects': []});
            return null;
          });

      await ZombiePropertiesRepository.init();

      for (final name in [
        'shared_alias',
        ' shared_alias ',
        'secondary_alias',
        'shared_type',
        'RTID( secondary_alias @ZombieTypes)',
      ]) {
        expect(ZombiePropertiesRepository.resourceGroupsForZombie(name), [
          'First',
          'Second',
        ], reason: name);
      }
      for (final name in ['later_alias', 'later_type']) {
        expect(ZombiePropertiesRepository.resourceGroupsForZombie(name), [
          'LastOnly',
          'Second',
        ], reason: name);
      }
      expect(ZombiePropertiesRepository.resourceGroupsForZombie('type_only'), [
        'NoAlias',
      ]);
      expect(ZombiePropertiesRepository.allResourceGroups, {
        'First',
        'Second',
        'LastOnly',
        'NoAlias',
      });
      expect(
        ZombiePropertiesRepository.resourceGroupsForZombie('no_groups'),
        isEmpty,
      );
      expect(
        ZombiePropertiesRepository.resourceGroupsForZombie('unlisted_zombie'),
        isEmpty,
      );
      expect(
        () => ZombiePropertiesRepository.resourceGroupsForZombie(
          'shared_alias',
        ).add('Fabricated'),
        throwsUnsupportedError,
      );
      expect(
        () => ZombiePropertiesRepository.allResourceGroups.add('Fabricated'),
        throwsUnsupportedError,
      );
    },
  );
}

ByteData _jsonBytes(Object value) =>
    ByteData.sublistView(Uint8List.fromList(utf8.encode(jsonEncode(value))));
