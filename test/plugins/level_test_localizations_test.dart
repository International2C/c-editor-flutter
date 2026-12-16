import 'dart:convert';

import 'package:c_editor/bundled_plugins/level_test_cplugin/lib/src/level_test_localizations.dart';
import 'package:c_editor/l10n/app_localizations.dart';
import 'package:c_editor/plugins/plugin_host_impl.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

import '../support/level_test_host.dart';

class _OverridingHost extends PluginHostImpl {
  _OverridingHost(PluginHostImpl original)
    : super(
        pluginId: original.pluginId,
        assets: original.assets,
        registry: original.registry,
      );

  Map<String, Object?>? lastArgs;

  @override
  String localize(
    BuildContext context,
    String key, [
    String? fallback,
    Map<String, Object?>? args,
  ]) {
    if (key == 'exportPackageProgressTitle') return 'HOST TITLE';
    if (key == 'exportDuplicateAssignment') {
      lastArgs = args;
      return 'HOST:${args?['world']}|${args?['level']}';
    }
    return super.localize(context, key, fallback, args);
  }
}

void main() {
  late Map<String, String> assets;
  late Map<String, Map<String, dynamic>> messages;

  setUpAll(() async {
    await loadLevelTestAssets();
    final host = createLevelTestHost();
    assets = {
      for (final language in const ['en', 'ru', 'zh'])
        'l10n/$language.arb': await host.assets.readString(
          'l10n/$language.arb',
        ),
    };
    messages = {
      for (final language in const ['en', 'ru', 'zh'])
        language:
            jsonDecode(assets['l10n/$language.arb']!) as Map<String, dynamic>,
    };
  });

  for (final language in ['en', 'ru', 'zh']) {
    test('$language plugin messages preserve typed placeholder bindings', () {
      final l10n = levelTestL10n(language);
      final source = messages[language]!;
      expect(
        l10n.exportPackageProgressTitle,
        source['exportPackageProgressTitle'],
      );
      expect(
        l10n.levelTestPackageUnavailable,
        source['levelTestPackageUnavailable'],
      );
      expect(
        l10n.exportApkStorageDetails('Output/levels', '2 GiB', '5 GiB'),
        (source['exportApkStorageDetails'] as String)
            .replaceAll('{location}', 'Output/levels')
            .replaceAll('{required}', '2 GiB')
            .replaceAll('{available}', '5 GiB'),
      );
      expect(
        l10n.exportDuplicateAssignment('Moon', 24),
        (source['exportDuplicateAssignment'] as String)
            .replaceAll('{world}', 'Moon')
            .replaceAll('{level}', '24'),
      );
    });
  }

  testWidgets('typed plugin messages delegate to host.localize overrides', (
    tester,
  ) async {
    final host = _OverridingHost(createLevelTestHost());
    await tester.pumpWidget(
      MaterialApp(
        locale: const Locale('en'),
        localizationsDelegates: AppLocalizations.localizationsDelegates,
        supportedLocales: AppLocalizations.supportedLocales,
        home: Builder(
          builder: (context) {
            final l10n = LevelTestLocalizations(host, context);
            return Column(
              children: [
                Text(l10n.exportPackageProgressTitle),
                Text(l10n.exportDuplicateAssignment('Custom world', 7)),
              ],
            );
          },
        ),
      ),
    );
    await tester.pumpAndSettle();
    expect(find.text('HOST TITLE'), findsOneWidget);
    expect(find.text('HOST:Custom world|7'), findsOneWidget);
    expect(host.lastArgs, {'world': 'Custom world', 'level': 7});
    expect(tester.takeException(), isNull);
  });

  testWidgets('the same plugin host follows locale changes', (tester) async {
    final locale = ValueNotifier(const Locale('en'));
    addTearDown(locale.dispose);
    final host = createLevelTestHost();
    await tester.pumpWidget(
      ValueListenableBuilder<Locale>(
        valueListenable: locale,
        builder: (context, value, child) => MaterialApp(
          locale: value,
          localizationsDelegates: AppLocalizations.localizationsDelegates,
          supportedLocales: AppLocalizations.supportedLocales,
          home: Builder(
            builder: (context) => Text(
              LevelTestLocalizations(host, context).exportPackageProgressTitle,
            ),
          ),
        ),
      ),
    );
    for (final language in ['en', 'zh', 'ru', 'en']) {
      locale.value = Locale(language);
      await tester.pumpAndSettle();
      expect(
        find.text(messages[language]!['exportPackageProgressTitle'] as String),
        findsOneWidget,
      );
      expect(tester.takeException(), isNull);
    }
  });

  test('missing plugin locales and messages fall back to the English ARB', () {
    final unsupported = LevelTestLocalizations.fromArbAssets('fr_FR', assets);
    expect(
      unsupported.exportPackageProgressTitle,
      messages['en']!['exportPackageProgressTitle'],
    );

    final partialRussian = Map<String, dynamic>.of(messages['ru']!)
      ..remove('exportPackageProgressTitle');
    final fallback = LevelTestLocalizations.fromArbAssets('ru_RU', {
      ...assets,
      'l10n/ru.arb': jsonEncode(partialRussian),
    });
    expect(
      fallback.exportPackageProgressTitle,
      messages['en']!['exportPackageProgressTitle'],
    );
    expect(
      fallback.exportApkChooseFile,
      messages['ru']!['exportApkChooseFile'],
    );
  });
}
