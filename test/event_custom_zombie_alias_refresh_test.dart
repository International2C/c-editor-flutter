import 'dart:async';
import 'dart:convert';

import 'package:c_editor/data/pvz_alias_utils.dart';
import 'package:c_editor/data/pvz_models.dart';
import 'package:c_editor/data/repository/grid_item_repository.dart';
import 'package:c_editor/data/repository/reference_repository.dart';
import 'package:c_editor/data/repository/zombie_properties_repository.dart';
import 'package:c_editor/data/repository/zombie_repository.dart';
import 'package:c_editor/l10n/app_localizations.dart';
import 'package:c_editor/l10n/resource_names.dart';
import 'package:c_editor/screens/editor/events/grid_item_spawn_event_screen.dart';
import 'package:c_editor/screens/editor/events/hamster_zombie_event_screen.dart';
import 'package:c_editor/screens/editor/events/storm_event_screen.dart';
import 'package:c_editor/widgets/custom_zombie_properties_actions.dart';
import 'package:c_editor/widgets/editor_components.dart';
import 'package:c_editor/widgets/zombie_flat_lane_drag_drop_editor.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';

enum _Spawner { gridItem, storm, hamsterball }

const _oldAlias = 'CustomMummy';
const _newAlias = 'RenamedMummy';
const _oldRtid = 'RTID($_oldAlias@CurrentLevel)';
const _newRtid = 'RTID($_newAlias@CurrentLevel)';

class _Fixture {
  _Fixture(this.spawner) {
    final (objClass, data) = switch (spawner) {
      _Spawner.gridItem => (
        'SpawnZombiesFromGridItemSpawnerProps',
        SpawnZombiesFromGridItemData(
          waveStartMessage: 'before-edit',
          zombieSpawnWaitTime: 4,
          jitterOffsets: 'RTID(PreservedOffsets@CurrentLevel)',
          zombieSpawnPattern: 'PreservedImportedPattern',
          fixedOffset: 0.25,
          gridTypes: ['RTID(gravestone_egypt@GridItemTypes)'],
          zombies: [ZombieSpawnData(type: _oldRtid, level: 3)],
        ).toJson(),
      ),
      _Spawner.storm => (
        'StormZombieSpawnerProps',
        StormZombieSpawnerPropsData(
          columnStart: 2,
          columnEnd: 8,
          groupSize: 2,
          timeBetweenGroups: 4,
          type: 'snowstorm',
          zombies: [StormZombieData(type: _oldRtid, level: 7)],
        ).toJson(),
      ),
      _Spawner.hamsterball => (
        'HamsterZombieSpawnerProps',
        HamsterZombieSpawnerPropsData(
          groupSize: 2,
          extraFields: {
            'FutureSpawnerField': {
              'unchanged': [1, 'kept'],
            },
          },
          zombies: [
            HamsterZombieData(
              zombieInsideBallType: _oldRtid,
              level: 4,
              behavior: 2,
              extraFields: {
                'FuturePassengerField': {'unchanged': true},
              },
            ),
          ],
        ).toJson(),
      ),
    };
    event = PvzObject(
      aliases: ['TestEvent'],
      objClass: objClass,
      objData: data,
    );
    customType = PvzObject(
      aliases: [_oldAlias],
      objClass: 'ZombieType',
      objData: {
        'TypeName': 'mummy',
        'Properties': 'RTID(CustomMummyProps@CurrentLevel)',
        'FutureTypeField': {
          'nested': [1, 'kept', false],
        },
      },
    );
    customProperties = PvzObject(
      aliases: ['CustomMummyProps'],
      objClass: 'ZombieProperties',
      objData: {
        'Hitpoints': 321.0,
        'FuturePropertyField': {
          'nested': ['kept', 23],
        },
      },
    );
    unknownObject = PvzObject(
      aliases: ['FutureReferenceHolder'],
      objClass: 'FutureEventProperties',
      objData: {
        'FutureNestedField': {
          'references': [_oldRtid, 'unrelated'],
          'value': 99,
        },
      },
    );
    level = PvzLevelFile(
      objects: [event, customType, customProperties, unknownObject],
    );
  }

  final _Spawner spawner;
  late final PvzObject event;
  late final PvzObject customType;
  late final PvzObject customProperties;
  late final PvzObject unknownObject;
  late final PvzLevelFile level;

  String get currentZombieRtid {
    final zombie = ((event.objData as Map)['Zombies'] as List).single as Map;
    return zombie[spawner == _Spawner.hamsterball
            ? 'ZombieInsideBallType'
            : 'Type']
        as String;
  }

  Widget screen(Future<void> Function(String) onEdit, VoidCallback onChanged) {
    switch (spawner) {
      case _Spawner.gridItem:
        return GridItemSpawnEventScreen(
          rtid: 'RTID(TestEvent@CurrentLevel)',
          levelFile: level,
          onChanged: onChanged,
          onBack: () {},
          onRequestGridItemSelection: (_) {},
          onRequestZombieSelection: (_) {},
          onEditCustomZombie: onEdit,
        );
      case _Spawner.storm:
        return StormEventScreen(
          rtid: 'RTID(TestEvent@CurrentLevel)',
          levelFile: level,
          onChanged: onChanged,
          onBack: () {},
          onRequestZombieSelection: (_) {},
          onEditCustomZombie: onEdit,
        );
      case _Spawner.hamsterball:
        return HamsterZombieEventScreen(
          rtid: 'RTID(TestEvent@CurrentLevel)',
          levelFile: level,
          onChanged: onChanged,
          onBack: () {},
          onRequestZombieSelection: (_) {},
          onEditCustomZombie: onEdit,
        );
    }
  }
}

Future<void> _openZombieActions(WidgetTester tester, _Spawner spawner) async {
  if (spawner != _Spawner.hamsterball) {
    tester
        .widget<ZombieFlatLaneDragDropEditor>(
          find.byType(ZombieFlatLaneDragDropEditor),
        )
        .onTap(0);
    await tester.pumpAndSettle();
  }
}

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();

  setUpAll(() async {
    SharedPreferences.setMockInitialValues({});
    await Future.wait([
      ReferenceRepository.init(),
      ZombieRepository().init(),
      ZombiePropertiesRepository.init(),
      GridItemRepository.init(),
      ResourceNames.ensureLoaded(),
    ]);
  });

  for (final spawner in _Spawner.values) {
    testWidgets(
      '${spawner.name} reloads an asynchronously renamed custom zombie before the next save',
      (tester) async {
        tester.view.physicalSize = const Size(1100, 2200);
        tester.view.devicePixelRatio = 1;
        addTearDown(tester.view.reset);

        final fixture = _Fixture(spawner);
        final finishEditing = Completer<void>();
        addTearDown(() {
          if (!finishEditing.isCompleted) finishEditing.complete();
        });
        final originalTypeData = jsonDecode(
          jsonEncode(fixture.customType.objData),
        );
        final originalProperties = jsonDecode(
          jsonEncode(fixture.customProperties.objData),
        );
        String? editedRtid;
        var changed = 0;

        await tester.pumpWidget(
          MaterialApp(
            locale: const Locale('en'),
            localizationsDelegates: AppLocalizations.localizationsDelegates,
            supportedLocales: AppLocalizations.supportedLocales,
            home: fixture.screen((rtid) async {
              editedRtid = rtid;
              await finishEditing.future;
              PvzAliasUtils.renameAlias(
                levelFile: fixture.level,
                oldAlias: _oldAlias,
                newAlias: _newAlias,
              );
            }, () => changed++),
          ),
        );
        await tester.pumpAndSettle();
        final l10n = AppLocalizations.of(
          tester.element(find.byType(Scaffold).first),
        )!;

        await _openZombieActions(tester, spawner);
        final editButton = find.widgetWithText(
          FilledButton,
          l10n.editCustomZombieAlias(_oldAlias),
        );
        await tester.ensureVisible(editButton);
        await tester.tap(editButton);
        await tester.pumpAndSettle();
        expect(editedRtid, _oldRtid);
        expect(fixture.currentZombieRtid, _oldRtid);

        // The child editor updates the file only after an asynchronous return.
        finishEditing.complete();
        await tester.pumpAndSettle();
        expect(fixture.customType.aliases, [_newAlias]);
        expect(fixture.currentZombieRtid, _newRtid);

        // Reopening reads the parent's typed data, not just the externally
        // rewritten JSON. This fails when the parent never reloads its cache.
        await _openZombieActions(tester, spawner);
        final actions = tester.widget<CustomZombiePropertiesSheetActions>(
          find.byType(CustomZombiePropertiesSheetActions),
        );
        expect(actions.currentRtid, _newRtid);
        expect(
          find.text(l10n.editCustomZombieAlias(_newAlias)),
          findsOneWidget,
        );
        expect(find.text(l10n.editCustomZombieAlias(_oldAlias)), findsNothing);
        if (spawner != _Spawner.hamsterball) {
          Navigator.of(
            tester.element(find.byType(CustomZombiePropertiesSheetActions)),
          ).pop();
          await tester.pumpAndSettle();
        }

        // An unrelated parent edit must not serialize a stale custom RTID.
        final parameter = switch (spawner) {
          _Spawner.gridItem => find.byKey(
            const ValueKey('waveStartMessageField'),
          ),
          _Spawner.hamsterball => find.byKey(
            const ValueKey('hamsterGroupSize'),
          ),
          _Spawner.storm => find.descendant(
            of: find.byWidgetPredicate(
              (widget) =>
                  widget is EditorResponsiveInputField &&
                  widget.label == l10n.groupSize,
            ),
            matching: find.byType(TextFormField),
          ),
        };
        await tester.ensureVisible(parameter);
        await tester.enterText(
          parameter,
          spawner == _Spawner.gridItem ? 'after-edit' : '5',
        );
        await tester.pumpAndSettle();
        expect(changed, greaterThan(0));
        expect(
          (fixture.event.objData as Map)[spawner == _Spawner.gridItem
              ? 'WaveStartMessage'
              : 'GroupSize'],
          spawner == _Spawner.gridItem ? 'after-edit' : 5,
        );
        expect(fixture.currentZombieRtid, _newRtid);
        expect(jsonEncode(fixture.level.toJson()), isNot(contains(_oldRtid)));
        expect(fixture.customType.objData, originalTypeData);
        expect(fixture.customProperties.objData, originalProperties);
        expect(fixture.unknownObject.objData, {
          'FutureNestedField': {
            'references': [_newRtid, 'unrelated'],
            'value': 99,
          },
        });
        if (spawner == _Spawner.hamsterball) {
          expect((fixture.event.objData as Map)['FutureSpawnerField'], {
            'unchanged': [1, 'kept'],
          });
          final passenger =
              ((fixture.event.objData as Map)['Zombies'] as List).single as Map;
          expect(passenger['FuturePassengerField'], {'unchanged': true});
          expect(passenger['Behavior'], 2);
          expect(passenger['Level'], 4);
        }
        if (spawner == _Spawner.gridItem) {
          expect(
            (fixture.event.objData as Map)['JitterOffsets'],
            'RTID(PreservedOffsets@CurrentLevel)',
          );
          expect(
            (fixture.event.objData as Map)['ZombieSpawnPattern'],
            'PreservedImportedPattern',
          );
          expect((fixture.event.objData as Map)['FixedOffset'], 0.25);
        }
        if (spawner == _Spawner.storm) {
          final zombie =
              ((fixture.event.objData as Map)['Zombies'] as List).single as Map;
          expect(zombie['Level'], 7);
          expect((fixture.event.objData as Map)['Type'], 'snowstorm');
        }
        expect(tester.takeException(), isNull);
      },
    );
  }
}
