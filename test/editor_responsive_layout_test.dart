import 'package:c_editor/data/models/zomboss_mech_catalog.dart';
import 'package:c_editor/data/pvz_models.dart';
import 'package:c_editor/l10n/app_localizations.dart';
import 'package:c_editor/screens/editor/events/dino_event_screen.dart';
import 'package:c_editor/screens/editor/others/zomboss_mech_action_detail_screen.dart';
import 'package:c_editor/widgets/editor_components.dart';
import 'package:flutter/material.dart';
import 'package:flutter/rendering.dart';
import 'package:flutter_test/flutter_test.dart';

Widget _testApp({required double width, required Widget child}) {
  return MaterialApp(
    home: Scaffold(
      body: MediaQuery(
        data: const MediaQueryData(
          size: Size(360, 800),
          textScaler: TextScaler.linear(2),
        ),
        child: Align(
          alignment: Alignment.topCenter,
          child: SizedBox(width: width, child: child),
        ),
      ),
    ),
  );
}

void main() {
  testWidgets('an outer switch theme still controls padding inside a Theme', (
    tester,
  ) async {
    const labelKey = Key('inherited-switch-label');
    const switchKey = Key('inherited-switch-control');
    Future<void> pumpRow(double width) => tester.pumpWidget(
      _testApp(
        width: width,
        child: SwitchTheme(
          data: const SwitchThemeData(
            padding: EdgeInsets.symmetric(horizontal: 24),
          ),
          child: EditorResponsiveActionRow(
            scaleBreakpointWithText: true,
            content: const Text(
              'Toggle',
              key: labelKey,
              style: TextStyle(fontSize: 16),
            ),
            action: Theme(
              data: ThemeData(),
              child: Switch(key: switchKey, value: false, onChanged: (_) {}),
            ),
          ),
        ),
      ),
    );
    await pumpRow(700);
    final textWidth = tester
        .renderObject<RenderParagraph>(find.byKey(labelKey))
        .getMaxIntrinsicWidth(double.infinity);
    final controlWidth = tester.getSize(find.byKey(switchKey)).width;
    expect(controlWidth, greaterThan(80));
    await pumpRow(textWidth + controlWidth + 12 - 20);
    expect(
      tester.getTopLeft(find.byKey(switchKey)).dy,
      greaterThan(tester.getBottomLeft(find.byKey(labelKey)).dy),
    );
    expect(tester.takeException(), isNull);
  });

  testWidgets('responsive field row unwraps flex children and stacks them', (
    tester,
  ) async {
    const firstKey = Key('first-field');
    const secondKey = Key('second-field');

    await tester.pumpWidget(
      _testApp(
        width: 320,
        child: const EditorResponsiveFieldRow(
          children: [
            Expanded(child: SizedBox(key: firstKey, height: 48)),
            SizedBox(width: 16),
            Expanded(child: SizedBox(key: secondKey, height: 48)),
          ],
        ),
      ),
    );

    final firstRect = tester.getRect(find.byKey(firstKey));
    final secondRect = tester.getRect(find.byKey(secondKey));

    expect(secondRect.top, greaterThan(firstRect.bottom));
    expect(tester.takeException(), isNull);
  });

  testWidgets('responsive label field separates long labels from values', (
    tester,
  ) async {
    const label = 'A very long localized editor property label';
    const value = '1500.0';

    await tester.pumpWidget(
      _testApp(
        width: 320,
        child: const EditorResponsiveLabelField(
          label: Text(label),
          field: Text(value),
        ),
      ),
    );

    expect(
      tester.getRect(find.text(value)).top,
      greaterThan(tester.getRect(find.text(label)).bottom),
    );
    expect(tester.takeException(), isNull);
  });

  testWidgets('responsive input field moves an oversized label above', (
    tester,
  ) async {
    const fieldKey = Key('responsive-input');
    const label =
        'A very long localized input label that must remain fully visible';

    await tester.pumpWidget(
      _testApp(
        width: 240,
        child: EditorResponsiveInputField(
          label: label,
          builder: (context, decoration) =>
              TextField(key: fieldKey, decoration: decoration),
        ),
      ),
    );

    final field = tester.widget<TextField>(find.byKey(fieldKey));
    expect(field.decoration?.labelText, isNull);
    expect(find.text(label), findsOneWidget);
    final externalLabel = tester.widget<Text>(find.text(label));
    final theme = Theme.of(tester.element(find.text(label)));
    expect(externalLabel.style?.fontSize, theme.textTheme.bodySmall?.fontSize);
    expect(tester.takeException(), isNull);
  });

  testWidgets('responsive input field keeps a short inline label', (
    tester,
  ) async {
    const fieldKey = Key('short-responsive-input');

    await tester.pumpWidget(
      _testApp(
        width: 500,
        child: EditorResponsiveInputField(
          label: 'Value',
          builder: (context, decoration) =>
              TextField(key: fieldKey, decoration: decoration),
        ),
      ),
    );

    final field = tester.widget<TextField>(find.byKey(fieldKey));
    expect(field.decoration?.labelText, 'Value');
    expect(tester.takeException(), isNull);
  });

  for (final draft in ['', '-']) {
    for (final startsWide in [true, false]) {
      testWidgets(
        'uncontrolled ${draft.isEmpty ? 'empty' : 'unfinished numeric'} draft '
        'keeps content and focus through ${startsWide ? 'wide-narrow-wide' : 'narrow-wide-narrow'} label layouts',
        (tester) async {
          const fieldKey = Key('uncontrolled-numeric-draft');
          const label = 'Value draft';
          var parsedValue = 1;

          Future<void> pumpAtWidth(double width) async {
            await tester.pumpWidget(
              _testApp(
                width: width,
                child: EditorResponsiveInputField(
                  label: label,
                  builder: (context, decoration) => TextFormField(
                    key: fieldKey,
                    initialValue: '$parsedValue',
                    keyboardType: const TextInputType.numberWithOptions(
                      signed: true,
                    ),
                    decoration: decoration,
                    onChanged: (value) {
                      final parsed = int.tryParse(value);
                      if (parsed != null) parsedValue = parsed;
                    },
                  ),
                ),
              ),
            );
            await tester.pumpAndSettle();
            final input = tester.widget<TextField>(
              find.descendant(
                of: find.byKey(fieldKey),
                matching: find.byType(TextField),
              ),
            );
            expect(input.decoration?.labelText, width == 700 ? label : null);
          }

          final firstWidth = startsWide ? 700.0 : 250.0;
          final secondWidth = startsWide ? 250.0 : 700.0;
          await pumpAtWidth(firstWidth);
          expect(
            tester.widget<TextFormField>(find.byKey(fieldKey)).controller,
            isNull,
          );
          await tester.enterText(find.byKey(fieldKey), draft);
          await tester.pump();
          final editableFinder = find.descendant(
            of: find.byKey(fieldKey),
            matching: find.byType(EditableText),
          );
          final originalEditable = tester.widget<EditableText>(editableFinder);
          expect(originalEditable.controller.text, draft);
          expect(originalEditable.focusNode.hasFocus, isTrue);

          for (final width in [secondWidth, firstWidth]) {
            await pumpAtWidth(width);
            final editable = tester.widget<EditableText>(editableFinder);
            expect(editable.controller, same(originalEditable.controller));
            expect(editable.focusNode, same(originalEditable.focusNode));
            expect(editable.controller.text, draft);
            expect(editable.controller.selection.baseOffset, draft.length);
            expect(editable.focusNode.hasFocus, isTrue);
            expect(parsedValue, 1);
            expect(tester.takeException(), isNull);
          }
        },
      );
    }
  }

  testWidgets('one oversized label moves every field on the page above', (
    tester,
  ) async {
    const shortFieldKey = Key('grouped-short-input');
    const longFieldKey = Key('grouped-long-input');
    const longLabel =
        'A very long localized label that cannot fit inside this input';

    await tester.pumpWidget(
      _testApp(
        width: 250,
        child: Column(
          children: [
            EditorResponsiveInputField(
              label: 'Value',
              builder: (context, decoration) =>
                  TextField(key: shortFieldKey, decoration: decoration),
            ),
            const SizedBox(height: 12),
            EditorResponsiveInputField(
              label: longLabel,
              builder: (context, decoration) =>
                  TextField(key: longFieldKey, decoration: decoration),
            ),
          ],
        ),
      ),
    );
    await tester.pump();

    final shortField = tester.widget<TextField>(find.byKey(shortFieldKey));
    final longField = tester.widget<TextField>(find.byKey(longFieldKey));
    expect(shortField.decoration?.labelText, isNull);
    expect(longField.decoration?.labelText, isNull);
    expect(find.text('Value'), findsOneWidget);
    expect(find.text(longLabel), findsOneWidget);
    expect(tester.takeException(), isNull);
  });

  testWidgets(
    'external labels share height and center shorter labels in a field row',
    (tester) async {
      const shortFieldKey = Key('aligned-short-input');
      const longFieldKey = Key('aligned-long-input');
      const shortLabel = 'Group size';
      const longLabel =
          'A longer localized label that wraps onto multiple lines';

      await tester.pumpWidget(
        _testApp(
          width: 600,
          child: EditorResponsiveFieldRow(
            breakpoint: 500,
            children: [
              EditorResponsiveInputField(
                label: shortLabel,
                builder: (context, decoration) =>
                    TextField(key: shortFieldKey, decoration: decoration),
              ),
              EditorResponsiveInputField(
                label: longLabel,
                builder: (context, decoration) =>
                    TextField(key: longFieldKey, decoration: decoration),
              ),
            ],
          ),
        ),
      );
      await tester.pump();

      final shortFieldRect = tester.getRect(find.byKey(shortFieldKey));
      final longFieldRect = tester.getRect(find.byKey(longFieldKey));
      final shortLabelRect = tester.getRect(find.text(shortLabel));
      final longLabelRect = tester.getRect(find.text(longLabel));

      expect(shortFieldRect.top, closeTo(longFieldRect.top, 1));
      expect(shortLabelRect.center.dy, closeTo(longLabelRect.center.dy, 1));
      expect(shortLabelRect.top, greaterThan(longLabelRect.top));
      expect(tester.takeException(), isNull);
    },
  );

  testWidgets('input fields in a plain row align below wrapped labels', (
    tester,
  ) async {
    const shortFieldKey = Key('plain-row-short-input');
    const longFieldKey = Key('plain-row-long-input');

    await tester.pumpWidget(
      _testApp(
        width: 360,
        child: Row(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Expanded(
              child: EditorResponsiveInputField(
                label: 'Damage to plants',
                builder: (context, decoration) =>
                    TextField(key: shortFieldKey, decoration: decoration),
              ),
            ),
            const SizedBox(width: 12),
            Expanded(
              child: EditorResponsiveInputField(
                label: 'Damage dealt to every zombie target',
                builder: (context, decoration) =>
                    TextField(key: longFieldKey, decoration: decoration),
              ),
            ),
          ],
        ),
      ),
    );
    await tester.pump();

    final shortFieldRect = tester.getRect(find.byKey(shortFieldKey));
    final longFieldRect = tester.getRect(find.byKey(longFieldKey));
    expect(shortFieldRect.top, closeTo(longFieldRect.top, 1));
    expect(tester.takeException(), isNull);
  });

  testWidgets('responsive action row moves the action below long content', (
    tester,
  ) async {
    const label = 'A long localized section title with an attached action';
    const action = 'Clear everything outside the lawn';

    await tester.pumpWidget(
      _testApp(
        width: 320,
        child: EditorResponsiveActionRow(
          content: const Text(label),
          action: FilledButton(onPressed: () {}, child: const Text(action)),
        ),
      ),
    );

    expect(
      tester.getRect(find.text(action)).top,
      greaterThan(tester.getRect(find.text(label)).bottom),
    );
    expect(tester.takeException(), isNull);
  });

  for (final label in ['所在行', 'Row', 'Ряд']) {
    testWidgets('short stepper label $label stays inline at 2x text', (
      tester,
    ) async {
      const labelKey = Key('short-stepper-label');
      const controlsKey = Key('short-stepper-controls');
      const decreaseKey = Key('stepper-decrease');
      const increaseKey = Key('stepper-increase');
      var value = 2;
      final changes = <int>[];
      await tester.pumpWidget(
        StatefulBuilder(
          builder: (context, setState) => _testApp(
            width: 320,
            child: EditorResponsiveStepperRow(
              label: label,
              value: value,
              min: 1,
              max: 3,
              labelKey: labelKey,
              controlsKey: controlsKey,
              decreaseKey: decreaseKey,
              increaseKey: increaseKey,
              onChanged: (next) => setState(() {
                value = next;
                changes.add(next);
              }),
            ),
          ),
        ),
      );
      final title = tester.getRect(find.byKey(labelKey));
      final controls = tester.getRect(find.byKey(controlsKey));
      expect(title.right, lessThan(controls.left));
      expect(title.center.dy, closeTo(controls.center.dy, 1));
      await tester.tap(find.byKey(increaseKey));
      await tester.pumpAndSettle();
      expect(changes, [3]);
      expect(
        tester.widget<IconButton>(find.byKey(increaseKey)).onPressed,
        isNull,
      );
      await tester.tap(find.byKey(decreaseKey));
      await tester.pumpAndSettle();
      await tester.tap(find.byKey(decreaseKey));
      await tester.pumpAndSettle();
      expect(changes, [3, 2, 1]);
      expect(
        tester.widget<IconButton>(find.byKey(decreaseKey)).onPressed,
        isNull,
      );
      expect(tester.takeException(), isNull);
    });
  }

  testWidgets('stepper accounts for themed buttons and multi-digit values', (
    tester,
  ) async {
    const labelKey = Key('themed-stepper-label');
    const controlsKey = Key('themed-stepper-controls');
    await tester.pumpWidget(
      _testApp(
        width: 320,
        child: IconButtonTheme(
          data: const IconButtonThemeData(
            style: ButtonStyle(
              minimumSize: WidgetStatePropertyAll(Size(80, 48)),
            ),
          ),
          child: EditorResponsiveStepperRow(
            label: '所在行',
            value: 100,
            max: 100,
            labelKey: labelKey,
            controlsKey: controlsKey,
            onChanged: (_) {},
          ),
        ),
      ),
    );
    final label = tester.getRect(find.byKey(labelKey));
    final controls = tester.getRect(find.byKey(controlsKey));
    expect(controls.top, greaterThan(label.bottom));
    expect(controls.right, closeTo(label.right, 0.01));
    expect(controls.width, greaterThan(200));
    final number = tester.renderObject<RenderParagraph>(find.text('100'));
    expect(number.size.width, greaterThan(40));
    expect(number.didExceedMaxLines, isFalse);
    expect(tester.takeException(), isNull);
  });

  testWidgets('stepper follows RTL direction and supports dialog intrinsics', (
    tester,
  ) async {
    const labelKey = Key('rtl-stepper-label');
    const controlsKey = Key('rtl-stepper-controls');
    await tester.pumpWidget(
      _testApp(
        width: 320,
        child: Directionality(
          textDirection: TextDirection.rtl,
          child: EditorResponsiveStepperRow(
            label: 'Row',
            value: 2,
            labelKey: labelKey,
            controlsKey: controlsKey,
            onChanged: (_) {},
          ),
        ),
      ),
    );
    final label = tester.getRect(find.byKey(labelKey));
    final controls = tester.getRect(find.byKey(controlsKey));
    expect(controls.right, lessThan(label.left));
    expect(label.center.dy, closeTo(controls.center.dy, 1));
    expect(tester.takeException(), isNull);
    await tester.pumpWidget(
      _testApp(
        width: 320,
        child: AlertDialog(
          content: IntrinsicWidth(
            child: EditorResponsiveStepperRow(
              label: 'A long localized stepper label',
              value: 2,
              onChanged: (_) {},
            ),
          ),
        ),
      ),
    );
    await tester.pumpAndSettle();
    expect(find.byType(EditorResponsiveStepperRow), findsOneWidget);
    expect(tester.takeException(), isNull);
  });

  testWidgets('Dino row label and controls share a narrow card', (
    tester,
  ) async {
    tester.view.physicalSize = const Size(400, 1400);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.reset);
    final dino = PvzObject(
      aliases: ['TestDino'],
      objClass: 'DinoWaveActionProps',
      objData: DinoWaveActionPropsData(dinoRow: 1).toJson(),
    );
    var changes = 0;
    await tester.pumpWidget(
      MaterialApp(
        locale: const Locale('zh'),
        localizationsDelegates: AppLocalizations.localizationsDelegates,
        supportedLocales: AppLocalizations.supportedLocales,
        home: DinoEventScreen(
          rtid: 'RTID(TestDino@CurrentLevel)',
          levelFile: PvzLevelFile(objects: [dino]),
          onChanged: () => changes++,
          onBack: () {},
        ),
      ),
    );
    await tester.pumpAndSettle();
    final stepper = find.byType(EditorResponsiveStepperRow);
    final title = find.descendant(of: stepper, matching: find.text('所在行'));
    final controls = find.descendant(of: stepper, matching: find.byType(Row));
    expect(
      tester.getRect(title).right,
      lessThan(tester.getRect(controls).left),
    );
    expect(
      tester.getRect(title).center.dy,
      closeTo(tester.getRect(controls).center.dy, 1),
    );
    await tester.tap(
      find.descendant(of: stepper, matching: find.byIcon(Icons.add)),
    );
    await tester.pumpAndSettle();
    expect(changes, 1);
    expect(
      DinoWaveActionPropsData.fromJson(
        dino.objData as Map<String, dynamic>,
      ).dinoRow,
      2,
    );
    expect(tester.takeException(), isNull);
  });

  testWidgets('responsive stepper gives a long label the full narrow width', (
    tester,
  ) async {
    const labelKey = Key('stepper-label');
    const controlsKey = Key('stepper-controls');

    await tester.pumpWidget(
      _testApp(
        width: 320,
        child: EditorResponsiveStepperRow(
          label: 'A very long localized setting name that must stay readable',
          value: 5,
          onChanged: (_) {},
          labelKey: labelKey,
          controlsKey: controlsKey,
        ),
      ),
    );

    final labelRect = tester.getRect(find.byKey(labelKey));
    final controlsRect = tester.getRect(find.byKey(controlsKey));
    expect(labelRect.width, greaterThan(250));
    expect(controlsRect.top, greaterThan(labelRect.bottom));
    expect(tester.takeException(), isNull);
  });

  testWidgets('responsive stepper remains horizontal when it fits', (
    tester,
  ) async {
    const labelKey = Key('wide-stepper-label');
    const controlsKey = Key('wide-stepper-controls');

    await tester.pumpWidget(
      _testApp(
        width: 700,
        child: EditorResponsiveStepperRow(
          label: 'Localized row',
          value: 5,
          onChanged: (_) {},
          labelKey: labelKey,
          controlsKey: controlsKey,
        ),
      ),
    );

    final labelRect = tester.getRect(find.byKey(labelKey));
    final controlsRect = tester.getRect(find.byKey(controlsKey));
    expect(labelRect.right, lessThan(controlsRect.left));
    expect(labelRect.center.dy, closeTo(controlsRect.center.dy, 1));
    expect(tester.takeException(), isNull);
  });

  testWidgets('responsive switch moves below a long label on narrow screens', (
    tester,
  ) async {
    const labelKey = Key('responsive-switch-label');
    const switchKey = Key('responsive-switch-control');

    await tester.pumpWidget(
      _testApp(
        width: 320,
        child: EditorResponsiveSwitchRow(
          label: 'Can die immediately at the end if no other zombies remain',
          value: false,
          onChanged: (_) {},
          labelKey: labelKey,
          switchKey: switchKey,
        ),
      ),
    );

    final labelRect = tester.getRect(find.byKey(labelKey));
    final switchRect = tester.getRect(find.byKey(switchKey));
    expect(labelRect.width, greaterThan(250));
    expect(switchRect.top, greaterThan(labelRect.bottom));
    expect(tester.takeException(), isNull);
  });

  for (final width in [320.0, 700.0]) {
    testWidgets('short switch text stays inline at 2x text and width $width', (
      tester,
    ) async {
      const labelKey = Key('short-switch-label');
      const switchKey = Key('short-switch-control');
      await tester.pumpWidget(
        _testApp(
          width: width,
          child: EditorResponsiveSwitchRow(
            label: '短标签',
            value: true,
            onChanged: (_) {},
            labelKey: labelKey,
            switchKey: switchKey,
          ),
        ),
      );
      final label = tester.getRect(find.byKey(labelKey));
      final control = tester.getRect(find.byKey(switchKey));
      expect(label.right, lessThan(control.left));
      expect(label.center.dy, closeTo(control.center.dy, 1));
      expect(tester.takeException(), isNull);
    });
  }

  testWidgets('text columns and themed switches share a row when both fit', (
    tester,
  ) async {
    const contentKey = Key('switch-column');
    await tester.pumpWidget(
      _testApp(
        width: 500,
        child: EditorResponsiveActionRow(
          scaleBreakpointWithText: true,
          content: const Column(
            key: contentKey,
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text('On'),
              Text('Active', style: TextStyle(fontSize: 12)),
            ],
          ),
          action: Theme(
            data: ThemeData(
              switchTheme: const SwitchThemeData(
                padding: EdgeInsets.symmetric(horizontal: 12),
              ),
            ),
            child: Switch.adaptive(value: true, onChanged: null),
          ),
        ),
      ),
    );
    final content = tester.getRect(find.byKey(contentKey));
    final control = tester.getRect(find.byType(Switch));
    expect(content.right, lessThan(control.left));
    expect(content.center.dy, closeTo(control.center.dy, 1));
    expect(tester.takeException(), isNull);
  });

  testWidgets('custom switch row content retains its safe narrow fallback', (
    tester,
  ) async {
    await tester.pumpWidget(
      _testApp(
        width: 700,
        child: EditorResponsiveActionRow(
          scaleBreakpointWithText: true,
          content: Builder(builder: (_) => const Text('On')),
          action: Switch(value: false, onChanged: (_) {}),
        ),
      ),
    );
    expect(
      tester.getTopLeft(find.byType(Switch)).dy,
      greaterThan(tester.getBottomLeft(find.text('On')).dy),
    );
    expect(tester.takeException(), isNull);
  });

  testWidgets('responsive switch stays horizontal when space is available', (
    tester,
  ) async {
    tester.view.physicalSize = const Size(1400, 1000);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.reset);
    const labelKey = Key('wide-responsive-switch-label');
    const switchKey = Key('wide-responsive-switch-control');

    await tester.pumpWidget(
      _testApp(
        width: 1200,
        child: EditorResponsiveSwitchRow(
          label: 'Can spawn Plant Food',
          value: true,
          onChanged: (_) {},
          labelKey: labelKey,
          switchKey: switchKey,
        ),
      ),
    );

    final labelRect = tester.getRect(find.byKey(labelKey));
    final switchRect = tester.getRect(find.byKey(switchKey));
    expect(labelRect.right, lessThan(switchRect.left));
    expect(labelRect.center.dy, closeTo(switchRect.center.dy, 1));
    expect(tester.takeException(), isNull);
  });

  testWidgets('labeled add button bounds long localized text', (tester) async {
    await tester.pumpWidget(
      _testApp(
        width: 240,
        child: PvzAddButton(
          onPressed: () {},
          label: 'Add a very long localized editor item name',
        ),
      ),
    );

    expect(tester.takeException(), isNull);
  });

  testWidgets('action details stack labels and values on narrow screens', (
    tester,
  ) async {
    tester.view.physicalSize = const Size(320, 800);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.resetPhysicalSize);
    addTearDown(tester.view.resetDevicePixelRatio);

    const actionAlias = 'ZombossLostCityTriggerTrapTier3';
    const longField = 'AnExtremelyLongActionFieldNameThatMustStayReadable';
    const catalog = ZombossMechCatalogEntry(
      id: 'ResponsiveMech',
      icon: 'unknown.webp',
      defaultPhaseCount: 1,
      variations: [],
      editableInstance: 'responsive_mech',
      editableInstancePropsName: 'ResponsiveMechProps',
      actions: [
        ZombossMechObjclassGroup(
          objclass: 'ZombossDropSandbagActionDefinition',
          tag: 'attack',
          fields: [ZombossMechFieldSpec(name: longField, type: 'string')],
          implementations: {
            actionAlias: {longField: 'Readable value'},
          },
        ),
      ],
      properties: [],
    );

    await tester.pumpWidget(
      MaterialApp(
        home: ZombossMechActionDetailScreen(
          catalog: catalog,
          levelFile: PvzLevelFile(objects: []),
          rtid: 'RTID($actionAlias@ZombieActions)',
        ),
      ),
    );
    await tester.pump();

    final aliasLabel = find.text('Alias:');
    final aliasValue = find.text(actionAlias).last;
    expect(
      tester.getTopLeft(aliasValue).dy,
      greaterThan(tester.getBottomLeft(aliasLabel).dy),
    );
    final field = tester.widget<TextField>(find.byType(TextField));
    expect(field.decoration?.labelText, isNull);
    expect(find.text(longField), findsOneWidget);
    expect(tester.takeException(), isNull);
  });
}
