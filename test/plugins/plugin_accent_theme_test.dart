import 'dart:convert';
import 'dart:io';

import 'package:c_editor/plugin_api/native_viewports.dart';
import 'package:c_editor/plugins/plugin_runtime.dart';
import 'package:c_editor/plugins/plugin_screen_registry.dart';
import 'package:c_editor/plugins/plugin_source_compiler.dart';
import 'package:dart_eval/dart_eval_bridge.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

const _source = '''
import 'package:flutter/material.dart';
import 'package:c_editor/plugin_api.dart';
int taps=0;
bool switched=true;
void initialize(CPluginHost host) {}
int count()=>taps;
int switchState(){if(switched)return 1;return 0;}
void changeSwitch(bool value){switched=value;taps++;}
Widget controls()=>pluginAccentTheme(Column(children:[
 pluginCheckboxOption('CHECK',1,(){taps++;}),
 pluginChoiceOption('CHOICE','DESCRIPTION',true,(){taps++;}),
 pluginValueSlider('VOLUME',0.7,(double value){taps++;}),
 SwitchListTile(title:Text('SWITCH'),value:switched,onChanged:changeSwitch),
]),Color(0xFF673AB7));
''';

void main() {
  testWidgets('accent theme preserves dark typography and disabled controls', (
    tester,
  ) async {
    for (final brightness in Brightness.values) {
      final inherited = ThemeData(
        brightness: brightness,
        colorSchemeSeed: Colors.green,
        fontFamily: 'AccentThemeTest',
        checkboxTheme: const CheckboxThemeData(
          fillColor: WidgetStatePropertyAll(Colors.orange),
          checkColor: WidgetStatePropertyAll(Colors.pink),
        ),
        radioTheme: const RadioThemeData(
          fillColor: WidgetStatePropertyAll(Colors.orange),
        ),
        switchTheme: SwitchThemeData(
          thumbColor: WidgetStateProperty.resolveWith((states) {
            if (states.contains(WidgetState.disabled)) return Colors.grey;
            if (states.contains(WidgetState.focused)) return Colors.cyan;
            return Colors.orange;
          }),
          trackColor: WidgetStateProperty.resolveWith((states) {
            if (states.contains(WidgetState.disabled)) return Colors.blueGrey;
            if (states.contains(WidgetState.hovered)) return Colors.pink;
            return Colors.yellow;
          }),
          trackOutlineColor: const WidgetStatePropertyAll(Colors.teal),
          trackOutlineWidth: const WidgetStatePropertyAll(3),
          overlayColor: const WidgetStatePropertyAll(Colors.amber),
          thumbIcon: const WidgetStatePropertyAll(Icon(Icons.check)),
          materialTapTargetSize: MaterialTapTargetSize.shrinkWrap,
          mouseCursor: const WidgetStatePropertyAll(SystemMouseCursors.click),
          splashRadius: 30,
          padding: const EdgeInsets.all(3),
        ),
      );
      for (final accent in [
        const Color(0xFF673AB7),
        const Color(0xFFD0BCFF),
        const Color(0xFF388E3C),
        const Color(0xFF81C784),
        const Color(0xFF4CAF50),
        const Color(0xFF2E7D32),
        const Color(0xFF8F76BB),
      ]) {
        ThemeData? inside;
        ThemeData? outside;
        await tester.pumpWidget(
          MaterialApp(
            theme: inherited,
            home: Builder(
              builder: (context) {
                outside = Theme.of(context);
                return pluginAccentTheme(
                  Builder(
                    builder: (context) {
                      inside = Theme.of(context);
                      return const SizedBox();
                    },
                  ),
                  accent,
                );
              },
            ),
          ),
        );
        await tester.pumpAndSettle();
        final themed = inside!;
        expect(themed.brightness, brightness);
        expect(themed.textTheme, outside!.textTheme);
        expect(themed.disabledColor, outside!.disabledColor);
        expect(
          themed.scaffoldBackgroundColor,
          outside!.scaffoldBackgroundColor,
        );
        expect(themed.colorScheme.primary, accent);
        expect(outside!.colorScheme.primary, isNot(accent));
        final selected = {WidgetState.selected};
        final disabled = {WidgetState.selected, WidgetState.disabled};
        final checkFill = themed.checkboxTheme.fillColor!.resolve(selected)!;
        expect(
          themed.checkboxTheme.checkColor!.resolve(selected),
          Colors.white,
        );
        expect(
          1.05 / (checkFill.computeLuminance() + .05),
          greaterThanOrEqualTo(3),
        );
        expect(
          HSLColor.fromColor(checkFill).hue,
          closeTo(HSLColor.fromColor(accent).hue, 1),
        );
        if (1.05 / (accent.computeLuminance() + .05) >= 3) {
          expect(checkFill, accent);
        }
        expect(themed.radioTheme.fillColor!.resolve(selected), accent);
        expect(
          themed.checkboxTheme.fillColor!.resolve(disabled),
          Colors.orange,
        );
        expect(themed.checkboxTheme.checkColor!.resolve(disabled), Colors.pink);
        expect(themed.radioTheme.fillColor!.resolve(disabled), Colors.orange);
        expect(themed.sliderTheme.activeTrackColor, accent);
        expect(themed.sliderTheme.thumbColor, accent);
        for (final states in [
          {WidgetState.selected},
          {WidgetState.selected, WidgetState.hovered},
          {WidgetState.selected, WidgetState.focused},
          {WidgetState.selected, WidgetState.pressed},
        ]) {
          expect(themed.switchTheme.thumbColor!.resolve(states), Colors.white);
          expect(themed.switchTheme.trackColor!.resolve(states), accent);
        }
        for (final states in [
          <WidgetState>{},
          {WidgetState.hovered},
          {WidgetState.focused},
          {WidgetState.disabled},
          {WidgetState.disabled, WidgetState.selected},
          {WidgetState.disabled, WidgetState.selected, WidgetState.hovered},
        ]) {
          expect(
            themed.switchTheme.thumbColor!.resolve(states),
            inherited.switchTheme.thumbColor!.resolve(states),
          );
          expect(
            themed.switchTheme.trackColor!.resolve(states),
            inherited.switchTheme.trackColor!.resolve(states),
          );
        }
        expect(
          themed.switchTheme.trackOutlineColor,
          inherited.switchTheme.trackOutlineColor,
        );
        expect(
          themed.switchTheme.trackOutlineWidth,
          inherited.switchTheme.trackOutlineWidth,
        );
        expect(
          themed.switchTheme.overlayColor,
          inherited.switchTheme.overlayColor,
        );
        expect(themed.switchTheme.thumbIcon, inherited.switchTheme.thumbIcon);
        expect(
          themed.switchTheme.materialTapTargetSize,
          inherited.switchTheme.materialTapTargetSize,
        );
        expect(
          themed.switchTheme.mouseCursor,
          inherited.switchTheme.mouseCursor,
        );
        expect(
          themed.switchTheme.splashRadius,
          inherited.switchTheme.splashRadius,
        );
        expect(themed.switchTheme.padding, inherited.switchTheme.padding);
      }
    }
  });

  testWidgets('accent wrapper and native controls cross the EVC boundary', (
    tester,
  ) async {
    final directory = Directory.systemTemp.createTempSync('plugin_accent_');
    final lib = Directory('${directory.path}/lib')..createSync();
    final source = File('${lib.path}/main.dart')..writeAsStringSync(_source);
    final manifest = File('${directory.path}/manifest.json')
      ..writeAsStringSync(
        jsonEncode({
          'format': 'cplugin',
          'formatVersion': 1,
          'id': 'test.plugin_accent',
          'version': '1.0.0',
          'entry': {
            'library': 'package:accent_probe/main.dart',
            'function': 'initialize',
          },
        }),
      );
    late final Runtime runtime;
    try {
      final package = compilePluginDirectory(directory.path);
      runtime = executePluginEntrypoint(
        evcBytes: package.evcBytes,
        manifest: package.manifest,
        pluginId: package.manifest.id,
        registry: PluginScreenRegistry(),
      );
    } finally {
      source.deleteSync();
      lib.deleteSync();
      manifest.deleteSync();
      directory.deleteSync();
    }
    final value = runtime.executeLib(
      'package:accent_probe/main.dart',
      'controls',
    );
    final widget = (value as $Value).$value as Widget;
    await tester.pumpWidget(MaterialApp(home: Scaffold(body: widget)));
    await tester.pumpAndSettle();
    const accent = Color(0xFF673AB7);
    final checkTheme = Theme.of(tester.element(find.byType(CheckboxListTile)));
    final radioTheme = Theme.of(
      tester.element(find.byType(RadioListTile<bool>)),
    );
    final sliderTheme = Theme.of(tester.element(find.byType(Slider)));
    final switchTheme = Theme.of(tester.element(find.byType(Switch)));
    expect(
      checkTheme.checkboxTheme.fillColor!.resolve({WidgetState.selected}),
      accent,
    );
    expect(
      checkTheme.checkboxTheme.checkColor!.resolve({WidgetState.selected}),
      Colors.white,
    );
    expect(
      radioTheme.radioTheme.fillColor!.resolve({WidgetState.selected}),
      accent,
    );
    expect(sliderTheme.sliderTheme.thumbColor, accent);
    expect(
      switchTheme.switchTheme.thumbColor!.resolve({WidgetState.selected}),
      Colors.white,
    );
    expect(
      switchTheme.switchTheme.trackColor!.resolve({WidgetState.selected}),
      accent,
    );
    await tester.tap(find.text('CHECK'));
    await tester.pumpAndSettle();
    final count = runtime.executeLib('package:accent_probe/main.dart', 'count');
    expect(count is $Value ? count.$value : count, 1);
    await tester.tap(find.text('SWITCH'));
    await tester.pumpAndSettle();
    final switched = runtime.executeLib(
      'package:accent_probe/main.dart',
      'switchState',
    );
    expect(switched is $Value ? switched.$value : switched, 0);
    final afterSwitch = runtime.executeLib(
      'package:accent_probe/main.dart',
      'count',
    );
    expect(afterSwitch is $Value ? afterSwitch.$value : afterSwitch, 2);
    expect(tester.takeException(), isNull);
  });

  testWidgets('nested switch accent retains native OFF and disabled defaults', (
    tester,
  ) async {
    for (final brightness in Brightness.values) {
      final inherited = ThemeData(brightness: brightness);
      final bar = brightness == Brightness.dark
          ? const Color(0xFF8F76BB)
          : const Color(0xFF673AB7);
      ThemeData? inside;
      await tester.pumpWidget(
        MaterialApp(
          theme: inherited,
          home: pluginAccentTheme(
            pluginAccentTheme(
              Builder(
                builder: (context) {
                  inside = Theme.of(context);
                  return const SizedBox();
                },
              ),
              bar,
            ),
            const Color(0xFFD0BCFF),
          ),
        ),
      );
      await tester.pumpAndSettle();
      expect(inside!.brightness, brightness);
      expect(inside!.colorScheme.onSurface, inherited.colorScheme.onSurface);
      expect(
        inside!.colorScheme.surfaceContainerHighest,
        inherited.colorScheme.surfaceContainerHighest,
      );
      expect(
        inside!.switchTheme.thumbColor!.resolve({WidgetState.selected}),
        Colors.white,
      );
      expect(
        inside!.switchTheme.trackColor!.resolve({WidgetState.selected}),
        bar,
      );
      for (final states in [
        <WidgetState>{},
        {WidgetState.disabled},
        {WidgetState.disabled, WidgetState.selected},
      ]) {
        expect(inside!.switchTheme.thumbColor!.resolve(states), isNull);
        expect(inside!.switchTheme.trackColor!.resolve(states), isNull);
      }
    }
  });
}
