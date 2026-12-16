import 'dart:convert';
import 'dart:io';

import 'package:c_editor/plugins/plugin_runtime.dart';
import 'package:c_editor/plugins/plugin_screen_registry.dart';
import 'package:c_editor/plugins/plugin_source_compiler.dart';
import 'package:dart_eval/dart_eval_bridge.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

const _uri = 'package:icon_button_probe/main.dart';
const _source = '''
import 'package:flutter/material.dart';
import 'package:c_editor/plugin_api.dart';

int taps = 0;
void initialize(CPluginHost host) {}
int count() => taps;
void pressed() { taps++; }
bool enabled() => true;
bool disabled() => false;

Widget controls() => Row(children: [
  IconButton(
    icon: Icon(Icons.close),
    color: Color(0xFF1967D2),
    disabledColor: Color(0xFF757575),
    onPressed: null,
  ),
  IconButton(
    icon: Icon(Icons.remove),
    color: Color(0xFF1967D2),
    disabledColor: Color(0xFF757575),
    onPressed: disabled() ? () { taps++; } : null,
  ),
  IconButton(
    icon: Icon(Icons.add),
    color: Color(0xFF1967D2),
    disabledColor: Color(0xFF757575),
    onPressed: enabled() ? () { taps++; } : null,
  ),
  IconButton(
    icon: Icon(Icons.check),
    color: Color(0xFF1967D2),
    disabledColor: Color(0xFF757575),
    onPressed: pressed,
  ),
]);
''';

void main() {
  testWidgets('EVC IconButton preserves null callbacks and disabled colors', (
    tester,
  ) async {
    final directory = Directory.systemTemp.createTempSync(
      'plugin_icon_button_',
    );
    final lib = Directory('${directory.path}/lib')..createSync();
    final source = File('${lib.path}/main.dart')..writeAsStringSync(_source);
    final manifest = File('${directory.path}/manifest.json')
      ..writeAsStringSync(
        jsonEncode({
          'format': 'cplugin',
          'formatVersion': 1,
          'id': 'example.icon_button_probe',
          'version': '1.0.0',
          'entry': {'library': _uri, 'function': 'initialize'},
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
      manifest.deleteSync();
      lib.deleteSync();
      directory.deleteSync();
    }

    int tapCount() {
      final value = runtime.executeLib(_uri, 'count');
      return (value is $Value ? value.$value : value) as int;
    }

    var expectedTaps = 0;
    for (final useMaterial3 in [false, true]) {
      final value = runtime.executeLib(_uri, 'controls') as $Value;
      await tester.pumpWidget(
        MaterialApp(
          theme: ThemeData(useMaterial3: useMaterial3),
          home: Scaffold(body: value.$value as Widget),
        ),
      );
      await tester.pumpAndSettle();

      for (final icon in [Icons.close, Icons.remove, Icons.add, Icons.check]) {
        final iconFinder = find.byIcon(icon);
        final buttonFinder = find.ancestor(
          of: iconFinder,
          matching: find.byType(IconButton),
        );
        final button = tester.widget<IconButton>(buttonFinder);
        final disabled = icon == Icons.close || icon == Icons.remove;
        expect(button.onPressed, disabled ? isNull : isNotNull);
        expect(
          IconTheme.of(tester.element(iconFinder)).color,
          disabled ? const Color(0xFF757575) : const Color(0xFF1967D2),
        );
        await tester.tap(buttonFinder);
        await tester.pumpAndSettle();
        if (!disabled) expectedTaps++;
        expect(tapCount(), expectedTaps);
        expect(tester.takeException(), isNull);
      }
    }
  });
}
