import 'dart:convert';
import 'dart:io';

import 'package:c_editor/data/pvz_models.dart';
import 'package:c_editor/data/repository/grid_item_repository.dart';
import 'package:c_editor/l10n/app_localizations.dart';
import 'package:c_editor/l10n/resource_names.dart';
import 'package:c_editor/screens/editor/events/spawn_grave_stones_event_screen.dart';
import 'package:c_editor/screens/editor/modules/initial_grid_item_entry_screen.dart';
import 'package:c_editor/screens/editor/modules/protect_grid_item_challenge_screen.dart';
import 'package:c_editor/screens/select/grid_item_selection_screen.dart';
import 'package:c_editor/widgets/custom_stage_editor_widgets.dart';
import 'package:c_editor/widgets/editor_components.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

const _platform = 'planted_platform';
const _resources = 'ResourceGroupNames';
const _snowman = 'PVZ2SnowMan';

PvzObject _owner(String objClass, Map<String, dynamic> payload) =>
    PvzObject(aliases: ['Owner'], objClass: objClass, objData: payload);

Map<String, dynamic> _payload(PvzObject owner) =>
    Map<String, dynamic>.from(owner.objData as Map);

Future<void> _pump(WidgetTester tester, Widget screen) async {
  tester.view.physicalSize = const Size(1000, 1400);
  tester.view.devicePixelRatio = 1;
  addTearDown(tester.view.reset);
  await tester.pumpWidget(
    MaterialApp(
      locale: const Locale('en'),
      localizationsDelegates: AppLocalizations.localizationsDelegates,
      supportedLocales: AppLocalizations.supportedLocales,
      home: screen,
    ),
  );
  await tester.pumpAndSettle();
}

Future<void> _choosePlatform(WidgetTester tester) async {
  final search = find.descendant(
    of: find.byType(GridItemSelectionScreen),
    matching: find.byType(TextField),
  );
  await tester.enterText(search, _platform);
  await tester.pumpAndSettle();
  expect(find.byType(CustomResourceBadge), findsNothing);
  await tester.tap(
    find.byWidgetPredicate(
      (widget) => widget is Text && widget.data == _platform,
    ),
  );
  await tester.pumpAndSettle();
  expect(find.byType(AlertDialog), findsNothing);
}

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();

  setUpAll(() async {
    await GridItemRepository.init();
    await ResourceNames.ensureLoaded();
  });

  test('planting platform appears between puddle and speed potion', () {
    final items = GridItemRepository.getAll();
    expect(
      items.where((item) => item.typeName == 'planted_platform'),
      hasLength(1),
    );
    final index = items.indexWhere((item) => item.typeName == 'puddle');
    expect(index, greaterThanOrEqualTo(0));
    expect(items.skip(index).take(3).map((item) => item.typeName), [
      'puddle',
      'planted_platform',
      'zombiepotion_speed',
    ]);
    final platform = GridItemRepository.getByTypeName('planted_platform')!;
    expect(platform.category, GridItemCategory.scene);
    expect(
      GridItemRepository.getIconPath('planted_platform'),
      'assets/images/griditems/planted_platform.webp',
    );
    expect(
      File(GridItemRepository.getIconPath('planted_platform')).existsSync(),
      isTrue,
    );
    for (final entry in const {
      'zh': '防冻种植台',
      'en': 'Frostproof Planting Platform',
      'ru': 'Защищённая от замерзания посадочная платформа',
    }.entries) {
      expect(
        ResourceNames.lookupWithLocale(entry.key, 'griditem_planted_platform'),
        entry.value,
      );
    }
  });

  test(
    'planting platform uses its native type without adding level objects',
    () {
      final level = PvzLevelFile(objects: []);
      final platform = GridItemRepository.getByTypeName('planted_platform')!;
      expect(platform.source, GridItemSource.defaultSource);
      expect(platform.gridItemType, isNull);
      expect(platform.companionObjects, isEmpty);
      expect(
        GridItemRepository.buildGridAliases('planted_platform'),
        'planted_platform',
      );
      expect(
        GridItemRepository.buildGridItemTypeRtid('planted_platform', level),
        'RTID(planted_platform@GridItemTypes)',
      );
      expect(
        GridItemRepository.ensureCustomGridItemInLevel(
          'planted_platform',
          level,
        ),
        isTrue,
      );
      expect(level.objects, isEmpty);
    },
  );

  test('placement resources preserve owner groups without changing inputs', () {
    final previous = <String, dynamic>{
      _resources: ['Existing', 7, 'Existing'],
    };
    final payload = <String, dynamic>{
      _resources: ['Existing', 7, 'Existing', 'New', 'New'],
      'Untouched': {'value': 3},
    };
    final before = jsonEncode([previous, payload]);
    final result = GridItemRepository.ensurePlacementResources(payload, [
      'RTID(planted_platform@GridItemTypes)',
    ], previousPayload: previous);
    expect(result[_resources], [
      'Existing',
      7,
      'Existing',
      'New',
      'New',
      _snowman,
    ]);
    expect(result['Untouched'], {'value': 3});
    expect(jsonEncode([previous, payload]), before);
    final repeated = GridItemRepository.ensurePlacementResources({}, [
      _platform,
    ], previousPayload: result);
    expect(repeated[_resources], result[_resources]);
    expect(
      GridItemRepository.ensurePlacementResources({}, [
        'puddle',
      ], previousPayload: repeated)[_resources],
      result[_resources],
    );
    expect(
      GridItemRepository.ensurePlacementResources({}, ['puddle']),
      isEmpty,
    );
  });

  testWidgets(
    'initial placement adds resources and retains them on copy/delete',
    (tester) async {
      final owner = _owner('InitialGridItemProperties', {
        'InitialGridItemPlacements': <dynamic>[],
        _resources: ['Existing', 7, 'Existing'],
        'FutureOwner': {'revision': 2},
      });
      final other = _owner('ModernStageProperties', {
        _resources: ['Other'],
      });
      other.aliases = ['Other'];
      final original = jsonEncode([owner.toJson(), other.toJson()]);
      final level = PvzLevelFile(objects: [owner, other]);
      await _pump(
        tester,
        InitialGridItemEntryScreen(
          rtid: 'RTID(Owner@CurrentLevel)',
          levelFile: level,
          onChanged: () {},
          onBack: () {},
        ),
      );
      expect(jsonEncode([owner.toJson(), other.toJson()]), original);

      await tester.ensureVisible(find.byType(AddItemCard));
      await tester.tap(find.byType(AddItemCard));
      await tester.pumpAndSettle();
      await _choosePlatform(tester);
      expect(_payload(owner)['InitialGridItemPlacements'], [
        {'GridX': 0, 'GridY': 0, 'TypeName': _platform},
      ]);
      expect(_payload(owner)[_resources], [
        'Existing',
        7,
        'Existing',
        _snowman,
      ]);

      final copy = find.byTooltip('Copy');
      await tester.ensureVisible(copy);
      await tester.tap(copy);
      await tester.pumpAndSettle();
      expect(_payload(owner)['InitialGridItemPlacements'], hasLength(2));
      for (var i = 0; i < 2; i++) {
        final delete = find.byTooltip('Delete').first;
        await tester.ensureVisible(delete);
        await tester.tap(delete);
        await tester.pumpAndSettle();
        await tester.tap(find.widgetWithText(TextButton, 'Remove'));
        await tester.pumpAndSettle();
        expect(_payload(owner)[_resources], [
          'Existing',
          7,
          'Existing',
          _snowman,
        ]);
      }
      expect(_payload(owner)['InitialGridItemPlacements'], isEmpty);
      expect(_payload(owner)['FutureOwner'], {'revision': 2});
      expect(other.objData, {
        _resources: ['Other'],
      });
      expect(level.objects, hasLength(2));
      expect(tester.takeException(), isNull);
    },
  );

  testWidgets('protected platform retains resources across later edits', (
    tester,
  ) async {
    final owner = _owner('ProtectTheGridItemChallengeProperties', {
      'Description': '',
      'MustProtectCount': 0,
      'GridItems': <dynamic>[],
      _resources: ['Existing', 'Existing'],
    });
    final original = jsonEncode(owner.toJson());
    final level = PvzLevelFile(objects: [owner]);
    await _pump(
      tester,
      ProtectGridItemChallengeScreen(
        rtid: 'RTID(Owner@CurrentLevel)',
        levelFile: level,
        onChanged: () {},
        onBack: () {},
      ),
    );
    expect(jsonEncode(owner.toJson()), original);
    await tester.ensureVisible(find.byIcon(Icons.add));
    await tester.tap(find.byIcon(Icons.add));
    await tester.pumpAndSettle();
    await _choosePlatform(tester);
    expect(_payload(owner)['GridItems'], [
      {'GridX': 0, 'GridY': 0, 'GridItemType': _platform},
    ]);
    expect(_payload(owner)[_resources], ['Existing', 'Existing', _snowman]);

    await tester.enterText(
      find.byType(TextField).last,
      'Keep the platform safe',
    );
    await tester.pumpAndSettle();
    expect(_payload(owner)['Description'], 'Keep the platform safe');
    expect(_payload(owner)[_resources], ['Existing', 'Existing', _snowman]);
    final delete = find.byTooltip('Delete');
    await tester.ensureVisible(delete);
    await tester.tap(delete);
    await tester.pumpAndSettle();
    expect(_payload(owner)['GridItems'], isEmpty);
    expect(_payload(owner)[_resources], ['Existing', 'Existing', _snowman]);
    expect(level.objects, hasLength(1));
    expect(tester.takeException(), isNull);
  });

  testWidgets('platform spawn event adds resources beside the native RTID', (
    tester,
  ) async {
    final owner = _owner('SpawnGravestonesWaveActionProps', {
      'GravestonePool': <dynamic>[],
      'SpawnPositionsPool': <dynamic>[],
      _resources: ['Existing'],
    });
    final original = jsonEncode(owner.toJson());
    final level = PvzLevelFile(objects: [owner]);
    await _pump(
      tester,
      SpawnGraveStonesEventScreen(
        rtid: 'RTID(Owner@CurrentLevel)',
        levelFile: level,
        onChanged: () {},
        onBack: () {},
        onRequestGridItemSelection: (selected) => selected(_platform),
      ),
    );
    expect(jsonEncode(owner.toJson()), original);
    final add = find.byTooltip(
      lookupAppLocalizations(const Locale('en')).addType,
    );
    for (var i = 0; i < 2; i++) {
      await tester.ensureVisible(add);
      await tester.tap(add);
      await tester.pumpAndSettle();
      expect(_payload(owner)[_resources], ['Existing', _snowman]);
    }
    expect(_payload(owner)['GravestonePool'], [
      {'Type': 'RTID(planted_platform@GridItemTypes)', 'Count': 2},
    ]);
    final delete = find.byTooltip('Delete');
    await tester.ensureVisible(delete);
    await tester.tap(delete);
    await tester.pumpAndSettle();
    expect(_payload(owner)['GravestonePool'], isEmpty);
    expect(_payload(owner)[_resources], ['Existing', _snowman]);
    expect(level.objects, hasLength(1));
    expect(tester.takeException(), isNull);
  });
}
