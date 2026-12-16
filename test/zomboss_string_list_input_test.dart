import 'package:c_editor/data/models/zomboss_mech_catalog.dart';
import 'package:c_editor/data/repository/zomboss_custom_action_preset_repository.dart';
import 'package:c_editor/l10n/app_localizations.dart';
import 'package:c_editor/widgets/zomboss_mech_action_fields.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

Future<void> _pumpEditor(
  WidgetTester tester,
  Map<String, dynamic> data, {
  List<ZombossMechFieldSpec>? fields,
  void Function(VoidCallback refresh)? exposeRefresh,
}) async {
  await tester.pumpWidget(
    MaterialApp(
      localizationsDelegates: AppLocalizations.localizationsDelegates,
      supportedLocales: AppLocalizations.supportedLocales,
      home: Scaffold(
        body: SingleChildScrollView(
          child: StatefulBuilder(
            builder: (context, setState) {
              exposeRefresh?.call(() => setState(() {}));
              return ZombossMechActionFieldsEditor(
                mechId: '',
                objclass: 'ZombieDropProps',
                fields:
                    fields ??
                    const [
                      ZombossMechFieldSpec(
                        name: 'Collectables',
                        type: 'List<string>',
                      ),
                    ],
                data: data,
                onChanged: () => setState(() {}),
              );
            },
          ),
        ),
      ),
    ),
  );
  await tester.pumpAndSettle();
}

EditableText _editable(WidgetTester tester, int index) =>
    tester.widget<EditableText>(
      find.descendant(
        of: find.byType(TextFormField).at(index),
        matching: find.byType(EditableText),
      ),
    );

Future<void> _type(
  WidgetTester tester,
  int index,
  List<TextEditingValue> values,
) async {
  final field = find.byType(TextFormField).at(index);
  await tester.ensureVisible(field);
  await tester.showKeyboard(field);
  final original = _editable(tester, index);
  for (final value in values) {
    tester.testTextInput.updateEditingValue(value);
    await tester.pump();
    final current = _editable(tester, index);
    expect(current.controller, same(original.controller));
    expect(current.focusNode, same(original.focusNode));
    expect(current.focusNode.hasFocus, isTrue);
    expect(current.controller.value, value);
  }
}

TextEditingValue _value(String text) => TextEditingValue(
  text: text,
  selection: TextSelection.collapsed(offset: text.length),
);

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();

  testWidgets('tank collectables retain focus, caret and IME composition', (
    tester,
  ) async {
    final preset = await tester.runAsync(() async {
      await ZombossCustomActionPresetRepository.init();
      return ZombossCustomActionPresetRepository.presetById(
        'sport_tank_spawn',
      )!;
    });
    final field = preset!.dependencies.single.fields.singleWhere(
      (field) => field.name == 'Collectables',
    );
    final data = <String, dynamic>{
      'Collectables': ['plantfood'],
      'FutureField': {'Keep': true},
    };
    await _pumpEditor(tester, data, fields: [field]);
    await _type(tester, 0, [
      _value('s'),
      _value('su'),
      _value('sun'),
      const TextEditingValue(
        text: 'sun_gold',
        selection: TextSelection.collapsed(offset: 3),
        composing: TextRange(start: 0, end: 3),
      ),
      const TextEditingValue(
        text: 'sunX_gold',
        selection: TextSelection.collapsed(offset: 4),
        composing: TextRange(start: 3, end: 4),
      ),
      _value('sun_gold'),
    ]);
    expect(data['Collectables'], ['sun_gold']);
    expect(data['FutureField'], {'Keep': true});
    expect(tester.takeException(), isNull);
  });

  testWidgets('duplicate entries stay distinct when deleting an earlier row', (
    tester,
  ) async {
    final data = <String, dynamic>{
      'Collectables': ['plantfood', 'plantfood', 'sun'],
    };
    await _pumpEditor(tester, data);
    final secondController = _editable(tester, 1).controller;
    final lastController = _editable(tester, 2).controller;
    final remove = find.descendant(
      of: find.byType(TextFormField).first,
      matching: find.byIcon(Icons.close),
    );
    await tester.tap(remove);
    await tester.pumpAndSettle();
    expect(data['Collectables'], ['plantfood', 'sun']);
    expect(_editable(tester, 0).controller, same(secondController));
    expect(_editable(tester, 1).controller, same(lastController));
    await _type(tester, 0, [_value('p'), _value('pea'), _value('peashooter')]);
    expect(data['Collectables'], ['peashooter', 'sun']);
    expect(tester.takeException(), isNull);
  });

  testWidgets('adding and removing rows preserves surviving input states', (
    tester,
  ) async {
    final data = <String, dynamic>{
      'Collectables': ['sun'],
    };
    await _pumpEditor(tester, data);
    final controller = _editable(tester, 0).controller;
    await tester.tap(find.byIcon(Icons.add_circle_outline));
    await tester.pumpAndSettle();
    expect(data['Collectables'], ['sun', '']);
    expect(_editable(tester, 0).controller, same(controller));
    await _type(tester, 1, [_value('p'), _value('plant'), _value('plantfood')]);
    expect(data['Collectables'], ['sun', 'plantfood']);
    await tester.tap(
      find.descendant(
        of: find.byType(TextFormField).last,
        matching: find.byIcon(Icons.close),
      ),
    );
    await tester.pumpAndSettle();
    expect(data['Collectables'], ['sun']);
    expect(_editable(tester, 0).controller, same(controller));
    expect(tester.takeException(), isNull);
  });

  testWidgets(
    'external list replacement refreshes values even at equal length',
    (tester) async {
      final data = <String, dynamic>{
        'Collectables': ['sun', 'plantfood'],
      };
      late VoidCallback refresh;
      await _pumpEditor(
        tester,
        data,
        exposeRefresh: (value) => refresh = value,
      );
      await _type(tester, 0, [_value('gold')]);
      data['Collectables'] = ['diamond', 'silver'];
      refresh();
      await tester.pumpAndSettle();
      expect(_editable(tester, 0).controller.text, 'diamond');
      expect(_editable(tester, 1).controller.text, 'silver');
      await _type(tester, 1, [_value('silver_sun')]);
      expect(data['Collectables'], ['diamond', 'silver_sun']);
      expect(tester.takeException(), isNull);
    },
  );
}
