import 'package:c_editor/data/level_parser.dart';
import 'package:c_editor/data/pvz_models.dart';
import 'package:flutter_test/flutter_test.dart';

void main() {
  Map<String, dynamic> levelDefinitionJson() => <String, dynamic>{
    'Name': 'Original name',
    'LevelNumber': 7,
    'Description': 'Original description',
    'StageModule': 'RTID(EgyptStage@LevelModules)',
    'Loot': 'RTID(DefaultLoot@LevelModules)',
    'StartingSun': 100,
    'VictoryModule': 'RTID(VictoryOutro@LevelModules)',
    'MusicType': 'MainPath',
    'MusicSuffix': 'egypt',
    'DisablePeavine': true,
    'Modules': <String>['RTID(WaveManagerModule@CurrentLevel)'],
    'FirstIntroNarrative': 'RTID(MyFirstIntro@CurrentLevel)',
    'FirstOutroNarrative': 1000450,
    'ReplayIntroNarrative': 1000300,
    'ReplayOutroNarrative': 'S34_060_KLOTSKI_HINT',
    'LastIntroNarrative': 'RTID(MyLastIntro@CurrentLevel)',
    'ExtensionData': <String, dynamic>{
      'Enabled': true,
      'Values': <int>[1, 2, 3],
    },
  };

  test(
    'LevelDefinitionData preserves fields that the editor does not expose',
    () {
      final definition = LevelDefinitionData.fromJson(levelDefinitionJson());

      definition.name = 'Edited name';
      definition.musicSuffix = '';
      definition.disablePeavine = null;
      final encoded = definition.toJson();

      expect(encoded['Name'], 'Edited name');
      expect(encoded.containsKey('MusicSuffix'), isFalse);
      expect(encoded.containsKey('DisablePeavine'), isFalse);
      expect(encoded['FirstIntroNarrative'], 'RTID(MyFirstIntro@CurrentLevel)');
      expect(encoded['FirstOutroNarrative'], 1000450);
      expect(encoded['ReplayIntroNarrative'], 1000300);
      expect(encoded['ReplayOutroNarrative'], 'S34_060_KLOTSKI_HINT');
      expect(encoded['LastIntroNarrative'], 'RTID(MyLastIntro@CurrentLevel)');
      expect(encoded['ExtensionData'], <String, dynamic>{
        'Enabled': true,
        'Values': <int>[1, 2, 3],
      });
    },
  );

  test('basic info write-back keeps unexposed LevelDefinition fields', () {
    final levelFile = PvzLevelFile(
      objects: <PvzObject>[
        PvzObject(
          aliases: const <String>['LevelDefinition'],
          objClass: 'LevelDefinition',
          objData: levelDefinitionJson(),
        ),
      ],
    );
    final definition = LevelParser.parseLevel(levelFile).levelDef!;

    definition.description = 'Edited description';
    definition.startingSun = 250;
    LevelParser.syncAndWriteLevelDefinition(definition, levelFile);

    final written = levelFile.objects.single.objData as Map<String, dynamic>;
    expect(written['Description'], 'Edited description');
    expect(written['StartingSun'], 250);
    expect(written['FirstIntroNarrative'], 'RTID(MyFirstIntro@CurrentLevel)');
    expect(written['FirstOutroNarrative'], 1000450);
    expect(written['ReplayIntroNarrative'], 1000300);
    expect(written['ReplayOutroNarrative'], 'S34_060_KLOTSKI_HINT');
    expect(written['LastIntroNarrative'], 'RTID(MyLastIntro@CurrentLevel)');
    expect(written['ExtensionData'], <String, dynamic>{
      'Enabled': true,
      'Values': <int>[1, 2, 3],
    });
  });

  for (final (replayIntro, replayOutro) in const [
    (4000, 'S34_060_KLOTSKI_HINT'),
    ('PVZ1_S32_13_H_INTRO', 1000450),
  ]) {
    test(
      'narratives round-trip $replayIntro / $replayOutro and clear natively',
      () {
        const unknown = {
          'Enabled': true,
          'Values': [1, 2, 3],
        };
        final definition = LevelDefinitionData.fromJson(<String, dynamic>{
          'FirstIntroNarrative': 1000300,
          'FirstOutroNarrative': 'FRESHINTRO_COLLECT_INTRO',
          'ReplayIntroNarrative': replayIntro,
          'ReplayOutroNarrative': replayOutro,
          'FutureNarrativePolicy': unknown,
        });

        expect(definition.firstIntroNarrative, 1000300);
        expect(definition.firstOutroNarrative, 'FRESHINTRO_COLLECT_INTRO');
        expect(definition.replayIntroNarrative, replayIntro);
        expect(definition.replayOutroNarrative, replayOutro);
        for (final field in [
          'FirstIntroNarrative',
          'FirstOutroNarrative',
          'ReplayIntroNarrative',
          'ReplayOutroNarrative',
        ]) {
          expect(definition.extraFields, isNot(contains(field)));
        }

        var encoded = definition.toJson();
        final roundTrip = LevelDefinitionData.fromJson(encoded);
        expect(roundTrip.firstIntroNarrative, 1000300);
        expect(roundTrip.firstOutroNarrative, 'FRESHINTRO_COLLECT_INTRO');
        expect(roundTrip.replayIntroNarrative, replayIntro);
        expect(roundTrip.replayOutroNarrative, replayOutro);
        expect(
          roundTrip.replayIntroNarrative,
          replayIntro is int ? isA<int>() : isA<String>(),
        );
        expect(
          roundTrip.replayOutroNarrative,
          replayOutro is int ? isA<int>() : isA<String>(),
        );
        expect(roundTrip.extraFields['FutureNarrativePolicy'], unknown);
        expect(roundTrip.toJson()['FutureNarrativePolicy'], unknown);

        // Parsed native values must not remain in extraFields and reappear after
        // clearing either replay setting. The two first-play settings stay set.
        definition.replayIntroNarrative = null;
        encoded = definition.toJson();
        expect(encoded, isNot(contains('ReplayIntroNarrative')));
        expect(encoded['ReplayOutroNarrative'], replayOutro);
        definition.replayOutroNarrative = null;
        encoded = definition.toJson();
        expect(encoded, isNot(contains('ReplayIntroNarrative')));
        expect(encoded, isNot(contains('ReplayOutroNarrative')));
        expect(encoded['FirstIntroNarrative'], 1000300);
        expect(encoded['FirstOutroNarrative'], 'FRESHINTRO_COLLECT_INTRO');
        expect(encoded['FutureNarrativePolicy'], unknown);

        definition.firstIntroNarrative = null;
        definition.firstOutroNarrative = null;
        encoded = definition.toJson();
        expect(encoded, isNot(contains('FirstIntroNarrative')));
        expect(encoded, isNot(contains('FirstOutroNarrative')));
        expect(encoded, isNot(contains('ReplayIntroNarrative')));
        expect(encoded, isNot(contains('ReplayOutroNarrative')));
      },
    );
  }

  test(
    'invalid narrative JSON values are discarded instead of written back',
    () {
      final definition = LevelDefinitionData.fromJson(<String, dynamic>{
        'FirstIntroNarrative': <String, dynamic>{'id': 'EGYPT_INTRO'},
        'FirstOutroNarrative': <dynamic>['EGYPT_OUTRO'],
        'ReplayIntroNarrative': true,
        'ReplayOutroNarrative': 1.5,
      });

      expect(definition.firstIntroNarrative, isNull);
      expect(definition.firstOutroNarrative, isNull);
      expect(definition.replayIntroNarrative, isNull);
      expect(definition.replayOutroNarrative, isNull);
      expect(definition.extraFields, isNot(contains('FirstIntroNarrative')));
      expect(definition.extraFields, isNot(contains('FirstOutroNarrative')));
      expect(definition.extraFields, isNot(contains('ReplayIntroNarrative')));
      expect(definition.extraFields, isNot(contains('ReplayOutroNarrative')));
      expect(definition.toJson(), isNot(contains('FirstIntroNarrative')));
      expect(definition.toJson(), isNot(contains('FirstOutroNarrative')));
      expect(definition.toJson(), isNot(contains('ReplayIntroNarrative')));
      expect(definition.toJson(), isNot(contains('ReplayOutroNarrative')));

      definition.firstIntroNarrative = true;
      definition.firstOutroNarrative = 1.5;
      definition.replayIntroNarrative = <String, dynamic>{'id': 'REPLAY_INTRO'};
      definition.replayOutroNarrative = <dynamic>['REPLAY_OUTRO'];
      expect(definition.toJson(), isNot(contains('FirstIntroNarrative')));
      expect(definition.toJson(), isNot(contains('FirstOutroNarrative')));
      expect(definition.toJson(), isNot(contains('ReplayIntroNarrative')));
      expect(definition.toJson(), isNot(contains('ReplayOutroNarrative')));
    },
  );
}
