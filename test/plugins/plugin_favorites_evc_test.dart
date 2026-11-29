import 'dart:convert';
import 'dart:typed_data';

import 'package:c_editor/data/repository/plant_repository.dart';
import 'package:c_editor/data/repository/zombie_repository.dart';
import 'package:c_editor/l10n/app_localizations.dart';
import 'package:c_editor/plugin_api/eval/c_editor_plugin_eval_plugin.dart';
import 'package:c_editor/plugin_api/eval/native_viewport_eval_plugin.dart';
import 'package:c_editor/plugins/c_plugin_manifest.dart';
import 'package:c_editor/plugins/plugin_config_store.dart';
import 'package:c_editor/plugins/plugin_runtime.dart';
import 'package:c_editor/plugins/plugin_screen_registry.dart';
import 'package:c_editor/widgets/app_message.dart';
import 'package:dart_eval/dart_eval.dart';
import 'package:dart_eval/dart_eval_bridge.dart';
import 'package:flutter/material.dart';
import 'package:flutter_eval/flutter_eval.dart';
import 'package:flutter_localizations/flutter_localizations.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';

const _uri = 'package:favorites_probe/main.dart';
const _id = 'example.tools.favorite_inspector';
const _source = '''
import 'package:flutter/material.dart';
import 'package:c_editor/plugin_api.dart';
String latest='';
int notifications=0;
int taps=0;
int reads=0;
String saved()=>latest;
int count()=>notifications;
int tapCount()=>taps;
int readCount()=>reads;
void changed(String raw){latest=raw;notifications++;}
void tapped(){taps++;}
Future<void> readOnce() async {latest=await pluginReadEditorFavoritesJson();reads++;}
Widget page(BuildContext context) {
 return Scaffold(body:pluginWatchEditorFavorites(Column(children:[
  GestureDetector(onTap:tapped,child:pluginFavoriteAvatar(SizedBox(width:80.0,height:80.0,child:Text('PLANT')),'plants','sample_p')),
  pluginFavoriteAvatar(SizedBox(width:80.0,height:80.0,child:Text('ZOMBIE')),'zombies','sample_z')
 ]),changed));
}
void initialize(CPluginHost host){host.registerScreen('screen','SCREEN',page);}
''';

Widget app(Widget child) => MaterialApp(
  locale: const Locale('en'),
  supportedLocales: AppLocalizations.supportedLocales,
  localizationsDelegates: const [
    AppLocalizations.delegate,
    ...GlobalMaterialLocalizations.delegates,
  ],
  home: Scaffold(body: child),
);

Future<void> nativeUntil(WidgetTester tester, bool Function() ready) async {
  final clock = Stopwatch()..start();
  while (!ready()) {
    if (clock.elapsed > const Duration(seconds: 5))
      fail('Native favorites operation did not complete');
    await tester.runAsync(
      () => Future<void>.delayed(const Duration(milliseconds: 10)),
    );
    await tester.pump();
  }
  await tester.pump();
}

// Keep the actual EVC UI in its own isolate. Repository singletons retain
// asynchronous write queues, while separate testWidgets use fake-clock zones.
void main() {
  TestWidgetsFlutterBinding.ensureInitialized();
  tearDown(AppMessage.hide);
  testWidgets(
    'independent EVC plugin shares favorites and revokes callbacks and long presses on unload',
    (tester) async {
      SharedPreferences.setMockInitialValues({
        'favorite_plants': ['native_p'],
      });
      final compiler = Compiler()
        ..addPlugin(flutterEvalPlugin)
        ..addPlugin(const CEditorPluginEvalPlugin())
        ..addPlugin(const PluginViewportEvalPlugin());
      compiler.entrypoints.add(_uri);
      final program = compiler.compile({
        'favorites_probe': {'main.dart': _source},
      });
      final bytes = Uint8List.fromList(program.write());
      final registry = PluginScreenRegistry();
      final manifest = CPluginManifest.fromJsonString(
        jsonEncode({
          'format': 'cplugin',
          'formatVersion': 1,
          'id': _id,
          'version': '1.0.0',
          'entry': {'library': _uri, 'function': 'initialize'},
        }),
      );
      final runtime = executePluginEntrypoint(
        evcBytes: bytes,
        manifest: manifest,
        pluginId: _id,
        registry: registry,
      );
      dynamic read(String method) {
        final result = runtime.executeLib(_uri, method);
        return result is $Value ? result.$value : result;
      }

      await tester.pumpWidget(
        app(Builder(builder: registry.screens.single.builder)),
      );
      await tester.pumpAndSettle();
      await nativeUntil(tester, () => read('count') == 1);
      expect(read('count'), 1);
      expect((jsonDecode(read('saved') as String) as Map)['plants'], [
        'native_p',
      ]);
      await tester.tap(find.text('PLANT'));
      expect(read('tapCount'), 1);
      await tester.longPress(find.text('PLANT'));
      await nativeUntil(tester, () => PlantRepository().isFavorite('sample_p'));
      await tester.pumpAndSettle();
      expect(PlantRepository().isFavorite('sample_p'), true);
      expect(find.byIcon(Icons.star), findsOneWidget);
      await tester.runAsync(
        () => ZombieRepository().toggleFavorite('sample_z'),
      );
      await tester.pumpAndSettle();
      expect(find.byIcon(Icons.star), findsNWidgets(2));
      read('readOnce');
      await nativeUntil(tester, () => read('readCount') == 1);
      expect((jsonDecode(read('saved') as String) as Map)['zombies'], [
        'sample_z',
      ]);
      final count = read('count');
      registry.clearForPlugin(_id);
      await tester.runAsync(
        () => PlantRepository().toggleFavorite('native_later'),
      );
      await tester.pumpAndSettle();
      expect(read('count'), count);
      await tester.longPress(find.text('ZOMBIE'));
      await tester.pumpAndSettle();
      expect(ZombieRepository().isFavorite('sample_z'), true);
      await tester.runAsync(() => PluginConfigStore.instance.purge(_id));
      final prefs = await SharedPreferences.getInstance();
      expect(prefs.getStringList('favorite_plants'), [
        'native_p',
        'sample_p',
        'native_later',
      ]);
      expect(prefs.getStringList('favorite_zombies'), ['sample_z']);
      AppMessage.hide();
      await tester.pumpWidget(const SizedBox());
      await tester.pumpAndSettle();
      expect(tester.takeException(), isNull);
    },
  );
}
