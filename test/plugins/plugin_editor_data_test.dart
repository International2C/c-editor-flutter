import 'dart:convert';
import 'dart:io';

import 'package:c_editor/data/repository/plant_repository.dart';
import 'package:c_editor/data/repository/zombie_repository.dart';
import 'package:c_editor/plugin_api/native_editor_data.dart';
import 'package:c_editor/plugins/plugin_runtime.dart';
import 'package:c_editor/plugins/plugin_screen_registry.dart';
import 'package:c_editor/plugins/plugin_source_compiler.dart';
import 'package:dart_eval/dart_eval_bridge.dart';
import 'package:flutter_test/flutter_test.dart';

Map<String, dynamic> _fixture({int hitpoints = 300, bool added = false}) {
  final result = <String, dynamic>{
    for (final path in PluginEditorDataService.resourcePaths.values)
      path: {'objects': <Map<String, dynamic>>[]},
  };
  result['assets/resources/Plants.json'] = [
    {'id': 'sample', 'name': 'plant_sample', 'icon': 'sample.png'},
    if (added)
      {'id': 'new_sample', 'name': 'plant_new_sample', 'icon': 'new.png'},
  ];
  result['assets/resources/Zombies.json'] = <Map<String, dynamic>>[];
  result['assets/resources/PlantWorldAssignments.json'] = {
    'World_Tutorial': ['sample'],
  };
  result['assets/reference/PropertySheets.json'] = {
    'objects': [
      {
        'aliases': ['SampleProps'],
        'objclass': 'PlantProperties',
        'objdata': {'Hitpoints': hitpoints, 'ZeroField': 0},
      },
    ],
  };
  for (final locale in ['zh', 'en', 'ru']) {
    result['assets/l10n/resource_$locale.json'] = {
      'plant_sample': '$locale sample',
      'plant_new_sample': '$locale new',
    };
  }
  return result;
}

PluginEditorDataService _service(Map<String, dynamic> fixture) =>
    PluginEditorDataService(
      loadResource: (path) async {
        if (!fixture.containsKey(path)) throw StateError('missing fixture');
        return jsonEncode(fixture[path]);
      },
      availableAssets: () async => [
        'assets/images/plants/sample.png',
        'assets/images/plants/new.png',
        'assets/images/zombies/sample.png',
        'assets/images/others/not_exported.png',
      ],
    );

Map<String, dynamic> _decode(String text) =>
    jsonDecode(text) as Map<String, dynamic>;

Future<String> _evcResult(dynamic wrapped) async {
  final result = await ((wrapped as $Value).$value as Future);
  return (result is $Value ? result.$value : result) as String;
}

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();
  tearDown(() => pluginEditorDataServiceOverride = null);

  test(
    'editor data comes from each installation and retains raw values',
    () async {
      final old = _decode(await _service(_fixture()).readJson());
      final updated = _decode(
        await _service(_fixture(hitpoints: 975, added: true)).readJson(),
      );
      expect(old['status'], 'ok');
      expect(updated['format'], 'c-editor-data');
      expect(updated['version'], 1);
      final first = old['resources'] as Map;
      final second = updated['resources'] as Map;
      expect(first['plants'], hasLength(1));
      expect(second['plants'], hasLength(2));
      final properties = second['propertySheets']['objects'][0];
      expect(properties['objclass'], 'PlantProperties');
      expect(properties['aliases'], ['SampleProps']);
      expect(properties['objdata']['Hitpoints'], 975);
      expect(properties['objdata']['ZeroField'], 0);
      expect(properties['objdata']['NotPresent'], isNull);
      expect(second['names']['ru']['plant_sample'], 'ru sample');
      expect(second['availableAssets'], hasLength(3));
      expect(updated['revision'], isNot(old['revision']));
    },
  );

  test(
    'categories follow host enum metadata and supply all three locales',
    () async {
      final raw = _decode(await _service(_fixture()).readJson());
      final resources = raw['resources'] as Map;
      final categories = resources['categories'] as Map;
      final plants = categories['plants'] as List;
      final zombies = categories['zombies'] as List;
      expect(plants.map((row) => row['id']), [
        for (final tag in PlantTag.values)
          if (tag != PlantTag.all) tag.name,
      ]);
      expect(zombies.map((row) => row['id']), [
        for (final tag in ZombieTag.values)
          if (tag != ZombieTag.all) tag.name,
      ]);
      final white = plants.first;
      expect(white['zh'], '白色品质');
      expect(white['en'], 'White Quality');
      expect(white['ru'], isNotEmpty);
      expect(white['group'], 'quality');
      expect(white['icon'], startsWith('assets/images/tags/'));
      expect(resources['worldLabels']['egypt']['zh'], '神秘埃及');
    },
  );

  test(
    'reference indexes preserve aliases, TypeName, case and first matches',
    () async {
      final fixture = _fixture();
      fixture['assets/reference/PropertySheets.json'] = {
        'objects': [
          {
            'aliases': ['SampleProps', '', 0],
            'objclass': 'FirstProperties',
            'objdata': {'TypeName': 'SampleType', 'Hitpoints': 100},
          },
          {
            'aliases': ['sampleprops', 'SECOND'],
            'objclass': 'SecondProperties',
            'objdata': {'TypeName': 'SecondType', 'Hitpoints': 900},
          },
          {
            'aliases': ['SampleProps'],
            'objclass': 'DuplicateProperties',
            'objdata': {'TypeName': 'ThirdType'},
          },
        ],
      };
      final resources = _decode(
        await _service(fixture).readJson(),
      )['resources'];
      final indexes = resources['referenceIndexes'] as Map;
      expect(indexes.keys.toSet(), {
        'plantTypes',
        'zombieTypes',
        'propertySheets',
        'armorTypes',
        'resilienceConfig',
        'projectileTypes',
      });
      final index = indexes['propertySheets'] as Map;
      expect(index['SampleProps'], 0);
      expect(index['sampleprops'], 0);
      expect(index['SampleType'], 0);
      expect(index['sampletype'], 0);
      expect(index['SECOND'], 1);
      expect(index['second'], 1);
      expect(index['SecondType'], 1);
      expect(index['ThirdType'], 2);
      expect(index.containsKey(''), false);
      expect(index.containsKey('0'), false);
      final selected = resources['propertySheets']['objects'][index['second']];
      expect(selected['objclass'], 'SecondProperties');
      expect(selected['objdata']['Hitpoints'], 900);
      expect(resources['propertySheets']['objects'], hasLength(3));
    },
  );

  test(
    'concurrent reads share immutable assets and failures can be retried',
    () async {
      final fixture = _fixture();
      var loads = 0;
      var fail = true;
      final service = PluginEditorDataService(
        loadResource: (path) async {
          loads++;
          if (fail) throw StateError('unavailable');
          return jsonEncode(fixture[path]);
        },
        availableAssets: () async => [],
      );
      expect(_decode(await service.readJson())['status'], 'error');
      fail = false;
      loads = 0;
      final result = await Future.wait([
        service.readJson(),
        service.readJson(),
      ]);
      expect(result[0], result[1]);
      expect(_decode(result[0])['status'], 'ok');
      expect(loads, 12);
      await service.readJson();
      expect(loads, 12);
    },
  );

  test(
    'malformed required data resolves an error and optional names fall back',
    () async {
      final fixture = _fixture();
      fixture['assets/reference/PlantTypes.json'] = [];
      pluginEditorDataServiceOverride = _service(fixture);
      expect(_decode(await pluginReadEditorDataJson()), {
        'status': 'error',
        'code': 'invalidData',
      });
      final optional = _fixture()
        ..remove('assets/l10n/resource_en.json')
        ..remove('assets/l10n/resource_ru.json');
      final decoded = _decode(await _service(optional).readJson());
      expect(decoded['status'], 'ok');
      expect(decoded['resources']['names']['en'], isEmpty);
      expect(decoded['resources']['names']['ru'], isEmpty);
    },
  );

  test(
    'actual current editor assets are readable as one bounded response',
    () async {
      final timer = Stopwatch()..start();
      final text = await PluginEditorDataService().readJson();
      final decoded = _decode(text);
      expect(decoded['status'], 'ok');
      final data = decoded['resources'] as Map;
      expect((data['plants'] as List).length, greaterThan(300));
      expect((data['zombies'] as List).length, greaterThan(700));
      expect(data['plantTypes']['objects'], isNotEmpty);
      expect(data['propertySheets']['objects'], isNotEmpty);
      final sunflower = (data['plants'] as List).firstWhere(
        (entry) => entry['id'] == 'sunflower',
      );
      expect(
        (data['availableAssets'] as List).contains(
          'assets/images/plants/${sunflower['icon']}',
        ),
        true,
      );
      expect(text.length, lessThan(20 * 1024 * 1024));
      // Only small metadata is printed; game resources stay in the response.
      // ignore: avoid_print
      print(
        'Editor data: ${text.length} chars in ${timer.elapsedMilliseconds} ms',
      );
    },
  );

  test(
    'actual EVC receives successful and failure envelopes as native futures',
    () async {
      final directory = await Directory.systemTemp.createTemp(
        'editor_data_evc_',
      );
      try {
        final lib = await Directory('${directory.path}/lib').create();
        await File('${lib.path}/main.dart').writeAsString('''
import 'package:c_editor/plugin_api.dart';
import 'dart:convert';
void initialize(CPluginHost host) {}
Future<String> readData() async {
 final response = jsonDecode(await pluginReadEditorDataJson());
 if(response['status']!='ok') return response['code'];
 final data=response['resources'];
 final entries=data['plants'];
 final row=data['propertySheets']['objects'][0];
 if(entries.length!=2) return 'roster';
 if(row['objdata']['Hitpoints']!=975) return 'properties';
 if(row['objclass']!='PlantProperties') return 'class';
 final indexes=data['referenceIndexes'];
 if(indexes['propertySheets']['SampleProps']!=0) return 'index';
 return 'ok';
}
''');
        await File('${directory.path}/manifest.json').writeAsString(
          jsonEncode({
            'format': 'cplugin',
            'formatVersion': 1,
            'id': 'test.editor_data_probe',
            'version': '1.0.0',
            'entry': {
              'library': 'package:editor_data_probe/main.dart',
              'function': 'initialize',
            },
          }),
        );
        pluginEditorDataServiceOverride = _service(
          _fixture(hitpoints: 975, added: true),
        );
        final package = compilePluginDirectory(directory.path);
        final runtime = executePluginEntrypoint(
          evcBytes: package.evcBytes,
          manifest: package.manifest,
          pluginId: package.manifest.id,
          registry: PluginScreenRegistry(),
        );
        expect(
          await _evcResult(
            runtime.executeLib(
              'package:editor_data_probe/main.dart',
              'readData',
            ),
          ),
          'ok',
        );
        final broken = _fixture();
        broken['assets/reference/PropertySheets.json'] = false;
        pluginEditorDataServiceOverride = _service(broken);
        expect(
          await _evcResult(
            runtime.executeLib(
              'package:editor_data_probe/main.dart',
              'readData',
            ),
          ),
          'invalidData',
        );
      } finally {
        await directory.delete(recursive: true);
      }
    },
  );
}
