import 'dart:convert';

import 'package:c_editor/data/pvz_models.dart';
import 'package:c_editor/data/repository/challenge_repository.dart';
import 'package:c_editor/l10n/app_localizations.dart';
import 'package:c_editor/l10n/resource_names.dart';
import 'package:c_editor/screens/editor/modules/pirate_cannon_tutorial_screen.dart';
import 'package:c_editor/screens/editor/modules/star_challenge_property_editors.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

Widget _app(Widget body) => MaterialApp(
  locale: const Locale('en'),
  localizationsDelegates: AppLocalizations.localizationsDelegates,
  supportedLocales: AppLocalizations.supportedLocales,
  home: body,
);

PvzLevelFile _tutorialLevel(Map<String, dynamic> data) => PvzLevelFile(
  objects: [
    PvzObject(
      aliases: ['LevelDefinition'],
      objClass: 'LevelDefinition',
      objData: {
        'Modules': ['RTID(Tutorial@CurrentLevel)'],
      },
    ),
    PvzObject(
      aliases: ['Tutorial'],
      objClass: 'PirateCannonTutorialProperties',
      objData: data,
    ),
  ],
);

Widget _tutorial(PvzLevelFile level) => PirateCannonTutorialScreen(
  key: UniqueKey(),
  rtid: 'RTID(Tutorial@CurrentLevel)',
  levelFile: level,
  onChanged: () {},
  onBack: () {},
);

Widget _challenge(PvzObject challenge) => Scaffold(
  body: SingleChildScrollView(
    padding: const EdgeInsets.all(16),
    child: ApplyZombieConditionsChallengeEditor(
      key: UniqueKey(),
      object: challenge,
      onChanged: () {},
    ),
  ),
);

PvzObject _conditionChallenge(Map<String, dynamic> data) => PvzObject(
  aliases: ['Conditions'],
  objClass: 'ApplyZombieConditionsChallengeProps',
  objData: data,
);

Finder _switchIn(Finder tile) =>
    find.descendant(of: tile, matching: find.byType(Switch));

void main() {
  setUpAll(ResourceNames.ensureLoaded);

  for (final value in [null, false, true]) {
    final state = value == null ? 'omitted' : '$value';
    testWidgets('cannon tutorial reads $state from imported JSON', (
      tester,
    ) async {
      final payload = <String, dynamic>{
        'Future': {'Keep': 7},
        'ShowTutorial': ?value,
      };
      final level = _tutorialLevel(payload);
      final before = jsonEncode(level.objects.last.objData);
      await tester.pumpWidget(_app(_tutorial(level)));
      await tester.pumpAndSettle();
      expect(
        tester
            .widget<Switch>(
              _switchIn(find.byKey(const ValueKey('cannonShowTutorial'))),
            )
            .value,
        value == true,
      );
      expect(jsonEncode(level.objects.last.objData), before);
      expect(tester.takeException(), isNull);
    });

    testWidgets('condition challenge reads $state without changing JSON', (
      tester,
    ) async {
      final challenge = _conditionChallenge({
        'ConditionToInflict': <String>[],
        'NumZombieConditionsToApply': 5,
        'Future': {'Keep': 7},
        if (value != null) ...{
          'IncludeBurnedToAsh': value,
          'IncludeElectrified': value,
        },
      });
      final before = jsonEncode(challenge.objData);
      await tester.pumpWidget(_app(_challenge(challenge)));
      await tester.pumpAndSettle();
      final switches = tester.widgetList<StarChallengeLabeledBoolField>(
        find.byType(StarChallengeLabeledBoolField),
      );
      expect(switches.map((field) => field.value), [
        value == true,
        value == true,
      ]);
      expect(jsonEncode(challenge.objData), before);
      expect(tester.takeException(), isNull);
    });
  }

  testWidgets(
    'cannon tutorial toggle persists explicit values after reopening',
    (tester) async {
      final level = _tutorialLevel({
        'Future': {'Keep': 7},
      });
      await tester.pumpWidget(_app(_tutorial(level)));
      await tester.pumpAndSettle();
      final toggle = find.byKey(const ValueKey('cannonShowTutorial'));
      await tester.tap(toggle);
      await tester.pumpAndSettle();
      expect(level.objects.last.objData['ShowTutorial'], isTrue);
      await tester.pumpWidget(_app(_tutorial(level)));
      await tester.pumpAndSettle();
      expect(tester.widget<Switch>(_switchIn(toggle)).value, isTrue);
      await tester.tap(toggle);
      await tester.pumpAndSettle();
      expect(level.objects.last.objData['ShowTutorial'], isFalse);
      await tester.pumpWidget(_app(_tutorial(level)));
      await tester.pumpAndSettle();
      expect(tester.widget<Switch>(_switchIn(toggle)).value, isFalse);
      expect(level.objects.last.objData['Future'], {'Keep': 7});
      expect(tester.takeException(), isNull);
    },
  );

  testWidgets('editing other challenge fields does not inject absent flags', (
    tester,
  ) async {
    final challenge = _conditionChallenge({
      'ConditionToInflict': <String>[],
      'NumZombieConditionsToApply': 5,
      'Future': {'Keep': 7},
    });
    await tester.pumpWidget(_app(_challenge(challenge)));
    await tester.pumpAndSettle();
    await tester.enterText(find.byType(TextFormField).first, '9');
    await tester.pump();
    expect(challenge.objData['NumZombieConditionsToApply'], 9);
    expect(challenge.objData.containsKey('IncludeBurnedToAsh'), isFalse);
    expect(challenge.objData.containsKey('IncludeElectrified'), isFalse);
    expect(challenge.objData['Future'], {'Keep': 7});

    final firstSwitch = find.descendant(
      of: find.byType(StarChallengeLabeledBoolField).first,
      matching: find.byType(Switch),
    );
    await tester.tap(firstSwitch);
    await tester.pumpAndSettle();
    expect(challenge.objData['IncludeBurnedToAsh'], isTrue);
    expect(challenge.objData.containsKey('IncludeElectrified'), isFalse);
    await tester.pumpWidget(_app(_challenge(challenge)));
    await tester.pumpAndSettle();
    expect(
      tester
          .widgetList<StarChallengeLabeledBoolField>(
            find.byType(StarChallengeLabeledBoolField),
          )
          .map((field) => field.value),
      [true, false],
    );
    expect(tester.takeException(), isNull);
  });

  testWidgets('new challenge factory can still explicitly enable both flags', (
    tester,
  ) async {
    final factory = ChallengeRepository.getInfo(
      'ApplyZombieConditionsChallengeProps',
    )!;
    final payload = factory.initialDataFactory!()! as Map<String, dynamic>;
    final challenge = _conditionChallenge(payload);
    await tester.pumpWidget(_app(_challenge(challenge)));
    await tester.pumpAndSettle();
    expect(
      tester
          .widgetList<StarChallengeLabeledBoolField>(
            find.byType(StarChallengeLabeledBoolField),
          )
          .map((field) => field.value),
      [true, true],
    );
    expect(tester.takeException(), isNull);
  });

  testWidgets('new cannon tutorial keeps its explicit creation template', (
    tester,
  ) async {
    final level = _tutorialLevel({})..objects.removeLast();
    await tester.pumpWidget(_app(_tutorial(level)));
    await tester.pumpAndSettle();
    expect(
      tester
          .widget<Switch>(
            _switchIn(find.byKey(const ValueKey('cannonShowTutorial'))),
          )
          .value,
      isTrue,
    );
    expect(level.objects.last.objData['ShowTutorial'], isTrue);
    expect(tester.takeException(), isNull);
  });
}
