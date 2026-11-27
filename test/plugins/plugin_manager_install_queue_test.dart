import 'dart:convert';
import 'dart:io';
import 'dart:typed_data';

import 'package:c_editor/plugins/c_plugin_validator.dart';
import 'package:c_editor/plugins/plugin_config_store.dart';
import 'package:c_editor/plugins/plugin_manager.dart';
import 'package:c_editor/plugins/plugin_source_compiler.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:path/path.dart' as p;
import 'package:shared_preferences/shared_preferences.dart';

Map<String, dynamic> _manifest(String id, String version) => {
  'format': 'cplugin',
  'formatVersion': 1,
  'id': id,
  'version': version,
  'entry': {
    'library': 'package:manager_queue_probe/main.dart',
    'function': 'initialize',
  },
};

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();

  // One real manager instance owns all cases because the production singleton
  // intentionally retains its prefs and storage for the application lifetime.
  test(
    'manager serializes upgrades, reloads, toggles and removal; failed installs do not poison the queue',
    () async {
      const id = 'test.queue_upgrade';
      const disabledId = 'test.queue_disabled';
      const enabledId = 'test.queue_enabled';
      const transientId = 'test.queue_transient';
      const recoveryId = 'test.queue_recovery';
      final library = await Directory.systemTemp.createTemp(
        'plugin_manager_queue_',
      );
      addTearDown(() async {
        final tempRoot = p.normalize(p.absolute(Directory.systemTemp.path));
        final target = p.normalize(p.absolute(library.path));
        expect(p.isWithin(tempRoot, target), isTrue);
        if (await library.exists()) await library.delete(recursive: true);
      });

      final sourceDir = Directory(p.join(library.path, 'fixture'));
      await Directory(p.join(sourceDir.path, 'lib')).create(recursive: true);
      await File(
        p.join(sourceDir.path, 'manifest.json'),
      ).writeAsString(jsonEncode(_manifest(id, '1.0.0')));
      await File(p.join(sourceDir.path, 'lib', 'main.dart')).writeAsString('''
import 'package:c_editor/plugin_api.dart';
void initialize(CPluginHost host) {
  host.registerAutosaveTarget('exit', 'Queued plugin');
}
''');
      final compiled = compilePluginDirectory(sourceDir.path);
      Uint8List packageBytes(
        String pluginId,
        String version, {
        bool oldOnlyAsset = false,
        Uint8List? evcBytes,
      }) => packCPluginZip(
        manifestText: jsonEncode(_manifest(pluginId, version)),
        evcBytes: evcBytes ?? compiled.evcBytes,
        assets: {
          'version.txt': Uint8List.fromList(utf8.encode(version)),
          if (oldOnlyAsset)
            'old-only.txt': Uint8List.fromList(utf8.encode('old version')),
        },
      );

      SharedPreferences.setMockInitialValues({'folder_path': library.path});
      final prefs = await SharedPreferences.getInstance();
      final manager = await PluginManager.init(prefs);
      final store = PluginConfigStore.instance;

      await manager.installBytes(packageBytes(id, '1.0.0', oldOnlyAsset: true));
      const savedData = {
        'settings': {'difficulty': 'hard', 'sound': 0.5},
        'records': [
          {'id': 'round-before-upgrade', 'answer': 'peashooter'},
        ],
      };
      await store.writeMap(id, savedData);
      final generation = store.generationFor(id);

      final observedVersions = <String>[];
      void observeUpgrade() {
        final record = manager.installed.singleWhere((item) => item.id == id);
        expect(record.loadError, isNull);
        expect(
          utf8.decode(record.assets['version.txt']!),
          record.manifest.version,
        );
        observedVersions.add(record.manifest.version);
      }

      manager.addListener(observeUpgrade);
      final upgrades = await Future.wait([
        manager.installBytes(packageBytes(id, '2.0.0')),
        manager.installBytes(packageBytes(id, '3.0.0')),
      ]);
      manager.removeListener(observeUpgrade);
      expect(upgrades.map((record) => record.manifest.version), [
        '2.0.0',
        '3.0.0',
      ]);
      expect(observedVersions, ['2.0.0', '3.0.0']);
      expect(
        manager.installed
            .singleWhere((record) => record.id == id)
            .manifest
            .version,
        '3.0.0',
      );
      final installedPath = p.join(library.path, '.plugins', id);
      expect(
        File(p.join(installedPath, 'assets', 'old-only.txt')).existsSync(),
        isFalse,
      );
      expect(
        await File(
          p.join(installedPath, 'assets', 'version.txt'),
        ).readAsString(),
        '3.0.0',
      );
      expect(await store.readMap(id), savedData);
      expect(store.generationFor(id), generation);

      await Future.wait([
        manager.installBytes(packageBytes(disabledId, '1.0.0'), enable: false),
        manager.installBytes(packageBytes(enabledId, '1.0.0')),
      ]);
      expect(
        manager.installed
            .singleWhere((record) => record.id == disabledId)
            .enabled,
        isFalse,
      );
      expect(
        manager.installed
            .singleWhere((record) => record.id == enabledId)
            .enabled,
        isTrue,
      );
      expect(
        prefs.getStringList('cplugin_enabled_ids'),
        containsAll([id, enabledId]),
      );
      expect(
        prefs.getStringList('cplugin_enabled_ids'),
        isNot(contains(disabledId)),
      );
      expect(prefs.getStringList('cplugin_disabled_ids'), contains(disabledId));

      final events = <String>[];
      final install = manager
          .installBytes(packageBytes(transientId, '1.0.0'))
          .then((record) {
            events.add('install');
            expect(record.id, transientId);
            expect(record.loadError, isNull);
          });
      final reload = manager.reload().then((_) {
        events.add('reload');
        expect(
          manager.installed
              .singleWhere((record) => record.id == transientId)
              .loadError,
          isNull,
        );
      });
      final remove = manager.uninstall(transientId).then((_) {
        events.add('uninstall');
        expect(
          manager.installed.any((record) => record.id == transientId),
          isFalse,
        );
      });
      await Future.wait([install, reload, remove]);
      expect(events, ['install', 'reload', 'uninstall']);
      expect(
        Directory(p.join(library.path, '.plugins', transientId)).existsSync(),
        isFalse,
      );

      final invalidZip = expectLater(
        manager.installBytes(Uint8List.fromList([1, 2, 3])),
        throwsA(isA<CPluginValidationException>()),
      );
      final recovery = manager.installBytes(packageBytes(recoveryId, '1.0.0'));
      await Future.wait([invalidZip, recovery]);
      expect(
        manager.installed
            .singleWhere((record) => record.id == recoveryId)
            .loadError,
        isNull,
      );

      final invalidBytecode = expectLater(
        manager.installBytes(
          packageBytes(id, '99.0.0', evcBytes: Uint8List.fromList([1, 2, 3])),
        ),
        throwsA(isA<CPluginValidationException>()),
      );
      final healthyReload = manager.reload();
      await Future.wait([invalidBytecode, healthyReload]);
      expect(
        manager.installed
            .singleWhere((record) => record.id == id)
            .manifest
            .version,
        '3.0.0',
      );
      expect(await store.readMap(id), savedData);

      await Future.wait([
        manager.setEnabled(id, false),
        manager.installBytes(packageBytes(id, '4.0.0')),
        manager.setEnabled(id, false),
      ]);
      final last = manager.installed.singleWhere((record) => record.id == id);
      expect(last.manifest.version, '4.0.0');
      expect(last.enabled, isFalse);
      expect(prefs.getStringList('cplugin_enabled_ids'), isNot(contains(id)));
      expect(prefs.getStringList('cplugin_disabled_ids'), contains(id));
      expect(await store.readMap(id), savedData);
      expect(store.generationFor(id), generation);

      for (final pluginId in [id, disabledId, enabledId, recoveryId]) {
        await manager.uninstall(pluginId);
      }
    },
    timeout: const Timeout(Duration(minutes: 2)),
  );
}
