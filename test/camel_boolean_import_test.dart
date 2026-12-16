import 'dart:convert';

import 'package:c_editor/data/pvz_models.dart';
import 'package:c_editor/data/repository/reference_repository.dart';
import 'package:c_editor/l10n/app_localizations.dart';
import 'package:c_editor/screens/editor/modules/camel_minigame_screen.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

PvzLevelFile _level(Map<String, dynamic> data) => PvzLevelFile(
  objects: [
    PvzObject(
      objClass: 'LevelDefinition',
      objData: {
        'StageModule': 'RTID(EgyptStage@LevelModules)',
        'Modules': ['RTID(Camel@CurrentLevel)'],
      },
    ),
    PvzObject(
      aliases: ['Camel'],
      objClass: 'CamelMinigameProperties',
      objData: data,
    ),
  ],
);

Future<void> _open(WidgetTester tester, PvzLevelFile level) async {
  await tester.pumpWidget(
    MaterialApp(
      locale: const Locale('en'),
      localizationsDelegates: AppLocalizations.localizationsDelegates,
      supportedLocales: AppLocalizations.supportedLocales,
      home: CamelMinigameScreen(
        key: UniqueKey(),
        rtid: 'RTID(Camel@CurrentLevel)',
        levelFile: level,
        onChanged: () {},
        onBack: () {},
      ),
    ),
  );
  await tester.pumpAndSettle();
}

PvzLevelFile _savedAndReloaded(PvzLevelFile level) => PvzLevelFile.fromJson(
  jsonDecode(jsonEncode(level.toJson())) as Map<String, dynamic>,
);

Finder _switchIn(Finder tile) =>
    find.descendant(of: tile, matching: find.byType(Switch));

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();
  setUpAll(ReferenceRepository.init);

  test(
    'imported tutorial defaults differ from the explicit creation template',
    () {
      final nativeDefaults = CamelMinigamePropertiesData.fromJson({});
      expect(nativeDefaults.showTutorial, isFalse);
      expect(nativeDefaults.cardTypesUsed, 4);
      expect(nativeDefaults.minSpawnXStart, 500);
      expect(nativeDefaults.minSpawnXEnd, 200);
      expect(
        CamelMinigamePropertiesData.fromJson({
          'ShowTutorial': false,
        }).showTutorial,
        isFalse,
      );
      expect(
        CamelMinigamePropertiesData.fromJson({
          'ShowTutorial': true,
        }).showTutorial,
        isTrue,
      );
      final creationDefaults = CamelMinigamePropertiesData().toJson();
      expect(creationDefaults['ShowTutorial'], isTrue);
      expect(creationDefaults['CardTypesUsed'], 3);
      expect(creationDefaults['MinSpawnXStart'], 550);
      expect(creationDefaults['MinSpawnXEnd'], 500);
    },
  );

  testWidgets(
    'omitted numeric fields display native values without opting in',
    (tester) async {
      tester.view.physicalSize = const Size(1000, 1600);
      tester.view.devicePixelRatio = 1;
      addTearDown(tester.view.reset);
      var level = _level({
        'FutureField': {'keep': true},
      });
      final original = jsonEncode(level.toJson());
      await _open(tester, level);
      final cards = find.byKey(const ValueKey('camelCardTypesControl'));
      expect(
        find.descendant(of: cards, matching: find.text('4')),
        findsOneWidget,
      );
      expect(
        tester
            .widget<TextField>(
              find.byKey(const ValueKey('camelMinSpawnXStart')),
            )
            .controller!
            .text,
        '500',
      );
      expect(
        tester
            .widget<TextField>(find.byKey(const ValueKey('camelMinSpawnXEnd')))
            .controller!
            .text,
        '200',
      );
      expect(jsonEncode(level.toJson()), original);

      final increase = find.byKey(const ValueKey('camelCardTypesIncrease'));
      await tester.ensureVisible(increase);
      await tester.tap(increase);
      await tester.pumpAndSettle();
      expect(level.objects.last.objData['CardTypesUsed'], 5);
      expect(level.objects.last.objData['MinSpawnXStart'], 500);
      expect(level.objects.last.objData['MinSpawnXEnd'], 200);
      expect(level.objects.last.objData['FutureField'], {'keep': true});
      expect(level.objects.last.objData.containsKey('ShowTutorial'), isFalse);

      level = _savedAndReloaded(level);
      await _open(tester, level);
      expect(
        tester
            .widget<Switch>(
              _switchIn(find.byKey(const ValueKey('camelShowTutorial'))),
            )
            .value,
        isFalse,
      );
      expect(level.objects.last.objData.containsKey('ShowTutorial'), isFalse);
      expect(tester.takeException(), isNull);
    },
  );

  for (final initial in <bool?>[null, false, true]) {
    final label = initial == null ? 'missing' : '$initial';
    testWidgets('tutorial $label survives opening, other edits and reopening', (
      tester,
    ) async {
      tester.view.physicalSize = const Size(1000, 1600);
      tester.view.devicePixelRatio = 1;
      addTearDown(tester.view.reset);

      var level = _level({
        'CardTypesUsed': 3,
        'FutureField': {
          'keep': [1, 2, 3],
        },
        'ShowTutorial': ?initial,
      });
      final original = jsonEncode(level.toJson());
      await _open(tester, level);
      final toggle = find.byKey(const ValueKey('camelShowTutorial'));
      expect(tester.widget<Switch>(_switchIn(toggle)).value, initial == true);
      expect(jsonEncode(level.toJson()), original);

      final increase = find.byKey(const ValueKey('camelCardTypesIncrease'));
      await tester.ensureVisible(increase);
      await tester.tap(increase);
      await tester.pumpAndSettle();
      final edited = level.objects.last.objData as Map;
      expect(edited['CardTypesUsed'], 4);
      expect(edited.containsKey('ShowTutorial'), initial != null);
      if (initial != null) expect(edited['ShowTutorial'], initial);
      expect(edited['FutureField'], {
        'keep': [1, 2, 3],
      });

      level = _savedAndReloaded(level);
      await _open(tester, level);
      expect(tester.widget<Switch>(_switchIn(toggle)).value, initial == true);
      expect(
        (level.objects.last.objData as Map).containsKey('ShowTutorial'),
        initial != null,
      );

      await tester.ensureVisible(toggle);
      await tester.tap(toggle);
      await tester.pumpAndSettle();
      expect(level.objects.last.objData['ShowTutorial'], initial != true);
      await tester.tap(toggle);
      await tester.pumpAndSettle();
      expect(level.objects.last.objData['ShowTutorial'], initial == true);

      level = _savedAndReloaded(level);
      await _open(tester, level);
      expect(tester.widget<Switch>(_switchIn(toggle)).value, initial == true);
      expect(level.objects.last.objData['ShowTutorial'], initial == true);
      expect(tester.takeException(), isNull);
    });
  }
}
