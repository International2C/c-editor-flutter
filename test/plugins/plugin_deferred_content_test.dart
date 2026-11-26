import 'dart:convert';
import 'dart:io';

import 'package:c_editor/plugin_api/native_viewports.dart';
import 'package:c_editor/plugins/plugin_config_store.dart';
import 'package:c_editor/plugins/plugin_runtime.dart';
import 'package:c_editor/plugins/plugin_runtime_scope.dart';
import 'package:c_editor/plugins/plugin_screen_registry.dart';
import 'package:c_editor/plugins/plugin_source_compiler.dart';
import 'package:dart_eval/dart_eval_bridge.dart';
import 'package:dart_eval/dart_eval.dart' show Compiler;
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';

const _uri = 'package:deferred_probe/main.dart';
const _source = '''
import 'package:flutter/material.dart';
import 'package:c_editor/plugin_api.dart';
int starts=0;
bool cold=true;
int count()=>starts;
void warm(){cold=false;}
void resetCold(){cold=true;}
Widget content(){starts++;return Text('PREPARED');}
Widget page(BuildContext context) {
 return Scaffold(appBar:AppBar(title:Text('DESTINATION')),
  body:pluginDeferredContent(Text('LOADING'),content,cold));
}
void initialize(CPluginHost host){host.registerScreen('screen','SCREEN',page);}
''';

void main() {
  test(
    'runtime lifetime follows unload, registry reset and uninstall',
    () async {
      SharedPreferences.setMockInitialValues({});
      final program = Compiler().compile({
        'scope_probe': {'main.dart': 'void main() {}'},
      });
      const id = 'example.deferred_scope';
      final registry = PluginScreenRegistry();
      final runtime = Runtime.ofProgram(program);
      expect(isPluginRuntimeScopeCurrent(runtime), isTrue);
      bindPluginRuntimeScope(runtime, id, registry);
      expect(isPluginRuntimeScopeCurrent(runtime), isTrue);
      registry.clearForPlugin(id);
      expect(isPluginRuntimeScopeCurrent(runtime), isFalse);
      final second = Runtime.ofProgram(program);
      bindPluginRuntimeScope(second, id, registry);
      registry.clearAll();
      expect(isPluginRuntimeScopeCurrent(second), isFalse);
      final third = Runtime.ofProgram(program);
      bindPluginRuntimeScope(third, id, registry);
      await PluginConfigStore.instance.purge(id);
      expect(isPluginRuntimeScopeCurrent(third), isFalse);
    },
  );
  testWidgets('cold content paints a loading frame before preparation', (
    tester,
  ) async {
    var starts = 0;
    await tester.pumpWidget(
      MaterialApp(
        home: pluginDeferredContent(const Text('LOADING'), () {
          starts++;
          return const Text('READY');
        }, true),
      ),
    );
    expect(find.text('LOADING'), findsOneWidget);
    expect(starts, 0);
    await tester.pump();
    expect(find.text('READY'), findsOneWidget);
    expect(starts, 1);
    expect(tester.takeException(), isNull);
  });

  testWidgets('warm content is immediate and observes later parent updates', (
    tester,
  ) async {
    var starts = 0;
    var value = 'READY';
    late StateSetter update;
    await tester.pumpWidget(
      MaterialApp(
        home: StatefulBuilder(
          builder: (context, setState) {
            update = setState;
            return pluginDeferredContent(const Text('LOADING'), () {
              starts++;
              return Text(value);
            }, false);
          },
        ),
      ),
    );
    expect(find.text('READY'), findsOneWidget);
    expect(find.text('LOADING'), findsNothing);
    expect(starts, 1);
    update(() => value = 'UPDATED');
    await tester.pump();
    expect(find.text('UPDATED'), findsOneWidget);
    expect(starts, 2);
    expect(tester.takeException(), isNull);
  });

  testWidgets('a preparation failure leaves normal back navigation available', (
    tester,
  ) async {
    final navigator = GlobalKey<NavigatorState>();
    await tester.pumpWidget(
      MaterialApp(
        navigatorKey: navigator,
        home: const Scaffold(body: Text('HOME')),
      ),
    );
    navigator.currentState!.push(
      MaterialPageRoute<void>(
        builder: (_) => Scaffold(
          appBar: AppBar(title: const Text('DESTINATION')),
          body: pluginDeferredContent(const Text('LOADING'), () {
            throw StateError('Preparation fixture failure');
          }, true),
        ),
      ),
    );
    await tester.pump();
    await tester.pump(const Duration(milliseconds: 350));
    expect(find.text('LOADING'), findsOneWidget);
    await tester.pumpAndSettle();
    expect(tester.takeException(), isA<StateError>());
    navigator.currentState!.pop();
    await tester.pumpAndSettle();
    expect(find.text('HOME'), findsOneWidget);
    expect(tester.takeException(), isNull);
  });

  testWidgets(
    'unrelated EVC plugin defers until the transition and loading frame complete, preserves warm entry, cancels back and revoked runtimes',
    (tester) async {
      SharedPreferences.setMockInitialValues({});
      final directory = Directory.systemTemp.createTempSync('deferred_probe_');
      final lib = Directory('${directory.path}/lib')..createSync();
      final source = File('${lib.path}/main.dart')..writeAsStringSync(_source);
      final manifest = File('${directory.path}/manifest.json')
        ..writeAsStringSync(
          jsonEncode({
            'format': 'cplugin',
            'formatVersion': 1,
            'id': 'example.inventory_browser',
            'version': '1.0.0',
            'entry': {'library': _uri, 'function': 'initialize'},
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
        final result = runtime.executeLib(_uri, 'count');
        return (result is $Value ? result.$value : result) as int;
      }

      final screenBuilder = registry.screens.single.builder;

      final navigator = GlobalKey<NavigatorState>();
      await tester.pumpWidget(
        MaterialApp(
          navigatorKey: navigator,
          home: Builder(
            builder: (context) => Scaffold(
              body: TextButton(
                onPressed: () => Navigator.of(
                  context,
                ).push<void>(MaterialPageRoute<void>(builder: screenBuilder)),
                child: const Text('OPEN'),
              ),
            ),
          ),
        ),
      );

      await tester.tap(find.text('OPEN'));
      await tester.pump();
      await tester.pump(const Duration(milliseconds: 100));
      expect(find.text('LOADING'), findsOneWidget);
      expect(count(), 0);
      await tester.pump(const Duration(milliseconds: 250));
      expect(find.text('LOADING'), findsOneWidget);
      expect(count(), 0);
      await tester.pumpAndSettle();
      expect(find.text('PREPARED'), findsOneWidget);
      expect(count(), 1);
      navigator.currentState!.pop();
      await tester.pumpAndSettle();

      // A quick back during entrance must never invoke the pending EVC callback.
      await tester.tap(find.text('OPEN'));
      await tester.pump();
      await tester.pump(const Duration(milliseconds: 100));
      expect(find.text('LOADING'), findsOneWidget);
      navigator.currentState!.pop();
      await tester.pumpAndSettle();
      expect(count(), 1);

      runtime.executeLib(_uri, 'warm');
      await tester.tap(find.text('OPEN'));
      await tester.pump();
      await tester.pump(const Duration(milliseconds: 1));
      expect(find.text('PREPARED'), findsOneWidget);
      expect(find.text('LOADING'), findsNothing);
      expect(count(), 2);
      await tester.pumpAndSettle();
      navigator.currentState!.pop();
      await tester.pumpAndSettle();

      runtime.executeLib(_uri, 'resetCold');
      await tester.tap(find.text('OPEN'));
      await tester.pump();
      await tester.pump(const Duration(milliseconds: 100));
      expect(find.text('LOADING'), findsOneWidget);
      registry.clearForPlugin('example.inventory_browser');
      await tester.pumpAndSettle();
      expect(find.text('LOADING'), findsOneWidget);
      expect(count(), 2);
      navigator.currentState!.pop();
      await tester.pumpAndSettle();
      expect(tester.takeException(), isNull);
    },
  );
}
