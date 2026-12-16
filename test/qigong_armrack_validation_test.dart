import 'dart:convert';

import 'package:c_editor/data/pvz_models.dart';
import 'package:c_editor/data/qigong_armrack_validation.dart';
import 'package:c_editor/data/repository/reference_repository.dart';
import 'package:flutter_test/flutter_test.dart';

PvzLevelFile _level({
  String stage = 'RTID(TutorialStage@LevelModules)',
  String type = 'kongfu_zomboss_qigong',
  bool mountBoss = true,
  List<PvzObject> objects = const [],
  List<String> modules = const [],
  Map<String, dynamic> bossExtra = const {},
}) => PvzLevelFile(
  objects: [
    PvzObject(
      aliases: ['LevelDefinition'],
      objClass: 'LevelDefinition',
      objData: LevelDefinitionData(
        stageModule: stage,
        modules: [if (mountBoss) 'RTID(Boss@CurrentLevel)', ...modules],
      ).toJson(),
    ),
    PvzObject(
      aliases: ['Boss'],
      objClass: 'ZombossLastStandMinigameProperties',
      objData: {'ZombossTypeName': type, ...bossExtra},
    ),
    ...objects,
  ],
);

PvzObject _stage({
  String objClass = 'StageModuleProperties',
  Map<String, dynamic> data = const {},
}) => PvzObject(aliases: ['Stage'], objClass: objClass, objData: data);

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();
  setUpAll(ReferenceRepository.init);
  final needsResources = QigongArmrackValidation.needsArmrackResources;

  for (final type in [
    'kongfu_zomboss_qigong',
    'kongfu_zomboss_qigong_vacation',
    'kongfu_zomboss_qigong_12TH',
    'kongfu_zomboss_qigong_12th',
  ]) {
    test('$type requires weapon stand resources on a non-Kongfu base', () {
      expect(needsResources(_level(type: type)), isTrue);
    });
  }

  test(
    'an unused boss object and other boss families do not require stands',
    () {
      expect(needsResources(_level(mountBoss: false)), isFalse);
      expect(needsResources(_level(type: 'kongfu_zomboss_blade')), isFalse);
      expect(needsResources(_level(type: 'zomboss_qinshihuang')), isFalse);
      expect(needsResources(_level(type: '')), isFalse);
      final noBossType = _level();
      (noBossType.objects.last.objData as Map).remove('ZombossTypeName');
      expect(needsResources(noBossType), isFalse);
    },
  );

  test('stock Kongfu stages and a custom Kongfu base provide stands', () {
    for (final stage in [
      'KongfuStage',
      'KongfuBossStage',
      'VacationKongfuBossStage',
      'VacationKongfuBossStage2',
    ]) {
      expect(
        needsResources(_level(stage: 'RTID($stage@LevelModules)')),
        isFalse,
      );
    }
    expect(
      needsResources(
        _level(
          stage: 'RTID(Stage@CurrentLevel)',
          objects: [_stage(objClass: 'KongFuStageProperties')],
        ),
      ),
      isFalse,
    );
  });

  test('Kongfu appearance on another base does not imply loaded stands', () {
    expect(
      needsResources(
        _level(
          stage: 'RTID(Stage@CurrentLevel)',
          objects: [
            _stage(
              data: {
                'BelongsToWorld': 'kongfu',
                'BackgroundImagePrefix': 'IMAGE_BACKGROUNDS_KONGFU',
                'BackgroundResourceGroup':
                    'DelayLoad_Background_KongFu_Compressed',
              },
            ),
          ],
        ),
      ),
      isTrue,
    );
  });

  test('custom stage resource groups supply the missing resource', () {
    expect(
      needsResources(
        _level(
          stage: 'RTID(Stage@CurrentLevel)',
          objects: [
            _stage(
              data: {
                'ResourceGroupNames': ['KONGFU_ARMRACK'],
              },
            ),
          ],
        ),
      ),
      isFalse,
    );
    expect(
      needsResources(
        _level(
          objects: [
            _stage(
              data: {
                'ResourceGroupNames': ['KONGFU_ARMRACK'],
              },
            ),
          ],
        ),
      ),
      isTrue,
      reason: 'an unused custom stage does not load its resource list',
    );
  });

  test('only a mounted Armrack module satisfies the module alternative', () {
    final armrack = PvzObject(
      aliases: ['CustomArmrack'],
      objClass: 'ArmrackProperties',
      objData: {},
    );
    expect(needsResources(_level(objects: [armrack])), isTrue);
    expect(
      needsResources(
        _level(
          objects: [armrack],
          modules: ['RTID(CustomArmrack@CurrentLevel)'],
        ),
      ),
      isFalse,
    );
    expect(
      needsResources(_level(modules: ['RTID(Armrack@LevelModules)'])),
      isFalse,
    );
    expect(
      needsResources(_level(modules: ['RTID(CustomArmrack@CurrentLevel)'])),
      isTrue,
      reason: 'a dangling local reference does not supply a module',
    );
  });

  test('mounted modules gather their exact top-level resource lists', () {
    final resourceLoader = PvzObject(
      aliases: ['Loader'],
      objClass: 'SunDropperProperties',
      objData: {
        'ResourceGroupNames': ['KONGFU_ARMRACK'],
      },
    );
    expect(needsResources(_level(objects: [resourceLoader])), isTrue);
    expect(
      needsResources(
        _level(
          objects: [resourceLoader],
          modules: ['RTID(Loader@CurrentLevel)'],
        ),
      ),
      isFalse,
    );
    expect(
      needsResources(
        _level(
          bossExtra: {
            'ResourceGroupNames': ['KONGFU_ARMRACK'],
          },
        ),
      ),
      isFalse,
    );
    expect(
      needsResources(
        _level(
          bossExtra: {
            'Other': {
              'ResourceGroupNames': ['KONGFU_ARMRACK'],
            },
          },
        ),
      ),
      isTrue,
    );
  });

  test('custom ZombieType uses its actual class instead of its name', () {
    final qigong = PvzObject(
      aliases: ['MyBoss'],
      objClass: 'ZombieType',
      objData: {
        'TypeName': 'renamed_boss',
        'ZombieClass': 'ZombieZombossQigong',
      },
    );
    for (final type in [
      'MyBoss',
      'renamed_boss',
      'RTID(MyBoss@CurrentLevel)',
    ]) {
      expect(needsResources(_level(type: type, objects: [qigong])), isTrue);
    }
    final replaced = PvzObject(
      aliases: ['kongfu_zomboss_qigong'],
      objClass: 'ZombieType',
      objData: {'ZombieClass': 'ZombieZombossBlade'},
    );
    expect(needsResources(_level(objects: [replaced])), isFalse);
    expect(
      needsResources(
        _level(
          type: 'RTID(kongfu_zomboss_qigong@ZombieTypes)',
          objects: [replaced],
        ),
      ),
      isTrue,
      reason: 'an explicit stock reference cannot be shadowed by a local type',
    );
  });

  test('checking resources preserves the imported level payload', () {
    final level = _level();
    final before = jsonEncode(level.toJson());
    expect(needsResources(level), isTrue);
    expect(jsonEncode(level.toJson()), before);
    expect(needsResources(PvzLevelFile(objects: [])), isFalse);
  });
}
