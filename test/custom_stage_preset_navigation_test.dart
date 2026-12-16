import 'package:c_editor/bloc/editor/editor_cubit.dart';
import 'package:c_editor/bloc/settings/settings_cubit.dart';
import 'package:c_editor/data/custom_stage_level_utils.dart';
import 'package:c_editor/data/level_parser.dart';
import 'package:c_editor/data/music_suffix_catalog.dart';
import 'package:c_editor/data/pvz_models.dart';
import 'package:c_editor/data/repository/custom_stage_preset_repository.dart';
import 'package:c_editor/data/repository/reference_repository.dart';
import 'package:c_editor/data/repository/stage_catalog_repository.dart';
import 'package:c_editor/data/repository/stage_repository.dart';
import 'package:c_editor/l10n/app_localizations.dart';
import 'package:c_editor/l10n/resource_names.dart';
import 'package:c_editor/screens/editor/basic_info_screen.dart';
import 'package:c_editor/screens/editor/others/custom_stage_properties_screen.dart';
import 'package:c_editor/screens/editor/tabs/level_settings_tab.dart';
import 'package:c_editor/screens/editor_screen.dart';
import 'package:c_editor/screens/select/stage_base_selection_screen.dart';
import 'package:c_editor/screens/select/stage_selection_screen.dart';
import 'package:c_editor/widgets/asset_image.dart';
import 'package:flutter/material.dart';
import 'package:flutter_bloc/flutter_bloc.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';

class _ReadyEditorCubit extends EditorCubit {
  _ReadyEditorCubit(PvzLevelFile level)
    : super(
        fileName: 'stage-navigation.json',
        filePath: 'stage-navigation.json',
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

PvzLevelFile _level({PvzObject? stage}) => PvzLevelFile(
  objects: [
    PvzObject(
      aliases: ['LevelDefinition'],
      objClass: 'LevelDefinition',
      objData: LevelDefinitionData(
        stageModule: CustomStageLevelUtils.defaultBuiltinStageRtid,
      ).toJson(),
    ),
    ?stage,
  ],
);

String _stageRtid(PvzLevelFile level) => LevelDefinitionData.fromJson(
  Map<String, dynamic>.from(
    level.objects.singleWhere((o) => o.objClass == 'LevelDefinition').objData
        as Map,
  ),
).stageModule;

Future<_ReadyEditorCubit> _pumpEditor(
  WidgetTester tester,
  PvzLevelFile level,
) async {
  tester.view.devicePixelRatio = 1;
  tester.view.physicalSize = const Size(1200, 1100);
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
  tester
      .widget<LevelSettingsTab>(find.byType(LevelSettingsTab))
      .onEditBasicInfo();
  await tester.pumpAndSettle();
  return editor;
}

Future<void> _openCustomPicker(WidgetTester tester) async {
  final l10n = AppLocalizations.of(
    tester.element(find.byType(BasicInfoScreen)),
  )!;
  final stageField = find.text('${l10n.stageModule} (StageModule)');
  await tester.ensureVisible(stageField);
  await tester.tap(stageField);
  await tester.pumpAndSettle();
  await tester.tap(find.text(l10n.stageSelectionTabCustom));
  await tester.pumpAndSettle();
}

Future<void> _copyFirstPreset(WidgetTester tester) async {
  final preset = CustomStagePresetRepository.presets.first;
  final presetName = ResourceNames.lookup(
    tester.element(find.byType(StageSelectionScreen)),
    preset.nameKey,
  );
  final card = find.text(presetName);
  await tester.ensureVisible(card);
  await tester.tap(card);
  await tester.pumpAndSettle();
}

Finder _currentStageCard(WidgetTester tester) {
  final l10n = AppLocalizations.of(
    tester.element(find.byType(BasicInfoScreen)),
  )!;
  return find
      .ancestor(
        of: find.text('${l10n.stageModule} (StageModule)'),
        matching: find.byType(Card),
      )
      .first;
}

void _expectCurrentStage(
  WidgetTester tester,
  PvzLevelFile level,
  _ReadyEditorCubit editor, {
  required PvzObject stage,
  required String alias,
  required List<String> oldAliases,
  required String displayTitle,
  required String iconPath,
}) {
  final rtid = 'RTID($alias@CurrentLevel)';
  final basic = tester.widget<BasicInfoScreen>(find.byType(BasicInfoScreen));
  expect(basic.levelDef.stageModule, rtid);
  expect(_stageRtid(level), rtid);
  expect(editor.state.parsedData!.levelDef!.stageModule, rtid);
  expect(editor.state.parsedData!.objectMap[alias], same(stage));
  expect(CustomStageLevelUtils.customStageObjectsInLevel(level), [same(stage)]);
  final card = _currentStageCard(tester);
  expect(
    find.descendant(of: card, matching: find.text('$alias@CurrentLevel')),
    findsOneWidget,
  );
  expect(
    find.descendant(of: card, matching: find.text(displayTitle)),
    findsOneWidget,
  );
  for (final old in oldAliases) {
    expect(
      find.descendant(of: card, matching: find.text('$old@CurrentLevel')),
      findsNothing,
    );
    expect(editor.state.parsedData!.objectMap, isNot(contains(old)));
  }
  final images = tester.widgetList<AssetImageWidget>(
    find.descendant(of: card, matching: find.byType(AssetImageWidget)),
  );
  expect(images.map((image) => image.assetPath), [iconPath]);
  expect(iconPath, isNot('assets/images/others/unknown.webp'));
  expect(editor.state.hasChanges, isTrue);
  expect(tester.takeException(), isNull);
}

Future<void> _renameReturnEditAndReopen(
  WidgetTester tester,
  PvzLevelFile level,
  _ReadyEditorCubit editor, {
  required String prefix,
}) async {
  final stage = CustomStageLevelUtils.customStageObjectsInLevel(level).single;
  final originalAlias = stage.aliases!.first;
  final context = tester.element(find.byType(CustomStagePropertiesScreen));
  final data = Map<String, dynamic>.from(stage.objData as Map);
  final nameKey = CustomStageLevelUtils.displayStageBaseNameKey(
    objclass: stage.objClass,
    objdata: data,
  );
  expect(nameKey, isNotEmpty);
  final title =
      '${ResourceNames.lookup(context, nameKey)}'
      '${AppLocalizations.of(context)!.customStageNameSuffix}';
  final icon = CustomStageLevelUtils.displayIconFileName(
    objclass: stage.objClass,
    objdata: data,
  );
  expect(icon, isNotNull);
  final iconPath = 'assets/images/round_icons/$icon';
  final firstAlias = '${prefix}First';
  final finalAlias = '${prefix}Final';

  // Both edits happen within the same properties route. This also models
  // successive text changes rather than reopening the page between renames.
  for (final alias in [firstAlias, finalAlias]) {
    final aliasField = find.byType(TextFormField).first;
    await tester.ensureVisible(aliasField);
    await tester.enterText(aliasField, alias);
    await tester.pumpAndSettle();
    expect(stage.aliases, [alias]);
    expect(_stageRtid(level), 'RTID($alias@CurrentLevel)');
    expect(
      editor.state.parsedData!.levelDef!.stageModule,
      'RTID($alias@CurrentLevel)',
    );
  }
  await tester.tap(find.byIcon(Icons.arrow_back));
  await tester.pumpAndSettle();

  void expectCurrent() => _expectCurrentStage(
    tester,
    level,
    editor,
    stage: stage,
    alias: finalAlias,
    oldAliases: [originalAlias, firstAlias],
    displayTitle: title,
    iconPath: iconPath,
  );
  expect(find.byType(BasicInfoScreen), findsOneWidget);
  expect(find.byType(StageSelectionScreen, skipOffstage: false), findsNothing);
  expectCurrent();

  // An unrelated edit writes the BasicInfoScreen's definition back to JSON.
  // Its cached stage reference must not overwrite the newly renamed alias.
  final nameField = find.byType(TextField).first;
  await tester.ensureVisible(nameField);
  await tester.enterText(nameField, 'Name edited after $finalAlias');
  await tester.pumpAndSettle();
  expectCurrent();

  await _openCustomPicker(tester);
  expect(
    tester
        .widget<StageSelectionScreen>(find.byType(StageSelectionScreen))
        .currentStageRtid,
    'RTID($finalAlias@CurrentLevel)',
  );
  final selectedStage = find.text(finalAlias);
  await tester.ensureVisible(selectedStage);
  await tester.tap(selectedStage);
  await tester.pumpAndSettle();
  expect(
    tester
        .widget<CustomStagePropertiesScreen>(
          find.byType(CustomStagePropertiesScreen),
        )
        .alias,
    finalAlias,
  );
  await tester.tap(find.byIcon(Icons.arrow_back));
  await tester.pumpAndSettle();
  expectCurrent();
  expect(stage.toJson()['aliases'], [finalAlias]);
}

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();

  setUpAll(() async {
    await Future.wait([
      ReferenceRepository.init(),
      StageRepository.init(),
      StageCatalogRepository.init(),
      CustomStagePresetRepository.init(),
      ResourceNames.ensureLoaded(),
      MusicSuffixCatalog.init(),
    ]);
  });

  setUp(() => SharedPreferences.setMockInitialValues({}));

  testWidgets(
    'preset creation binds the lawn and replaces the picker with properties',
    (tester) async {
      final level = _level();
      final editor = await _pumpEditor(tester, level);
      await _openCustomPicker(tester);
      await _copyFirstPreset(tester);

      final preset = CustomStagePresetRepository.presets.first;
      final properties = tester.widget<CustomStagePropertiesScreen>(
        find.byType(CustomStagePropertiesScreen),
      );
      expect(properties.alias, preset.alias);
      expect(properties.levelFile, same(level));
      expect(_stageRtid(level), 'RTID(${preset.alias}@CurrentLevel)');
      expect(editor.state.parsedData!.levelDef!.stageModule, _stageRtid(level));
      final stages = CustomStageLevelUtils.customStageObjectsInLevel(level);
      expect(stages, hasLength(1));
      expect(stages.single.objClass, preset.objclass);
      expect(stages.single.objData, preset.objdata);
      expect(editor.state.hasChanges, isTrue);
      // An offstage picker would still appear when properties is closed.
      expect(
        find.byType(StageSelectionScreen, skipOffstage: false),
        findsNothing,
      );

      properties.onBack();
      await tester.pumpAndSettle();
      expect(find.byType(BasicInfoScreen), findsOneWidget);
      expect(find.byType(StageSelectionScreen), findsNothing);
      tester.widget<BasicInfoScreen>(find.byType(BasicInfoScreen)).onBack();
      await tester.pumpAndSettle();
      expect(find.byType(LevelSettingsTab), findsOneWidget);
      expect(tester.takeException(), isNull);
    },
  );

  testWidgets(
    'renaming a new preset twice immediately refreshes its basic-info lawn',
    (tester) async {
      final level = _level();
      final editor = await _pumpEditor(tester, level);
      await _openCustomPicker(tester);
      await _copyFirstPreset(tester);
      await _renameReturnEditAndReopen(
        tester,
        level,
        editor,
        prefix: 'RenamedPreset',
      );
    },
  );

  testWidgets('a newly created lawn stays bound through repeated alias edits', (
    tester,
  ) async {
    final level = _level();
    final editor = await _pumpEditor(tester, level);
    await _openCustomPicker(tester);
    final l10n = AppLocalizations.of(
      tester.element(find.byType(StageSelectionScreen)),
    )!;
    await tester.tap(find.text(l10n.createCustomStage));
    await tester.pumpAndSettle();
    expect(find.byType(StageBaseSelectionScreen), findsOneWidget);
    await tester.enterText(find.byType(TextField), 'EgyptStage');
    await tester.pumpAndSettle();
    await tester.tap(
      find.byWidgetPredicate(
        (widget) => widget is Text && widget.data == 'EgyptStage',
      ),
    );
    await tester.pumpAndSettle();
    expect(find.byType(CustomStagePropertiesScreen), findsOneWidget);
    await _renameReturnEditAndReopen(
      tester,
      level,
      editor,
      prefix: 'RenamedCreated',
    );
  });

  testWidgets(
    'cancelling selection or base selection leaves the lawn unchanged',
    (tester) async {
      final level = _level();
      final editor = await _pumpEditor(tester, level);
      final before = level.toJson();
      await _openCustomPicker(tester);
      tester
          .widget<StageSelectionScreen>(find.byType(StageSelectionScreen))
          .onBack();
      await tester.pumpAndSettle();
      expect(find.byType(BasicInfoScreen), findsOneWidget);
      expect(level.toJson(), before);
      expect(editor.state.hasChanges, isFalse);

      await _openCustomPicker(tester);
      final l10n = AppLocalizations.of(
        tester.element(find.byType(StageSelectionScreen)),
      )!;
      await tester.tap(find.text(l10n.createCustomStage));
      await tester.pumpAndSettle();
      expect(find.byType(StageBaseSelectionScreen), findsOneWidget);
      tester
          .widget<StageBaseSelectionScreen>(
            find.byType(StageBaseSelectionScreen),
          )
          .onBack();
      await tester.pumpAndSettle();
      expect(find.byType(BasicInfoScreen), findsOneWidget);
      expect(find.byType(CustomStagePropertiesScreen), findsNothing);
      expect(level.toJson(), before);
      expect(editor.state.hasChanges, isFalse);
      expect(tester.takeException(), isNull);
    },
  );

  for (final alreadyActive in [false, true]) {
    testWidgets(
      'existing ${alreadyActive ? 'active' : 'unselected'} lawn refreshes after repeated alias edits',
      (tester) async {
        final preset = CustomStagePresetRepository.presets.first;
        final stage = PvzObject(
          aliases: ['ExistingStage'],
          objClass: preset.objclass,
          objData: CustomStageLevelUtils.cloneJson(preset.objdata),
        );
        final level = _level(stage: stage);
        if (alreadyActive) {
          (level.objects.first.objData as Map)['StageModule'] =
              'RTID(ExistingStage@CurrentLevel)';
        }
        final editor = await _pumpEditor(tester, level);
        await _openCustomPicker(tester);
        await tester.tap(find.text('ExistingStage'));
        await tester.pumpAndSettle();
        final properties = tester.widget<CustomStagePropertiesScreen>(
          find.byType(CustomStagePropertiesScreen),
        );
        expect(properties.alias, 'ExistingStage');
        expect(_stageRtid(level), 'RTID(ExistingStage@CurrentLevel)');
        expect(CustomStageLevelUtils.customStageObjectsInLevel(level), [
          same(stage),
        ]);
        await _renameReturnEditAndReopen(
          tester,
          level,
          editor,
          prefix: alreadyActive ? 'RenamedActive' : 'RenamedExisting',
        );
      },
    );
  }
}
