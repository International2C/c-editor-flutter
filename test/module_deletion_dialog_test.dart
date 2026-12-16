import 'package:c_editor/data/module_instance_utils.dart';
import 'package:c_editor/data/pvz_models.dart';
import 'package:c_editor/l10n/app_localizations.dart';
import 'package:c_editor/l10n/resource_names.dart';
import 'package:c_editor/screens/editor/tabs/level_settings_tab.dart';
import 'package:c_editor/theme/app_theme.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

const _rtid = 'RTID(Manager@CurrentLevel)';

({LevelDefinitionData definition, PvzLevelFile file}) _level({
  bool shared = false,
}) {
  final definition = LevelDefinitionData(modules: [_rtid]);
  return (
    definition: definition,
    file: PvzLevelFile(
      objects: [
        PvzObject(
          aliases: ['LevelDefinition'],
          objClass: 'LevelDefinition',
          objData: definition.toJson(),
        ),
        PvzObject(
          aliases: ['Manager'],
          objClass: 'WaveManagerModuleProperties',
          objData: {'WaveManagerProps': 'RTID(Waves@CurrentLevel)'},
        ),
        PvzObject(
          aliases: ['Waves'],
          objClass: 'WaveManagerProperties',
          objData: {
            'Waves': [
              ['RTID(Event@CurrentLevel)'],
            ],
          },
        ),
        PvzObject(
          aliases: ['Event'],
          objClass: 'SpawnZombiesJitteredWaveActionProps',
          objData: {},
        ),
        if (shared)
          PvzObject(
            aliases: ['OtherOwner'],
            objClass: 'LevelEscalationModuleProperties',
            objData: {'WaveManagerProps': 'RTID(Waves@CurrentLevel)'},
          ),
      ],
    ),
  );
}

({LevelDefinitionData definition, PvzLevelFile file}) _ownedLevel({
  required String moduleClass,
  required String referenceField,
  required PvzObject child,
  bool listReference = false,
}) {
  final definition = LevelDefinitionData(modules: [_rtid]);
  final reference = 'RTID(${child.aliases!.first}@CurrentLevel)';
  return (
    definition: definition,
    file: PvzLevelFile(
      objects: [
        PvzObject(
          aliases: ['LevelDefinition'],
          objClass: 'LevelDefinition',
          objData: definition.toJson(),
        ),
        PvzObject(
          aliases: ['Manager'],
          objClass: moduleClass,
          objData: {
            referenceField: listReference ? [reference] : reference,
          },
        ),
        child,
      ],
    ),
  );
}

Future<void> _pump(
  WidgetTester tester,
  LevelDefinitionData definition,
  PvzLevelFile file, {
  String language = 'en',
  Size size = const Size(900, 1100),
}) async {
  tester.view.physicalSize = size;
  tester.view.devicePixelRatio = 1;
  addTearDown(tester.view.reset);
  await tester.pumpWidget(
    MaterialApp(
      theme: lightTheme,
      locale: Locale(language),
      localizationsDelegates: AppLocalizations.localizationsDelegates,
      supportedLocales: AppLocalizations.supportedLocales,
      home: Scaffold(
        body: LevelSettingsTab(
          levelDef: definition,
          objectMap: {
            for (final object in file.objects)
              for (final alias in object.aliases ?? const <String>[])
                alias: object,
          },
          issues: const [],
          onEditBasicInfo: () {},
          onEditModule: (_) {},
          onRemoveModule: (_) => fail('Use the deletion choice callback.'),
          onRemoveModuleWithRelated: (rtid, removeRelated) {
            ModuleInstanceUtils.removeModule(
              levelFile: file,
              levelDef: definition,
              rtid: rtid,
              removeRelated: removeRelated,
            );
          },
          onReorderModules:
              ({
                required isCoreSection,
                required oldIndex,
                required newIndex,
              }) {},
          onNavigateToAddModule: () {},
        ),
      ),
    ),
  );
  await tester.pumpAndSettle();
  final l10n = lookupAppLocalizations(Locale(language));
  await tester.tap(find.byTooltip(l10n.removeModule).first);
  await tester.pumpAndSettle();
}

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();
  setUpAll(ResourceNames.ensureLoaded);

  testWidgets('cancel preserves module and all related objects', (
    tester,
  ) async {
    final level = _level();
    final l10n = lookupAppLocalizations(const Locale('en'));
    await _pump(tester, level.definition, level.file);
    expect(find.text(l10n.removeModuleRelatedTitle), findsOneWidget);
    expect(
      find.text('Waves (${l10n.localObjectWaveContainer})'),
      findsOneWidget,
    );
    expect(find.text('WaveManagerProperties'), findsOneWidget);
    expect(
      find.text(
        'Event (${l10n.eventTitle_SpawnZombiesJitteredWaveActionProps})',
      ),
      findsOneWidget,
    );
    expect(find.text('SpawnZombiesJitteredWaveActionProps'), findsOneWidget);
    await tester.tap(find.text(l10n.cancel));
    await tester.pumpAndSettle();
    expect(find.byType(AlertDialog), findsNothing);
    expect(level.file.objects, hasLength(4));
    expect(level.definition.modules, [_rtid]);
  });

  testWidgets('module-only choice retains its container and events', (
    tester,
  ) async {
    final level = _level();
    final l10n = lookupAppLocalizations(const Locale('en'));
    await _pump(tester, level.definition, level.file);
    await tester.tap(find.text(l10n.removeModuleOnly));
    await tester.pumpAndSettle();
    expect(level.definition.modules, isEmpty);
    expect(level.file.objects.map((object) => object.aliases!.first), [
      'LevelDefinition',
      'Waves',
      'Event',
    ]);
  });

  testWidgets('cascade choice removes the listed container and events', (
    tester,
  ) async {
    final level = _level();
    final l10n = lookupAppLocalizations(const Locale('en'));
    await _pump(tester, level.definition, level.file);
    await tester.tap(find.text(l10n.removeModuleAndRelated));
    await tester.pumpAndSettle();
    expect(level.definition.modules, isEmpty);
    expect(level.file.objects.single.objClass, 'LevelDefinition');
  });

  testWidgets('shared container is kept without offering it for deletion', (
    tester,
  ) async {
    final level = _level(shared: true);
    final l10n = lookupAppLocalizations(const Locale('en'));
    await _pump(tester, level.definition, level.file);
    expect(find.text(l10n.removeModuleRelatedTitle), findsNothing);
    expect(find.text(l10n.removeModuleAndRelated), findsNothing);
    await tester.tap(find.text(l10n.confirmRemove));
    await tester.pumpAndSettle();
    expect(level.file.objects.map((object) => object.aliases!.first), [
      'LevelDefinition',
      'Waves',
      'Event',
      'OtherOwner',
    ]);
  });

  for (final language in ['zh', 'en', 'ru']) {
    testWidgets('related deletion dialog fits a narrow $language screen', (
      tester,
    ) async {
      final level = _level();
      final l10n = lookupAppLocalizations(Locale(language));
      await _pump(
        tester,
        level.definition,
        level.file,
        language: language,
        size: const Size(360, 800),
      );
      expect(find.text(l10n.removeModuleRelatedTitle), findsOneWidget);
      expect(find.text(l10n.removeModuleOnly), findsOneWidget);
      expect(find.text(l10n.removeModuleAndRelated), findsOneWidget);
      expect(
        find.text('Waves (${l10n.localObjectWaveContainer})'),
        findsOneWidget,
      );
      expect(
        find.text(
          'Event (${l10n.eventTitle_SpawnZombiesJitteredWaveActionProps})',
        ),
        findsOneWidget,
      );
      expect(tester.takeException(), isNull);
    });
  }

  testWidgets('related configuration and layout use localized type labels', (
    tester,
  ) async {
    final l10n = lookupAppLocalizations(const Locale('zh'));
    for (final fixture in [
      (
        moduleClass: 'GladiatorRowModuleProperties',
        field: 'BaseConfig',
        childClass: 'GladiatorRowModuleProperties',
        title: l10n.localObjectGladiatorConfig,
      ),
      (
        moduleClass: 'MoldColonyChallengeProps',
        field: 'Locations',
        childClass: 'BoardGridMapProps',
        title: l10n.localObjectMoldLayout,
      ),
    ]) {
      final child = PvzObject(
        aliases: ['CustomLayout', 'LegacyLayout'],
        objClass: fixture.childClass,
        objData: <String, dynamic>{'FutureValue': 7},
      );
      final level = _ownedLevel(
        moduleClass: fixture.moduleClass,
        referenceField: fixture.field,
        child: child,
      );
      await _pump(tester, level.definition, level.file, language: 'zh');
      expect(
        find.text('CustomLayout, LegacyLayout (${fixture.title})'),
        findsOneWidget,
      );
      expect(find.text(fixture.childClass), findsOneWidget);
      await tester.tap(find.text(l10n.cancel));
      await tester.pumpAndSettle();
      expect(child.aliases, ['CustomLayout', 'LegacyLayout']);
      expect(child.objData, {'FutureValue': 7});
      await tester.pumpWidget(const SizedBox());
    }
  });

  testWidgets('related challenges reuse their translated challenge title', (
    tester,
  ) async {
    const childClass = 'StarChallengePlantsSurviveProps';
    final child = PvzObject(
      aliases: ['SurvivalGoal'],
      objClass: childClass,
      objData: <String, dynamic>{},
    );
    final level = _ownedLevel(
      moduleClass: 'StarChallengeModuleProperties',
      referenceField: 'Challenges',
      listReference: true,
      child: child,
    );
    final title = ResourceNames.lookupWithLocale(
      'zh',
      'starChallenge_${childClass}_title',
    );
    await _pump(tester, level.definition, level.file, language: 'zh');
    expect(find.text('SurvivalGoal ($title)'), findsOneWidget);
    expect(find.text(childClass), findsOneWidget);
    expect(tester.takeException(), isNull);
  });
}
