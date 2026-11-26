import 'dart:convert';
import 'dart:io';
import 'dart:typed_data';

import 'package:c_editor/bloc/settings/settings_cubit.dart';
import 'package:c_editor/plugin_api/c_plugin_host.dart';
import 'package:c_editor/plugin_api/eval/host_wrappers.dart';
import 'package:c_editor/plugin_api/native_editor_data.dart';
import 'package:c_editor/plugin_api/native_files.dart';
import 'package:c_editor/plugins/plugin_host_impl.dart';
import 'package:c_editor/plugins/plugin_runtime.dart';
import 'package:c_editor/plugins/plugin_screen_registry.dart';
import 'package:c_editor/plugins/plugin_source_compiler.dart';
import 'package:dart_eval/dart_eval_bridge.dart';
import 'package:dart_eval/stdlib/core.dart';
import 'package:flutter/material.dart';
import 'package:flutter_bloc/flutter_bloc.dart';
import 'package:flutter_eval/widgets.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:path/path.dart' as p;
import 'package:shared_preferences/shared_preferences.dart';

const _id = 'example.tools.data_inspector';
const _uri = 'package:data_inspector/main.dart';
const _source = '''
import 'dart:convert';
import 'package:flutter/material.dart';
import 'package:c_editor/plugin_api.dart';
bool configSaved=false;
int sceneCompletions=0;
String opened='';
void saved(bool succeeded){configSaved=succeeded;}
void finished(){sceneCompletions++;}
void changed(bool value){}
int completionCount()=>sceneCompletions;
String openedText()=>opened;
Future<int> byteAt(CPluginHost host,String path) async {
 final bytes=await host.assets.readBytes(path);
 return bytes[1];
}
Future<List<int>> readBytes(CPluginHost host,String path){
 return host.assets.readBytes(path);
}
Future<void> open(BuildContext context,String name,String path) async {
 final response=jsonDecode(await pluginReadTextFile(path));
 opened=response['content'];
}
Widget inspector(CPluginHost host)=>pluginSceneLayer(host,
 pluginAccentTheme(Scaffold(body:SwitchListTile(
  title:Text('INSPECTOR'),value:true,onChanged:changed)),Color(0xFF673AB7)),
 '{"token":"inspection","durationMs":100,"blocking":false,"layers":[{"type":"text","text":"INSPECTION COMPLETE","width":300,"height":50}]}',
 finished);
void initialize(CPluginHost host){
 host.registerAutosaveTarget('inspection','Inspection');
 host.registerFileType('.inspectx','Inspection document',open,0xe143);
 host.registerScreen('inspector','Inspector',(context)=>inspector(host));
}
Future<String> inspect(BuildContext context,CPluginHost host) async {
 if(host.pluginId!='example.tools.data_inspector')return 'owner';
 final label=await host.assets.readString('label.txt');
 if(label!='Inspector resource')return 'asset';
 final bytes=await host.assets.readBytes('blob.bin');
 if(bytes.length!=3)return 'bytes';
 if(bytes[0]!=1)return 'firstByte';
 if(bytes[2]!=255)return 'lastByte';
 await pluginWhenComplete(host.writeConfigJson('{"sample":975}'),saved);
 if(!configSaved)return 'completion';
 final config=jsonDecode(await host.readConfigJson());
 if(config['sample']!=975)return 'config';
 if(!host.isAutosaveEnabled(context,'inspection'))return 'autosave';
 final response=jsonDecode(await pluginReadEditorDataJson());
 if(response['status']!='ok')return 'data';
 if(response['format']!='c-editor-data')return 'format';
 final resources=response['resources'];
 final row=resources['propertySheets']['objects'][0];
 if(row['objdata']['Hitpoints']!=975)return 'properties';
 final indexes=resources['referenceIndexes'];
 if(indexes['propertySheets']['InspectorProps']!=0)return 'index';
 return 'ok';
}
Future<String> export(BuildContext context) async {
 final exported=await pluginExportTextFileWithAlias(context,'exports','Inspector.inspectx','saved inspection');
 return exported;
}
''';

dynamic _unbox(dynamic value) => value is $Value ? value.$value : value;

void main() {
  testWidgets(
    'unrelated EVC plugin combines data, assets, config, files, theme and scene APIs',
    (tester) async {
      final workspace = (await tester.runAsync(
        () => Directory.systemTemp.createTemp('generic_plugin_api_'),
      ))!;
      expect(
        p.isWithin(Directory.systemTemp.absolute.path, workspace.absolute.path),
        true,
      );
      addTearDown(() async {
        pluginEditorDataServiceOverride = null;
        pluginTextFileServiceOverride = null;
        await workspace.delete(recursive: true);
      });
      SharedPreferences.setMockInitialValues({
        'folder_path': workspace.path,
        SettingsCubit.pluginAutosaveTargetsPreferenceKey: ['$_id::inspection'],
      });
      final settings = SettingsCubit(await SharedPreferences.getInstance());
      addTearDown(settings.close);
      expect(settings.state.promptForAliasOnCreate, false);
      pluginTextFileServiceOverride = PluginTextFileService(
        workspace: () async => workspace.path,
      );
      pluginEditorDataServiceOverride = PluginEditorDataService(
        loadResource: (path) async {
          if (path == 'assets/resources/Plants.json') {
            return '[{"id":"sample","icon":"sample.png"}]';
          }
          if (path == 'assets/resources/Zombies.json') return '[]';
          if (path == 'assets/reference/PropertySheets.json') {
            return '{"objects":[{"aliases":["InspectorProps"],"objclass":"PlantProperties","objdata":{"Hitpoints":975}}]}';
          }
          if (path == 'assets/resources/PlantWorldAssignments.json' ||
              path.startsWith('assets/l10n/')) {
            return '{}';
          }
          return '{"objects":[]}';
        },
        availableAssets: () async => ['assets/images/plants/sample.png'],
      );
      final source = Directory(p.join(workspace.path, 'source'))..createSync();
      Directory(p.join(source.path, 'lib')).createSync();
      File(p.join(source.path, 'lib/main.dart')).writeAsStringSync(_source);
      File(p.join(source.path, 'manifest.json')).writeAsStringSync(
        jsonEncode({
          'format': 'cplugin',
          'formatVersion': 1,
          'id': _id,
          'version': '1.0.0',
          'entry': {'library': _uri, 'function': 'initialize'},
        }),
      );
      final assets = <String, Uint8List>{
        'label.txt': Uint8List.fromList(utf8.encode('Inspector resource')),
        'blob.bin': Uint8List.fromList([1, 128, 255]),
      };
      final package = compilePluginDirectory(source.path);
      final registry = PluginScreenRegistry();
      final runtime = executePluginEntrypoint(
        evcBytes: package.evcBytes,
        manifest: package.manifest,
        pluginId: _id,
        assets: assets,
        registry: registry,
      );
      final host = PluginHostImpl(
        pluginId: _id,
        assets: MemoryCPluginAssets(assets),
        registry: registry,
      );
      late BuildContext context;
      await tester.pumpWidget(
        BlocProvider.value(
          value: settings,
          child: MaterialApp(
            home: Builder(
              builder: (value) {
                context = value;
                return registry.screens.single.builder(value);
              },
            ),
          ),
        ),
      );
      await tester.pump();
      await tester.pump();
      expect(find.text('INSPECTION COMPLETE'), findsOneWidget);
      final theme = Theme.of(tester.element(find.byType(SwitchListTile)));
      expect(theme.colorScheme.primary, const Color(0xFF673AB7));
      await tester.pump(const Duration(milliseconds: 300));
      await tester.pump();
      expect(find.text('INSPECTION COMPLETE'), findsNothing);
      expect(_unbox(runtime.executeLib(_uri, 'completionCount')), 1);

      Future<dynamic> readByte(
        CPluginHost testHost,
        String path, [
        String function = 'byteAt',
      ]) async {
        final wrapped = runtime.executeLib(_uri, function, [
          $CPluginHost.wrap(testHost),
          // Primitive arguments are boxed exactly as native host callbacks are.
          $String(path),
        ]);
        return _unbox(await (_unbox(wrapped) as Future));
      }

      expect(await tester.runAsync(() => readByte(host, 'blob.bin')), 128);
      await tester.runAsync(
        () => expectLater(
          readByte(host, 'missing.bin', 'readBytes'),
          throwsA(isA<StateError>()),
        ),
      );

      final inspected = (await tester.runAsync(() async {
        final wrapped = runtime.executeLib(_uri, 'inspect', [
          $BuildContext.wrap(context),
          $CPluginHost.wrap(host),
        ]);
        final result = await (_unbox(wrapped) as Future).timeout(
          const Duration(seconds: 10),
        );
        return _unbox(result) as String;
      }))!;
      expect(inspected, 'ok');
      final exported = (await tester.runAsync(() async {
        final wrapped = runtime.executeLib(_uri, 'export', [
          $BuildContext.wrap(context),
        ]);
        return _unbox(await (_unbox(wrapped) as Future)) as String;
      }))!;
      final result = jsonDecode(exported) as Map<String, dynamic>;
      expect(result['status'], 'ok');
      expect(result['name'], 'Inspector.inspectx');
      expect(find.byType(AlertDialog), findsNothing);
      final type = registry.fileTypeFor(result['name'] as String)!;
      expect(type.pluginId, _id);
      expect(type.icon, Icons.casino);
      await tester.runAsync(
        () => type.onOpen(context, result['name'], result['path']),
      );
      expect(
        _unbox(runtime.executeLib(_uri, 'openedText')),
        'saved inspection',
      );
      final isolated = PluginHostImpl(
        pluginId: 'example.tools.other_inspector',
        assets: MemoryCPluginAssets({}),
        registry: registry,
      );
      await tester.runAsync(
        () => expectLater(
          readByte(isolated, 'blob.bin', 'readBytes'),
          throwsA(isA<StateError>()),
        ),
      );
      expect(await tester.runAsync(isolated.readConfigJson), '{}');
      registry.clearForPlugin(_id);
      expect(registry.fileTypeFor('Inspector.inspectx'), isNull);
      await tester.pumpWidget(const SizedBox());
      await tester.pump();
      expect(tester.takeException(), isNull);
    },
  );
}
