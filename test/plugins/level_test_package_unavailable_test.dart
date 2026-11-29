import 'package:c_editor/bundled_plugins/level_test_cplugin/lib/src/registration.dart';
import 'package:c_editor/l10n/app_localizations.dart';
import 'package:c_editor/plugin_api/c_plugin_host.dart';
import 'package:c_editor/plugins/plugin_host_hooks.dart';
import 'package:c_editor/plugins/plugin_host_impl.dart';
import 'package:c_editor/plugins/plugin_screen_registry.dart';
import 'package:c_editor/plugins/plugin_screen_route.dart';
import 'package:c_editor/plugins/plugin_ui_host.dart';
import 'package:c_editor/screens/export/export_screen.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

class _Routes extends NavigatorObserver {
  int pages = 0;
  int dialogs = 0;

  @override
  void didPush(Route<dynamic> route, Route<dynamic>? previousRoute) {
    if (route is PageRoute) pages++;
    if (route is DialogRoute) dialogs++;
  }
}

void main() {
  for (final locale in ['zh', 'en', 'ru']) {
    testWidgets('registered package entries show only the $locale notice', (
      tester,
    ) async {
      final registry = PluginScreenRegistry();
      registerLevelTestingMod(
        PluginHostImpl(
          pluginId: kLevelTestingModPluginId,
          assets: MemoryCPluginAssets({}),
          registry: registry,
        ),
      );
      addTearDown(() => PluginHostHooks.offerExternalDynamic = null);
      final screen = registry.screens.single;
      final contribution = registry
          .elementsForSlot(CPluginUiSlots.levelListOverflow)
          .single;
      var builds = 0;
      bool? opened;
      final routes = _Routes();
      final overflow = PluginUiElement(
        pluginId: contribution.pluginId,
        id: contribution.id,
        title: contribution.title,
        slot: contribution.slot,
        builder: (context) {
          builds++;
          return contribution.builder(context);
        },
      );
      await tester.pumpWidget(
        MaterialApp(
          locale: Locale(locale),
          localizationsDelegates: AppLocalizations.localizationsDelegates,
          supportedLocales: AppLocalizations.supportedLocales,
          navigatorObservers: [routes],
          home: Builder(
            builder: (context) => Scaffold(
              body: Column(
                children: [
                  TextButton(
                    onPressed: () async {
                      opened = await openPluginScreen(
                        context,
                        title: screen.resolvedTitle(context),
                        pluginId: screen.pluginId,
                        entryId: screen.screenId,
                        builder: (context) {
                          builds++;
                          return screen.builder(context);
                        },
                      );
                    },
                    child: const Text('PLUGIN SCREEN'),
                  ),
                  TextButton(
                    onPressed: () async {
                      opened = await openPluginUiElement(context, overflow);
                    },
                    child: const Text('WORKSPACE ACTION'),
                  ),
                ],
              ),
            ),
          ),
        ),
      );
      final l10n = lookupAppLocalizations(Locale(locale));
      for (final entry in ['PLUGIN SCREEN', 'WORKSPACE ACTION']) {
        await tester.tap(find.text(entry));
        await tester.pumpAndSettle();
        expect(find.byType(AlertDialog), findsOneWidget);
        expect(
          tester.widget<AlertDialog>(find.byType(AlertDialog)).title,
          isNull,
        );
        expect(find.text(l10n.levelTestPackageUnavailable), findsOneWidget);
        expect(find.byType(ExportScreen), findsNothing);
        expect(find.byType(CircularProgressIndicator), findsNothing);
        expect(builds, 0);
        expect(routes.pages, 1, reason: 'the workspace route stays in place');
        await tester.tap(find.text(l10n.helpDialogGotIt));
        await tester.pumpAndSettle();
        expect(opened, isFalse);
        expect(find.byType(AlertDialog), findsNothing);
      }
      expect(routes.dialogs, 2);
      expect(tester.takeException(), isNull);
    });
  }

  for (final entry in [
    (pluginId: kLevelTestingModPluginId, entryId: 'future_settings'),
    (pluginId: 'another.plugin', entryId: kLevelTestingModScreenId),
  ]) {
    testWidgets('only the specific package entry is intercepted: $entry', (
      tester,
    ) async {
      final navigator = GlobalKey<NavigatorState>();
      await tester.pumpWidget(
        MaterialApp(
          navigatorKey: navigator,
          home: Builder(
            builder: (context) => Scaffold(
              body: TextButton(
                onPressed: () => openPluginScreen(
                  context,
                  title: 'Other feature',
                  pluginId: entry.pluginId,
                  entryId: entry.entryId,
                  builder: (_) => const Scaffold(body: Text('OTHER PAGE')),
                ),
                child: const Text('OPEN'),
              ),
            ),
          ),
        ),
      );
      await tester.tap(find.text('OPEN'));
      await tester.pumpAndSettle();
      expect(find.text('OTHER PAGE'), findsOneWidget);
      expect(find.byType(AlertDialog), findsNothing);
      navigator.currentState!.pop();
      await tester.pumpAndSettle();
      expect(tester.takeException(), isNull);
    });
  }
}
