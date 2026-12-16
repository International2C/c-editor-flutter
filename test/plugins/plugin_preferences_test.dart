import 'dart:convert';
import 'dart:io';

import 'package:c_editor/bloc/settings/settings_cubit.dart';
import 'package:c_editor/data/interface_menu_config.dart';
import 'package:c_editor/l10n/app_localizations.dart';
import 'package:c_editor/plugin_api/c_plugin_host.dart';
import 'package:c_editor/plugins/interface_menu_plugin_actions.dart';
import 'package:c_editor/plugins/plugin_runtime.dart';
import 'package:c_editor/plugins/plugin_manager.dart';
import 'package:c_editor/plugins/plugin_screen_registry.dart';
import 'package:c_editor/plugins/plugin_source_compiler.dart';
import 'package:c_editor/screens/interface_settings_screen.dart';
import 'package:c_editor/screens/level_list_screen.dart';
import 'package:c_editor/widgets/autosave_settings_dialog.dart';
import 'package:flutter/material.dart';
import 'package:flutter_bloc/flutter_bloc.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';

const _pluginId = 'test.preference_probe';
const _targetKey = '$_pluginId::leave';
const _source = '''
import 'package:flutter/material.dart';
import 'package:c_editor/plugin_api.dart';
void initialize(CPluginHost host) {
  host.registerAutosaveTarget('leave', 'Save plugin preferences on exit');
  host.registerScreen('probe', 'Probe', (context) =>
    Text(host.isAutosaveEnabled(context, 'leave') ? 'ON' : 'OFF'));
  host.registerUiElement('open', 'Probe', 'levelListOverflow',
    (context) => Text('PROBE'), 0xe3b6);
}
''';

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();

  testWidgets(
    'production EVC registers and queries a host autosave preference',
    (tester) async {
      SharedPreferences.setMockInitialValues({
        SettingsCubit.pluginAutosaveTargetsPreferenceKey: [_targetKey],
      });
      final cubit = SettingsCubit(await SharedPreferences.getInstance());
      addTearDown(cubit.close);
      final directory = Directory.systemTemp.createTempSync(
        'plugin_preference_',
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
            'entry': {
              'library': 'package:preference_probe/main.dart',
              'function': 'initialize',
            },
          }),
        );
      final registry = PluginScreenRegistry();
      try {
        final package = compilePluginDirectory(directory.path);
        executePluginEntrypoint(
          evcBytes: package.evcBytes,
          manifest: package.manifest,
          pluginId: _pluginId,
          registry: registry,
        );
      } finally {
        source.deleteSync();
        lib.deleteSync();
        manifest.deleteSync();
        directory.deleteSync();
      }
      expect(registry.autosaveTargets.single.key, _targetKey);
      final builder = registry.screens.single.builder;
      Future<void> mount() async {
        await tester.pumpWidget(
          BlocProvider.value(
            value: cubit,
            child: MaterialApp(home: Builder(builder: builder)),
          ),
        );
        await tester.pumpAndSettle();
      }

      await mount();
      expect(find.text('ON'), findsOneWidget);
      registry.clearForPlugin(_pluginId);
      await tester.pumpWidget(const SizedBox());
      await mount();
      expect(find.text('OFF'), findsOneWidget);
      expect(cubit.state.pluginAutosaveTargets, {_targetKey});
      expect(tester.takeException(), isNull);
    },
  );

  test(
    'workspace plugin placement and order survive disable and restore',
    () async {
      SharedPreferences.setMockInitialValues({});
      final prefs = await SharedPreferences.getInstance();
      final cubit = SettingsCubit(prefs);
      addTearDown(cubit.close);
      final registry = PluginScreenRegistry();
      const element = PluginUiElement(
        pluginId: _pluginId,
        id: 'open',
        title: 'Probe',
        slot: CPluginUiSlots.levelListOverflow,
        builder: _buildProbe,
      );
      registry.registerUiElement(element);
      final id = workspacePluginActionId(element);
      final defaults = cubit.state.interfaceMenuActionsFor(
        InterfaceMenuSurface.workspace,
      );
      final active = workspacePluginMenuActions(defaults, registry: registry);
      expect(active.last.id, id);
      cubit.setInterfaceMenuActionPlacement(
        InterfaceMenuSurface.workspace,
        id,
        InterfaceMenuPlacement.toolbar,
      );
      final saved = cubit.state.interfaceMenuActionsFor(
        InterfaceMenuSurface.workspace,
      );
      cubit.setInterfaceMenuActions(InterfaceMenuSurface.workspace, [
        saved.last,
        ...saved.take(saved.length - 1),
      ]);
      registry.clearForPlugin(_pluginId);
      expect(workspacePluginMenuElement(id, registry: registry), isNull);
      final restored = SettingsCubit(prefs);
      addTearDown(restored.close);
      final restoredActions = restored.state.interfaceMenuActionsFor(
        InterfaceMenuSurface.workspace,
      );
      expect(restoredActions.first.id, id);
      expect(restoredActions.first.placement, InterfaceMenuPlacement.toolbar);
      registry.registerUiElement(element);
      expect(
        workspacePluginMenuActions(
          restoredActions,
          registry: registry,
        ).first.id,
        id,
      );
      expect(workspacePluginMenuElement(id, registry: registry), same(element));
      // Workspace-only preferences must not leak into editor settings.
      expect(
        decodeInterfaceMenuActions(InterfaceMenuSurface.levelEditor, [
          '$id|toolbar',
        ]).any((action) => action.id == id),
        isFalse,
      );
    },
  );

  testWidgets(
    'dynamic autosave options apply on confirm and keep hidden preferences',
    (tester) async {
      SharedPreferences.setMockInitialValues({
        SettingsCubit.pluginAutosaveTargetsPreferenceKey: [
          'test.disabled::leave',
        ],
      });
      final prefs = await SharedPreferences.getInstance();
      final cubit = SettingsCubit(prefs);
      addTearDown(cubit.close);
      final registry = PluginScreenRegistry();
      registry.registerAutosaveTarget(
        PluginAutosaveTarget(
          pluginId: _pluginId,
          id: 'leave',
          titleBuilder: (_) => 'Save probe on exit',
        ),
      );
      await tester.pumpWidget(
        BlocProvider.value(
          value: cubit,
          child: MaterialApp(
            localizationsDelegates: AppLocalizations.localizationsDelegates,
            supportedLocales: AppLocalizations.supportedLocales,
            home: Builder(
              builder: (context) => Scaffold(
                body: TextButton(
                  onPressed: () => showAutosaveSettingsDialog(
                    context,
                    previewImagePluginEnabledOverride: false,
                    pluginRegistry: registry,
                  ),
                  child: const Text('Open'),
                ),
              ),
            ),
          ),
        ),
      );
      final target = find.byKey(const ValueKey('autosave_plugin_$_targetKey'));
      await tester.tap(find.text('Open'));
      await tester.pumpAndSettle();
      expect(target, findsOneWidget);
      await tester.ensureVisible(target);
      await tester.tap(target);
      await tester.pump();
      expect(tester.widget<CheckboxListTile>(target).value, isTrue);
      await tester.tap(find.widgetWithText(TextButton, 'Exit'));
      await tester.pumpAndSettle();
      expect(cubit.state.pluginAutosaveTargets, {'test.disabled::leave'});
      await tester.tap(find.text('Open'));
      await tester.pumpAndSettle();
      await tester.tap(find.byKey(const ValueKey('autosaveSelectAll')));
      await tester.pump();
      await tester.tap(find.widgetWithText(FilledButton, 'Confirm'));
      await tester.pumpAndSettle();
      expect(cubit.state.pluginAutosaveTargets, {
        'test.disabled::leave',
        _targetKey,
      });
      final restored = SettingsCubit(prefs);
      addTearDown(restored.close);
      expect(
        restored.state.pluginAutosaveTargets,
        cubit.state.pluginAutosaveTargets,
      );
      registry.clearForPlugin(_pluginId);
      await tester.tap(find.text('Open'));
      await tester.pumpAndSettle();
      expect(target, findsNothing);
      await tester.tap(find.byKey(const ValueKey('autosaveSelectAll')));
      await tester.tap(find.widgetWithText(FilledButton, 'Confirm'));
      await tester.pumpAndSettle();
      expect(cubit.state.pluginAutosaveTargets, contains(_targetKey));
      expect(tester.takeException(), isNull);
    },
  );

  testWidgets(
    'ordinary plugin workspace entry follows feature placement and opens once',
    (tester) async {
      await tester.binding.setSurfaceSize(const Size(1200, 1400));
      addTearDown(() => tester.binding.setSurfaceSize(null));
      SharedPreferences.setMockInitialValues({
        'locale': 'en',
        'theme_mode': 'light',
      });
      final prefs = await SharedPreferences.getInstance();
      final cubit = SettingsCubit(prefs);
      addTearDown(cubit.close);
      final manager = (await tester.runAsync(() => PluginManager.init(prefs)))!;
      const element = PluginUiElement(
        pluginId: _pluginId,
        id: 'open',
        title: 'Preference probe',
        slot: CPluginUiSlots.levelListOverflow,
        builder: _buildProbe,
      );
      manager.screenRegistry.registerUiElement(element);
      final id = workspacePluginActionId(element);
      Future<void> mount(Widget page) async {
        await tester.pumpWidget(
          BlocProvider.value(
            value: cubit,
            child: MaterialApp(
              locale: const Locale('en'),
              localizationsDelegates: AppLocalizations.localizationsDelegates,
              supportedLocales: AppLocalizations.supportedLocales,
              home: page,
            ),
          ),
        );
        await tester.pumpAndSettle();
      }

      await mount(const InterfaceSettingsScreen());
      final tile = find.byKey(ValueKey('workspace_$id'));
      await tester.ensureVisible(
        find.byKey(const ValueKey('interfaceMenuViewport_workspace')),
      );
      await tester.scrollUntilVisible(
        tile,
        250,
        scrollable: find.descendant(
          of: find.byKey(const ValueKey('interfaceMenu_workspace')),
          matching: find.byType(Scrollable),
        ),
      );
      await tester.tap(
        find.descendant(
          of: tile,
          matching: find.text(
            lookupAppLocalizations(const Locale('en')).menuPlacementToolbar,
          ),
        ),
      );
      await tester.pumpAndSettle();
      expect(
        cubit.state
            .interfaceMenuActionsFor(InterfaceMenuSurface.workspace)
            .singleWhere((action) => action.id == id)
            .placement,
        InterfaceMenuPlacement.toolbar,
      );
      await mount(
        LevelListScreen(
          onLevelClick: (_, _, _, _, _) {},
          onAboutClick: () {},
          onPluginsClick: () {},
          onLanguageTap: (_) {},
        ),
      );
      final toolbar = find.byKey(ValueKey('workspaceToolbarAction_$id'));
      expect(toolbar, findsOneWidget);
      await tester.tap(toolbar);
      await tester.pumpAndSettle();
      expect(find.text('PROBE'), findsOneWidget);
      Navigator.of(tester.element(find.text('PROBE'))).pop();
      await tester.pumpAndSettle();
      cubit.setInterfaceMenuActionPlacement(
        InterfaceMenuSurface.workspace,
        id,
        InterfaceMenuPlacement.overflow,
      );
      await tester.pumpAndSettle();
      expect(toolbar, findsNothing);
      await tester.tap(find.byKey(const ValueKey('workspaceOverflowMenu')));
      await tester.pumpAndSettle();
      expect(find.text('Preference probe'), findsOneWidget);
      await tester.tap(find.text('Preference probe'));
      await tester.pumpAndSettle();
      expect(find.text('PROBE'), findsOneWidget);
      expect(tester.takeException(), isNull);
      await tester.pumpWidget(const SizedBox());
      manager.screenRegistry.clearForPlugin(_pluginId);
    },
  );
}

Widget _buildProbe(BuildContext context) => const Text('PROBE');
