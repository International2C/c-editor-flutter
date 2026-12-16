import 'dart:convert';
import 'dart:io';

import 'package:c_editor/bundled_plugins/level_test_cplugin/lib/src/registration.dart';
import 'package:c_editor/l10n/app_localizations.dart';
import 'package:c_editor/plugin_api/c_plugin_host.dart';
import 'package:c_editor/plugins/plugin_host_impl.dart';
import 'package:c_editor/plugins/plugin_manager.dart';
import 'package:c_editor/plugins/plugin_runtime.dart';
import 'package:c_editor/plugins/plugin_screen_registry.dart';
import 'package:c_editor/plugins/plugin_source_compiler.dart';
import 'package:c_editor/screens/plugins_screen.dart';
import 'package:dart_eval/dart_eval_bridge.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';

const _pluginId = 'example.screen_icons';
const _entryLibrary = 'package:screen_icon_probe/main.dart';
const _source = '''
import 'package:flutter/material.dart';
import 'package:c_editor/plugin_api.dart';
int starts = 0;
int count() => starts;
Widget page(BuildContext context) {
  starts++;
  return Text('DESTINATION');
}
void initialize(CPluginHost host) {
  host.registerScreen('game', 'gameTitle', page);
  host.registerUiElement('launch_game', 'gameTitle', 'levelListOverflow',
    page, Icons.casino.codePoint);
  host.registerScreen('explicit', 'explicitTitle', page, Icons.star.codePoint);
  host.registerUiElement('launch_explicit', 'explicitTitle', 'editorOverflow',
    page, Icons.casino.codePoint);
  host.registerScreen('standalone', 'standaloneTitle', page,
    Icons.inventory_2.codePoint);
}
''';

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();

  test(
    'EVC supports legacy and explicit screen icons without building pages',
    () {
      final directory = Directory.systemTemp.createTempSync(
        'plugin_screen_icon_',
      );
      final lib = Directory('${directory.path}/lib')..createSync();
      final source = File('${lib.path}/main.dart')..writeAsStringSync(_source);
      final manifest = File('${directory.path}/manifest.json')
        ..writeAsStringSync(
          jsonEncode({
            'format': 'cplugin',
            'formatVersion': 1,
            'id': _pluginId,
            'version': '1.0.0',
            'entry': {'library': _entryLibrary, 'function': 'initialize'},
          }),
        );
      final registry = PluginScreenRegistry();
      addTearDown(registry.dispose);
      try {
        final package = compilePluginDirectory(directory.path);
        final runtime = executePluginEntrypoint(
          evcBytes: package.evcBytes,
          manifest: package.manifest,
          pluginId: _pluginId,
          registry: registry,
        );
        final screens = {
          for (final screen in registry.screens) screen.screenId: screen,
        };
        expect(screens['game']!.iconCodePoint, isNull);
        expect(screens['game']!.title, 'gameTitle');
        expect(registry.iconForScreen(screens['game']!), Icons.casino);
        expect(screens['explicit']!.iconCodePoint, Icons.star.codePoint);
        expect(registry.iconForScreen(screens['explicit']!), Icons.star);
        expect(
          registry.iconForScreen(screens['standalone']!),
          Icons.inventory_2,
        );
        final starts = runtime.executeLib(_entryLibrary, 'count');
        expect(starts is $Value ? starts.$value : starts, 0);
      } finally {
        source.deleteSync();
        lib.deleteSync();
        manifest.deleteSync();
        directory.deleteSync();
      }
    },
  );

  test('screen association uses original title keys within its own plugin', () {
    final registry = PluginScreenRegistry();
    addTearDown(registry.dispose);
    final screen = _screen(titleBuilder: (_) => throw StateError('localized'));
    registry.register(screen);
    registry.registerUiElement(
      _element(
        pluginId: 'another.plugin',
        icon: Icons.casino,
        titleBuilder: (_) => throw StateError('localized'),
      ),
    );
    expect(registry.iconForScreen(screen), Icons.extension);
    registry.registerUiElement(
      _element(id: screen.screenId, title: 'differentTitle', icon: Icons.star),
    );
    expect(registry.iconForScreen(screen), Icons.extension);
    registry.registerUiElement(
      _element(
        id: 'unrelated_entry_id',
        icon: Icons.casino,
        titleBuilder: (_) => throw StateError('localized'),
      ),
    );
    expect(registry.iconForScreen(screen), Icons.casino);
  });

  test(
    'missing and conflicting icons fall back while repeated icons agree',
    () {
      final registry = PluginScreenRegistry();
      addTearDown(registry.dispose);
      final screen = _screen();
      registry.register(screen);
      registry.registerUiElement(_element(id: 'without_icon'));
      expect(registry.iconForScreen(screen), Icons.extension);
      registry.registerUiElement(_element(id: 'first', icon: Icons.casino));
      registry.registerUiElement(_element(id: 'second', icon: Icons.casino));
      expect(registry.iconForScreen(screen), Icons.casino);
      registry.registerUiElement(_element(id: 'third', icon: Icons.star));
      expect(registry.iconForScreen(screen), Icons.extension);
      final explicit = _screen(icon: Icons.inventory_2);
      registry.register(explicit);
      expect(registry.iconForScreen(explicit), Icons.inventory_2);
    },
  );

  test('registration order and plugin reload never retain stale icons', () {
    final registry = PluginScreenRegistry();
    addTearDown(registry.dispose);
    final screen = _screen();
    registry.register(screen);
    expect(registry.iconForScreen(screen), Icons.extension);
    registry.registerUiElement(_element(icon: Icons.casino));
    expect(registry.iconForScreen(screen), Icons.casino);
    // Re-registering the same chrome entry replaces its old icon.
    registry.registerUiElement(_element(icon: Icons.star));
    expect(registry.iconForScreen(screen), Icons.star);
    registry.clearForPlugin(_pluginId);
    registry.register(screen);
    expect(registry.iconForScreen(screen), Icons.extension);
    registry.clearAll();
    // The entry may be registered before its screen after a fresh load.
    registry.registerUiElement(_element(icon: Icons.inventory_2));
    registry.register(screen);
    expect(registry.iconForScreen(screen), Icons.inventory_2);
    registry.clearAll();
    registry.register(screen);
    expect(registry.iconForScreen(screen), Icons.extension);
  });

  test('native level testing registers an explicit package icon', () {
    final registry = PluginScreenRegistry();
    addTearDown(registry.dispose);
    registerLevelTestingMod(
      PluginHostImpl(
        pluginId: kLevelTestingModPluginId,
        assets: MemoryCPluginAssets({}),
        registry: registry,
      ),
    );
    final screen = registry.screens.single;
    expect(screen.screenId, kLevelTestingModScreenId);
    expect(screen.iconCodePoint, Icons.inventory_2.codePoint);
    expect(registry.iconForScreen(screen), Icons.inventory_2);
  });

  testWidgets('wide and narrow feature tiles show icons and open lazily', (
    tester,
  ) async {
    SharedPreferences.setMockInitialValues({});
    final prefs = await SharedPreferences.getInstance();
    final manager = (await tester.runAsync(() => PluginManager.init(prefs)))!;
    final plugin = manager.installed.first;
    final registry = manager.screenRegistry;
    const screenId = 'screen_icon_probe';
    const elementId = 'screen_icon_probe_entry';
    var starts = 0;
    registry.register(
      PluginRegisteredScreen(
        pluginId: plugin.id,
        screenId: screenId,
        title: 'gameTitle',
        titleBuilder: (_) => 'Icon probe',
        builder: (_) {
          starts++;
          return const Scaffold(body: Text('ICON DESTINATION'));
        },
      ),
    );
    registry.registerUiElement(
      PluginUiElement(
        pluginId: plugin.id,
        id: elementId,
        title: 'gameTitle',
        titleBuilder: (_) => 'A different localized label',
        slot: CPluginUiSlots.levelListOverflow,
        iconCodePoint: Icons.casino.codePoint,
        builder: (_) => throw StateError('Chrome builder must not run'),
      ),
    );
    addTearDown(() => tester.binding.setSurfaceSize(null));
    final l10n = lookupAppLocalizations(const Locale('en'));
    for (final width in [1200.0, 600.0]) {
      await tester.pumpWidget(const SizedBox());
      await tester.binding.setSurfaceSize(Size(width, 1400));
      await tester.pumpWidget(
        MaterialApp(
          locale: const Locale('en'),
          localizationsDelegates: AppLocalizations.localizationsDelegates,
          supportedLocales: AppLocalizations.supportedLocales,
          home: PluginsScreen(onBack: () {}),
        ),
      );
      await tester.pumpAndSettle();
      final previous = starts;
      await tester.tap(find.text(plugin.localizedName('en')));
      await tester.pumpAndSettle();
      final feature = find.ancestor(
        of: find.text('Icon probe'),
        matching: find.byType(ListTile),
      );
      expect(feature, findsOneWidget);
      final leading = tester.widget<ListTile>(feature).leading! as Icon;
      expect(leading.icon, Icons.casino);
      expect(starts, previous);
      await tester.ensureVisible(feature);
      await tester.tap(
        find.descendant(
          of: feature,
          matching: find.widgetWithText(TextButton, l10n.pluginOpenScreen),
        ),
      );
      await tester.pump();
      await tester.pump(const Duration(milliseconds: 100));
      expect(starts, previous);
      expect(find.byType(CircularProgressIndicator), findsOneWidget);
      await tester.pumpAndSettle();
      expect(starts, previous + 1);
      expect(find.text('ICON DESTINATION'), findsOneWidget);
      expect(tester.takeException(), isNull);
    }
    await tester.pumpWidget(const SizedBox());
    // Restore bundled registrations after injecting the UI probe.
    await tester.runAsync(manager.reload);
  });
}

PluginRegisteredScreen _screen({
  IconData? icon,
  PluginTitleBuilder? titleBuilder,
}) => PluginRegisteredScreen(
  pluginId: _pluginId,
  screenId: 'game',
  title: 'gameTitle',
  titleBuilder: titleBuilder,
  iconCodePoint: icon?.codePoint,
  builder: _unbuiltPage,
);

PluginUiElement _element({
  String pluginId = _pluginId,
  String id = 'open_game',
  String title = 'gameTitle',
  IconData? icon,
  PluginTitleBuilder? titleBuilder,
}) => PluginUiElement(
  pluginId: pluginId,
  id: id,
  title: title,
  titleBuilder: titleBuilder,
  slot: CPluginUiSlots.levelListOverflow,
  iconCodePoint: icon?.codePoint,
  builder: _unbuiltPage,
);

Widget _unbuiltPage(BuildContext context) =>
    throw StateError('Icon resolution must not invoke plugin builders');
