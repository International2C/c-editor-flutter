import 'package:c_editor/data/firework_event_data.dart';
import 'package:c_editor/data/grid_item_discovery.dart';
import 'package:c_editor/data/level_parser.dart';
import 'package:c_editor/data/pvz_models.dart';
import 'package:c_editor/data/registry/event_registry.dart';
import 'package:c_editor/data/registry/module_registry.dart';
import 'package:c_editor/data/registry/object_order_registry.dart';
import 'package:c_editor/data/repository/grid_item_repository.dart';
import 'package:c_editor/data/repository/reference_repository.dart';
import 'package:c_editor/data/zombie_discovery.dart';
import 'package:c_editor/l10n/app_localizations.dart';
import 'package:c_editor/l10n/resource_names.dart';
import 'package:c_editor/screens/select/event_selection_screen.dart';
import 'package:c_editor/screens/select/module_selection_screen.dart';
import 'package:c_editor/widgets/asset_image.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();
  setUpAll(() async {
    await ReferenceRepository.init();
    await GridItemRepository.init();
    await ResourceNames.ensureLoaded();
  });

  test(
    'spacetime energy defaults to the built-in special-mechanism module',
    () {
      final metadata = ModuleRegistry.getMetadata('TimeEnergyModuleProperties');
      expect(metadata.category, ModuleCategory.gimmick);
      expect(metadata.defaultSource, 'LevelModules');
      expect(metadata.defaultAlias, 'TimeEnergy');
      expect(metadata.initialData, isNull);
      expect(metadata.allowMultiple, isFalse);
      expect(
        ReferenceRepository.instance.getObjClass(metadata.defaultAlias),
        metadata.objClass,
      );
      const expected = [
        'GladiatorRowModuleProperties',
        'TimeEnergyModuleProperties',
        'WitchModuleProperties',
      ];
      final modules = ModuleRegistry.all
          .map((module) => module.objClass)
          .toList();
      final start = modules.indexOf(expected.first);
      expect(modules.sublist(start, start + expected.length), expected);
      final firstPriority = ObjectOrderRegistry.getPriority(expected.first);
      expect(expected.map(ObjectOrderRegistry.getPriority), [
        firstPriority,
        firstPriority + 1,
        firstPriority + 2,
      ]);
    },
  );

  test(
    'seasonal events use Material event icons and independent factories',
    () {
      for (final kind in FireworkEventKind.values) {
        final metadata = EventRegistry.getByObjClass(kind.objClass)!;
        expect(metadata.category, EventCategory.gridItemSpawn);
        final first = metadata.initialDataFactory() as FireworkEventData;
        final second = metadata.initialDataFactory() as FireworkEventData;
        first.placements.add(newFireworkPlacement(column: 9, row: 5));
        expect(second.toJson(), {kind.listKey: []});
        expect(
          metadata.summaryProvider!(
            PvzObject(objClass: kind.objClass, objData: first.toJson()),
          ),
          '1',
        );
        expect(metadata.assetIconPath, isNull);
        expect(metadata.icon.fontFamily, 'MaterialIcons');
        expect(
          GridItemRepository.getIconPath(kind.iconType),
          'assets/images/griditems/${kind.iconType}.webp',
        );
        expect(GridItemRepository.isValid(kind.iconType), isTrue);
        expect(
          GridItemRepository.allItems.map((item) => item.typeName),
          isNot(contains(kind.iconType)),
          reason: 'damage must be configured through the seasonal event',
        );
        for (final locale in ['zh', 'en', 'ru']) {
          final key = 'griditem_${kind.iconType}';
          expect(ResourceNames.lookupWithLocale(locale, key), isNot(key));
        }
      }
    },
  );

  test(
    'overview identifies seasonal items without treating them as zombies',
    () {
      final events = [
        for (final kind in FireworkEventKind.values)
          PvzObject(
            aliases: [kind.name],
            objClass: kind.objClass,
            objData: {
              kind.listKey: [
                {...newFireworkPlacement(), 'FutureZombieType': 'mummy'},
              ],
            },
          ),
      ];
      final level = PvzLevelFile(
        objects: [
          PvzObject(
            objClass: 'LevelDefinition',
            objData: LevelDefinitionData().toJson(),
          ),
          PvzObject(
            aliases: ['WaveManager'],
            objClass: 'WaveManagerProperties',
            objData: {
              'Waves': [
                [
                  for (final kind in FireworkEventKind.values)
                    'RTID(${kind.name}@CurrentLevel)',
                ],
              ],
            },
          ),
          ...events,
        ],
      );
      final parsed = LevelParser.parseLevel(level);
      expect(GridItemDiscovery.discoverGridItems(level), {
        'firecracker',
        'summerfireworks',
      });
      expect(ZombieDiscovery.discoverZombies(level, parsed), isEmpty);
      expect(
        ZombieDiscovery.discoverEvents(parsed),
        containsAll(events.map((event) => event.objClass)),
      );
      for (var index = 0; index < events.length; index++) {
        events[index].objData = {FireworkEventKind.values[index].listKey: []};
      }
      expect(GridItemDiscovery.discoverGridItems(level), isEmpty);
    },
  );

  for (final locale in ['zh', 'en', 'ru']) {
    testWidgets(
      'new module and events are selectable and localized in $locale',
      (tester) async {
        tester.view.physicalSize = const Size(1100, 900);
        tester.view.devicePixelRatio = 1;
        addTearDown(tester.view.reset);
        final l10n = lookupAppLocalizations(Locale(locale));
        ModuleSelectionResult? selectedModule;
        await tester.pumpWidget(
          MaterialApp(
            locale: Locale(locale),
            localizationsDelegates: AppLocalizations.localizationsDelegates,
            supportedLocales: AppLocalizations.supportedLocales,
            home: Builder(
              builder: (context) => Scaffold(
                body: TextButton(
                  onPressed: () async {
                    selectedModule = await Navigator.of(context)
                        .push<ModuleSelectionResult>(
                          MaterialPageRoute(
                            builder: (_) => ModuleSelectionScreen(
                              existingObjClasses: const {},
                              stateBucketId: 'time-energy-$locale',
                            ),
                          ),
                        );
                  },
                  child: const Text('ADD MODULE'),
                ),
              ),
            ),
          ),
        );
        await tester.tap(find.text('ADD MODULE'));
        await tester.pumpAndSettle();
        await tester.enterText(
          find.byType(TextField),
          'TimeEnergyModuleProperties',
        );
        await tester.pumpAndSettle();
        expect(
          find.text(l10n.moduleDesc_TimeEnergyModuleProperties),
          findsOneWidget,
        );
        await tester.tap(
          find.text(l10n.moduleTitle_TimeEnergyModuleProperties),
        );
        await tester.pumpAndSettle();
        expect(selectedModule?.metadata.defaultSource, 'LevelModules');

        for (final kind in FireworkEventKind.values) {
          EventMetadata? selectedEvent;
          final level = PvzLevelFile(objects: []);
          await tester.pumpWidget(
            MaterialApp(
              key: ValueKey('$locale-${kind.name}'),
              locale: Locale(locale),
              localizationsDelegates: AppLocalizations.localizationsDelegates,
              supportedLocales: AppLocalizations.supportedLocales,
              home: EventSelectionScreen(
                waveIndex: 1,
                levelFile: level,
                onEventSelected: (metadata) => selectedEvent = metadata,
                onBack: () {},
              ),
            ),
          );
          await tester.pumpAndSettle();
          await tester.enterText(find.byType(TextField), kind.objClass);
          await tester.pumpAndSettle();
          final title = kind == FireworkEventKind.springFirecrackers
              ? l10n.eventTitle_NewYearFireCrackerWaveActionProps
              : l10n.eventTitle_SummerFireworksWaveActionProps;
          expect(find.text(title), findsOneWidget);
          final eventCard = find
              .ancestor(of: find.text(title), matching: find.byType(Card))
              .first;
          expect(
            find.descendant(
              of: eventCard,
              matching: find.byIcon(
                EventRegistry.getByObjClass(kind.objClass)!.icon,
              ),
            ),
            findsOneWidget,
          );
          expect(
            find.descendant(
              of: eventCard,
              matching: find.byType(AssetImageWidget),
            ),
            findsNothing,
          );
          await tester.tap(find.text(title));
          await tester.pumpAndSettle();
          expect(selectedEvent?.defaultObjClass, kind.objClass);
        }
        expect(tester.takeException(), isNull);
      },
    );
  }
}
