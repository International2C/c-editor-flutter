import 'dart:convert';

import 'package:c_editor/data/models/zomboss_mech_catalog.dart';
import 'package:c_editor/data/pvz_models.dart';
import 'package:c_editor/data/repository/zomboss_custom_action_preset_repository.dart';
import 'package:c_editor/data/rtid_parser.dart';
import 'package:c_editor/l10n/app_localizations.dart';
import 'package:c_editor/screens/editor/others/custom_zomboss_mech_action_editor_screen.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();
  setUpAll(ZombossCustomActionPresetRepository.init);

  testWidgets(
    'the tank AwardDrop collectables keep focus through every character and reopen',
    (tester) async {
      tester.view.physicalSize = const Size(900, 1400);
      tester.view.devicePixelRatio = 1;
      addTearDown(tester.view.reset);
      final preset = ZombossCustomActionPresetRepository.presetById(
        'sport_tank_spawn',
      )!;
      var level = PvzLevelFile(objects: []);
      final creation = ZombossCustomActionPresetRepository.instantiatePreset(
        level,
        preset,
      );
      // Use the real preset schema while omitting unrelated mech action groups.
      final catalog = ZombossMechCatalogEntry(
        id: 'ZombieZombossMech_IceAge',
        icon: 'zombossmech_iceage.webp',
        defaultPhaseCount: 3,
        variations: const ['zombossmech_iceage_memo'],
        editableInstance: 'zombossmech_iceage_memo',
        editableInstancePropsName: 'ZombieZombossMechIceAgeMemo',
        actions: [
          ZombossMechObjclassGroup(
            objclass: preset.objclass,
            tag: 'spawn',
            fields: preset.fields,
            implementations: {preset.sourceAlias: preset.objdata},
          ),
        ],
        properties: const [],
      );
      PvzObject mainObject() => level.objects.singleWhere(
        (object) =>
            object.aliases?.contains(RtidParser.parse(creation.rtid)!.alias) ==
            true,
      );
      PvzObject dropObject() =>
          ZombossCustomActionPresetRepository.dependencyObjectForField(
            level,
            mainObject(),
            'AwardDrop',
          )!;
      Map dropData() => dropObject().objData as Map;
      final originalHordes = jsonDecode(jsonEncode(dropData()['ZombieHordes']));
      final originalDropRtid = (mainObject().objData as Map)['AwardDrop'];
      expect(dropData()['Collectables'], ['plantfood']);

      String? exitResult;
      await tester.pumpWidget(
        MaterialApp(
          locale: const Locale('en'),
          localizationsDelegates: AppLocalizations.localizationsDelegates,
          supportedLocales: AppLocalizations.supportedLocales,
          home: Builder(
            builder: (context) => Scaffold(
              body: TextButton(
                onPressed: () async {
                  exitResult = await Navigator.of(context).push<String>(
                    MaterialPageRoute(
                      builder: (_) => CustomZombossMechActionEditorScreen(
                        catalog: catalog,
                        levelFile: level,
                        existingRtid: creation.rtid,
                      ),
                    ),
                  );
                },
                child: const Text('OPEN TANK ACTION'),
              ),
            ),
          ),
        ),
      );

      Finder collectables() => find.byKey(const ValueKey('Collectables'));
      Finder input() => find.descendant(
        of: collectables(),
        matching: find.byType(TextFormField),
      );
      Finder editable() =>
          find.descendant(of: input(), matching: find.byType(EditableText));
      Future<void> open() async {
        await tester.tap(find.text('OPEN TANK ACTION'));
        await tester.pumpAndSettle();
        await tester.scrollUntilVisible(
          collectables(),
          250,
          maxScrolls: 40,
          scrollable: find
              .descendant(
                of: find.byType(ListView).first,
                matching: find.byType(Scrollable),
              )
              .first,
        );
        await tester.ensureVisible(input());
        await tester.pumpAndSettle();
        expect(dropObject().objClass, 'ZombieDropProps');
        expect((mainObject().objData as Map)['AwardDrop'], originalDropRtid);
      }

      await open();
      expect(input(), findsOneWidget);
      await tester.tap(input());
      await tester.showKeyboard(input());
      final initialEditable = tester.state<EditableTextState>(editable());
      final initialController = initialEditable.widget.controller;
      final initialFocus = initialEditable.widget.focusNode;
      const value = 'spacetime_plantfood';
      for (var length = 0; length <= value.length; length++) {
        final text = value.substring(0, length);
        // Update the active input connection directly. enterText/showKeyboard on
        // every character would refocus a replaced field and hide the regression.
        tester.testTextInput.updateEditingValue(
          TextEditingValue(
            text: text,
            selection: TextSelection.collapsed(offset: text.length),
          ),
        );
        await tester.pumpAndSettle();
        final current = tester.state<EditableTextState>(editable());
        expect(current, same(initialEditable));
        expect(current.widget.controller, same(initialController));
        expect(current.widget.focusNode, same(initialFocus));
        expect(initialFocus.hasFocus, isTrue);
        expect(initialController.text, text);
        expect(initialController.selection.baseOffset, text.length);
        expect(dropData()['Collectables'], [text]);
      }
      expect(dropData()['ZombieHordes'], originalHordes);
      final l10n = lookupAppLocalizations(const Locale('en'));
      await tester.tap(
        find.descendant(
          of: find.byType(AppBar),
          matching: find.byIcon(Icons.arrow_back),
        ),
      );
      await tester.pumpAndSettle();
      expect(find.byType(AlertDialog), findsOneWidget);
      await tester.tap(
        find.descendant(
          of: find.byType(AlertDialog),
          matching: find.widgetWithText(FilledButton, l10n.save),
        ),
      );
      await tester.pumpAndSettle();
      expect(find.byType(CustomZombossMechActionEditorScreen), findsNothing);
      expect(exitResult, creation.rtid);
      expect(dropData()['Collectables'], [value]);

      // Reopen from serialized level data to rule out a value retained only by
      // the old TextFormField or the editor's local list-entry objects.
      level = PvzLevelFile.fromJson(
        jsonDecode(jsonEncode(level.toJson())) as Map<String, dynamic>,
      );
      await open();
      final reopened = tester.state<EditableTextState>(editable());
      expect(reopened.widget.controller.text, value);
      expect(reopened.widget.controller, isNot(same(initialController)));
      expect(dropData()['Collectables'], [value]);
      expect(dropData()['ZombieHordes'], originalHordes);
      expect(tester.takeException(), isNull);
    },
  );
}
