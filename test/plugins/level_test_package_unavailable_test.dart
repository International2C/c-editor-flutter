import 'dart:async';

import 'package:c_editor/bundled_plugins/level_test_cplugin/lib/src/registration.dart';
import 'package:c_editor/l10n/app_localizations.dart';
import 'package:c_editor/plugin_api/c_plugin_host.dart';
import 'package:c_editor/plugins/plugin_host_hooks.dart';
import 'package:c_editor/plugins/plugin_screen_registry.dart';
import 'package:c_editor/plugins/plugin_screen_route.dart';
import 'package:c_editor/plugins/plugin_ui_host.dart';
import 'package:c_editor/screens/export/export_screen.dart';
import 'package:flutter/material.dart';
import 'package:flutter/foundation.dart';
import 'package:flutter_test/flutter_test.dart';

import '../support/level_test_host.dart';

class _Routes extends NavigatorObserver {
  int pages = 0;
  int dialogs = 0;
  Completer<void>? nextDialog;

  @override
  void didPush(Route<dynamic> route, Route<dynamic>? previousRoute) {
    if (route is PageRoute) pages++;
    if (route is DialogRoute) {
      dialogs++;
      nextDialog?.complete();
      nextDialog = null;
    }
  }
}

void main() {
  setUpAll(loadLevelTestAssets);

  for (final locale in ['zh', 'en', 'ru']) {
    testWidgets('registered package entries are disabled on iOS in $locale', (
      tester,
    ) async {
      debugDefaultTargetPlatformOverride = TargetPlatform.iOS;
      try {
        final registry = PluginScreenRegistry();
        registerLevelTestingMod(createLevelTestHost(registry: registry));
        addTearDown(() => PluginHostHooks.offerExternalDynamic = null);
        final screen = registry.screens.single;
        final contribution = registry
            .elementsForSlot(CPluginUiSlots.levelListOverflow)
            .single;
        var builds = 0;
        Future<bool>? pendingOpen;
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
                      onPressed: () {
                        pendingOpen = openPluginScreen(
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
                      onPressed: () {
                        pendingOpen = openPluginUiElement(context, overflow);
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
        final pluginL10n = levelTestL10n(locale);
        for (final entry in ['PLUGIN SCREEN', 'WORKSPACE ACTION']) {
          await tester.runAsync(() async {
            final pushed = Completer<void>();
            routes.nextDialog = pushed;
            await tester.tap(find.text(entry));
            await pushed.future.timeout(const Duration(seconds: 10));
          });
          await tester.pumpAndSettle();
          expect(find.byType(AlertDialog), findsOneWidget);
          expect(
            tester.widget<AlertDialog>(find.byType(AlertDialog)).title,
            isNull,
          );
          expect(find.text(pluginL10n.levelTestPackageUnavailable), findsOneWidget);
          expect(find.byType(ExportScreen), findsNothing);
          expect(find.byType(CircularProgressIndicator), findsNothing);
          expect(builds, 0);
          expect(routes.pages, 1, reason: 'the workspace route stays in place');
          await tester.tap(find.text(l10n.helpDialogGotIt));
          await tester.pumpAndSettle();
          final opened = await tester.runAsync(() => pendingOpen!);
          expect(opened, isFalse);
          expect(find.byType(AlertDialog), findsNothing);
        }
        expect(routes.dialogs, 2);
        expect(tester.takeException(), isNull);
      } finally {
        debugDefaultTargetPlatformOverride = null;
      }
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

  for (final platform in [
    TargetPlatform.windows,
    TargetPlatform.android,
    TargetPlatform.linux,
  ]) {
    for (final entryId in [
      kLevelTestingModScreenId,
      kLevelTestingModOverflowId,
    ]) {
      testWidgets('APK route opens on $platform through $entryId', (
        tester,
      ) async {
        debugDefaultTargetPlatformOverride = platform;
        try {
          final nav = GlobalKey<NavigatorState>();
          var builds = 0;
          await tester.pumpWidget(
            MaterialApp(
              navigatorKey: nav,
              home: Builder(
                builder: (context) => Scaffold(
                  body: TextButton(
                    onPressed: () => openPluginScreen(
                      context,
                      title: 'APK testing',
                      pluginId: kLevelTestingModPluginId,
                      entryId: entryId,
                      builder: (_) {
                        builds++;
                        return const Scaffold(body: Text('APK WORKFLOW'));
                      },
                    ),
                    child: const Text('OPEN'),
                  ),
                ),
              ),
            ),
          );
          await tester.tap(find.text('OPEN'));
          await tester.pumpAndSettle();
          expect(find.text('APK WORKFLOW'), findsOneWidget);
          expect(find.byType(AlertDialog), findsNothing);
          expect(builds, 1);
          nav.currentState!.pop();
          await tester.pumpAndSettle();
          expect(tester.takeException(), isNull);
        } finally {
          debugDefaultTargetPlatformOverride = null;
        }
      });
    }
  }
}
