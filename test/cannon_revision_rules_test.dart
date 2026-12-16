import 'dart:convert';

import 'package:c_editor/data/cannon_minigame_data.dart';
import 'package:c_editor/data/pvz_models.dart';
import 'package:c_editor/l10n/app_localizations.dart';
import 'package:c_editor/screens/editor/modules/cannon_minigame_screen.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

PvzLevelFile _level({bool sixRows = false, bool tutorialConflict = false}) =>
    PvzLevelFile(
      objects: [
        PvzObject(
          aliases: ['LevelDefinition'],
          objClass: 'LevelDefinition',
          objData: {
            'StageModule': 'RTID(Stage@CurrentLevel)',
            'Modules': [
              'RTID(Cannon@CurrentLevel)',
              if (tutorialConflict) ...[
                'RTID(Tutorial@CurrentLevel)',
                'RTID(Intro@CurrentLevel)',
              ],
            ],
          },
        ),
        PvzObject(
          aliases: ['Stage'],
          objClass: sixRows
              ? 'DeepseaStageProperties'
              : 'PirateStageProperties',
          objData: {},
        ),
        if (tutorialConflict) ...[
          PvzObject(
            aliases: ['Tutorial'],
            objClass: 'PirateCannonTutorialProperties',
            objData: pirateCannonTutorialDefaultData(),
          ),
          PvzObject(
            aliases: ['Intro'],
            objClass: 'StandardLevelIntroProperties',
            objData: {},
          ),
        ],
        PvzObject(
          aliases: ['Cannon'],
          objClass: 'CannonMinigameProperties',
          objData: {
            ...cannonMinigameDefaultData(),
            'Lanes': [
              for (var row = 0; row < 5; row++)
                {
                  'FutureLane': row,
                  'SplinePoints': [
                    {'x': 256, 'y': 200, 'FuturePoint': true},
                  ],
                },
            ],
            'ComboBrackets': <dynamic>[],
          },
        ),
      ],
    );

Future<void> _pump(
  WidgetTester tester,
  PvzLevelFile level, {
  Size size = const Size(1100, 900),
}) async {
  tester.view.physicalSize = size;
  tester.view.devicePixelRatio = 1;
  addTearDown(tester.view.reset);
  await tester.pumpWidget(
    MaterialApp(
      locale: const Locale('en'),
      localizationsDelegates: AppLocalizations.localizationsDelegates,
      supportedLocales: AppLocalizations.supportedLocales,
      home: CannonMinigameScreen(
        rtid: 'RTID(Cannon@CurrentLevel)',
        levelFile: level,
        onChanged: () {},
        onBack: () {},
      ),
    ),
  );
  await tester.pumpAndSettle();
}

void main() {
  testWidgets(
    'five row routes are fixed and row choices pack on wide screens',
    (tester) async {
      final level = _level();
      await _pump(tester, level);
      for (var row = 0; row < 5; row++) {
        expect(find.byKey(ValueKey('cannonLane$row')), findsOneWidget);
        expect(find.byKey(ValueKey('cannonRowToggle$row')), findsOneWidget);
      }
      expect(find.byKey(const ValueKey('cannonLane5')), findsNothing);
      expect(find.byKey(const ValueKey('cannonRowToggle5')), findsNothing);
      expect(find.byKey(const ValueKey('cannonAddLane')), findsNothing);
      expect(find.byKey(const ValueKey('cannonDeleteLane')), findsNothing);
      expect(find.byKey(const ValueKey('cannonRow0Column1')), findsNothing);
      final first = find.byKey(const ValueKey('cannonRowToggle0'));
      final second = find.byKey(const ValueKey('cannonRowToggle1'));
      expect(tester.getTopLeft(first).dy, tester.getTopLeft(second).dy);
      expect(
        tester.getTopLeft(second).dx,
        greaterThan(tester.getTopLeft(first).dx),
      );
      expect(level.objects.last.objData['Lanes'], hasLength(5));
      expect(tester.takeException(), isNull);
    },
  );

  testWidgets(
    'six row lawns can enable a sixth cannon without adding a route',
    (tester) async {
      final level = _level(sixRows: true);
      await _pump(tester, level, size: const Size(360, 880));
      final sixth = find.byKey(const ValueKey('cannonRowToggle5'));
      expect(sixth, findsOneWidget);
      await tester.ensureVisible(sixth);
      await tester.pumpAndSettle();
      await tester.tap(sixth);
      await tester.pumpAndSettle();
      expect(level.objects.last.objData['RowHasCannon'], [1, 1, 1, 1, 1, 1]);
      expect(level.objects.last.objData['Lanes'], hasLength(5));
      expect(find.byKey(const ValueKey('cannonLane5')), findsNothing);
      expect(tester.takeException(), isNull);
    },
  );

  testWidgets(
    'cancelling point deletion keeps coordinates and their metadata',
    (tester) async {
      final level = _level();
      final before = jsonEncode(level.objects.last.objData);
      await _pump(tester, level);
      final remove = find.byKey(const ValueKey('cannonDeletePoint0'));
      await tester.ensureVisible(remove);
      await tester.pumpAndSettle();
      await tester.tap(remove);
      await tester.pumpAndSettle();
      expect(find.byType(AlertDialog), findsOneWidget);
      expect(
        tester.widget<AlertDialog>(find.byType(AlertDialog)).title,
        isA<Text>().having(
          (text) => text.data,
          'specific deletion title',
          lookupAppLocalizations(const Locale('en')).cannonDeletePoint,
        ),
      );
      await tester.tap(
        find.descendant(
          of: find.byType(AlertDialog),
          matching: find.text(
            lookupAppLocalizations(const Locale('en')).cancel,
          ),
        ),
      );
      await tester.pumpAndSettle();
      expect(jsonEncode(level.objects.last.objData), before);
      expect(tester.takeException(), isNull);
    },
  );

  testWidgets(
    'kill configuration deletion names the target and preserves cancelled data',
    (tester) async {
      final level = _level();
      level.objects.last.objData['ComboBrackets'] = [
        {
          'ZombiesKilled': 3,
          'ScoreMultiplier': 2,
          'Exclamations': ['[CANNON_EXCLAMATION_1]'],
          'FutureCombo': 'keep',
        },
      ];
      final before = jsonEncode(level.objects.last.objData);
      await _pump(tester, level, size: const Size(360, 880));
      final l10n = lookupAppLocalizations(const Locale('en'));
      final add = find.byKey(const ValueKey('cannonAddCombo'));
      await tester.ensureVisible(add);
      await tester.pumpAndSettle();
      // The last action must remain above the bottom screen edge after scrolling.
      final scrollable = find.byType(Scrollable).first;
      await tester.drag(scrollable, const Offset(0, -600));
      await tester.pumpAndSettle();
      expect(tester.getRect(add).bottom, lessThan(880 - 24));
      final remove = find.byKey(const ValueKey('cannonDeleteCombo0'));
      await tester.ensureVisible(remove);
      await tester.pumpAndSettle();
      await tester.tap(remove);
      await tester.pumpAndSettle();
      final dialog = find.byType(AlertDialog);
      expect(
        tester.widget<AlertDialog>(dialog).title,
        isA<Text>().having(
          (text) => text.data,
          'title',
          l10n.cannonDeleteCombo,
        ),
      );
      await tester.tap(
        find.descendant(of: dialog, matching: find.text(l10n.cancel)),
      );
      await tester.pumpAndSettle();
      expect(jsonEncode(level.objects.last.objData), before);
      await tester.tap(remove);
      await tester.pumpAndSettle();
      await tester.tap(
        find.descendant(of: dialog, matching: find.text(l10n.delete)),
      );
      await tester.pumpAndSettle();
      expect(level.objects.last.objData['ComboBrackets'], isEmpty);
      expect(tester.takeException(), isNull);
    },
  );

  testWidgets('tutorial conflicts are absent from the main cannon editor', (
    tester,
  ) async {
    await _pump(tester, _level(tutorialConflict: true));
    expect(
      find.byKey(const ValueKey('cannonTutorialIntroWarning')),
      findsNothing,
    );
    expect(tester.takeException(), isNull);
  });
}
