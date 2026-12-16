import 'dart:convert';
import 'dart:io';
import 'dart:typed_data';

import 'package:c_editor/plugin_api/native_files.dart';
import 'package:c_editor/plugins/plugin_runtime.dart';
import 'package:c_editor/plugins/plugin_screen_registry.dart';
import 'package:c_editor/plugins/plugin_source_compiler.dart';
import 'package:dart_eval/dart_eval_bridge.dart';
import 'package:file_picker/file_picker.dart';
import 'package:flutter_test/flutter_test.dart';

void main() {
  late Directory workspace;
  setUp(() async {
    workspace = await Directory.systemTemp.createTemp('plugin_text_files_');
    pluginTextFileServiceOverride = PluginTextFileService(
      workspace: () async => workspace.path,
    );
  });
  tearDown(() async {
    pluginTextFileServiceOverride = null;
    await workspace.delete(recursive: true);
  });
  Map<String, dynamic> decode(String value) =>
      jsonDecode(value) as Map<String, dynamic>;

  test(
    'UTF8 text exports into nested workspace folders without overwriting',
    () async {
      final one = decode(
        await pluginExportTextFile(
          '设定/nested',
          'sample.presetx',
          '{"标题":"内容"}',
        ),
      );
      final two = decode(
        await pluginExportTextFile(
          '设定/nested',
          'sample.presetx',
          '{"标题":"新的内容"}',
        ),
      );
      expect(one['status'], 'ok');
      expect(two['name'], 'sample_2.presetx');
      expect(await File(one['path'] as String).readAsString(), '{"标题":"内容"}');
      final read = decode(await pluginReadTextFile(two['path'] as String));
      expect(read['status'], 'ok');
      expect(read['name'], 'sample_2.presetx');
      expect(read['content'], '{"标题":"新的内容"}');
    },
  );

  test(
    'parallel exports choose independent names and a failed job releases queue',
    () async {
      final failures = decode(
        await pluginExportTextFile('../outside', 'sample.presetx', 'x'),
      );
      expect(failures['code'], 'invalidPath');
      final outputs = await Future.wait(
        List.generate(
          3,
          (index) => pluginExportTextFile('.', 'sample.presetx', 'value$index'),
        ),
      );
      final names = outputs.map((value) => decode(value)['name']).toSet();
      expect(names, {'sample.presetx', 'sample_2.presetx', 'sample_3.presetx'});
      expect(await workspace.list().length, 3);
    },
  );

  test('export rejects absolute/traversal paths and unsafe names', () async {
    for (final folder in [
      '../outside',
      '/absolute',
      'C:\\outside',
      'nested/../../outside',
    ]) {
      expect(
        decode(
          await pluginExportTextFile(folder, 'sample.presetx', 'x'),
        )['code'],
        'invalidPath',
      );
    }
    for (final name in [
      '../sample.presetx',
      'CON.presetx',
      'bad/name',
      'bad\\name',
      'bad.',
    ]) {
      expect(
        decode(await pluginExportTextFile('.', name, 'x'))['code'],
        'invalidPath',
      );
    }
    final parentFile = File('${workspace.parent.path}/outside.presetx');
    expect(
      decode(await pluginReadTextFile(parentFile.path))['code'],
      'invalidPath',
    );
    expect(await workspace.list().isEmpty, isTrue);
  });

  test(
    'picker cancellation, extension, size and UTF8 validation return statuses',
    () async {
      FilePickerResult? next;
      pluginTextFileServiceOverride = PluginTextFileService(
        workspace: () async => workspace.path,
        pick: (extensions) async {
          expect(extensions, ['presetx']);
          return next;
        },
      );
      expect(decode(await pluginPickTextFile('.PRESETX'))['status'], 'cancel');
      next = FilePickerResult([
        PlatformFile(
          name: 'name.other',
          size: 1,
          bytes: Uint8List.fromList([65]),
        ),
      ]);
      expect(
        decode(await pluginPickTextFile('presetx'))['code'],
        'invalidExtension',
      );
      next = FilePickerResult([
        PlatformFile(name: 'name.presetx', size: pluginTextFileSizeLimit + 1),
      ]);
      expect(decode(await pluginPickTextFile('presetx'))['code'], 'tooLarge');
      next = FilePickerResult([
        PlatformFile(
          name: 'name.presetx',
          size: 1,
          bytes: Uint8List.fromList([255]),
        ),
      ]);
      expect(
        decode(await pluginPickTextFile('presetx'))['code'],
        'invalidUtf8',
      );
      final data = Uint8List.fromList(utf8.encode('\uFEFF{"value":"中文"}'));
      next = FilePickerResult([
        PlatformFile(name: 'name.PRESETX', size: data.length, bytes: data),
      ]);
      expect(
        decode(await pluginPickTextFile('presetx'))['content'],
        '{"value":"中文"}',
      );
    },
  );

  test(
    'stream picker validates actual size instead of trusting metadata',
    () async {
      pluginTextFileServiceOverride = PluginTextFileService(
        pick: (_) async => FilePickerResult([
          PlatformFile(
            name: 'stream.presetx',
            size: 0,
            readStream: Stream.value(
              List.filled(pluginTextFileSizeLimit + 1, 65),
            ),
          ),
        ]),
      );
      expect(decode(await pluginPickTextFile('presetx'))['code'], 'tooLarge');
    },
  );

  test(
    'actual EVC native text-transfer futures return decoded strings',
    () async {
      final directory = await Directory.systemTemp.createTemp(
        'plugin_file_probe_',
      );
      try {
        final lib = await Directory('${directory.path}/lib').create();
        await File('${lib.path}/main.dart').writeAsString('''
import 'package:c_editor/plugin_api.dart';
import 'dart:convert';
void initialize(CPluginHost host) {}
Future<String> exchange() async {
  final picked = jsonDecode(await pluginPickTextFile('presetx'));
  if(picked['status']!='ok')return 'pick';
  final saved=jsonDecode(await pluginExportTextFile('nested',picked['name'],picked['content']));
  if(saved['status']!='ok')return 'export';
  final restored=jsonDecode(await pluginReadTextFile(saved['path']));
  if(restored['content']!=picked['content'])return 'read';
  return 'ok';
}
''');
        await File('${directory.path}/manifest.json').writeAsString(
          jsonEncode({
            'format': 'cplugin',
            'formatVersion': 1,
            'id': 'test.text_transfer',
            'version': '1.0.0',
            'entry': {
              'library': 'package:file_probe/main.dart',
              'function': 'initialize',
            },
          }),
        );
        pluginTextFileServiceOverride = PluginTextFileService(
          workspace: () async => workspace.path,
          pick: (_) async => FilePickerResult([
            PlatformFile(
              name: 'unicode.presetx',
              size: 2,
              bytes: Uint8List.fromList(utf8.encode('{}')),
            ),
          ]),
        );
        final package = compilePluginDirectory(directory.path);
        final runtime = executePluginEntrypoint(
          evcBytes: package.evcBytes,
          manifest: package.manifest,
          pluginId: package.manifest.id,
          registry: PluginScreenRegistry(),
        );
        final value =
            runtime.executeLib('package:file_probe/main.dart', 'exchange')
                as $Value;
        final result = await (value.$value as Future);
        expect(result is $Value ? result.$value : result, 'ok');
      } finally {
        await directory.delete(recursive: true);
      }
    },
  );
}
