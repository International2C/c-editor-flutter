import 'package:c_editor/data/pvz_models.dart';
import 'package:c_editor/l10n/app_localizations.dart';
import 'package:c_editor/l10n/resource_names.dart';
import 'package:c_editor/screens/editor/events/modify_conveyor_event_screen.dart';
import 'package:c_editor/screens/editor/modules/initial_plant_entry_screen.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

Future<void> _pumpEditor(
  WidgetTester tester,
  Widget screen, {
  required Size size,
  required double textScale,
}) async {
  tester.view.devicePixelRatio = 1;
  tester.view.physicalSize = size;
  addTearDown(tester.view.resetPhysicalSize);
  addTearDown(tester.view.resetDevicePixelRatio);
  await tester.pumpWidget(
    MaterialApp(
      locale: const Locale('en'),
      localizationsDelegates: AppLocalizations.localizationsDelegates,
      supportedLocales: AppLocalizations.supportedLocales,
      builder: (context, child) => MediaQuery(
        data: MediaQuery.of(
          context,
        ).copyWith(textScaler: TextScaler.linear(textScale)),
        child: child!,
      ),
      home: screen,
    ),
  );
  await tester.pumpAndSettle();
}

Future<void> _toggleDialogSwitch(WidgetTester tester) async {
  final control = find.descendant(
    of: find.byType(AlertDialog),
    matching: find.byType(Switch),
  );
  expect(control, findsOneWidget);
  await tester.ensureVisible(control);
  await tester.pumpAndSettle();
  expect(tester.takeException(), isNull);
  await tester.tap(control);
  await tester.pumpAndSettle();
}

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();
  setUpAll(ResourceNames.ensureLoaded);

  for (final layout in [
    (name: 'narrow with large text', size: const Size(320, 1000), scale: 2.0),
    (name: 'wide', size: const Size(1000, 1000), scale: 1.0),
  ]) {
    testWidgets('initial plant dialog saves costume at ${layout.name}', (
      tester,
    ) async {
      final module = PvzObject(
        aliases: ['InitialPlantEntry'],
        objClass: 'InitialPlantEntryProperties',
        objData: InitialPlantEntryData(
          plants: [
            InitialPlantData(plantTypes: ['peashooter']),
          ],
        ).toJson(),
      );
      var changed = 0;
      await _pumpEditor(
        tester,
        InitialPlantEntryScreen(
          rtid: 'RTID(InitialPlantEntry@CurrentLevel)',
          levelFile: PvzLevelFile(objects: [module]),
          onChanged: () => changed++,
          onBack: () {},
        ),
        size: layout.size,
        textScale: layout.scale,
      );
      final strings = AppLocalizations.of(
        tester.element(find.byType(InitialPlantEntryScreen)),
      )!;
      final plant = find.text(strings.costumeOff);
      await tester.ensureVisible(plant);
      await tester.tap(plant);
      await tester.pumpAndSettle();
      expect(find.byType(AlertDialog), findsOneWidget);
      expect(tester.takeException(), isNull);

      await _toggleDialogSwitch(tester);
      await tester.tap(find.widgetWithText(FilledButton, strings.save));
      await tester.pumpAndSettle();

      expect(find.byType(AlertDialog), findsNothing);
      expect(
        InitialPlantEntryData.fromJson(
          Map<String, dynamic>.from(module.objData as Map),
        ).plants.single.avatar,
        isTrue,
      );
      expect(changed, 1);
      expect(tester.takeException(), isNull);
    });

    testWidgets('conveyor entry dialog saves costume at ${layout.name}', (
      tester,
    ) async {
      final event = PvzObject(
        aliases: ['ConveyorChange'],
        objClass: 'ModifyConveyorWaveActionProps',
        objData: ModifyConveyorWaveActionData(
          addList: [
            ModifyConveyorPlantData(
              type: 'RTID(peashooter@PlantTypes)',
              iAvatar: false,
            ),
          ],
        ).toJson(),
      );
      var changed = 0;
      await _pumpEditor(
        tester,
        ModifyConveyorEventScreen(
          rtid: 'RTID(ConveyorChange@CurrentLevel)',
          levelFile: PvzLevelFile(objects: [event]),
          onChanged: () => changed++,
          onBack: () {},
          onRequestPlantSelection: (_) {},
          onRequestToolSelection: (_) {},
        ),
        size: layout.size,
        textScale: layout.scale,
      );
      final strings = AppLocalizations.of(
        tester.element(find.byType(ModifyConveyorEventScreen)),
      )!;
      final entry = find.widgetWithText(
        ListTile,
        strings.weightMaxFormat(100, 0),
      );
      await tester.ensureVisible(entry);
      await tester.tap(entry);
      await tester.pumpAndSettle();
      expect(find.byType(AlertDialog), findsOneWidget);
      expect(tester.takeException(), isNull);

      await _toggleDialogSwitch(tester);
      await tester.tap(find.widgetWithText(FilledButton, strings.ok));
      await tester.pumpAndSettle();

      expect(find.byType(AlertDialog), findsNothing);
      expect(
        ModifyConveyorWaveActionData.fromJson(
          Map<String, dynamic>.from(event.objData as Map),
        ).addList.single.iAvatar,
        isTrue,
      );
      expect(changed, 1);
      expect(tester.takeException(), isNull);
    });
  }
}
