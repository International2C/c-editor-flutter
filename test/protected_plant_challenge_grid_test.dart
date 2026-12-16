import 'dart:convert';

import 'package:c_editor/data/pvz_models.dart';
import 'package:c_editor/data/repository/plant_repository.dart';
import 'package:c_editor/data/repository/reference_repository.dart';
import 'package:c_editor/l10n/app_localizations.dart';
import 'package:c_editor/l10n/resource_names.dart';
import 'package:c_editor/screens/editor/modules/challenge_editors.dart';
import 'package:c_editor/screens/select/plant_selection_screen.dart';
import 'package:c_editor/widgets/asset_image.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';

const _starClass = 'StarChallengeProtectPlantProps';
const _standardClass = 'ProtectThePlantChallengeProperties';
const _gridKey = ValueKey('protectPlantGrid');

PvzObject _challenge({
  String objClass = _starClass,
  Map<String, dynamic>? data,
}) => PvzObject(
  aliases: ['ProtectPlants'],
  objClass: objClass,
  objData: data ?? {'Plants': <dynamic>[]},
);

PvzLevelFile _deepSeaLevel(PvzObject challenge) => PvzLevelFile(
  objects: [
    PvzObject(
      aliases: ['LevelDefinition'],
      objClass: 'LevelDefinition',
      objData: LevelDefinitionData(
        stageModule: 'RTID(TestStage@CurrentLevel)',
      ).toJson(),
    ),
    PvzObject(
      aliases: ['TestStage'],
      objClass: 'DeepseaStageProperties',
      objData: {},
    ),
    challenge,
  ],
);

Finder _cell(int x, int y) => find.byKey(ValueKey('protectPlantCell-$x-$y'));

Finder _allCells() => find.byWidgetPredicate(
  (widget) =>
      widget.key is ValueKey<String> &&
      (widget.key! as ValueKey<String>).value.startsWith('protectPlantCell-'),
);

Future<void> _openDialog(
  WidgetTester tester,
  PvzObject challenge, {
  VoidCallback? onChanged,
  PvzLevelFile? levelFile,
  void Function(String)? onAddModule,
  Locale locale = const Locale('en'),
  Size size = const Size(1000, 1100),
  double textScale = 1,
  Brightness brightness = Brightness.light,
}) async {
  tester.view.devicePixelRatio = 1;
  tester.view.physicalSize = size;
  addTearDown(tester.view.reset);

  await tester.pumpWidget(
    MaterialApp(
      locale: locale,
      localizationsDelegates: AppLocalizations.localizationsDelegates,
      supportedLocales: AppLocalizations.supportedLocales,
      theme: ThemeData(brightness: brightness),
      builder: (context, child) => MediaQuery(
        data: MediaQuery.of(
          context,
        ).copyWith(textScaler: TextScaler.linear(textScale)),
        child: child!,
      ),
      home: Builder(
        builder: (context) => Scaffold(
          body: Center(
            child: FilledButton(
              onPressed: () => showChallengeEditorDialog(
                context,
                object: challenge,
                onChanged: onChanged ?? () {},
                levelFile: levelFile,
                onAddModule: onAddModule,
              ),
              child: const Text('Open challenge'),
            ),
          ),
        ),
      ),
    ),
  );
  await tester.tap(find.text('Open challenge'));
  await tester.pumpAndSettle();
}

Future<void> _tapCell(WidgetTester tester, int x, int y) async {
  await tester.ensureVisible(_cell(x, y));
  await tester.tap(
    find
        .ancestor(of: _cell(x, y), matching: find.byType(GestureDetector))
        .first,
  );
  await tester.pumpAndSettle();
}

Future<void> _choosePlant(WidgetTester tester, String plantType) async {
  final picker = tester.widget<PlantSelectionScreen>(
    find.byType(PlantSelectionScreen),
  );
  expect(picker.isMultiSelect, isFalse);
  picker.onPlantSelected(plantType);
  await tester.pumpAndSettle();
  expect(find.byType(PlantSelectionScreen), findsNothing);
}

void _expectGridInsideDialog(WidgetTester tester) {
  final grid = find.byKey(_gridKey);
  final dialog = find.byType(AlertDialog);
  expect(dialog, findsOneWidget);
  expect(find.descendant(of: dialog, matching: grid), findsOneWidget);
  final gridRect = tester.getRect(grid);
  final dialogRect = tester.getRect(dialog);
  expect(gridRect.width, greaterThan(0));
  expect(gridRect.left, greaterThanOrEqualTo(dialogRect.left));
  expect(gridRect.right, lessThanOrEqualTo(dialogRect.right));
}

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();

  setUpAll(() async {
    SharedPreferences.setMockInitialValues({});
    await Future.wait([
      PlantRepository().init(),
      ReferenceRepository.init(),
      ResourceNames.ensureLoaded(),
    ]);
  });

  testWidgets(
    'star challenge shows its lawn and global level hint in the dialog',
    (tester) async {
      final challenge = _challenge();
      var saves = 0;
      await _openDialog(tester, challenge, onChanged: () => saves++);

      _expectGridInsideDialog(tester);
      expect(_allCells(), findsNWidgets(45));
      expect(_cell(8, 4), findsOneWidget);
      expect(_cell(9, 4), findsNothing);
      expect(_cell(0, 5), findsNothing);
      final l10n = lookupAppLocalizations(const Locale('en'));
      expect(
        find.descendant(
          of: find.byType(AlertDialog),
          matching: find.text(l10n.protectedPlantChallengeLevelsFollowGlobal),
        ),
        findsOneWidget,
      );
      expect(find.text(l10n.addPlant), findsNothing);
      expect(find.text(l10n.mustProtectCountAll), findsNothing);
      expect(find.byType(TextField), findsNothing);
      expect(find.byType(TextFormField), findsNothing);
      expect(find.byType(PlantSelectionScreen), findsNothing);
      expect(challenge.objData, {'Plants': []});
      expect(saves, 0);
      expect(tester.takeException(), isNull);
    },
  );

  testWidgets('grid plants fill the cell while sheet thumbnails stay compact', (
    tester,
  ) async {
    final challenge = _challenge(
      data: {
        'Plants': [
          {'PlantType': 'peashooter', 'GridX': 4, 'GridY': 1},
        ],
      },
    );
    await _openDialog(tester, challenge);

    final cell = _cell(4, 1);
    final icon = find.descendant(
      of: cell,
      matching: find.byType(AssetImageWidget),
    );
    expect(icon, findsOneWidget);
    final cellRect = tester.getRect(cell);
    // getRect includes the image's paint transform, so this catches a fixed
    // 32px image centered in the tile even if its surrounding box fills it.
    final paintedRect = tester.getRect(icon);
    final expectedSide = cellRect.size.shortestSide - 4;
    expect(expectedSide, greaterThan(32));
    expect(paintedRect.width, closeTo(expectedSide, 0.1));
    expect(paintedRect.height, closeTo(expectedSide, 0.1));
    expect(paintedRect.center.dx, closeTo(cellRect.center.dx, 0.1));
    expect(paintedRect.center.dy, closeTo(cellRect.center.dy, 0.1));

    await _tapCell(tester, 4, 1);
    final sheetIcon = find.descendant(
      of: find.byKey(const ValueKey('protectPlantEntry-0')),
      matching: find.byType(AssetImageWidget),
    );
    expect(tester.getSize(sheetIcon), const Size(32, 32));
    expect(tester.takeException(), isNull);
  });

  testWidgets('Chinese challenge uses natural positions and replacement copy', (
    tester,
  ) async {
    final challenge = _challenge(
      data: {
        'Plants': [
          {'PlantType': 'peashooter', 'GridX': 4, 'GridY': 1},
          {'PlantType': 'wallnut', 'GridX': 'unknown', 'GridY': 0},
        ],
      },
    );
    await _openDialog(tester, challenge, locale: const Locale('zh'));

    final l10n = lookupAppLocalizations(const Locale('zh'));
    expect(
      find.text(l10n.protectedPlantChallengeLevelsFollowGlobal),
      findsOneWidget,
    );
    expect(l10n.protectedPlantChallengeLevelsFollowGlobal, startsWith('此挑战'));
    expect(find.text(l10n.plantLevelsFollowGlobal), findsNothing);
    expect(find.text('第1行，第?列'), findsOneWidget);

    await _tapCell(tester, 4, 1);
    expect(find.text('第2行，第5列'), findsOneWidget);
    expect(
      find.descendant(
        of: find.byKey(const ValueKey('protectPlantEntry-0')),
        matching: find.text('需保护的植物'),
      ),
      findsOneWidget,
    );
    final replace = tester.widget<IconButton>(
      find.byKey(const ValueKey('protectPlantReplace-0')),
    );
    expect(replace.tooltip, '更换植物');
    expect(tester.takeException(), isNull);
  });

  testWidgets(
    'empty cell opens the picker and saves raw zero-based coordinates',
    (tester) async {
      final challenge = _challenge(
        data: {
          'Plants': [
            {'PlantType': 'sunflower', 'GridX': 8, 'GridY': 4, 'FutureFlag': 7},
          ],
          'FutureSettings': {'enabled': true},
        },
      );
      final level = PvzLevelFile(objects: [challenge]);
      final addedModules = <String>[];
      var saves = 0;
      await _openDialog(
        tester,
        challenge,
        onChanged: () => saves++,
        levelFile: level,
        onAddModule: addedModules.add,
      );

      await _tapCell(tester, 3, 2);
      final picker = tester.widget<PlantSelectionScreen>(
        find.byType(PlantSelectionScreen),
      );
      expect(picker.isMultiSelect, isFalse);
      expect(picker.levelFile, same(level));
      expect(picker.onAddModule, isNotNull);
      expect(saves, 0);

      // Exercise the real picker search and a visible plant rather than typing a
      // PlantType or grid coordinate into the challenge editor.
      await tester.enterText(find.byType(TextField), 'peashooter');
      await tester.pumpAndSettle();
      final peashooter = find.byKey(
        const ValueKey('plantSelectionIcon-peashooter'),
      );
      expect(peashooter, findsOneWidget);
      await tester.ensureVisible(peashooter);
      await tester.tap(peashooter);
      await tester.pumpAndSettle();

      expect(find.byType(PlantSelectionScreen), findsNothing);
      _expectGridInsideDialog(tester);
      expect(challenge.objData, {
        'Plants': [
          {'PlantType': 'sunflower', 'GridX': 8, 'GridY': 4, 'FutureFlag': 7},
          {'PlantType': 'peashooter', 'GridX': 3, 'GridY': 2},
        ],
        'FutureSettings': {'enabled': true},
      });
      expect(saves, 1);
      expect(addedModules, isEmpty);
      expect(tester.takeException(), isNull);
    },
  );

  testWidgets('back from the picker leaves the original challenge untouched', (
    tester,
  ) async {
    final challenge = _challenge(
      data: {
        'Plants': [
          {'PlantType': 'wallnut', 'GridX': 1, 'GridY': 0, 'FutureFlag': 7},
        ],
        'FutureSettings': {
          'nested': [1, 2],
        },
      },
    );
    final originalData = challenge.objData;
    final originalJson = jsonEncode(originalData);
    var saves = 0;
    await _openDialog(tester, challenge, onChanged: () => saves++);
    await _tapCell(tester, 3, 2);

    expect(find.byType(PlantSelectionScreen), findsOneWidget);
    await tester.tap(find.byIcon(Icons.arrow_back));
    await tester.pumpAndSettle();

    _expectGridInsideDialog(tester);
    expect(challenge.objData, same(originalData));
    expect(jsonEncode(challenge.objData), originalJson);
    expect(saves, 0);
    expect(tester.takeException(), isNull);
  });

  testWidgets(
    'occupied cells edit and delete one duplicate without losing data',
    (tester) async {
      final original = <String, dynamic>{
        'Plants': [
          {'PlantType': 'sunflower', 'GridX': 8, 'GridY': 4, 'Marker': 'first'},
          {
            'PlantType': 'wallnut',
            'GridX': 3,
            'GridY': 2,
            'Marker': 'duplicate one',
          },
          {
            'PlantType': 'wallnut',
            'GridX': 3,
            'GridY': 2,
            'Marker': 'duplicate two',
            'FutureSettings': {
              'nested': [1, 2],
            },
          },
          {
            'PlantType': 'custom_plant',
            'GridX': 20,
            'GridY': -1,
            'Unknown': true,
          },
        ],
        'FutureChallengeFlag': 3,
      };
      final challenge = _challenge(data: jsonDecode(jsonEncode(original)));
      var saves = 0;
      await _openDialog(tester, challenge, onChanged: () => saves++);
      await _tapCell(tester, 3, 2);

      expect(find.byType(PlantSelectionScreen), findsNothing);
      final l10n = lookupAppLocalizations(const Locale('en'));
      final sheet = find.byType(BottomSheet);
      expect(
        find.descendant(
          of: sheet,
          matching: find.text(l10n.gridPositionLabel('3', '4')),
        ),
        findsOneWidget,
      );
      expect(
        find.descendant(of: sheet, matching: find.text('Endangered plant')),
        findsNWidgets(2),
      );
      final secondEntry = find.byKey(const ValueKey('protectPlantEntry-2'));
      expect(secondEntry, findsOneWidget);
      expect(
        find.descendant(of: secondEntry, matching: find.byIcon(Icons.edit)),
        findsOneWidget,
      );
      final replace = find.byKey(const ValueKey('protectPlantReplace-2'));
      await tester.ensureVisible(replace);
      await tester.tap(replace);
      await tester.pumpAndSettle();
      await _choosePlant(tester, 'magnetshroom');

      final expectedPlants = jsonDecode(jsonEncode(original['Plants'])) as List;
      (expectedPlants[2] as Map)['PlantType'] = 'magnetshroom';
      expect(challenge.objData, {
        'Plants': expectedPlants,
        'FutureChallengeFlag': 3,
      });
      expect(saves, 1);

      await _tapCell(tester, 3, 2);
      final remove = find.byKey(const ValueKey('protectPlantDelete-1'));
      expect(
        find.descendant(
          of: remove,
          matching: find.byIcon(Icons.delete_outline),
        ),
        findsOneWidget,
      );
      await tester.ensureVisible(remove);
      await tester.tap(remove);
      await tester.pumpAndSettle();
      expectedPlants.removeAt(1);

      _expectGridInsideDialog(tester);
      expect(challenge.objData, {
        'Plants': expectedPlants,
        'FutureChallengeFlag': 3,
      });
      expect(saves, 2);
      expect(tester.takeException(), isNull);
    },
  );

  testWidgets(
    'cancelling replacement keeps the occupied entry and extra fields',
    (tester) async {
      final challenge = _challenge(
        data: {
          'Plants': [
            {'PlantType': 'wallnut', 'GridX': 3, 'GridY': 2, 'FutureFlag': 9},
          ],
          'FutureChallengeFlag': 4,
        },
      );
      final originalData = challenge.objData;
      final originalJson = jsonEncode(originalData);
      var saves = 0;
      await _openDialog(tester, challenge, onChanged: () => saves++);
      await _tapCell(tester, 3, 2);
      await tester.tap(find.byKey(const ValueKey('protectPlantReplace-0')));
      await tester.pumpAndSettle();

      await tester.tap(find.byIcon(Icons.arrow_back));
      await tester.pumpAndSettle();

      _expectGridInsideDialog(tester);
      expect(challenge.objData, same(originalData));
      expect(jsonEncode(challenge.objData), originalJson);
      expect(saves, 0);
      expect(tester.takeException(), isNull);
    },
  );

  testWidgets(
    'standard inline editor preserves its explicit protection count',
    (tester) async {
      final challenge = _challenge(
        objClass: _standardClass,
        data: {'Plants': [], 'MustProtectCount': 7, 'FutureChallengeFlag': 6},
      );
      var saves = 0;
      await _openDialog(tester, challenge, onChanged: () => saves++);

      _expectGridInsideDialog(tester);
      final countField = find.byType(TextFormField);
      expect(countField, findsOneWidget);
      expect(tester.widget<TextFormField>(countField).initialValue, '7');
      await _tapCell(tester, 3, 2);
      await _choosePlant(tester, 'peashooter');
      expect(challenge.objData, {
        'Plants': [
          {'PlantType': 'peashooter', 'GridX': 3, 'GridY': 2},
        ],
        'MustProtectCount': 7,
        'FutureChallengeFlag': 6,
      });
      await tester.enterText(find.byType(TextFormField), '2');
      await tester.pumpAndSettle();
      expect(challenge.objData, {
        'Plants': [
          {'PlantType': 'peashooter', 'GridX': 3, 'GridY': 2},
        ],
        'MustProtectCount': 2,
        'FutureChallengeFlag': 6,
      });
      expect(saves, 2);
      expect(tester.takeException(), isNull);
    },
  );

  testWidgets(
    'deep sea level exposes and saves the sixth row and tenth column',
    (tester) async {
      final challenge = _challenge();
      await _openDialog(tester, challenge, levelFile: _deepSeaLevel(challenge));

      _expectGridInsideDialog(tester);
      expect(_allCells(), findsNWidgets(60));
      expect(_cell(9, 5), findsOneWidget);
      expect(_cell(10, 5), findsNothing);
      expect(_cell(0, 6), findsNothing);
      await _tapCell(tester, 9, 5);
      await _choosePlant(tester, 'peashooter');
      expect(challenge.objData, {
        'Plants': [
          {'PlantType': 'peashooter', 'GridX': 9, 'GridY': 5},
        ],
      });
      expect(tester.takeException(), isNull);
    },
  );

  for (final brightness in Brightness.values) {
    testWidgets('Russian lawn and picker fit 320px at 2x text in $brightness', (
      tester,
    ) async {
      final challenge = _challenge();
      await _openDialog(
        tester,
        challenge,
        locale: const Locale('ru'),
        size: const Size(320, 900),
        textScale: 2,
        brightness: brightness,
      );

      await tester.ensureVisible(find.byKey(_gridKey));
      _expectGridInsideDialog(tester);
      expect(_allCells(), findsNWidgets(45));
      expect(
        find.text(
          lookupAppLocalizations(
            const Locale('ru'),
          ).protectedPlantChallengeLevelsFollowGlobal,
        ),
        findsOneWidget,
      );
      expect(tester.takeException(), isNull);

      await _tapCell(tester, 3, 2);
      expect(find.byType(PlantSelectionScreen), findsOneWidget);
      expect(
        tester
            .widget<PlantSelectionScreen>(find.byType(PlantSelectionScreen))
            .isMultiSelect,
        isFalse,
      );
      expect(tester.takeException(), isNull);
      await tester.tap(find.byIcon(Icons.arrow_back));
      await tester.pumpAndSettle();

      _expectGridInsideDialog(tester);
      expect(challenge.objData, {'Plants': []});
      expect(tester.takeException(), isNull);
    });
  }
}
