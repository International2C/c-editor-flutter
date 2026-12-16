import 'package:c_editor/data/module_instance_utils.dart';
import 'package:c_editor/data/module_removal_plan.dart';
import 'package:c_editor/data/pvz_models.dart';
import 'package:flutter_test/flutter_test.dart';

String _local(String alias) => 'RTID($alias@CurrentLevel)';

PvzObject _object(
  String alias,
  String objClass,
  Map<String, dynamic> data, {
  List<String> alternateAliases = const [],
}) => PvzObject(
  aliases: [alias, ...alternateAliases],
  objClass: objClass,
  objData: data,
);

void main() {
  test('cascade removes wave events but preserves custom spawn types', () {
    final module = _object('Manager', 'WaveManagerModuleProperties', {
      'WaveManagerProps': _local('Waves'),
    });
    final container = _object('Waves', 'WaveManagerProperties', {
      'Waves': [
        [_local('Spawn'), _local('Spawn')],
      ],
    });
    final event = _object('Spawn', 'SpawnZombiesJitteredWaveActionProps', {
      'Zombies': [
        {'Type': _local('CustomZombie')},
      ],
    });
    final zombie = _object('CustomZombie', 'ZombieType', {
      'Properties': _local('CustomZombieProps'),
    });
    final zombieProps = _object('CustomZombieProps', 'ZombiePropertySheet', {});
    final orphan = _object('OldOrphan', 'WaveManagerProperties', {});
    final definition = LevelDefinitionData(modules: [_local('Manager')]);
    final level = PvzLevelFile(
      objects: [module, container, event, zombie, zombieProps, orphan],
    );

    final plan = ModuleRemovalPlan.forModule(
      levelFile: level,
      levelDef: definition,
      rtid: _local('Manager'),
    );
    expect(plan.objectsToRemove, unorderedEquals([module, container, event]));
    expect(plan.relatedObjects, unorderedEquals([container, event]));
    expect(level.objects, hasLength(6), reason: 'Planning is read-only.');

    ModuleInstanceUtils.removeModule(
      levelFile: level,
      levelDef: definition,
      rtid: _local('Manager'),
      removeRelated: true,
    );
    expect(definition.modules, isEmpty);
    expect(level.objects, unorderedEquals([zombie, zombieProps, orphan]));
  });

  test('retained escalation protects a shared wave container and events', () {
    final module = _object('Manager', 'WaveManagerModuleProperties', {
      'WaveManagerProps': _local('Waves'),
    });
    final escalation = _object(
      'Escalation',
      'LevelEscalationModuleProperties',
      {'WaveManagerProps': _local('Waves')},
    );
    final container = _object('Waves', 'WaveManagerProperties', {
      'Waves': [
        [_local('Spawn')],
      ],
    });
    final event = _object('Spawn', 'SpawnZombiesJitteredWaveActionProps', {});
    final definition = LevelDefinitionData(
      modules: [_local('Manager'), _local('Escalation')],
    );
    final level = PvzLevelFile(objects: [module, escalation, container, event]);

    ModuleInstanceUtils.removeModule(
      levelFile: level,
      levelDef: definition,
      rtid: _local('Manager'),
      removeRelated: true,
    );
    expect(definition.modules, [_local('Escalation')]);
    expect(level.objects, unorderedEquals([escalation, container, event]));
  });

  test('alternate alias reference protects a challenge in any nesting', () {
    final module = _object('Challenges', 'StarChallengeModuleProperties', {
      'Challenges': [
        [_local('Private'), _local('Shared')],
      ],
    });
    final private = _object('Private', 'StarChallengeBeatTheLevelProps', {});
    final shared = _object(
      'Shared',
      'StarChallengeBeatTheLevelProps',
      {},
      alternateAliases: ['AlsoShared'],
    );
    final other = _object('Other', 'UnknownFutureModuleProperties', {
      'FutureConfiguration': {
        'Nested': [
          {'Challenge': _local('AlsoShared')},
        ],
      },
    });
    final definition = LevelDefinitionData(modules: [_local('Challenges')]);
    final level = PvzLevelFile(objects: [module, private, shared, other]);

    final plan = ModuleRemovalPlan.forModule(
      levelFile: level,
      levelDef: definition,
      rtid: _local('Challenges'),
    );
    expect(plan.objectsToRemove, unorderedEquals([module, private]));
    expect(plan.relatedObjects, [private]);
  });

  test(
    'same alias in an external source does not follow or protect local data',
    () {
      final module = _object('Challenges', 'StarChallengeModuleProperties', {
        'Challenges': [
          [_local('Local'), 'RTID(External@LevelModules)'],
        ],
      });
      final local = _object('Local', 'StarChallengeBeatTheLevelProps', {});
      final externalAliasCollision = _object(
        'External',
        'StarChallengeBeatTheLevelProps',
        {},
      );
      final other = _object('Other', 'UnknownModuleProperties', {
        'ExternalChallenge': 'RTID(Local@LevelModules)',
      });
      final definition = LevelDefinitionData(modules: [_local('Challenges')]);
      final level = PvzLevelFile(
        objects: [module, local, externalAliasCollision, other],
      );

      final plan = ModuleRemovalPlan.forModule(
        levelFile: level,
        levelDef: definition,
        rtid: _local('Challenges'),
      );
      expect(plan.objectsToRemove, unorderedEquals([module, local]));
    },
  );

  test('only deleting the module keeps its challenges for later reuse', () {
    final module = _object('Challenges', 'StarChallengeModuleProperties', {
      'Challenges': [
        [_local('Challenge')],
      ],
    });
    final challenge = _object(
      'Challenge',
      'StarChallengeBeatTheLevelProps',
      {},
    );
    final definition = LevelDefinitionData(modules: [_local('Challenges')]);
    final level = PvzLevelFile(objects: [module, challenge]);

    final plan = ModuleRemovalPlan.forModule(
      levelFile: level,
      levelDef: definition,
      rtid: _local('Challenges'),
      includeRelated: false,
    );
    expect(plan.objectsToRemove, [module]);
    expect(plan.relatedObjects, isEmpty);
    ModuleInstanceUtils.removeModule(
      levelFile: level,
      levelDef: definition,
      rtid: _local('Challenges'),
    );
    expect(definition.modules, isEmpty);
    expect(level.objects, [challenge]);
  });

  test(
    'retained module list reference protects the module and its descendants',
    () {
      final module = _object(
        'Gladiator',
        'GladiatorRowModuleProperties',
        {'BaseConfig': _local('Config')},
        alternateAliases: ['GladiatorDuplicateReference'],
      );
      final config = _object('Config', 'GladiatorRowModuleProperties', {
        'PlantFoodCount': 3,
      });
      final definition = LevelDefinitionData(
        modules: [_local('Gladiator'), _local('GladiatorDuplicateReference')],
      );
      final level = PvzLevelFile(objects: [module, config]);

      final plan = ModuleRemovalPlan.forModule(
        levelFile: level,
        levelDef: definition,
        rtid: _local('Gladiator'),
      );
      expect(plan.moduleObject, isNull);
      expect(plan.objectsToRemove, isEmpty);
      ModuleInstanceUtils.removeModule(
        levelFile: level,
        levelDef: definition,
        rtid: _local('Gladiator'),
        removeRelated: true,
      );
      expect(definition.modules, [_local('GladiatorDuplicateReference')]);
      expect(level.objects, [module, config]);
    },
  );

  test(
    'base config cycles terminate without keeping detached configs alive',
    () {
      final module = _object('Gladiator', 'GladiatorRowModuleProperties', {
        'BaseConfig': _local('First'),
      });
      final first = _object('First', 'GladiatorRowModuleProperties', {
        'BaseConfig': _local('Second'),
      });
      final second = _object('Second', 'GladiatorRowModuleProperties', {
        'BaseConfig': _local('First'),
      });
      final definition = LevelDefinitionData(modules: [_local('Gladiator')]);
      final level = PvzLevelFile(objects: [module, first, second]);

      final plan = ModuleRemovalPlan.forModule(
        levelFile: level,
        levelDef: definition,
        rtid: _local('Gladiator'),
      );
      expect(plan.objectsToRemove, unorderedEquals([module, first, second]));
    },
  );

  test(
    'externally retained config protects downstream configs transitively',
    () {
      final module = _object('Gladiator', 'GladiatorRowModuleProperties', {
        'BaseConfig': _local('First'),
      });
      final first = _object('First', 'GladiatorRowModuleProperties', {
        'BaseConfig': _local('Second'),
      });
      final second = _object('Second', 'GladiatorRowModuleProperties', {
        'BaseConfig': _local('First'),
      });
      final owner = _object('Other', 'UnknownModuleProperties', {
        'KeepConfig': _local('First'),
      });
      final definition = LevelDefinitionData(modules: [_local('Gladiator')]);
      final level = PvzLevelFile(objects: [module, first, second, owner]);

      final plan = ModuleRemovalPlan.forModule(
        levelFile: level,
        levelDef: definition,
        rtid: _local('Gladiator'),
      );
      expect(plan.objectsToRemove, [module]);
    },
  );

  test('shared mold layout survives while a private layout can be removed', () {
    final module = _object('MoldModule', 'MoldColonyChallengeProps', {
      'Locations': _local('Mold'),
    });
    final layout = _object('Mold', 'BoardGridMapProps', {
      'GridMap': [1, 0, 1],
    });
    final other = _object('OtherMold', 'MoldColonyChallengeProps', {
      'Locations': _local('Mold'),
    });
    final definition = LevelDefinitionData(modules: [_local('MoldModule')]);
    final level = PvzLevelFile(objects: [module, layout, other]);

    expect(
      ModuleRemovalPlan.forModule(
        levelFile: level,
        levelDef: definition,
        rtid: _local('MoldModule'),
      ).objectsToRemove,
      [module],
    );
    level.objects.remove(other);
    expect(
      ModuleRemovalPlan.forModule(
        levelFile: level,
        levelDef: definition,
        rtid: _local('MoldModule'),
      ).objectsToRemove,
      unorderedEquals([module, layout]),
    );
  });

  test(
    'all registered challenge families are owned, including non-Star names',
    () {
      final module = _object('Challenges', 'StarChallengeModuleProperties', {
        'Challenges': [
          [_local('Conditions'), _local('Destroy'), _local('Perfumer')],
        ],
      });
      final conditions = _object(
        'Conditions',
        'ApplyZombieConditionsChallengeProps',
        {},
      );
      final destroy = _object('Destroy', 'DestroyGridItemsChallengeProps', {});
      final perfumer = _object('Perfumer', 'ZombiePerfumerChallengeProps', {});
      final definition = LevelDefinitionData(modules: [_local('Challenges')]);
      final level = PvzLevelFile(
        objects: [module, conditions, destroy, perfumer],
      );

      expect(
        ModuleRemovalPlan.forModule(
          levelFile: level,
          levelDef: definition,
          rtid: _local('Challenges'),
        ).objectsToRemove,
        unorderedEquals([module, conditions, destroy, perfumer]),
      );
    },
  );

  test('stale serialized modules do not override the current editing state', () {
    final module = _object('Manager', 'WaveManagerModuleProperties', {
      'WaveManagerProps': _local('Waves'),
    });
    final container = _object('Waves', 'WaveManagerProperties', {
      'Waves': <List<String>>[],
    });
    final definition = LevelDefinitionData(modules: [_local('Manager')]);
    final rawDefinition = _object(
      'Definition',
      'LevelDefinition',
      definition.toJson(),
    );
    final level = PvzLevelFile(objects: [rawDefinition, module, container]);

    // The raw object still contains the deleted reference. The parsed definition
    // is the authoritative live state and the removal must not protect itself.
    expect(
      ModuleRemovalPlan.forModule(
        levelFile: level,
        levelDef: definition,
        rtid: _local('Manager'),
      ).objectsToRemove,
      unorderedEquals([module, container]),
    );

    // Conversely, a new live reference absent from raw JSON must protect data.
    definition.modules.add(_local('Waves'));
    expect(
      ModuleRemovalPlan.forModule(
        levelFile: level,
        levelDef: definition,
        rtid: _local('Manager'),
      ).objectsToRemove,
      [module],
    );
  });

  test(
    'definition fields protect a shared container through its second alias',
    () {
      final module = _object('MoldModule', 'MoldColonyChallengeProps', {
        'Locations': _local('Mold'),
      });
      final layout = _object(
        'Mold',
        'BoardGridMapProps',
        {},
        alternateAliases: ['StageLayout'],
      );
      final definition = LevelDefinitionData(
        modules: [_local('MoldModule')],
        extraFields: {
          'CustomStageData': {'Layout': _local('StageLayout')},
        },
      );
      final level = PvzLevelFile(objects: [module, layout]);

      expect(
        ModuleRemovalPlan.forModule(
          levelFile: level,
          levelDef: definition,
          rtid: _local('MoldModule'),
        ).objectsToRemove,
        [module],
      );
    },
  );

  test(
    'malformed waves cannot make another module or the definition owned',
    () {
      final module = _object('Manager', 'WaveManagerModuleProperties', {
        'WaveManagerProps': _local('Waves'),
      });
      final container = _object('Waves', 'WaveManagerProperties', {
        'Waves': [
          [_local('Definition'), _local('OtherModule'), _local('ActualEvent')],
        ],
      });
      final otherModule = _object(
        'OtherModule',
        'GladiatorRowModuleProperties',
        {'BaseConfig': _local('OtherConfig')},
      );
      final otherConfig = _object(
        'OtherConfig',
        'GladiatorRowModuleProperties',
        {},
      );
      final event = _object(
        'ActualEvent',
        'SpawnZombiesJitteredWaveActionProps',
        {},
      );
      final definition = LevelDefinitionData(modules: [_local('Manager')]);
      final rawDefinition = _object(
        'Definition',
        'LevelDefinition',
        definition.toJson(),
      );
      final level = PvzLevelFile(
        objects: [
          rawDefinition,
          module,
          container,
          otherModule,
          otherConfig,
          event,
        ],
      );

      expect(
        ModuleRemovalPlan.forModule(
          levelFile: level,
          levelDef: definition,
          rtid: _local('Manager'),
        ).objectsToRemove,
        unorderedEquals([module, container, event]),
      );
    },
  );

  test('ambiguous duplicate aliases cannot identify a child for deletion', () {
    final module = _object('MoldModule', 'MoldColonyChallengeProps', {
      'Locations': _local('Ambiguous'),
    });
    final first = _object('Ambiguous', 'BoardGridMapProps', {
      'GridMap': [1],
    });
    final second = _object('Ambiguous', 'BoardGridMapProps', {
      'GridMap': [0],
    });
    final definition = LevelDefinitionData(modules: [_local('MoldModule')]);
    final level = PvzLevelFile(objects: [module, first, second]);

    expect(
      ModuleRemovalPlan.forModule(
        levelFile: level,
        levelDef: definition,
        rtid: _local('MoldModule'),
      ).objectsToRemove,
      [module],
    );
  });

  test('a malformed module-list reference cannot delete LevelDefinition', () {
    final definition = LevelDefinitionData(modules: [_local('Definition')]);
    final rawDefinition = _object(
      'Definition',
      'LevelDefinition',
      definition.toJson(),
    );
    final level = PvzLevelFile(objects: [rawDefinition]);

    final plan = ModuleRemovalPlan.forModule(
      levelFile: level,
      levelDef: definition,
      rtid: _local('Definition'),
    );
    expect(plan.moduleObject, isNull);
    expect(plan.objectsToRemove, isEmpty);
    ModuleInstanceUtils.removeModule(
      levelFile: level,
      levelDef: definition,
      rtid: _local('Definition'),
      removeRelated: true,
    );
    expect(definition.modules, isEmpty);
    expect(level.objects, [rawDefinition]);
  });
}
