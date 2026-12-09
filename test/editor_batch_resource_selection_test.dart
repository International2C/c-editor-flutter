import 'dart:async';
import 'dart:convert';

import 'package:c_editor/bloc/editor/editor_cubit.dart';
import 'package:c_editor/bloc/settings/settings_cubit.dart';
import 'package:c_editor/data/level_parser.dart';
import 'package:c_editor/data/gladiator_row_utils.dart';
import 'package:c_editor/data/pvz_models.dart';
import 'package:c_editor/data/registry/module_registry.dart';
import 'package:c_editor/data/repository/gladiator_row_config_repository.dart';
import 'package:c_editor/data/repository/plant_repository.dart';
import 'package:c_editor/data/repository/reference_repository.dart';
import 'package:c_editor/data/repository/zombie_properties_repository.dart';
import 'package:c_editor/data/repository/zombie_repository.dart';
import 'package:c_editor/l10n/app_localizations.dart';
import 'package:c_editor/l10n/resource_names.dart';
import 'package:c_editor/screens/editor/events/modify_conveyor_event_screen.dart';
import 'package:c_editor/screens/editor/modules/conveyor_seedbank_properties_screen.dart';
import 'package:c_editor/screens/editor/modules/gladiator_row_module_screen.dart';
import 'package:c_editor/screens/editor/modules/wave_manager_module_screen.dart';
import 'package:c_editor/screens/editor/tabs/level_settings_tab.dart';
import 'package:c_editor/screens/editor/tabs/wave_timeline_tab.dart';
import 'package:c_editor/screens/editor_screen.dart';
import 'package:c_editor/screens/select/plant_selection_screen.dart';
import 'package:c_editor/screens/select/module_selection_screen.dart';
import 'package:c_editor/screens/select/zombie_selection_screen.dart';
import 'package:flutter/gestures.dart';
import 'package:flutter/material.dart';
import 'package:flutter_bloc/flutter_bloc.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';

class _ReadyEditorCubit extends EditorCubit {
  _ReadyEditorCubit(PvzLevelFile level)
    : super(fileName: 'batch.json', filePath: 'batch.json') {
    emit(
      EditorState(
        levelFile: level,
        parsedData: LevelParser.parseLevel(level),
        availableTabs: const [EditorTabType.settings, EditorTabType.timeline],
        isLoading: false,
      ),
    );
  }
}

PvzLevelFile _level() => PvzLevelFile(
  objects: [
    PvzObject(
      aliases: const ['LevelDefinition'],
      objClass: 'LevelDefinition',
      objData: LevelDefinitionData(
        modules: const [
          'RTID(Conveyor@CurrentLevel)',
          'RTID(NewWaves@CurrentLevel)',
        ],
      ).toJson(),
    ),
    PvzObject(
      aliases: const ['Conveyor'],
      objClass: 'ConveyorSeedBankProperties',
      objData: ConveyorBeltData(
        initialPlantList: [],
        dropDelayConditions: [DropDelayConditionData(delay: 3)],
        speedConditions: [SpeedConditionData(speed: 100)],
      ).toJson(),
    ),
    PvzObject(
      aliases: const ['NewWaves'],
      objClass: 'WaveManagerModuleProperties',
      objData: WaveManagerModuleData(
        waveManagerProps: 'RTID(Waves@CurrentLevel)',
        dynamicZombies: [
          DynamicZombieGroup(
            startingPoints: 100,
            zombiePool: ['RTID(tutorial_armor2@ZombieTypes)'],
            zombieLevel: [3],
          ),
        ],
      ).toJson(),
    ),
    PvzObject(
      aliases: const ['Waves'],
      objClass: 'WaveManagerProperties',
      objData: WaveManagerData(
        waveCount: 1,
        waves: const [
          ['RTID(ModifyConveyor@CurrentLevel)'],
        ],
      ).toJson(),
    ),
    PvzObject(
      aliases: const ['ModifyConveyor'],
      objClass: 'ModifyConveyorWaveActionProps',
      objData: ModifyConveyorWaveActionData().toJson(),
    ),
  ],
);

PvzObject _object(PvzLevelFile level, String alias) => level.objects
    .singleWhere((object) => object.aliases?.contains(alias) == true);

Future<_ReadyEditorCubit> _pumpEditor(
  WidgetTester tester,
  PvzLevelFile level,
) async {
  tester.view.devicePixelRatio = 1;
  tester.view.physicalSize = const Size(1200, 1100);
  addTearDown(tester.view.reset);
  final prefs = await SharedPreferences.getInstance();
  final settings = SettingsCubit(prefs);
  final editor = _ReadyEditorCubit(level);
  addTearDown(settings.close);
  addTearDown(editor.close);
  await tester.pumpWidget(
    MultiBlocProvider(
      providers: [
        BlocProvider<EditorCubit>.value(value: editor),
        BlocProvider<SettingsCubit>.value(value: settings),
      ],
      child: MaterialApp(
        locale: const Locale('en'),
        localizationsDelegates: AppLocalizations.localizationsDelegates,
        supportedLocales: AppLocalizations.supportedLocales,
        home: EditorScreen(
          onBack: () {},
          onRegisterBackHandler: (_) {},
          onLanguageTap: (_) {},
        ),
      ),
    ),
  );
  await tester.pumpAndSettle();
  return editor;
}

Future<void> _openModule(WidgetTester tester, String alias) async {
  final settings = tester.widget<LevelSettingsTab>(
    find.byType(LevelSettingsTab),
  );
  settings.onEditModule('RTID($alias@CurrentLevel)');
  await tester.pumpAndSettle();
}

Future<void> _tapAddPlant(WidgetTester tester) async {
  final add = find
      .widgetWithText(
        OutlinedButton,
        lookupAppLocalizations(const Locale('en')).addPlantConveyor,
      )
      .first;
  await tester.ensureVisible(add);
  await tester.tap(add);
  await tester.pumpAndSettle();
}

void main() {
  setUp(() => SharedPreferences.setMockInitialValues({}));

  setUpAll(() async {
    SharedPreferences.setMockInitialValues({});
    await Future.wait([
      ReferenceRepository.init(),
      GladiatorRowConfigRepository.init(),
      PlantRepository().init(),
      ZombieRepository().init(),
      ZombiePropertiesRepository.init(),
      ResourceNames.ensureLoaded(),
    ]);
  });

  testWidgets(
    'adding gladiator inherits the default BaseConfig without local overrides',
    (tester) async {
      final level = _level();
      final definition = _object(level, 'LevelDefinition').objData as Map;
      definition['Modules'] = List<String>.from(definition['Modules'] as List);
      final editor = await _pumpEditor(tester, level);
      tester
          .widget<LevelSettingsTab>(find.byType(LevelSettingsTab))
          .onNavigateToAddModule();
      await tester.pumpAndSettle();
      Navigator.of(tester.element(find.byType(ModuleSelectionScreen))).pop(
        ModuleSelectionResult(
          metadata: ModuleRegistry.getMetadata('GladiatorRowModuleProperties'),
        ),
      );
      await tester.pumpAndSettle();
      final module = _object(level, 'GladiatorRowModule');
      expect(gladiatorBaseConfigObject(level, module), isNull);
      expect(
        module.objData['BaseConfig'],
        'RTID(DefaultGladiatorRowConfig@PropertySheets)',
      );
      expect(
        (module.objData as Map).containsKey('ZombieWinPunishmentZombiePool'),
        isFalse,
      );
      expect(
        (module.objData as Map).containsKey('ZombieWinPunishmentZombieLevel'),
        isFalse,
      );
      final modules =
          _object(level, 'LevelDefinition').objData['Modules'] as List;
      expect(modules, contains('RTID(GladiatorRowModule@CurrentLevel)'));
      expect(modules, isNot(contains('RTID(GladiatorRowConfig@CurrentLevel)')));
      expect(find.byType(GladiatorRowModuleScreen), findsNothing);
      expect(editor.state.hasChanges, isTrue);
      expect(tester.takeException(), isNull);
    },
  );

  testWidgets('dragging a module past the last row keeps it at the end', (
    tester,
  ) async {
    const conveyorRtid = 'RTID(Conveyor@CurrentLevel)';
    const managerRtid = 'RTID(NewWaves@CurrentLevel)';
    const escalationRtid = 'RTID(LevelEscalation@CurrentLevel)';
    const parameterRtid = 'RTID(LevelScoring@CurrentLevel)';
    final level = _level();
    final definition = _object(level, 'LevelDefinition').objData as Map;
    definition['Modules'] = [
      conveyorRtid,
      managerRtid,
      escalationRtid,
      parameterRtid,
    ];
    level.objects.addAll([
      PvzObject(
        aliases: const ['LevelEscalation'],
        objClass: 'LevelEscalationModuleProperties',
        objData: LevelEscalationModuleData(
          waveManagerProps: 'RTID(Waves@CurrentLevel)',
        ).toJson(),
      ),
      PvzObject(
        aliases: const ['LevelScoring'],
        objClass: 'LevelScoringModuleProperties',
        objData: <String, dynamic>{},
      ),
    ]);
    final editor = await _pumpEditor(tester, level);
    final manager = find.byKey(const ValueKey(managerRtid));
    final escalation = find.byKey(const ValueKey(escalationRtid));
    final handle = find.descendant(
      of: manager,
      matching: find.byType(ReorderableDragStartListener),
    );
    final start = tester.getCenter(handle);
    final distance = tester.getBottomLeft(escalation).dy + 20 - start.dy;
    final drag = await tester.startGesture(
      start,
      kind: PointerDeviceKind.mouse,
    );
    for (var step = 1; step <= 12; step++) {
      await drag.moveTo(start + Offset(0, distance * step / 12));
      await tester.pump(const Duration(milliseconds: 16));
    }
    await drag.up();
    await tester.pumpAndSettle();

    const expected = [conveyorRtid, escalationRtid, managerRtid, parameterRtid];
    expect(definition['Modules'], expected);
    expect(editor.state.parsedData!.levelDef!.modules, expected);
    expect(editor.state.hasChanges, isTrue);
    expect(
      tester.getTopLeft(manager).dy,
      greaterThan(tester.getTopLeft(escalation).dy),
    );
    expect(
      level.objects.indexOf(_object(level, 'NewWaves')),
      greaterThan(level.objects.indexOf(_object(level, 'LevelEscalation'))),
    );
    expect(tester.takeException(), isNull);
  });

  testWidgets(
    'conveyor add opens multi-select and appends the confirmed batch',
    (tester) async {
      final level = _level();
      final editor = await _pumpEditor(tester, level);
      await _openModule(tester, 'Conveyor');
      await _tapAddPlant(tester);
      final selector = tester.widget<PlantSelectionScreen>(
        find.byType(PlantSelectionScreen),
      );
      expect(selector.isMultiSelect, isTrue);
      selector.onMultiPlantSelected!(['peashooter', 'sunflower']);
      await tester.pumpAndSettle();

      final conveyor = ConveyorBeltData.fromJson(
        Map<String, dynamic>.from(_object(level, 'Conveyor').objData as Map),
      );
      expect(conveyor.initialPlantList.map((entry) => entry.plantType), [
        'peashooter',
        'sunflower',
      ]);
      expect(find.byType(PlantSelectionScreen), findsNothing);
      expect(find.byType(ConveyorSeedBankPropertiesScreen), findsOneWidget);
      expect(editor.state.hasChanges, isTrue);
      expect(tester.takeException(), isNull);
    },
  );

  testWidgets('point pool batch rejects elites once and aligns levels', (
    tester,
  ) async {
    final level = _level();
    final editor = await _pumpEditor(tester, level);
    await _openModule(tester, 'NewWaves');
    final add = find.widgetWithText(TextButton, 'Add');
    await tester.ensureVisible(add);
    await tester.tap(add);
    await tester.pumpAndSettle();
    final selector = tester.widget<ZombieSelectionScreen>(
      find.byType(ZombieSelectionScreen),
    );
    expect(selector.multiSelect, isTrue);
    expect(selector.pointSpawnOnly, isTrue);
    final elites = ZombieRepository().allZombies
        .where((zombie) => ZombieRepository().isElite(zombie.id))
        .take(2)
        .map((zombie) => zombie.id)
        .toList();
    expect(elites, hasLength(2));
    selector.onMultiZombieSelected!([...elites, 'tutorial', 'tutorial_armor1']);
    await tester.pumpAndSettle();

    final group = WaveManagerModuleData.fromJson(
      Map<String, dynamic>.from(_object(level, 'NewWaves').objData as Map),
    ).dynamicZombies.single;
    expect(group.zombiePool, [
      'RTID(tutorial_armor2@ZombieTypes)',
      'RTID(tutorial@ZombieTypes)',
      'RTID(tutorial_armor1@ZombieTypes)',
    ]);
    expect(group.zombieLevel, [3, 1, 1]);
    expect(find.byType(ZombieSelectionScreen), findsNothing);
    expect(find.byType(WaveManagerModuleScreen), findsOneWidget);
    expect(find.text('Elite zombies are not allowed here'), findsOneWidget);
    expect(editor.state.hasChanges, isTrue);
    expect(tester.takeException(), isNull);
  });

  for (final module in ['Conveyor', 'NewWaves']) {
    testWidgets('canceling $module batch selection leaves level unchanged', (
      tester,
    ) async {
      final level = _level();
      final editor = await _pumpEditor(tester, level);
      await _openModule(tester, module);
      final before = jsonEncode(level.toJson());
      if (module == 'Conveyor') {
        await _tapAddPlant(tester);
        tester
            .widget<PlantSelectionScreen>(find.byType(PlantSelectionScreen))
            .onBack();
      } else {
        final add = find.widgetWithText(TextButton, 'Add');
        await tester.ensureVisible(add);
        await tester.tap(add);
        await tester.pumpAndSettle();
        tester
            .widget<ZombieSelectionScreen>(find.byType(ZombieSelectionScreen))
            .onBack();
      }
      await tester.pumpAndSettle();
      expect(jsonEncode(level.toJson()), before);
      expect(editor.state.hasChanges, isFalse);
      expect(tester.takeException(), isNull);
    });
  }

  testWidgets('modify conveyor batch returns without stacking entry dialogs', (
    tester,
  ) async {
    final level = _level();
    await _pumpEditor(tester, level);
    await tester.tap(find.widgetWithText(Tab, 'Wave Timeline'));
    await tester.pumpAndSettle();
    final timeline = tester.widget<WaveTimelineTab>(
      find.byType(WaveTimelineTab),
    );
    unawaited(timeline.onEditEvent('RTID(ModifyConveyor@CurrentLevel)', 1));
    await tester.pumpAndSettle();
    expect(find.byType(ModifyConveyorEventScreen), findsOneWidget);
    await _tapAddPlant(tester);
    final selector = tester.widget<PlantSelectionScreen>(
      find.byType(PlantSelectionScreen),
    );
    expect(selector.isMultiSelect, isTrue);
    selector.onMultiPlantSelected!(['peashooter', 'sunflower']);
    await tester.pumpAndSettle();

    final data = ModifyConveyorWaveActionData.fromJson(
      Map<String, dynamic>.from(
        _object(level, 'ModifyConveyor').objData as Map,
      ),
    );
    expect(data.addList.map((entry) => entry.type), [
      'RTID(peashooter@PlantTypes)',
      'RTID(sunflower@PlantTypes)',
    ]);
    expect(find.byType(PlantSelectionScreen), findsNothing);
    expect(find.byType(ModifyConveyorEventScreen), findsOneWidget);
    expect(find.byType(AlertDialog), findsNothing);
    expect(tester.takeException(), isNull);
  });
}
