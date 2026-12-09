import 'dart:convert';
import 'dart:io';

import 'package:c_editor/plugins/plugin_runtime.dart';
import 'package:c_editor/plugins/plugin_screen_registry.dart';
import 'package:c_editor/plugins/plugin_screen_route.dart';
import 'package:c_editor/plugins/plugin_source_compiler.dart';
import 'package:c_editor/plugins/plugin_ui_host.dart';
import 'package:dart_eval/dart_eval_bridge.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

const _source = '''
import 'package:flutter/material.dart';
import 'package:c_editor/plugin_api.dart';
int starts=0;
int count()=>starts;
Widget page(BuildContext context) {
  starts++;
  return Scaffold(appBar:AppBar(title:Text('PLUGIN READY')),body:Text('CONTENT'));
}
void initialize(CPluginHost host) {
  host.registerScreen('screen','ENTRY TITLE',page);
  host.registerUiElement('entry','ENTRY TITLE','levelListOverflow',page);
}
''';

void main() {
  testWidgets(
    'plugin screen paints loading before setup and keeps its subtree',
    (tester) async {
      var starts = 0;
      VoidCallback rebuild = () {};
      BuildContext? destinationContext;
      final navigator = GlobalKey<NavigatorState>();
      await tester.pumpWidget(
        MaterialApp(
          navigatorKey: navigator,
          theme: ThemeData.dark(),
          home: StatefulBuilder(
            builder: (context, setState) {
              rebuild = () => setState(() {});
              return Scaffold(
                body: TextButton(
                  onPressed: () => openPluginScreen(
                    context,
                    title: 'ENTRY TITLE',
                    builder: (context) {
                      starts++;
                      destinationContext = context;
                      return const Scaffold(body: Text('PLUGIN READY'));
                    },
                  ),
                  child: const Text('OPEN'),
                ),
              );
            },
          ),
        ),
      );
      await tester.tap(find.text('OPEN'));
      await tester.pump();
      await tester.pump(const Duration(milliseconds: 100));
      expect(find.text('ENTRY TITLE'), findsOneWidget);
      expect(find.byType(CircularProgressIndicator), findsOneWidget);
      expect(starts, 0);
      expect(find.text('PLUGIN READY'), findsNothing);
      await tester.pumpAndSettle();
      expect(starts, 1);
      expect(find.text('PLUGIN READY'), findsOneWidget);
      expect(ModalRoute.of(destinationContext!)!.isCurrent, isTrue);
      expect(Theme.of(destinationContext!).brightness, Brightness.dark);
      rebuild();
      await tester.pump();
      expect(starts, 1);
      navigator.currentState!.pop();
      await tester.pumpAndSettle();
      await tester.tap(find.text('OPEN'));
      await tester.pumpAndSettle();
      expect(starts, 2);
      expect(tester.takeException(), isNull);
    },
  );

  testWidgets('leaving a loading route does not invoke its plugin builder', (
    tester,
  ) async {
    var starts = 0;
    final navigator = GlobalKey<NavigatorState>();
    await tester.pumpWidget(
      MaterialApp(
        navigatorKey: navigator,
        home: Builder(
          builder: (context) => Scaffold(
            body: TextButton(
              onPressed: () => openPluginScreen(
                context,
                title: 'ENTRY TITLE',
                builder: (_) {
                  starts++;
                  return const Scaffold(body: Text('PLUGIN READY'));
                },
              ),
              child: const Text('OPEN'),
            ),
          ),
        ),
      ),
    );
    await tester.tap(find.text('OPEN'));
    await tester.pump();
    await tester.pump(const Duration(milliseconds: 100));
    expect(find.byType(CircularProgressIndicator), findsOneWidget);
    expect(starts, 0);
    navigator.currentState!.pop();
    await tester.pumpAndSettle();
    expect(starts, 0);
    expect(find.text('OPEN'), findsOneWidget);
    expect(tester.takeException(), isNull);
  });

  testWidgets('registered EVC screen and overflow entry both defer setup', (
    tester,
  ) async {
    final directory = Directory.systemTemp.createTempSync('plugin_entry_');
    final lib = Directory('${directory.path}/lib')..createSync();
    final source = File('${lib.path}/main.dart')..writeAsStringSync(_source);
    final manifest = File('${directory.path}/manifest.json')
      ..writeAsStringSync(
        jsonEncode({
          'format': 'cplugin',
          'formatVersion': 1,
          'id': 'test.plugin_entry',
          'version': '1.0.0',
          'entry': {
            'library': 'package:entry_probe/main.dart',
            'function': 'initialize',
          },
        }),
      );
    late final Runtime runtime;
    final registry = PluginScreenRegistry();
    try {
      final package = compilePluginDirectory(directory.path);
      runtime = executePluginEntrypoint(
        evcBytes: package.evcBytes,
        manifest: package.manifest,
        pluginId: package.manifest.id,
        registry: registry,
      );
    } finally {
      source.deleteSync();
      lib.deleteSync();
      manifest.deleteSync();
      directory.deleteSync();
    }
    int count() {
      final result = runtime.executeLib(
        'package:entry_probe/main.dart',
        'count',
      );
      return (result is $Value ? result.$value : result) as int;
    }

    final navigator = GlobalKey<NavigatorState>();
    await tester.pumpWidget(
      MaterialApp(
        navigatorKey: navigator,
        home: Builder(
          builder: (context) => Scaffold(
            body: Column(
              children: [
                TextButton(
                  onPressed: () {
                    final screen = registry.screens.single;
                    openPluginScreen(
                      context,
                      title: screen.resolvedTitle(context),
                      builder: screen.builder,
                    );
                  },
                  child: const Text('SCREEN'),
                ),
                TextButton(
                  onPressed: () => openPluginUiElement(
                    context,
                    registry.elementsForSlot('levelListOverflow').single,
                  ),
                  child: const Text('OVERFLOW'),
                ),
              ],
            ),
          ),
        ),
      ),
    );
    for (final entry in ['SCREEN', 'OVERFLOW']) {
      final previous = count();
      await tester.tap(find.text(entry));
      await tester.pump();
      await tester.pump(const Duration(milliseconds: 100));
      expect(find.text('ENTRY TITLE'), findsOneWidget);
      expect(find.byType(CircularProgressIndicator), findsOneWidget);
      expect(count(), previous);
      await tester.pumpAndSettle();
      expect(count(), previous + 1);
      expect(find.text('PLUGIN READY'), findsOneWidget);
      expect(find.text('CONTENT'), findsOneWidget);
      navigator.currentState!.pop();
      await tester.pumpAndSettle();
    }
    expect(tester.takeException(), isNull);
  });
}
