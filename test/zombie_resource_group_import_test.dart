import 'package:c_editor/data/custom_stage_level_utils.dart';
import 'package:c_editor/data/music_suffix_catalog.dart';
import 'package:c_editor/data/pvz_models.dart';
import 'package:c_editor/data/repository/custom_stage_preset_repository.dart';
import 'package:c_editor/data/repository/stage_catalog_repository.dart';
import 'package:c_editor/data/repository/zombie_properties_repository.dart';
import 'package:c_editor/data/repository/zombie_repository.dart';
import 'package:c_editor/l10n/app_localizations.dart';
import 'package:c_editor/l10n/resource_names.dart';
import 'package:c_editor/screens/editor/others/custom_stage_properties_screen.dart';
import 'package:c_editor/screens/select/stage_resource_group_import_screen.dart';
import 'package:c_editor/screens/select/zombie_selection_screen.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';

const _camelGroups = <String>[
  'ZombieEgyptBasicGroup',
  'ZombieEgyptCamelGroup',
  'ZombieEgyptCamelTouchGroup',
];

class _ImportedGroups {
  List<String>? groups;
  String? sourceAlias;
  Map<String, dynamic>? sourceObjdata;
  bool? applyAppearance;
  int calls = 0;

  void record({
    required List<String> groups,
    String? sourceStageAlias,
    Map<String, dynamic>? sourceStageObjdata,
    bool applySourceLawnAppearance = false,
  }) {
    calls++;
    this.groups = List.of(groups);
    sourceAlias = sourceStageAlias;
    sourceObjdata = sourceStageObjdata;
    applyAppearance = applySourceLawnAppearance;
  }
}

Future<void> _pump(
  WidgetTester tester,
  Widget home, {
  String locale = 'en',
  bool narrow = false,
}) async {
  tester.view.devicePixelRatio = 1;
  tester.view.physicalSize = narrow
      ? const Size(320, 900)
      : const Size(1200, 1000);
  addTearDown(tester.view.reset);
  await tester.pumpWidget(
    MaterialApp(
      locale: Locale(locale),
      localizationsDelegates: AppLocalizations.localizationsDelegates,
      supportedLocales: AppLocalizations.supportedLocales,
      builder: narrow
          ? (context, child) => MediaQuery(
              data: MediaQuery.of(
                context,
              ).copyWith(textScaler: const TextScaler.linear(2)),
              child: child!,
            )
          : null,
      home: home,
    ),
  );
  await tester.pumpAndSettle();
}

StageResourceGroupImportScreen _picker({
  required String bucket,
  required _ImportedGroups imported,
  StageResourceGroupImportMode mode = StageResourceGroupImportMode.fromZombie,
  Set<String> existing = const {},
  VoidCallback? onBack,
}) => StageResourceGroupImportScreen(
  mode: mode,
  stateBucketId: bucket,
  existingGroups: existing,
  onImport: imported.record,
  onBack: onBack ?? () {},
);

Future<void> _chooseZombie(WidgetTester tester, String id) async {
  tester
      .widget<ZombieSelectionScreen>(find.byType(ZombieSelectionScreen))
      .onZombieSelected(id);
  await tester.pumpAndSettle();
}

PvzObject _customStage() {
  final base = StageCatalogRepository.stageBaseOptions().firstWhere(
    (stage) => stage.alias == 'EgyptStage',
  );
  final data =
      CustomStageLevelUtils.cloneJson(base.objdata) as Map<String, dynamic>;
  data['ResourceGroupNames'] = ['KeepLoad', _camelGroups.first];
  data['GroupsToUnloadForAds'] = ['KeepUnload', _camelGroups.first];
  data['MusicSuffix'] = 'PreserveMusic';
  data['PreserveCustomData'] = {
    'nested': [1, 'unchanged'],
  };
  return PvzObject(
    aliases: ['ZombieImportStage'],
    objClass: base.objclass,
    objData: data,
  );
}

Future<void> _openImportMenu(
  WidgetTester tester, {
  required bool unload,
}) async {
  final menu = find.byKey(
    ValueKey('stage-resource-import-${unload ? 'unload' : 'load'}'),
  );
  await tester.ensureVisible(menu);
  await tester.pumpAndSettle();
  await tester.tap(menu);
  await tester.pumpAndSettle();
}

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();

  setUpAll(() async {
    SharedPreferences.setMockInitialValues({});
    await Future.wait([
      StageCatalogRepository.init(),
      CustomStagePresetRepository.init(),
      ZombiePropertiesRepository.init(),
      ZombieRepository().init(),
      ResourceNames.ensureLoaded(),
      MusicSuffixCatalog.init(),
    ]);
  });

  testWidgets('zombie search opens confirmation before importing its groups', (
    tester,
  ) async {
    final imported = _ImportedGroups();
    await _pump(tester, _picker(bucket: 'search-zombie', imported: imported));
    final l10n = lookupAppLocalizations(const Locale('en'));
    final picker = tester.widget<ZombieSelectionScreen>(
      find.byType(ZombieSelectionScreen),
    );
    expect(picker.multiSelect, isFalse);
    expect(picker.levelFile, isNull);
    expect(picker.editorCubit, isNull);
    expect(picker.pointSpawnOnly, isFalse);
    expect(find.byType(FloatingActionButton), findsNothing);

    await tester.enterText(find.byType(TextField), 'mummy');
    await tester.pumpAndSettle();
    final mummy = find.byWidgetPredicate(
      (widget) => widget is Text && widget.data == 'mummy',
    );
    expect(mummy, findsOneWidget);
    await tester.tap(mummy);
    await tester.pumpAndSettle();

    expect(find.text(l10n.importResourceGroupsFromZombieTitle), findsOneWidget);
    expect(
      find.text(
        l10n.importResourceGroupsFromZombieMessage(
          ResourceNames.lookupWithLocale('en', 'zombie_mummy'),
        ),
      ),
      findsOneWidget,
    );
    expect(find.byType(CheckboxListTile), findsNothing);
    expect(imported.calls, 0);
    await tester.tap(find.text(l10n.confirm));
    await tester.pumpAndSettle();

    expect(imported.calls, 1);
    expect(imported.groups, ['ZombieEgyptBasicGroup']);
    expect(imported.sourceAlias, isNull);
    expect(imported.sourceObjdata, isNull);
    expect(imported.applyAppearance, isFalse);
    expect(tester.takeException(), isNull);
  });

  for (final locale in ['en', 'zh', 'ru']) {
    testWidgets(
      '$locale zombie confirmation skips duplicates and adds all groups',
      (tester) async {
        final imported = _ImportedGroups();
        final existing = <String>{_camelGroups.first};
        await _pump(
          tester,
          _picker(
            bucket: 'partial-$locale',
            imported: imported,
            existing: existing,
          ),
          locale: locale,
          narrow: locale == 'ru',
        );
        final l10n = lookupAppLocalizations(Locale(locale));
        await _chooseZombie(tester, 'camel_onehump_touch');

        expect(
          find.text(l10n.importResourceGroupsFromZombieTitle),
          findsOneWidget,
        );
        expect(
          find.text(
            l10n.importResourceGroupsFromZombieMessage(
              ResourceNames.lookupWithLocale(
                locale,
                'zombie_camel_onehump_touch',
              ),
            ),
          ),
          findsOneWidget,
        );
        expect(
          find.text(l10n.importResourceGroupsFromZombieSkipped(1)),
          findsOneWidget,
        );
        final dialog = find.byType(AlertDialog);
        expect(
          find.descendant(of: dialog, matching: find.text(_camelGroups.first)),
          findsNothing,
        );
        expect(find.byType(CheckboxListTile), findsNothing);
        expect(imported.calls, 0);
        await tester.tap(find.text(l10n.confirm));
        await tester.pumpAndSettle();

        expect(imported.groups, _camelGroups.skip(1).toList());
        expect(imported.calls, 1);
        expect(imported.applyAppearance, isFalse);
        expect(existing, {_camelGroups.first});
        expect(tester.takeException(), isNull);
      },
    );
  }

  testWidgets(
    'all-present and unknown zombies show information without import',
    (tester) async {
      final imported = _ImportedGroups();
      await _pump(
        tester,
        _picker(
          bucket: 'empty-zombie-groups',
          imported: imported,
          existing: _camelGroups.toSet(),
        ),
      );
      final l10n = lookupAppLocalizations(const Locale('en'));
      for (final (id, message) in [
        ('camel_onehump_touch', l10n.importResourceGroupsFromZombieAllPresent),
        (
          'unknown_zombie_without_resource_groups',
          l10n.importResourceGroupsFromZombieNone,
        ),
      ]) {
        await _chooseZombie(tester, id);
        expect(find.text(message), findsOneWidget);
        expect(find.text(l10n.confirm), findsNothing);
        expect(find.byType(CheckboxListTile), findsNothing);
        await tester.tap(find.text(l10n.ok));
        await tester.pumpAndSettle();
        expect(find.byType(ZombieSelectionScreen), findsOneWidget);
        expect(imported.calls, 0);
      }
      expect(tester.takeException(), isNull);
    },
  );

  for (final unload in [false, true]) {
    testWidgets(
      'properties import appends to ${unload ? 'unload' : 'load'} list and closes picker',
      (tester) async {
        final stage = _customStage();
        final level = PvzLevelFile(objects: [stage]);
        final before =
            CustomStageLevelUtils.cloneJson(stage.objData)
                as Map<String, dynamic>;
        var changes = 0;
        await _pump(
          tester,
          CustomStagePropertiesScreen(
            alias: 'ZombieImportStage',
            levelFile: level,
            onChanged: () => changes++,
            onBack: () {},
          ),
        );
        await _openImportMenu(tester, unload: unload);
        final entries = tester
            .widgetList<PopupMenuItem<StageResourceGroupImportMode>>(
              find.byType(PopupMenuItem<StageResourceGroupImportMode>),
            );
        expect(entries.map((item) => item.value), [
          StageResourceGroupImportMode.fromStage,
          StageResourceGroupImportMode.fromZombie,
          StageResourceGroupImportMode.global,
        ]);
        final l10n = lookupAppLocalizations(const Locale('en'));
        await tester.tap(find.text(l10n.importResourceGroupFromZombie));
        await tester.pumpAndSettle();
        expect(
          tester
              .widget<StageResourceGroupImportScreen>(
                find.byType(StageResourceGroupImportScreen),
              )
              .existingGroups,
          (before[unload ? 'GroupsToUnloadForAds' : 'ResourceGroupNames']
                  as List)
              .toSet(),
        );
        await _chooseZombie(tester, 'camel_onehump_touch');
        expect(stage.objData, before);
        expect(changes, 0);
        await tester.tap(find.text(l10n.confirm));
        await tester.pumpAndSettle();

        final target = unload ? 'GroupsToUnloadForAds' : 'ResourceGroupNames';
        final expected = {
          ...before,
          target: [...before[target] as List, ..._camelGroups.skip(1)],
        };
        expect(stage.objData, expected);
        expect(stage.aliases, ['ZombieImportStage']);
        expect(level.objects, [same(stage)]);
        expect(changes, 1);
        expect(find.byType(CustomStagePropertiesScreen), findsOneWidget);
        expect(
          find.byType(StageResourceGroupImportScreen, skipOffstage: false),
          findsNothing,
        );
        expect(find.byType(ZombieSelectionScreen), findsNothing);
        expect(tester.takeException(), isNull);
      },
    );
  }

  testWidgets(
    'cancelling confirmation and backing out leaves stage unchanged',
    (tester) async {
      final stage = _customStage();
      final level = PvzLevelFile(objects: [stage]);
      final before = CustomStageLevelUtils.cloneJson(level.toJson());
      var changes = 0;
      await _pump(
        tester,
        CustomStagePropertiesScreen(
          alias: 'ZombieImportStage',
          levelFile: level,
          onChanged: () => changes++,
          onBack: () {},
        ),
      );
      final l10n = lookupAppLocalizations(const Locale('en'));
      await _openImportMenu(tester, unload: false);
      await tester.tap(find.text(l10n.importResourceGroupFromZombie));
      await tester.pumpAndSettle();
      await _chooseZombie(tester, 'camel_onehump_touch');
      await tester.tap(find.text(l10n.cancel));
      await tester.pumpAndSettle();
      expect(find.byType(AlertDialog), findsNothing);
      expect(find.byType(ZombieSelectionScreen), findsOneWidget);
      expect(level.toJson(), before);
      expect(changes, 0);
      tester
          .widget<ZombieSelectionScreen>(find.byType(ZombieSelectionScreen))
          .onBack();
      await tester.pumpAndSettle();
      expect(find.byType(CustomStagePropertiesScreen), findsOneWidget);
      expect(find.byType(StageResourceGroupImportScreen), findsNothing);
      expect(level.toJson(), before);
      expect(changes, 0);
      expect(tester.takeException(), isNull);
    },
  );

  testWidgets('global search includes a zombie-only resource group', (
    tester,
  ) async {
    const group = 'ZombieEgyptCamelTouchGroup';
    final stageGroups = <String>{
      for (final section in StageCatalogRepository.sections)
        for (final stage in section.implementations) ...[
          ...CustomStageLevelUtils.stringList(
            stage.objdata['ResourceGroupNames'],
          ),
          ...CustomStageLevelUtils.stringList(
            stage.objdata['GroupsToUnloadForAds'],
          ),
        ],
      ...CustomStagePresetRepository.resourceGroups,
    };
    expect(stageGroups, isNot(contains(group)));
    final imported = _ImportedGroups();
    await _pump(
      tester,
      _picker(
        bucket: 'global-zombie-only',
        mode: StageResourceGroupImportMode.global,
        imported: imported,
      ),
    );
    await tester.enterText(find.byType(TextField), group);
    await tester.pumpAndSettle();
    final tile = find.byWidgetPredicate(
      (widget) =>
          widget is ListTile &&
          widget.subtitle is Text &&
          (widget.subtitle as Text).data == group,
    );
    expect(tile, findsOneWidget);
    await tester.tap(tile);
    await tester.pumpAndSettle();
    expect(imported.groups, [group]);
    expect(imported.applyAppearance, isFalse);
    expect(tester.takeException(), isNull);
  });

  testWidgets('stage import retains its optional lawn appearance checkbox', (
    tester,
  ) async {
    final imported = _ImportedGroups();
    await _pump(
      tester,
      _picker(
        bucket: 'stage-appearance-regression',
        mode: StageResourceGroupImportMode.fromStage,
        imported: imported,
      ),
    );
    await tester.enterText(find.byType(TextField), 'EgyptStage');
    await tester.pumpAndSettle();
    await tester.tap(
      find.byWidgetPredicate(
        (widget) => widget is Text && widget.data == 'EgyptStage',
      ),
    );
    await tester.pumpAndSettle();
    final checkbox = find.byType(CheckboxListTile);
    expect(checkbox, findsOneWidget);
    expect(tester.widget<CheckboxListTile>(checkbox).value, isFalse);
    await tester.ensureVisible(checkbox);
    await tester.tap(checkbox);
    await tester.pumpAndSettle();
    await tester.tap(
      find.text(lookupAppLocalizations(const Locale('en')).confirm),
    );
    await tester.pumpAndSettle();
    expect(imported.applyAppearance, isTrue);
    expect(imported.sourceAlias, 'EgyptStage');
    expect(imported.sourceObjdata, isNotNull);
    expect(imported.groups, isNotEmpty);
    expect(tester.takeException(), isNull);
  });
}
