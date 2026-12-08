import 'package:c_editor/data/level_parser.dart';
import 'package:c_editor/data/pvz_models.dart';
import 'package:c_editor/l10n/app_localizations.dart';
import 'package:c_editor/screens/editor/modules/sun_dropper_properties_screen.dart';
import 'package:c_editor/screens/editor/modules/witch_module_properties_screen.dart';
import 'package:c_editor/widgets/editor_object_alias.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

typedef _Module = ({String objClass, String defaultAlias});

const _modules = <_Module>[
  (objClass: 'TimeEnergyModuleProperties', defaultAlias: 'TimeEnergy'),
  (
    objClass: 'MoonLifeSupportSystemProperties',
    defaultAlias: 'MoonLifeSupportSystemModule',
  ),
  (objClass: 'SunDropperProperties', defaultAlias: 'DefaultSunDropper'),
  (objClass: 'WitchModuleProperties', defaultAlias: 'WitchModule'),
];

class _Fixture {
  _Fixture(this.module, {Map<String, dynamic> data = const {}}) {
    oldAlias = 'Custom${module.defaultAlias}';
    renamedAlias = 'Renamed${module.defaultAlias}';
    oldRtid = 'RTID($oldAlias@CurrentLevel)';
    renamedRtid = 'RTID($renamedAlias@CurrentLevel)';
    cachedDefinition = LevelDefinitionData(
      name: 'Name when this editor opened',
      description: 'Description when this editor opened',
      modules: [beforeRtid, oldRtid, afterRtid],
      extraFields: {
        'OriginalExtension': {'preserve': true},
      },
    );
    definitionObject = PvzObject(
      aliases: ['LevelDefinition'],
      objClass: 'LevelDefinition',
      objData: cachedDefinition.toJson(),
    );
    moduleObject = PvzObject(
      aliases: [oldAlias],
      objClass: module.objClass,
      objData: Map<String, dynamic>.from(data),
    );
    level = PvzLevelFile(objects: [definitionObject, moduleObject]);
  }

  static const beforeRtid = 'RTID(KeepBefore@LevelModules)';
  static const afterRtid = 'RTID(KeepAfter@LevelModules)';
  static const addedRtid = 'RTID(AddedWhileEditorWasOpen@LevelModules)';
  static const laterRtid = 'RTID(AddedAfterRevert@LevelModules)';

  final _Module module;
  late final String oldAlias;
  late final String renamedAlias;
  late final String oldRtid;
  late final String renamedRtid;
  late final LevelDefinitionData cachedDefinition;
  late final PvzObject definitionObject;
  late final PvzObject moduleObject;
  late final PvzLevelFile level;

  Map<String, dynamic> get rawDefinition =>
      Map<String, dynamic>.from(definitionObject.objData as Map);

  void rename() => renameLevelObjectAlias(
    levelFile: level,
    oldAlias: oldAlias,
    newAlias: renamedAlias,
    onChanged: () {},
  );

  void changeDefinitionElsewhere({required bool afterRevert}) {
    final live = LevelDefinitionData.fromJson(rawDefinition);
    live.name = afterRevert ? 'Latest name' : 'Name edited elsewhere';
    live.description = afterRevert
        ? 'Latest description'
        : 'Description edited elsewhere';
    live.modules = afterRevert
        ? [...live.modules, laterRtid]
        : [live.modules.first, addedRtid, ...live.modules.skip(1)];
    live.extraFields['ConcurrentExtension'] = {'revision': afterRevert ? 2 : 1};
    definitionObject.objData = live.toJson();
  }
}

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();

  for (final module in _modules) {
    test(
      '${module.objClass} mode toggles merge a renamed, newer definition',
      () {
        final fixture = _Fixture(module, data: {'ModuleValue': 8});
        fixture.rename();
        fixture.changeDefinitionElsewhere(afterRevert: false);
        // The open screen still owns both the old route RTID and its old model.
        expect(fixture.cachedDefinition.modules, contains(fixture.oldRtid));
        expect(fixture.rawDefinition['Modules'], contains(fixture.renamedRtid));
        final builtInRtid = 'RTID(${module.defaultAlias}@LevelModules)';
        final localRtid = 'RTID(${module.defaultAlias}@CurrentLevel)';
        var aliasUpdates = 0;
        final result = revertToggleableModuleToLevelModules(
          levelFile: fixture.level,
          levelDef: fixture.cachedDefinition,
          currentRtid: fixture.oldRtid,
          currentAlias: fixture.renamedAlias,
          defaultAlias: module.defaultAlias,
          onAliasUpdated: () => aliasUpdates++,
        );
        final revertedModules = [
          _Fixture.beforeRtid,
          _Fixture.addedRtid,
          builtInRtid,
          _Fixture.afterRtid,
        ];
        expect(result, builtInRtid);
        expect(aliasUpdates, 1);
        expect(fixture.rawDefinition['Modules'], revertedModules);
        expect(fixture.cachedDefinition.modules, revertedModules);
        expect(fixture.rawDefinition['Name'], 'Name edited elsewhere');
        expect(
          fixture.rawDefinition['Description'],
          'Description edited elsewhere',
        );
        expect(fixture.rawDefinition['OriginalExtension'], {'preserve': true});
        expect(fixture.rawDefinition['ConcurrentExtension'], {'revision': 1});
        expect(
          fixture.level.objects.where(
            (object) => object.objClass == module.objClass,
          ),
          isEmpty,
        );
        expect(
          fixture.rawDefinition['Modules'],
          isNot(contains(fixture.oldRtid)),
        );
        expect(
          fixture.rawDefinition['Modules'],
          isNot(contains(fixture.renamedRtid)),
        );

        fixture.changeDefinitionElsewhere(afterRevert: true);
        final expectedModules = [
          _Fixture.beforeRtid,
          _Fixture.addedRtid,
          localRtid,
          _Fixture.afterRtid,
          _Fixture.laterRtid,
        ];
        for (var attempt = 0; attempt < 2; attempt++) {
          final customRtid = enableToggleableModuleCustomLevel(
            levelFile: fixture.level,
            levelDef: fixture.cachedDefinition,
            currentRtid: builtInRtid,
            currentAlias: module.defaultAlias,
            defaultAlias: module.defaultAlias,
            objClass: module.objClass,
            objData: {'ModuleValue': 12},
          );
          expect(customRtid, localRtid);
          expect(fixture.rawDefinition['Modules'], expectedModules);
          expect(fixture.cachedDefinition.modules, expectedModules);
          expect(fixture.rawDefinition['Name'], 'Latest name');
          expect(fixture.rawDefinition['Description'], 'Latest description');
          expect(fixture.rawDefinition['OriginalExtension'], {
            'preserve': true,
          });
          expect(fixture.rawDefinition['ConcurrentExtension'], {'revision': 2});
          final objects = fixture.level.objects
              .where((object) => object.objClass == module.objClass)
              .toList();
          expect(objects, hasLength(1));
          expect(objects.single.aliases, [module.defaultAlias]);
          expect(objects.single.objData, {'ModuleValue': 12});
          expect(
            LevelParser.parseLevel(fixture.level).levelDef!.modules,
            expectedModules,
          );
        }
      },
    );
  }

  for (final sun in [true, false]) {
    testWidgets(
      '${sun ? 'SunDropper' : 'Witch'} parameter edits write the renamed object',
      (tester) async {
        tester.view.devicePixelRatio = 1;
        tester.view.physicalSize = const Size(1000, 1400);
        addTearDown(tester.view.reset);
        final module = _modules[sun ? 2 : 3];
        final fixture = _Fixture(
          module,
          data: sun
              ? SunDropperPropertiesData().toJson()
              : WitchModulePropertiesData().toJson(),
        );
        var changes = 0;
        await tester.pumpWidget(
          MaterialApp(
            locale: const Locale('en'),
            localizationsDelegates: AppLocalizations.localizationsDelegates,
            supportedLocales: AppLocalizations.supportedLocales,
            home: sun
                ? SunDropperPropertiesScreen(
                    rtid: fixture.oldRtid,
                    levelFile: fixture.level,
                    levelDef: fixture.cachedDefinition,
                    onChanged: () => changes++,
                    onBack: () {},
                  )
                : WitchModulePropertiesScreen(
                    rtid: fixture.oldRtid,
                    levelFile: fixture.level,
                    levelDef: fixture.cachedDefinition,
                    onChanged: () => changes++,
                    onBack: () {},
                  ),
          ),
        );
        await tester.pumpAndSettle();
        final aliasField = find.descendant(
          of: find.byType(EditorAliasInputField),
          matching: find.byType(TextField),
        );
        await tester.ensureVisible(aliasField);
        await tester.enterText(aliasField, fixture.renamedAlias);
        await tester.testTextInput.receiveAction(TextInputAction.done);
        await tester.pumpAndSettle();
        final l10n = lookupAppLocalizations(const Locale('en'));
        expect(find.byType(AlertDialog), findsOneWidget);
        await tester.tap(find.widgetWithText(FilledButton, l10n.confirm));
        await tester.pumpAndSettle();
        expect(fixture.moduleObject.aliases, [fixture.renamedAlias]);
        expect(fixture.rawDefinition['Modules'], contains(fixture.renamedRtid));
        expect(
          fixture.rawDefinition['Modules'],
          isNot(contains(fixture.oldRtid)),
        );
        final afterRenameChanges = changes;

        // No host rebuild supplies a replacement rtid after the rename: this
        // remains the same screen, and its numeric edits must use its live alias.
        final field = find.byWidgetPredicate(
          (widget) =>
              widget is TextField &&
              widget.controller?.text == (sun ? '2.0' : '20.0'),
        );
        await tester.ensureVisible(field);
        await tester.enterText(field, '37.5');
        await tester.pumpAndSettle();
        final nativeField = sun ? 'InitialSunDropDelay' : 'WitchSpawnInterval';
        expect((fixture.moduleObject.objData as Map)[nativeField], 37.5);
        expect(changes, greaterThan(afterRenameChanges));
        final restored = PvzLevelFile.fromJson(fixture.level.toJson());
        final savedModule = restored.objects.singleWhere(
          (object) => object.aliases?.contains(fixture.renamedAlias) == true,
        );
        expect((savedModule.objData as Map)[nativeField], 37.5);
        expect(
          restored.objects.where(
            (object) => object.objClass == module.objClass,
          ),
          hasLength(1),
        );
        expect(tester.takeException(), isNull);
      },
    );
  }
}
