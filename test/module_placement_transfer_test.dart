import 'package:c_editor/data/halloween_content.dart';
import 'package:c_editor/data/pvz_models.dart';
import 'package:c_editor/l10n/app_localizations.dart';
import 'package:c_editor/l10n/resource_names.dart';
import 'package:c_editor/screens/editor/halloween_placement_screen.dart';
import 'package:c_editor/screens/editor/modules/bronze_module_screen.dart';
import 'package:c_editor/screens/editor/modules/renai_module_screen.dart';
import 'package:c_editor/screens/editor/modules/smoke_pollution_module_screen.dart';
import 'package:c_editor/widgets/editor_components.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

Future<void> _pumpModule(WidgetTester tester, Widget home) async {
  tester.view.physicalSize = const Size(1400, 2600);
  tester.view.devicePixelRatio = 1;
  addTearDown(tester.view.reset);
  await tester.pumpWidget(
    MaterialApp(
      locale: const Locale('en'),
      localizationsDelegates: AppLocalizations.localizationsDelegates,
      supportedLocales: AppLocalizations.supportedLocales,
      home: home,
    ),
  );
  await tester.pumpAndSettle();
}

Finder _cardFor(bool Function(Object item) predicate) => find.byWidgetPredicate(
  (widget) =>
      widget is PlacementDraggable &&
      predicate(widget.item) &&
      widget.child is! GestureDetector &&
      widget.child is! InkWell,
);

Future<void> _copy(WidgetTester tester, Finder source) async {
  final button = find.descendant(
    of: source,
    matching: find.byType(PlacementCopyButton),
  );
  await tester.ensureVisible(button);
  await tester.tap(button);
  await tester.pumpAndSettle();
}

Future<void> _editNumber(WidgetTester tester, Finder card, String value) async {
  final item = tester.widget<PlacementDraggable>(card).item;
  final field = find.descendant(of: card, matching: find.byType(TextField));
  await tester.ensureVisible(field);
  await tester.enterText(field, value);
  await tester.pumpAndSettle();
  expect(tester.widget<PlacementDraggable>(card).item, same(item));
  final editable = tester.widget<EditableText>(
    find.descendant(of: card, matching: find.byType(EditableText)),
  );
  expect(editable.focusNode.hasFocus, isTrue);
}

Future<void> _drag(
  WidgetTester tester,
  Finder source,
  Finder target, {
  bool fromGrid = false,
}) async {
  await tester.ensureVisible(source);
  final start = fromGrid
      ? tester.getCenter(source)
      : tester.getTopLeft(source) + const Offset(20, 20);
  final gesture = await tester.startGesture(start);
  await tester.pump(const Duration(milliseconds: 220));
  final feedback = find.byKey(const ValueKey('placementDragFeedback'));
  expect(feedback, findsOneWidget);
  expect(tester.getSize(feedback), const Size(48, 48));
  expect(
    find.descendant(of: feedback, matching: find.byType(Card)),
    findsNothing,
  );
  await gesture.moveTo(tester.getCenter(target));
  await tester.pump();
  await gesture.up();
  await tester.pumpAndSettle();
  expect(tester.takeException(), isNull);
}

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();
  setUpAll(ResourceNames.ensureLoaded);

  testWidgets('cauldron copies and moves just one item in a stacked cell', (
    tester,
  ) async {
    final object = PvzObject(
      aliases: ['Placement'],
      objClass: cauldronClass,
      objData: {
        'FutureModule': {'Enabled': true},
        'InitialGridItemWizardCrucibles': [
          {
            ...newCauldron(0, 0),
            'CrucibleHitpoints': 1234,
            'BoilingDuration': 17,
            'ExplodeDamageAmount': 456,
            'VenomDamageAmountPerSecond': 23,
            'VenomExistDuration': 19,
            'FutureItem': {
              'Values': [1, 2],
            },
          },
          {...newCauldron(0, 0), 'CrucibleHitpoints': 999},
          {...newCauldron(1, 0), 'CrucibleHitpoints': 555},
        ],
      },
    );
    final level = PvzLevelFile(objects: [object]);
    var changes = 0;
    await _pumpModule(
      tester,
      HalloweenPlacementScreen(
        rtid: 'RTID(Placement@CurrentLevel)',
        levelFile: level,
        cauldron: true,
        onChanged: () => changes++,
        onBack: () {},
      ),
    );
    final firstCard = _cardFor(
      (item) => item is Map && item['CrucibleHitpoints'] == 1234,
    );
    expect(firstCard, findsOneWidget);
    expect(find.byType(PlacementCopyButton), findsNWidgets(2));
    await _copy(tester, firstCard);
    final data = object.objData as Map;
    final items = data['InitialGridItemWizardCrucibles'] as List;
    expect(items, hasLength(4));
    expect(items.last, items.first);
    expect(identical(items.last, items.first), isFalse);
    expect(
      identical(items.last['FutureItem'], items.first['FutureItem']),
      isFalse,
    );
    expect(
      identical(
        items.last['FutureItem']['Values'],
        items.first['FutureItem']['Values'],
      ),
      isFalse,
    );
    final first = items.first as Map;
    final clone = items.last as Map;
    final cloneField = find.byKey(
      ValueKey('${identityHashCode(clone)}_BoilingDuration'),
    );
    await tester.ensureVisible(cloneField);
    await tester.enterText(cloneField, '31');
    await tester.pumpAndSettle();
    expect(clone['BoilingDuration'], 31);
    expect(first['BoilingDuration'], 17);

    final secondCard = _cardFor(
      (item) => item is Map && item['CrucibleHitpoints'] == 999,
    );
    await _drag(
      tester,
      secondCard,
      find.byKey(const ValueKey('placementCell_1_0')),
    );
    expect(items.where((item) => item['GridX'] == 1), hasLength(2));
    expect(items.where((item) => item['GridX'] == 0), hasLength(2));
    expect(items[1]['CrucibleHitpoints'], 999);
    expect(items[2]['CrucibleHitpoints'], 555);
    expect(data['FutureModule'], {'Enabled': true});
    expect(changes, 3);

    // Same-cell and canceled drags keep both data and dirty state unchanged.
    await _drag(
      tester,
      find.byKey(const ValueKey('placementCell_1_0')),
      find.byKey(const ValueKey('placementCell_1_0')),
      fromGrid: true,
    );
    final gesture = await tester.startGesture(
      tester.getCenter(find.byKey(const ValueKey('placementCell_1_0'))),
    );
    await tester.pump(const Duration(milliseconds: 220));
    await gesture.moveTo(const Offset(5, 5));
    await tester.pump();
    await gesture.up();
    await tester.pumpAndSettle();
    expect(changes, 3);
    expect(items, hasLength(4));
    expect(tester.takeException(), isNull);
  });

  testWidgets('scarecrow position cards copy then append to an occupied cell', (
    tester,
  ) async {
    final object = PvzObject(
      aliases: ['Placement'],
      objClass: scarecrowClass,
      objData: {
        ...HalloweenContentData(cauldron: false).toJson(),
        'SpawnPositionsPool': [
          {'mX': 0, 'mY': 0, 'FutureWeight': 3},
          {'mX': 1, 'mY': 0, 'FutureWeight': 7},
        ],
        'Hitpoints': 4321,
        'Level': 8,
      },
    );
    await _pumpModule(
      tester,
      HalloweenPlacementScreen(
        rtid: 'RTID(Placement@CurrentLevel)',
        levelFile: PvzLevelFile(objects: [object]),
        cauldron: false,
        onChanged: () {},
        onBack: () {},
      ),
    );
    Finder firstCard() =>
        _cardFor((item) => item is Map && item['FutureWeight'] == 3).first;
    await _copy(tester, firstCard());
    await _drag(
      tester,
      firstCard(),
      find.byKey(const ValueKey('placementCell_1_0')),
    );
    final data = object.objData as Map;
    final positions = data['SpawnPositionsPool'] as List;
    expect(positions, hasLength(3));
    expect(positions.where((item) => item['mX'] == 1), hasLength(2));
    expect(positions.first, {'mX': 1, 'mY': 0, 'FutureWeight': 3});
    expect(positions.last, {'mX': 0, 'mY': 0, 'FutureWeight': 3});
    expect(data['Hitpoints'], 4321);
    expect(data['Level'], 8);
    await tester.tap(find.byKey(const ValueKey('placementCell_1_0')));
    await tester.pumpAndSettle();
    expect(positions, hasLength(2));
    expect(
      positions.where((item) => item['mX'] == 1).single['FutureWeight'],
      7,
    );
    expect(positions.last['FutureWeight'], 3);
  });

  testWidgets('Renaissance statue copy retains wave, type and future fields', (
    tester,
  ) async {
    final object = PvzObject(
      aliases: ['Placement'],
      objClass: 'RenaiModuleProperties',
      objData: {
        'NightStartWaveNum': 5,
        'FutureModule': 'kept',
        'StatueInfos': [
          {
            'GridX': 0,
            'GridY': 0,
            'TypeName': 'renai_statue_zombie1',
            'WaveNumber': 7,
            'FutureItem': {
              'Flags': [true],
            },
          },
        ],
        'StatueNightInfos': [
          {
            'GridX': 2,
            'GridY': 1,
            'TypeName': 'renai_statue_zombie2',
            'WaveNumber': 9,
          },
        ],
      },
    );
    await _pumpModule(
      tester,
      RenaiModuleScreen(
        rtid: 'RTID(Placement@CurrentLevel)',
        levelFile: PvzLevelFile(objects: [object]),
        onChanged: () {},
        onBack: () {},
      ),
    );
    final card = _cardFor((item) => item is RenaiStatueInfoData).first;
    await _copy(tester, card);
    await _editNumber(tester, card, '11');
    await _drag(
      tester,
      find.byKey(const ValueKey('renaiPlacementCell-0-0')),
      find.byKey(const ValueKey('renaiPlacementCell-1-1')),
      fromGrid: true,
    );
    final data = object.objData as Map;
    final day = data['StatueInfos'] as List;
    expect(day, hasLength(2));
    expect(day.first, {
      'GridX': 1,
      'GridY': 1,
      'TypeName': 'renai_statue_zombie1',
      'WaveNumber': 11,
      'FutureItem': {
        'Flags': [true],
      },
    });
    expect(day.last['GridX'], 0);
    expect(day.last['WaveNumber'], 7);
    expect((data['StatueNightInfos'] as List).single['WaveNumber'], 9);
    expect(data['NightStartWaveNum'], 5);
    expect(data['FutureModule'], 'kept');
  });

  testWidgets(
    'bronze card transfers preserve revival time and batch metadata',
    (tester) async {
      final object = PvzObject(
        aliases: ['Placement'],
        objClass: 'BronzeProperties',
        objData: {
          'shakeOffset': 1.5,
          'FutureModule': 18,
          'data': [
            {
              'FutureBatch': {'Mode': 'kept'},
              'itemList': [
                {
                  'mX': 0,
                  'mY': 0,
                  'spawnTime': 77,
                  'type': 'mage',
                  'FutureItem': ['kept'],
                },
              ],
            },
          ],
        },
      );
      await _pumpModule(
        tester,
        BronzeModuleScreen(
          rtid: 'RTID(Placement@CurrentLevel)',
          levelFile: PvzLevelFile(objects: [object]),
          onChanged: () {},
          onBack: () {},
        ),
      );
      Finder firstCard() =>
          _cardFor((item) => item is BronzeStatueItemData).first;
      await _copy(tester, firstCard());
      await _editNumber(tester, firstCard(), '93');
      await _drag(
        tester,
        firstCard(),
        find.byKey(const ValueKey('bronzePlacementCell-2-1')),
      );
      final data = object.objData as Map;
      final batch = (data['data'] as List).single as Map;
      final items = batch['itemList'] as List;
      expect(items, hasLength(2));
      expect(items.first, {
        'mX': 2,
        'mY': 1,
        'spawnTime': 93,
        'type': 'mage',
        'FutureItem': ['kept'],
      });
      expect(items.last['spawnTime'], 77);
      expect(items.last['mX'], 0);
      expect(batch['FutureBatch'], {'Mode': 'kept'});
      expect(data['FutureModule'], 18);
      expect(data['shakeOffset'], 1.5);
    },
  );

  testWidgets(
    'smoke transfers preserve start times and append existing items',
    (tester) async {
      final object = PvzObject(
        aliases: ['Placement'],
        objClass: 'SmokePollutionModuleProperties',
        objData: {
          'GridItem': 'RTID(SmokeManhole@GridItemTypes)',
          'FutureModule': true,
          'SmokeManholeList': [
            {'GridColumn': 0, 'GridRow': 0, 'StartTime': 77, 'FutureItem': 91},
            {'GridColumn': 1, 'GridRow': 0, 'StartTime': 99},
          ],
        },
      );
      await _pumpModule(
        tester,
        SmokePollutionModuleScreen(
          rtid: 'RTID(Placement@CurrentLevel)',
          levelFile: PvzLevelFile(objects: [object]),
          onChanged: () {},
          onBack: () {},
        ),
      );
      final firstCard = _cardFor(
        (item) => item is SmokeManholeEntryData && item.startTime == 77,
      ).first;
      final firstItem = tester.widget<PlacementDraggable>(firstCard).item;
      final original = _cardFor((item) => identical(item, firstItem));
      await _copy(tester, original);
      await _editNumber(tester, original, '55');
      await _drag(
        tester,
        original,
        find.byKey(const ValueKey('smokePlacementCell-1-0')),
      );
      final data = object.objData as Map;
      final items = data['SmokeManholeList'] as List;
      expect(items, hasLength(3));
      expect(items.where((item) => item['GridColumn'] == 1), hasLength(2));
      expect(items.first, {
        'GridColumn': 1,
        'GridRow': 0,
        'StartTime': 55,
        'FutureItem': 91,
      });
      expect(items.last['StartTime'], 77);
      expect(items.last['FutureItem'], 91);
      expect(data['FutureModule'], true);
    },
  );
}
