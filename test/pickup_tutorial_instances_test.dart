import 'dart:convert';

import 'package:c_editor/bloc/editor/editor_cubit.dart';
import 'package:c_editor/bloc/settings/settings_cubit.dart';
import 'package:c_editor/data/level_parser.dart';
import 'package:c_editor/data/module_instance_utils.dart';
import 'package:c_editor/data/pvz_models.dart';
import 'package:c_editor/data/registry/module_registry.dart';
import 'package:c_editor/data/repository/reference_repository.dart';
import 'package:c_editor/data/repository/zombie_repository.dart';
import 'package:c_editor/l10n/app_localizations.dart';
import 'package:c_editor/l10n/resource_names.dart';
import 'package:c_editor/screens/editor/modules/pickup_collectable_tutorial_screen.dart';
import 'package:c_editor/screens/editor/tabs/level_settings_tab.dart';
import 'package:c_editor/screens/editor_screen.dart';
import 'package:c_editor/screens/select/module_selection_screen.dart';
import 'package:flutter/material.dart';
import 'package:flutter_bloc/flutter_bloc.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';

const _type = 'PickupCollectableTutorialProperties';
const _baseAlias = 'PickupCollectableTutorial';
String _rtid(String alias) => 'RTID($alias@CurrentLevel)';

class _ReadyEditorCubit extends EditorCubit {
  _ReadyEditorCubit(PvzLevelFile level)
    : super(
        fileName: 'pickup-instances.json',
        filePath: 'pickup-instances.json',
      ) {
    emit(
      EditorState(
        levelFile: level,
        parsedData: LevelParser.parseLevel(level),
        availableTabs: const [EditorTabType.settings],
        isLoading: false,
      ),
    );
  }
}

PvzObject _object(PvzLevelFile level, String alias) => level.objects
    .singleWhere((object) => object.aliases?.contains(alias) == true);

PvzLevelFile _level() => PvzLevelFile(
  objects: [
    PvzObject(
      aliases: ['LevelDefinition'],
      objClass: 'LevelDefinition',
      objData: LevelDefinitionData(
        stageModule: 'RTID(TutorialStage@LevelModules)',
        modules: [_rtid('FirstPickup')],
      ).toJson(),
    ),
    PvzObject(
      aliases: ['FirstPickup', _baseAlias],
      objClass: _type,
      objData: {
        ...PickupCollectableTutorialData(
          pickupAdvice: 'First module advice',
        ).toJson(),
        'FutureModuleField': {
          'values': [1],
        },
      },
    ),
    PvzObject(
      aliases: ['${_baseAlias}_1'],
      objClass: 'UnusedFutureObject',
      objData: {'keep': true},
    ),
  ],
);

Future<void> _pumpEditor(WidgetTester tester, PvzLevelFile level) async {
  tester.view.physicalSize = const Size(1200, 1100);
  tester.view.devicePixelRatio = 1;
  addTearDown(tester.view.reset);
  final settings = SettingsCubit(await SharedPreferences.getInstance());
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
}

Future<void> _selectAnotherPickup(WidgetTester tester) async {
  tester
      .widget<LevelSettingsTab>(find.byType(LevelSettingsTab))
      .onNavigateToAddModule();
  await tester.pumpAndSettle();
  await tester.enterText(find.byType(TextField).first, _type);
  await tester.pumpAndSettle();
  await tester.tap(
    find.text(
      lookupAppLocalizations(
        const Locale('en'),
      ).moduleTitle_PickupCollectableTutorialProperties,
    ),
  );
  await tester.pumpAndSettle();
  expect(find.byType(ModuleSelectionScreen), findsNothing);
}

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();
  setUp(() => SharedPreferences.setMockInitialValues({}));
  setUpAll(() async {
    SharedPreferences.setMockInitialValues({});
    await Future.wait([
      ReferenceRepository.init(),
      ZombieRepository().init(),
      ResourceNames.ensureLoaded(),
    ]);
  });

  test(
    'pickup tutorial is repeatable and each creation has independent defaults',
    () {
      final metadata = ModuleRegistry.getMetadata(_type);
      expect(metadata.allowMultiple, isTrue);
      expect(metadata.defaultSource, 'CurrentLevel');
      final first = metadata.initialData!;
      final second = metadata.initialData!;
      expect(identical(first, second), isFalse);
      first['PickupAdvice'] = 'Only the first instance';
      expect(second['PickupAdvice'], '');
      expect(second['DropperZombieType'], 'mummy');
    },
  );

  test(
    'duplicating and deleting one tutorial preserves sibling data and RTIDs',
    () {
      final level = _level();
      final before = jsonEncode(_object(level, 'FirstPickup').objData);
      final definition = LevelParser.parseLevel(level).levelDef!;
      final duplicate = ModuleInstanceUtils.duplicateCurrentLevelModule(
        levelFile: level,
        levelDef: definition,
        rtid: _rtid('FirstPickup'),
        metadata: ModuleRegistry.getMetadata(_type),
      );
      expect(duplicate, _rtid('${_baseAlias}_2'));
      final copied = _object(level, '${_baseAlias}_2');
      expect(jsonEncode(copied.objData), before);
      (copied.objData['FutureModuleField']['values'] as List).add(2);
      copied.objData['DropperZombieType'] = 'pirate';
      copied.objData['PickupAdvice'] = 'Separate advice';
      expect(jsonEncode(_object(level, 'FirstPickup').objData), before);
      expect(definition.modules, [_rtid('FirstPickup'), duplicate]);
      ModuleInstanceUtils.removeModule(
        levelFile: level,
        levelDef: definition,
        rtid: duplicate!,
      );
      expect(definition.modules, [_rtid('FirstPickup')]);
      expect(
        level.objects.where((object) => object.objClass == _type),
        hasLength(1),
      );
      expect(jsonEncode(_object(level, 'FirstPickup').objData), before);
      expect(_object(level, '${_baseAlias}_1').objData, {'keep': true});
    },
  );

  for (final language in ['zh', 'en', 'ru']) {
    testWidgets(
      '$language repeat selection stays enabled for existing pickup tutorials',
      (tester) async {
        ModuleSelectionResult? selected;
        await tester.pumpWidget(
          MaterialApp(
            locale: Locale(language),
            localizationsDelegates: AppLocalizations.localizationsDelegates,
            supportedLocales: AppLocalizations.supportedLocales,
            home: Builder(
              builder: (context) => Scaffold(
                body: TextButton(
                  onPressed: () async => selected = await Navigator.of(context)
                      .push<ModuleSelectionResult>(
                        MaterialPageRoute(
                          builder: (_) => ModuleSelectionScreen(
                            existingObjClasses: const {_type},
                            stateBucketId: 'pickup-multiple-$language',
                          ),
                        ),
                      ),
                  child: const Text('Open selection'),
                ),
              ),
            ),
          ),
        );
        await tester.tap(find.text('Open selection'));
        await tester.pumpAndSettle();
        await tester.enterText(find.byType(TextField).first, _type);
        await tester.pumpAndSettle();
        final title = lookupAppLocalizations(
          Locale(language),
        ).moduleTitle_PickupCollectableTutorialProperties;
        expect(find.text(title), findsOneWidget);
        await tester.tap(find.text(title));
        await tester.pumpAndSettle();
        expect(selected?.metadata.objClass, _type);
        expect(find.byType(ModuleSelectionScreen), findsNothing);
        expect(tester.takeException(), isNull);
      },
    );
  }

  testWidgets(
    'editor creates separate collision-free pickup objects and edits one RTID',
    (tester) async {
      final level = _level();
      final original = jsonEncode(_object(level, 'FirstPickup').objData);
      await _pumpEditor(tester, level);
      await _selectAnotherPickup(tester);
      await _selectAnotherPickup(tester);
      final second = _object(level, '${_baseAlias}_2');
      final third = _object(level, '${_baseAlias}_3');
      expect(identical(second.objData, third.objData), isFalse);
      expect(_object(level, 'LevelDefinition').objData['Modules'], [
        _rtid('FirstPickup'),
        _rtid('${_baseAlias}_2'),
        _rtid('${_baseAlias}_3'),
      ]);
      second.objData['FutureInstanceField'] = {'keep': 8};
      tester
          .widget<LevelSettingsTab>(find.byType(LevelSettingsTab))
          .onEditModule(_rtid('${_baseAlias}_2'));
      await tester.pumpAndSettle();
      expect(find.byType(PickupCollectableTutorialScreen), findsOneWidget);
      final advice = find.byKey(const ValueKey('pickupTutorialPickupAdvice'));
      await tester.ensureVisible(advice);
      await tester.enterText(advice, 'Second tutorial only');
      await tester.pumpAndSettle();
      expect(second.objData['PickupAdvice'], 'Second tutorial only');
      expect(second.objData['FutureInstanceField'], {'keep': 8});
      expect(third.objData['PickupAdvice'], '');
      expect(jsonEncode(_object(level, 'FirstPickup').objData), original);
      tester
          .widget<PickupCollectableTutorialScreen>(
            find.byType(PickupCollectableTutorialScreen),
          )
          .onBack();
      await tester.pumpAndSettle();
      tester
          .widget<LevelSettingsTab>(find.byType(LevelSettingsTab))
          .onRemoveModuleWithRelated!(_rtid('${_baseAlias}_2'), false);
      await tester.pumpAndSettle();
      expect(level.objects.contains(second), isFalse);
      expect(level.objects.contains(third), isTrue);
      expect(_object(level, 'LevelDefinition').objData['Modules'], [
        _rtid('FirstPickup'),
        _rtid('${_baseAlias}_3'),
      ]);
      expect(jsonEncode(_object(level, 'FirstPickup').objData), original);
      expect(tester.takeException(), isNull);
    },
  );
}
