import 'dart:convert';
import 'dart:io';
import 'dart:typed_data';

import 'package:c_editor/bloc/settings/settings_cubit.dart';
import 'package:c_editor/data/repository/level_repository.dart';
import 'package:c_editor/data/interface_menu_config.dart';
import 'package:c_editor/plugin_api/c_plugin_host.dart';
import 'package:c_editor/plugins/interface_menu_plugin_actions.dart';
import 'package:c_editor/l10n/app_localizations.dart';
import 'package:c_editor/plugins/plugin_host_impl.dart';
import 'package:c_editor/plugins/plugin_manager.dart';
import 'package:c_editor/plugins/plugin_runtime.dart';
import 'package:c_editor/plugins/plugin_screen_registry.dart';
import 'package:c_editor/plugins/plugin_source_compiler.dart';
import 'package:c_editor/screens/level_list_screen.dart';
import 'package:dart_eval/dart_eval_bridge.dart';
import 'package:flutter/material.dart';
import 'package:flutter_bloc/flutter_bloc.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:path/path.dart' as p;
// ignore: depend_on_referenced_packages
import 'package:path_provider_platform_interface/path_provider_platform_interface.dart';
import 'package:shared_preferences/shared_preferences.dart';

const _id = 'test.file_type_probe';
const _source = '''
import 'package:flutter/material.dart';
import 'package:c_editor/plugin_api.dart';
int opens=0;
int count()=>opens;
Future<void> open(BuildContext context,String name,String path) async {
 opens++;
 pluginAlert(context,'FILE OPENED',name+'|'+path,'CLOSE');
}
void initialize(CPluginHost host) {
 host.registerFileType('.presetx','Preset document',open,0xe143);
}
''';

class _TestPaths extends PathProviderPlatform {
  _TestPaths(this.root);
  final String root;
  @override
  Future<String?> getApplicationSupportPath() async => root;
}

Directory fixture(Directory parent) {
  final directory = Directory(p.join(parent.path, 'source'))..createSync();
  Directory(p.join(directory.path, 'lib')).createSync();
  File(p.join(directory.path, 'lib/main.dart')).writeAsStringSync(_source);
  File(p.join(directory.path, 'manifest.json')).writeAsStringSync(
    jsonEncode({
      'format': 'cplugin',
      'formatVersion': 1,
      'id': _id,
      'version': '1.0.0',
      'entry': {
        'library': 'package:file_type_probe/main.dart',
        'function': 'initialize',
      },
    }),
  );
  return directory;
}

Future<Directory> temporary(String prefix) async {
  final directory = Directory.systemTemp.createTempSync(prefix);
  expect(
    p.isWithin(Directory.systemTemp.absolute.path, directory.absolute.path),
    true,
  );
  addTearDown(() => directory.deleteSync(recursive: true));
  return directory;
}

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();

  test(
    'file types normalize, protect native formats and unload with their owner',
    () {
      final registry = PluginScreenRegistry();
      final host = PluginHostImpl(
        pluginId: _id,
        assets: MemoryCPluginAssets({}),
        registry: registry,
      );
      Future<void> opened(
        BuildContext context,
        String name,
        String path,
      ) async {}
      host.registerFileType(
        ' PRESETX ',
        'Document',
        opened,
        Icons.casino.codePoint,
      );
      expect(registry.fileTypeFor('SAVE.PRESETX')!.extension, '.presetx');
      expect(registry.fileTypes.single.icon, Icons.casino);
      expect(registry.fileTypeFor('save.presetx.json'), isNull);
      for (final ext in ['.json', '.png', '.cplugin', '.rton', '.smf']) {
        expect(
          () => host.registerFileType(ext, 'Bad', opened),
          throwsArgumentError,
        );
      }
      for (final ext in ['../x', '', '.a/b', '.']) {
        expect(
          () => host.registerFileType(ext, 'Bad', opened),
          throwsArgumentError,
        );
      }
      final other = PluginHostImpl(
        pluginId: 'test.other',
        assets: MemoryCPluginAssets({}),
        registry: registry,
      );
      expect(
        () => other.registerFileType('.presetx', 'Other', opened),
        throwsArgumentError,
      );
      registry.clearForPlugin(_id);
      expect(registry.fileTypes, isEmpty);
      host.registerFileType('.presetx', 'Late', opened);
      expect(registry.fileTypes, isEmpty);
      final fresh = PluginHostImpl(
        pluginId: _id,
        assets: MemoryCPluginAssets({}),
        registry: registry,
      );
      fresh.registerFileType('.presetx', 'Fresh', opened);
      expect(registry.fileTypes, hasLength(1));
      registry.clearAll();
      expect(registry.fileTypes, isEmpty);
    },
  );

  testWidgets(
    'file type EVC registration delivers name and opaque path to handler',
    (tester) async {
      final directory = await temporary('file_type_evc_');
      final package = compilePluginDirectory(fixture(directory).path);
      final registry = PluginScreenRegistry();
      final runtime = executePluginEntrypoint(
        evcBytes: package.evcBytes,
        manifest: package.manifest,
        pluginId: _id,
        registry: registry,
      );
      final type = registry.fileTypeFor('alpha.presetx')!;
      await tester.pumpWidget(
        MaterialApp(
          home: Builder(
            builder: (context) => Scaffold(
              body: TextButton(
                onPressed: () => type.onOpen(
                  context,
                  'alpha.presetx',
                  'web://folder/alpha.presetx',
                ),
                child: const Text('OPEN'),
              ),
            ),
          ),
        ),
      );
      await tester.tap(find.text('OPEN'));
      await tester.pumpAndSettle();
      expect(
        find.text('alpha.presetx|web://folder/alpha.presetx'),
        findsOneWidget,
      );
      final count = runtime.executeLib(
        'package:file_type_probe/main.dart',
        'count',
      );
      expect(count is $Value ? count.$value : count, 1);
      expect(type.icon, Icons.casino);
      await tester.tap(find.text('CLOSE'));
      await tester.pumpAndSettle();
      expect(tester.takeException(), isNull);
    },
  );

  testWidgets(
    'installed enabled types show workspace icons and open; disabling removes recognition',
    (tester) async {
      await tester.binding.setSurfaceSize(const Size(1200, 1000));
      addTearDown(() => tester.binding.setSurfaceSize(null));
      final library = (await tester.runAsync(
        () => temporary('file_type_library_'),
      ))!;
      final previousPaths = PathProviderPlatform.instance;
      PathProviderPlatform.instance = _TestPaths(library.path);
      addTearDown(() => PathProviderPlatform.instance = previousPaths);
      final package = compilePluginDirectory(fixture(library).path);
      final preset = File(p.join(library.path, 'alpha.presetx'))
        ..writeAsStringSync('{"data":1}');
      File(
        p.join(library.path, 'native.json'),
      ).writeAsStringSync('{"objects":[]}');
      File(p.join(library.path, 'image.png')).writeAsBytesSync(Uint8List(0));
      SharedPreferences.setMockInitialValues({
        'folder_path': library.path,
        'locale': 'en',
      });
      final prefs = await SharedPreferences.getInstance();
      final cubit = SettingsCubit(prefs);
      addTearDown(cubit.close);
      final manager = (await tester.runAsync(() => PluginManager.init(prefs)))!;
      expect(
        LevelRepository.isSupportedLibraryFileName('alpha.presetx'),
        false,
      );
      await tester.runAsync(
        () => manager.installBytes(package.rawZipBytes, enable: false),
      );
      expect(
        LevelRepository.isSupportedLibraryFileName('alpha.presetx'),
        false,
      );
      await tester.runAsync(() => manager.setEnabled(_id, true));
      expect(LevelRepository.isSupportedLibraryFileName('alpha.presetx'), true);
      expect(manager.fileTypeFor('ALPHA.PRESETX')!.icon, Icons.casino);
      final names = (await tester.runAsync(
        () => LevelRepository.getDirectoryContents(library.path),
      ))!.map((item) => item.name);
      expect(names, containsAll(['alpha.presetx', 'native.json', 'image.png']));
      await tester.pumpWidget(
        BlocProvider.value(
          value: cubit,
          child: MaterialApp(
            locale: const Locale('en'),
            localizationsDelegates: AppLocalizations.localizationsDelegates,
            supportedLocales: AppLocalizations.supportedLocales,
            home: LevelListScreen(
              onLevelClick: (_, _, _, _, _) =>
                  fail('Custom file must not open the level editor'),
              onAboutClick: () {},
              onPluginsClick: () {},
              onLanguageTap: (_) {},
            ),
          ),
        ),
      );
      Future<void> settleFiles([String? expectedFile]) async {
        for (int i = 0; i < 60; i++) {
          await tester.runAsync(
            () => Future<void>.delayed(const Duration(milliseconds: 10)),
          );
          await tester.pump(const Duration(milliseconds: 20));
          if (i > 2 &&
              find.byType(CircularProgressIndicator).evaluate().isEmpty &&
              (expectedFile == null ||
                  find.text(expectedFile).evaluate().isNotEmpty)) {
            break;
          }
        }
        expect(find.byType(CircularProgressIndicator), findsNothing);
        await tester.pumpAndSettle();
      }

      await settleFiles();
      expect(find.text('alpha'), findsOneWidget);
      expect(find.text('Preset document'), findsOneWidget);
      final row = find
          .ancestor(of: find.text('alpha'), matching: find.byType(Card))
          .first;
      expect(
        tester
            .widgetList<Icon>(
              find.descendant(of: row, matching: find.byType(Icon)),
            )
            .any((icon) => icon.icon == Icons.casino),
        true,
      );
      Future<void> renameWorkspaceFile(String displayName) async {
        final fileRow = find
            .ancestor(of: find.text(displayName), matching: find.byType(Card))
            .first;
        await tester.tap(
          find.descendant(
            of: fileRow,
            matching: find.byType(PopupMenuButton<String>),
          ),
        );
        await tester.pumpAndSettle();
        await tester.tap(find.text('Rename'));
        await tester.pumpAndSettle();
        expect(find.byType(AlertDialog), findsOneWidget);
      }

      // Workspace file renaming shares its native dialog with plugin exports.
      await renameWorkspaceFile('native');
      final renameField = find.descendant(
        of: find.byType(AlertDialog),
        matching: find.byType(TextField),
      );
      expect(
        tester.widget<TextField>(renameField).controller!.text,
        'native',
      );
      await tester.enterText(renameField, 'cancelled');
      await tester.tap(find.text('Cancel'));
      await tester.pumpAndSettle();
      expect(find.text('native'), findsOneWidget);
      expect(File(p.join(library.path, 'native.json')).existsSync(), true);
      expect(File(p.join(library.path, 'cancelled.json')).existsSync(), false);
      await renameWorkspaceFile('native');
      await tester.enterText(renameField, 'native_renamed');
      await tester.tap(find.text('Confirm'));
      await tester.pumpAndSettle();
      await settleFiles('native_renamed');
      expect(File(p.join(library.path, 'native.json')).existsSync(), false);
      expect(
        File(p.join(library.path, 'native_renamed.json')).readAsStringSync(),
        '{"objects":[]}',
      );
      await renameWorkspaceFile('native_renamed');
      await tester.enterText(renameField, 'native');
      await tester.tap(find.text('Confirm'));
      await tester.pumpAndSettle();
      await settleFiles('native');
      await tester.tap(find.text('alpha'));
      await tester.pumpAndSettle();
      expect(find.text('alpha.presetx|${preset.path}'), findsOneWidget);
      await tester.tap(find.text('CLOSE'));
      await tester.pumpAndSettle();
      File(
        p.join(library.path, 'move.presetx'),
      ).writeAsStringSync('{"data":1}');
      final destination = Directory(p.join(library.path, 'destination'))
        ..createSync();
      final copied = (await tester.runAsync(
        () => LevelRepository.moveFileAsCopy(
          library.path,
          'move.presetx',
          destination.path,
        ),
      ))!;
      expect(copied.endsWith('.presetx'), true);
      expect(
        await tester.runAsync(
          () => File(p.join(destination.path, copied)).readAsString(),
        ),
        '{"data":1}',
      );

      final activeHost = PluginHostImpl(
        pluginId: _id,
        assets: MemoryCPluginAssets({}),
        registry: manager.screenRegistry,
      );
      activeHost.registerFileType('.presetx', 'Preset document', (
        context,
        name,
        path,
      ) async {
        await Navigator.of(context).push<void>(
          MaterialPageRoute<void>(
            builder: (pageContext) => Scaffold(
              body: TextButton(
                onPressed: () {
                  File(
                    p.join(library.path, 'file_export.presetx'),
                  ).writeAsStringSync('{"from":"file"}');
                  Navigator.of(pageContext).pop();
                },
                child: const Text('EXPORT FROM FILE'),
              ),
            ),
          ),
        );
      }, Icons.casino.codePoint);
      await tester.tap(find.text('alpha'));
      await tester.pumpAndSettle();
      expect(find.text('file_export'), findsNothing);
      await tester.tap(find.text('EXPORT FROM FILE'));
      await settleFiles('file_export');
      expect(find.text('file_export'), findsOneWidget);

      activeHost.registerUiElement(
        'export',
        'Export document',
        CPluginUiSlots.levelListOverflow,
        (context) => Scaffold(
          body: TextButton(
            onPressed: () {
              File(
                p.join(library.path, 'entry_export.presetx'),
              ).writeAsStringSync('{"from":"entry"}');
              Navigator.of(context).pop();
            },
            child: const Text('EXPORT FROM PLUGIN'),
          ),
        ),
      );
      final entry = manager.screenRegistry.uiElements.singleWhere(
        (element) => element.pluginId == _id && element.id == 'export',
      );
      final entryId = workspacePluginActionId(entry);
      cubit.setInterfaceMenuActionPlacement(
        InterfaceMenuSurface.workspace,
        entryId,
        InterfaceMenuPlacement.toolbar,
      );
      await tester.pumpAndSettle();
      await tester.tap(find.byKey(ValueKey('workspaceToolbarAction_$entryId')));
      await tester.pumpAndSettle();
      expect(find.text('entry_export'), findsNothing);
      await tester.tap(find.text('EXPORT FROM PLUGIN'));
      await settleFiles('entry_export');
      expect(find.text('entry_export'), findsOneWidget);

      await tester.runAsync(() => manager.setEnabled(_id, false));
      await settleFiles();
      expect(
        LevelRepository.isSupportedLibraryFileName('alpha.presetx'),
        false,
      );
      expect(manager.fileTypeFor('alpha.presetx'), isNull);
      expect(find.text('alpha'), findsNothing);
      expect(find.text('native'), findsOneWidget);
      expect(find.text('image'), findsOneWidget);
      expect(preset.existsSync(), true);
      await tester.runAsync(() => manager.setEnabled(_id, true));
      await settleFiles();
      expect(find.text('alpha'), findsOneWidget);
      await tester.runAsync(() => manager.uninstall(_id));
      await settleFiles();
      expect(manager.fileTypeFor('alpha.presetx'), isNull);
      expect(find.text('alpha'), findsNothing);
      expect(preset.existsSync(), true);
      expect(LevelRepository.isSupportedLibraryFileName('image.png'), true);
      expect(LevelRepository.isSupportedLibraryFileName('native.json'), true);
      expect(tester.takeException(), isNull);
      await tester.pumpWidget(const SizedBox());
      await tester.pumpAndSettle();
    },
  );
}
