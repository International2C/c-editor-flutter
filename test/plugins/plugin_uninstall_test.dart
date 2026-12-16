import 'dart:convert';
import 'dart:io';

import 'package:c_editor/bloc/settings/settings_cubit.dart';
import 'package:c_editor/data/interface_menu_config.dart';
import 'package:c_editor/l10n/app_localizations.dart';
import 'package:c_editor/plugins/plugin_config_store.dart';
import 'package:c_editor/plugins/plugin_host_impl.dart';
import 'package:c_editor/plugins/plugin_manager.dart';
import 'package:c_editor/plugins/plugin_source_compiler.dart';
import 'package:c_editor/plugins/plugin_uninstall_dialog.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();

  test(
    'uninstall clears owned data, rejects late hosts, and upgrades preserve it',
    () async {
      const id = 'test.removable';
      const otherId = 'test.removable_other';
      final library = await Directory.systemTemp.createTemp(
        'plugin_uninstall_',
      );
      addTearDown(() => library.delete(recursive: true));
      final sourceDir = Directory('${library.path}/fixture')..createSync();
      Directory('${sourceDir.path}/lib').createSync();
      File('${sourceDir.path}/manifest.json').writeAsStringSync(
        jsonEncode({
          'format': 'cplugin',
          'formatVersion': 1,
          'id': id,
          'version': '1.0.0',
          'entry': {
            'library': 'package:uninstall_probe/main.dart',
            'function': 'initialize',
          },
        }),
      );
      File('${sourceDir.path}/lib/main.dart').writeAsStringSync('''
import 'package:c_editor/plugin_api.dart';
void initialize(CPluginHost host) {
  host.registerAutosaveTarget('exit', 'Exit probe');
}
''');
      SharedPreferences.setMockInitialValues({'folder_path': library.path});
      final prefs = await SharedPreferences.getInstance();
      final manager = await PluginManager.init(prefs);
      final package = compilePluginDirectory(sourceDir.path);
      await manager.installBytes(package.rawZipBytes);
      final store = PluginConfigStore.instance;
      final host = PluginHostImpl(
        pluginId: id,
        assets: MemoryCPluginAssets({}),
        registry: manager.screenRegistry,
      );
      await host.writeConfigJson('{"records":[1],"scroll":125}');
      await store.writeJson(otherId, '{"keep":true}');
      await manager.installBytes(package.rawZipBytes);
      expect(jsonDecode(await host.readConfigJson()), {
        'records': [1],
        'scroll': 125,
      });
      await prefs.setString('cplugin_config::$id', '{"stale":true}');
      await prefs.setString('cplugin_config::$otherId', '{"keep":true}');
      await prefs.setStringList('plugin_autosave_targets_v1', [
        '$id::exit',
        '$otherId::exit',
      ]);
      await prefs.setStringList('interface_menu_workspace_v1', [
        'plugin::$id::levelListOverflow::open|toolbar',
        'plugin::$otherId::levelListOverflow::open|overflow',
        'sort|toolbar',
      ]);
      final cubit = SettingsCubit(prefs);
      addTearDown(cubit.close);
      final inFlight = host.writeConfigJson('{"late":1}');
      await manager.uninstall(id);
      await inFlight;
      expect(manager.installed.any((record) => record.id == id), false);
      expect(Directory('${library.path}/.plugins/$id').existsSync(), false);
      expect(
        Directory('${library.path}/.plugin_config/$id').existsSync(),
        false,
      );
      expect(prefs.containsKey('cplugin_config::$id'), false);
      expect(prefs.getStringList('plugin_autosave_targets_v1'), [
        '$otherId::exit',
      ]);
      expect(
        prefs.getStringList('interface_menu_workspace_v1'),
        isNot(contains(startsWith('plugin::$id::'))),
      );
      expect(cubit.state.pluginAutosaveTargets, {'$otherId::exit'});
      expect(
        cubit.state
            .interfaceMenuActionsFor(InterfaceMenuSurface.workspace)
            .any((action) => action.id.startsWith('plugin::$id::')),
        false,
      );
      expect(await store.readMap(otherId), {'keep': true});
      await host.writeConfigJson('{"resurrect":true}');
      expect(await store.readMap(id), isEmpty);
      await manager.installBytes(package.rawZipBytes);
      final freshHost = PluginHostImpl(
        pluginId: id,
        assets: MemoryCPluginAssets({}),
        registry: manager.screenRegistry,
      );
      expect(await freshHost.readConfigJson(), '{}');
      await freshHost.writeConfigJson('{"fresh":true}');
      await host.clearConfig();
      expect(jsonDecode(await freshHost.readConfigJson()), {'fresh': true});
      await manager.uninstall(id);
    },
  );

  test(
    'fallback config purge cannot be resurrected by a revoked generation',
    () async {
      SharedPreferences.setMockInitialValues({});
      final prefs = await SharedPreferences.getInstance();
      final store = PluginConfigStore.instance;
      const id = 'test.fallback_cleanup';
      final generation = store.generationFor(id);
      final pending = store.writeJson(
        id,
        '{"record":1}',
        generation: generation,
      );
      await store.purge(id);
      await pending;
      await store.writeJson(id, '{"record":2}', generation: generation);
      expect(await store.readJson(id), '{}');
      expect(prefs.containsKey('cplugin_config::$id'), false);
      await store.writeJson(
        id,
        '{"record":3}',
        generation: store.generationFor(id),
      );
      expect(await store.readMap(id), {'record': 3});
    },
  );

  testWidgets(
    'uninstall confirmation separates question and permanent data warning',
    (tester) async {
      for (final language in ['en', 'zh', 'ru']) {
        final l10n = lookupAppLocalizations(Locale(language));
        bool? result;
        await tester.pumpWidget(
          MaterialApp(
            locale: Locale(language),
            localizationsDelegates: AppLocalizations.localizationsDelegates,
            supportedLocales: AppLocalizations.supportedLocales,
            home: Builder(
              builder: (context) => TextButton(
                onPressed: () async {
                  result = await confirmPluginUninstall(context, 'Probe');
                },
                child: const Text('OPEN'),
              ),
            ),
          ),
        );
        await tester.tap(find.text('OPEN'));
        await tester.pumpAndSettle();
        final dialog = tester.widget<AlertDialog>(find.byType(AlertDialog));
        expect(
          (dialog.title as Text).data,
          l10n.pluginUninstallConfirm('Probe'),
        );
        expect((dialog.content as Text).data, l10n.pluginUninstallDataWarning);
        await tester.tap(find.text(l10n.cancel));
        await tester.pumpAndSettle();
        expect(result, false);
        await tester.tap(find.text('OPEN'));
        await tester.pumpAndSettle();
        await tester.tap(find.text(l10n.pluginUninstall));
        await tester.pumpAndSettle();
        expect(result, true);
        expect(tester.takeException(), isNull);
        await tester.pumpWidget(const SizedBox());
      }
    },
  );
}
