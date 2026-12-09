import 'dart:convert';
import 'dart:io';

import 'package:c_editor/bloc/settings/settings_cubit.dart';
import 'package:c_editor/l10n/app_localizations.dart';
import 'package:c_editor/plugin_api/native_files.dart';
import 'package:c_editor/plugins/plugin_runtime.dart';
import 'package:c_editor/plugins/plugin_screen_registry.dart';
import 'package:c_editor/plugins/plugin_source_compiler.dart';
import 'package:c_editor/widgets/file_rename_dialog.dart';
import 'package:dart_eval/dart_eval_bridge.dart';
import 'package:flutter/material.dart';
import 'package:flutter_bloc/flutter_bloc.dart';
import 'package:flutter_eval/widgets.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';

void main() {
  late Directory workspace;
  late SettingsCubit settings;
  late BuildContext context;
  setUp(() async {
    SharedPreferences.setMockInitialValues({});
    settings = SettingsCubit(await SharedPreferences.getInstance());
    workspace = await Directory.systemTemp.createTemp('plugin_alias_');
    pluginTextFileServiceOverride = PluginTextFileService(
      workspace: () async => workspace.path,
    );
  });
  tearDown(() async {
    pluginTextFileServiceOverride = null;
    await settings.close();
    await workspace.delete(recursive: true);
  });

  Future<void> mount(
    WidgetTester tester, {
    ThemeMode themeMode = ThemeMode.light,
    Locale locale = const Locale('en'),
  }) async {
    await tester.pumpWidget(
      BlocProvider.value(
        value: settings,
        child: MaterialApp(
          theme: ThemeData.light(),
          darkTheme: ThemeData.dark(),
          themeMode: themeMode,
          locale: locale,
          localizationsDelegates: AppLocalizations.localizationsDelegates,
          supportedLocales: AppLocalizations.supportedLocales,
          home: Builder(
            builder: (value) {
              context = value;
              return const Scaffold(body: Text('host'));
            },
          ),
        ),
      ),
    );
    await tester.pumpAndSettle();
  }

  Map<String, dynamic> decode(String value) =>
      jsonDecode(value) as Map<String, dynamic>;

  Future<T> finishIo<T>(WidgetTester tester, Future<T> pending) async {
    bool completed = false;
    late T result;
    Object? failure;
    pending.then(
      (value) {
        result = value;
        completed = true;
      },
      onError: (Object error) {
        failure = error;
        completed = true;
      },
    );
    for (int i = 0; i < 300 && !completed; i++) {
      await tester.runAsync(
        () => Future<void>.delayed(const Duration(milliseconds: 10)),
      );
      await tester.pump();
    }
    expect(completed, isTrue, reason: 'native file operation completed');
    if (failure != null) throw failure!;
    return result;
  }

  testWidgets('creation prompt off uses supplied default and writes once', (
    tester,
  ) async {
    await mount(tester);
    final result = await tester.runAsync(
      () => pluginExportTextFileWithAlias(
        context,
        'exports',
        'Preset20261116230139.presetx',
        '{"local":true}',
      ),
    );
    expect(decode(result!)['status'], 'ok');
    expect(decode(result)['name'], 'Preset20261116230139.presetx');
    expect(find.byType(AlertDialog), findsNothing);
    expect(
      await tester.runAsync(
        () => File(decode(result)['path'] as String).readAsString(),
      ),
      '{"local":true}',
    );
  });

  for (final (language, themeMode) in [
    ('zh', ThemeMode.light),
    ('ru', ThemeMode.dark),
  ]) {
    testWidgets('creation prompt shares localized rename UI in $language', (
      tester,
    ) async {
      settings.setPromptForAliasOnCreate(true);
      await mount(tester, themeMode: themeMode, locale: Locale(language));
      final result = pluginExportTextFileWithAlias(
        context,
        '.',
        'Preset20261116230139.presetx',
        'contents',
      );
      await tester.pumpAndSettle();
      final l10n = AppLocalizations.of(context)!;
      expect(find.text(l10n.rename), findsOneWidget);
      expect(find.text(l10n.newName), findsOneWidget);
      expect(find.byType(TextButton), findsOneWidget);
      expect(find.byType(FilledButton), findsOneWidget);
      final field = tester.widget<TextField>(find.byType(TextField));
      expect(field.controller!.text, 'Preset20261116230139');
      expect(
        Theme.of(tester.element(find.byType(AlertDialog))).brightness,
        themeMode == ThemeMode.dark ? Brightness.dark : Brightness.light,
      );
      await tester.enterText(find.byType(TextField), '我的设定 1');
      await tester.tap(find.text(l10n.confirm));
      await tester.pumpAndSettle();
      final output = decode(await finishIo(tester, result));
      expect(output['status'], 'ok');
      expect(output['name'], '我的设定 1.presetx');
      expect(
        await tester.runAsync(
          () => File(output['path'] as String).readAsString(),
        ),
        'contents',
      );
    });
  }

  testWidgets('cancel writes nothing and latest preference applies next time', (
    tester,
  ) async {
    settings.setPromptForAliasOnCreate(true);
    await mount(tester);
    final result = pluginExportTextFileWithAlias(
      context,
      '.',
      'preset.presetx',
      'cancelled',
    );
    await tester.pumpAndSettle();
    await tester.tap(find.text('Cancel'));
    await tester.pumpAndSettle();
    expect(decode(await result)['status'], 'cancel');
    expect(await tester.runAsync(() => workspace.list().isEmpty), isTrue);
    settings.setPromptForAliasOnCreate(false);
    final next = decode(
      (await tester.runAsync(
        () => pluginExportTextFileWithAlias(
          context,
          '.',
          'preset.presetx',
          'kept',
        ),
      ))!,
    );
    expect(next['name'], 'preset.presetx');
    expect(
      await tester.runAsync(() => File(next['path'] as String).readAsString()),
      'kept',
    );
  });

  testWidgets(
    'name validation stays inline and extension and collisions stay safe',
    (tester) async {
      settings.setPromptForAliasOnCreate(true);
      await mount(tester);
      await tester.runAsync(
        () =>
            File('${workspace.path}/preset.presetx').writeAsString('original'),
      );
      final result = pluginExportTextFileWithAlias(
        context,
        '.',
        'default.presetx',
        'new',
      );
      await tester.pumpAndSettle();
      for (final value in ['', '../escape', 'CON', 'bad?name', 'bad.']) {
        await tester.enterText(find.byType(TextField), value);
        await tester.tap(find.text('Confirm'));
        await tester.pumpAndSettle();
        expect(find.byType(AlertDialog), findsOneWidget);
        expect(
          find.text(AppLocalizations.of(context)!.renamingFailed),
          findsOneWidget,
        );
      }
      await tester.enterText(find.byType(TextField), 'preset.presetx');
      await tester.tap(find.text('Confirm'));
      await tester.pumpAndSettle();
      final output = decode(await finishIo(tester, result));
      expect(output['name'], 'preset_2.presetx');
      expect(
        await tester.runAsync(
          () => File('${workspace.path}/preset.presetx').readAsString(),
        ),
        'original',
      );
      expect(
        await tester.runAsync(
          () => File(output['path'] as String).readAsString(),
        ),
        'new',
      );
    },
  );

  testWidgets(
    'actual EVC alias export future resumes after native cancel and confirm',
    (tester) async {
      settings.setPromptForAliasOnCreate(true);
      await mount(tester);
      final source = Directory('${workspace.path}/source')..createSync();
      final library = Directory('${source.path}/lib')..createSync();
      File('${library.path}/main.dart').writeAsStringSync('''
import 'package:flutter/material.dart';
import 'package:c_editor/plugin_api.dart';
import 'dart:convert';
void initialize(CPluginHost host) {}
Future<String> export(BuildContext context) async {
  final result=jsonDecode(await pluginExportTextFileWithAlias(context,'.','evc.presetx','evc contents'));
  if(result['status']=='cancel')return 'cancelled';
  if(result['status']!='ok')return 'failed';
  return result['name'];
}
''');
      File('${source.path}/manifest.json').writeAsStringSync(
        jsonEncode({
          'format': 'cplugin',
          'formatVersion': 1,
          'id': 'test.alias_export',
          'version': '1.0.0',
          'entry': {
            'library': 'package:alias_probe/main.dart',
            'function': 'initialize',
          },
        }),
      );
      final package = compilePluginDirectory(source.path);
      final runtime = executePluginEntrypoint(
        evcBytes: package.evcBytes,
        manifest: package.manifest,
        pluginId: package.manifest.id,
        registry: PluginScreenRegistry(),
      );
      Future<dynamic> invoke() {
        final value =
            runtime.executeLib('package:alias_probe/main.dart', 'export', [
                  $BuildContext.wrap(context),
                ])
                as $Value;
        return (value.$value as Future).then(
          (result) => result is $Value ? result.$value : result,
        );
      }

      final cancelled = invoke();
      await tester.pumpAndSettle();
      await tester.tap(find.text('Cancel'));
      await tester.pumpAndSettle();
      expect(await cancelled, 'cancelled');
      final exported = invoke();
      await tester.pumpAndSettle();
      await tester.enterText(find.byType(TextField), 'from EVC');
      await tester.tap(find.text('Confirm'));
      await tester.pumpAndSettle();
      expect(await finishIo(tester, exported), 'from EVC.presetx');
      expect(
        await tester.runAsync(
          () => File('${workspace.path}/from EVC.presetx').readAsString(),
        ),
        'evc contents',
      );
    },
  );

  testWidgets('workspace rename helper preserves cancel and change callbacks', (
    tester,
  ) async {
    await mount(tester);
    String changed = '';
    final result = showFileRenameDialog(
      context,
      initialName: 'original',
      onChanged: (value) => changed = value,
    );
    await tester.pumpAndSettle();
    await tester.enterText(find.byType(TextField), 'renamed');
    expect(changed, 'renamed');
    await tester.tap(find.text('Cancel'));
    await tester.pumpAndSettle();
    expect(await result, isNull);
  });
}
