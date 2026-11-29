import 'dart:convert';
import 'dart:io';

import 'package:c_editor/data/cannon_minigame_data.dart';
import 'package:c_editor/data/repository/reference_repository.dart';
import 'package:flutter_test/flutter_test.dart';

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();

  test(
    'new modules and built-in aliases use the actual PIRATE4 payloads',
    () async {
      final sample =
          jsonDecode(
                File('test/fixtures/cannon_minigame.json').readAsStringSync(),
              )
              as Map<String, dynamic>;
      final objects = sample['objects'] as List;
      await ReferenceRepository.init();
      final reference = ReferenceRepository.instance;

      for (final (alias, objClass, model) in [
        (cannonMinigameAlias, cannonMinigameClass, CannonMinigameData()),
        (
          pirateCannonTutorialAlias,
          pirateCannonTutorialClass,
          PirateCannonTutorialData(),
        ),
      ]) {
        final expected = objects.singleWhere(
          (object) => object['objclass'] == objClass,
        )['objdata'];
        expect(reference.getObjClass(alias), objClass);
        expect(reference.objectForAlias(alias)!.objData, expected);
        expect(model.toJson(), expected);
      }
    },
  );

  test(
    'defaults and every exported snapshot have independent nested state',
    () {
      final first = cannonMinigameDefaultData();
      final second = cannonMinigameDefaultData();
      (first['Lanes'] as List).clear();
      (first['ComboBrackets'][0]['MessageColor'] as Map)['mRed'] = 1;
      (first['RowHasCannon'] as List)[0] = 0;
      expect((second['Lanes'] as List).length, 5);
      expect(second['ComboBrackets'][0]['MessageColor']['mRed'], 220);
      expect(second['RowHasCannon'], [1, 1, 1, 1, 1]);

      final model = CannonMinigameData();
      final snapshot = model.toJson();
      (snapshot['Lanes'][0]['SplinePoints'] as List).clear();
      expect(model.toJson()['Lanes'][0]['SplinePoints'], isNotEmpty);
      final tutorial = pirateCannonTutorialDefaultData();
      tutorial['ShowTutorial'] = false;
      expect(PirateCannonTutorialData().toJson()['ShowTutorial'], isTrue);
    },
  );

  test(
    'import round trip retains unknown and malformed nested fields verbatim',
    () {
      final imported = <String, dynamic>{
        'FutureModuleOption': {
          'style': ['one', 2, null],
        },
        'MinScore': 'future-expression',
        'RowHasCannon': [0, 1, 1, 0, 1, 2],
        'Lanes': [
          {
            'FutureLaneOption': true,
            'SplinePoints': [
              {'x': 125.5, 'y': -10, 'FuturePointOption': 'keep'},
              {'x': 125.5, 'y': -10},
              {'x': 'unknown', 'y': 0},
            ],
          },
          null,
        ],
        'ComboBrackets': [
          {
            'ZombiesKilled': 12,
            'ScoreMultiplier': 2.5,
            'MessageColor': {'mRed': 2, 'FutureColorOption': false},
            'Exclamations': ['literal', '[FUTURE_GAME_STRING]', 'literal'],
            'FutureComboOption': {'item': 1},
          },
          {'ZombiesKilled': 3},
        ],
      };
      final before = jsonDecode(jsonEncode(imported));
      final model = CannonMinigameData.fromJson(imported);
      expect(model.toJson(), before);
      (imported['Lanes'] as List).clear();
      expect(model.toJson(), before);

      final tutorial = {
        'ShowTutorial': false,
        'UnknownTutorialFlow': [2, 1, 0],
      };
      expect(PirateCannonTutorialData.fromJson(tutorial).toJson(), tutorial);
    },
  );

  test('all shipped combo captions resolve in Chinese and English', () {
    final defaults = cannonMinigameDefaultData();
    final referenced = [
      for (final bracket in defaults['ComboBrackets'])
        for (final value in bracket['Exclamations']) value as String,
    ];
    expect(referenced.toSet().length, 12);
    expect(cannonExclamationOptions.map((option) => option.value), referenced);
    expect(
      cannonExclamationText('[DAVE_CANNONMINIGAME_3_KILLED_1]', 'zh'),
      '帅气！',
    );
    expect(
      cannonExclamationText('[DAVE_CANNONMINIGAME_12_KILLED_1]', 'en'),
      'M-M-M-MONSTER TACO!',
    );
    for (final option in cannonExclamationOptions) {
      expect(option.value, '[${option.key}]');
      expect(option.textForLocale('zh-CN'), isNotEmpty);
      expect(option.textForLocale('en'), isNotEmpty);
      expect(option.textForLocale('ru'), option.textForLocale('en'));
    }
  });

  test('caption preview preserves custom text and unknown game references', () {
    for (final text in ['BOOM!', '[FUTURE_CANNON_CAPTION]', '']) {
      for (final locale in ['zh', 'en', 'ru']) {
        expect(cannonExclamationText(text, locale), text);
      }
    }
  });
}
