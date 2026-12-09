import 'dart:async';
import 'dart:io';
import 'dart:ui' as ui;

import 'package:c_editor/l10n/app_localizations.dart';
import 'package:c_editor/plugins/c_plugin_manifest.dart';
import 'package:c_editor/plugins/c_plugin_validator.dart';
import 'package:c_editor/plugins/plugin_install_dialog.dart';
import 'package:c_editor/plugins/plugin_storage.dart';
import 'package:c_editor/theme/app_theme.dart';
import 'package:flutter/material.dart';
import 'package:flutter/rendering.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:flutter_localizations/flutter_localizations.dart';

const captureKey = ValueKey('pluginInstallDialogCapture');

Future<void> savePreview(WidgetTester tester, String name) async {
  await tester.runAsync(() async {
    final boundary = tester.renderObject<RenderRepaintBoundary>(
      find.byKey(captureKey),
    );
    final image = await boundary.toImage(pixelRatio: 1);
    final data = await image.toByteData(format: ui.ImageByteFormat.png);
    await File('build/$name.png').writeAsBytes(data!.buffer.asUint8List());
    image.dispose();
  });
}

CPluginPackage fixturePackage({
  String description = 'Plugin description',
  String version = '1.0.0',
}) {
  return CPluginPackage(
    manifest: CPluginManifest(
      format: 'cplugin',
      formatVersion: 1,
      id: 'test.install_dialog',
      version: version,
      name: 'Installation probe',
      description: description,
      entryLibrary: 'package:probe/main.dart',
      entryFunction: 'initialize',
    ),
    evcBytes: Uint8List.fromList([1]),
    assets: const {},
    rawZipBytes: Uint8List.fromList([1]),
  );
}

InstalledPluginRecord installedRecord(CPluginPackage package) {
  return InstalledPluginRecord(
    manifest: package.manifest,
    evcBytes: package.evcBytes,
    assets: package.assets,
    enabled: true,
  );
}

Future<void> showDialogForTest(
  WidgetTester tester, {
  required Future<CPluginPackage> Function(Uint8List) reader,
  required Future<InstalledPluginRecord> Function(Uint8List) installer,
  required List<bool> results,
  Size size = const Size(360, 780),
  double textScale = 1,
  Brightness brightness = Brightness.light,
}) async {
  final appTheme = brightness == Brightness.dark ? darkTheme : lightTheme;
  await tester.binding.setSurfaceSize(size);
  await tester.pumpWidget(
    RepaintBoundary(
      key: captureKey,
      child: MaterialApp(
        debugShowCheckedModeBanner: false,
        locale: const Locale('en'),
        localizationsDelegates: [
          AppLocalizations.delegate,
          ...GlobalMaterialLocalizations.delegates,
        ],
        supportedLocales: AppLocalizations.supportedLocales,
        theme: appTheme.copyWith(
          textTheme: appTheme.textTheme.apply(fontFamily: 'InstallPreview'),
          progressIndicatorTheme: const ProgressIndicatorThemeData(
            color: Colors.blue,
            linearTrackColor: Colors.blue,
            circularTrackColor: Colors.blue,
          ),
        ),
        builder: (context, child) => MediaQuery(
          data: MediaQuery.of(
            context,
          ).copyWith(textScaler: TextScaler.linear(textScale)),
          child: child!,
        ),
        home: Scaffold(
          body: Builder(
            builder: (context) => TextButton(
              onPressed: () async {
                results.add(
                  await showCpluginInstallDialog(
                    context,
                    bytes: Uint8List.fromList([7, 8, 9]),
                    installer: installer,
                    packageReader: reader,
                  ),
                );
              },
              child: const Text('Open'),
            ),
          ),
        ),
      ),
    ),
  );
  await tester.tap(find.text('Open'));
  await tester.pump();
}

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();
  final l10n = lookupAppLocalizations(const Locale('en'));
  final dialog = find.byKey(const ValueKey('pluginInstallDialog'));
  final progress = find.byType(LinearProgressIndicator);
  final close = find.widgetWithText(TextButton, l10n.close);
  final install = find.widgetWithText(FilledButton, l10n.pluginInstallAction);

  setUpAll(() async {
    for (final entry in {
      'InstallPreview': 'C:/Windows/Fonts/segoeui.ttf',
      'MaterialIcons':
          'D:/Flutter/flutter/bin/cache/artifacts/material_fonts/MaterialIcons-Regular.otf',
    }.entries) {
      final file = File(entry.value);
      if (!file.existsSync()) continue;
      final loader = FontLoader(entry.key);
      loader.addFont(
        Future.value(ByteData.sublistView(file.readAsBytesSync())),
      );
      await loader.load();
    }
  });

  for (final brightness in Brightness.values) {
    testWidgets('$brightness uses the primary color for both progress stages', (
      tester,
    ) async {
      addTearDown(() => tester.binding.setSurfaceSize(null));
      final package = fixturePackage();
      final reader = Completer<CPluginPackage>();
      final installing = Completer<InstalledPluginRecord>();
      final results = <bool>[];
      await showDialogForTest(
        tester,
        reader: (_) => reader.future,
        installer: (_) => installing.future,
        results: results,
        brightness: brightness,
      );
      await tester.pump(const Duration(milliseconds: 250));
      final theme = Theme.of(tester.element(dialog));
      final primary = theme.colorScheme.primary;
      final track = primary.withValues(alpha: 0.16);
      expect(theme.progressIndicatorTheme.color, Colors.blue);
      final circular = tester.widget<CircularProgressIndicator>(
        find.byType(CircularProgressIndicator),
      );
      expect(circular.color, primary);
      expect(circular.backgroundColor, track);
      reader.complete(package);
      await tester.pumpAndSettle();
      await tester.tap(install);
      await tester.pump();
      await tester.pump(const Duration(milliseconds: 100));
      final linear = tester.widget<LinearProgressIndicator>(progress);
      expect(linear.color, primary);
      expect(linear.backgroundColor, track);
      expect(linear.value, isNull);
      expect(tester.widget<FilledButton>(install).onPressed, isNull);
      await savePreview(
        tester,
        brightness == Brightness.light
            ? 'plugin-install-busy-360'
            : 'plugin-install-busy-dark-360',
      );
      installing.complete(installedRecord(package));
      await tester.pumpAndSettle();
      await tester.tap(close);
      await tester.pumpAndSettle();
      expect(results, [true]);
      expect(tester.takeException(), isNull);
    });
  }

  testWidgets(
    'loading preview can close without later installing or setState',
    (tester) async {
      addTearDown(() => tester.binding.setSurfaceSize(null));
      final reader = Completer<CPluginPackage>();
      final results = <bool>[];
      var calls = 0;
      final package = fixturePackage();
      await showDialogForTest(
        tester,
        reader: (_) => reader.future,
        installer: (_) async {
          calls++;
          return installedRecord(package);
        },
        results: results,
      );
      expect(dialog, findsOneWidget);
      expect(find.byType(CircularProgressIndicator), findsOneWidget);
      expect(close.hitTestable(), findsOneWidget);
      await tester.tap(close);
      await tester.pumpAndSettle();
      expect(results, [false]);
      reader.complete(package);
      await tester.pump();
      expect(calls, 0);
      expect(tester.takeException(), isNull);
    },
  );

  testWidgets(
    'install paints progress, blocks duplicate/dismissal and keeps success',
    (tester) async {
      addTearDown(() => tester.binding.setSurfaceSize(null));
      final package = fixturePackage();
      final pending = Completer<InstalledPluginRecord>();
      final results = <bool>[];
      var calls = 0;
      var progressPaintedBeforeWork = false;
      await showDialogForTest(
        tester,
        reader: (_) async => package,
        installer: (bytes) {
          expect(bytes, [7, 8, 9]);
          calls++;
          progressPaintedBeforeWork =
              progress.evaluate().isNotEmpty &&
              tester.getSize(progress).height > 0;
          return pending.future;
        },
        results: results,
      );
      await tester.pumpAndSettle();
      expect(find.text(l10n.pluginVersionLabel('1.0.0')), findsOneWidget);
      await tester.tap(install);
      await tester.tap(install);
      expect(calls, 0, reason: 'Native work starts after the progress frame');
      await tester.pump();
      expect(progress, findsOneWidget);
      expect(find.text(l10n.pluginInstalling), findsOneWidget);
      await tester.pump();
      expect(
        progressPaintedBeforeWork,
        true,
        reason: 'Installer calls: $calls',
      );
      expect(calls, 1);
      expect(tester.widget<FilledButton>(install).onPressed, isNull);
      expect(tester.widget<TextButton>(close).onPressed, isNull);
      await tester.tapAt(const Offset(2, 2));
      await tester.binding.handlePopRoute();
      await tester.pump(const Duration(milliseconds: 100));
      expect(dialog, findsOneWidget);
      expect(results, isEmpty);
      expect(calls, 1);
      await savePreview(tester, 'plugin-install-busy-360');
      pending.complete(installedRecord(fixturePackage(version: '1.1.0')));
      await tester.pumpAndSettle();
      expect(dialog, findsOneWidget);
      expect(progress, findsNothing);
      expect(
        find.text(l10n.pluginInstallSuccess('Installation probe', '1.1.0')),
        findsOneWidget,
      );
      expect(
        find.text(l10n.pluginInstallSuccess('Installation probe', '1.0.0')),
        findsNothing,
      );
      expect(find.byType(SnackBar), findsNothing);
      expect(install, findsNothing);
      expect(results, isEmpty);
      await tester.tap(close);
      await tester.pumpAndSettle();
      expect(results, [true]);
      expect(tester.takeException(), isNull);
    },
  );

  testWidgets('success closed with system back still reports true', (
    tester,
  ) async {
    addTearDown(() => tester.binding.setSurfaceSize(null));
    final package = fixturePackage();
    final results = <bool>[];
    await showDialogForTest(
      tester,
      reader: (_) async => package,
      installer: (_) async => installedRecord(package),
      results: results,
    );
    await tester.pumpAndSettle();
    await tester.tap(install);
    await tester.pumpAndSettle();
    expect(dialog, findsOneWidget);
    expect(
      find.text(l10n.pluginInstallSuccess('Installation probe', '1.0.0')),
      findsOneWidget,
    );
    await tester.binding.handlePopRoute();
    await tester.pumpAndSettle();
    expect(results, [true]);
  });

  testWidgets('failed install stays open and can retry to success', (
    tester,
  ) async {
    addTearDown(() => tester.binding.setSurfaceSize(null));
    final package = fixturePackage();
    final first = Completer<InstalledPluginRecord>();
    final second = Completer<InstalledPluginRecord>();
    var calls = 0;
    final results = <bool>[];
    await showDialogForTest(
      tester,
      reader: (_) async => package,
      installer: (_) => ++calls == 1 ? first.future : second.future,
      results: results,
    );
    await tester.pumpAndSettle();
    await tester.tap(install);
    await tester.pump();
    first.completeError(
      const FileSystemException('Directory not empty', '/plugins/probe'),
    );
    await tester.pumpAndSettle();
    expect(dialog, findsOneWidget);
    expect(find.textContaining('Directory not empty'), findsOneWidget);
    expect(results, isEmpty);
    expect(install.hitTestable(), findsOneWidget);
    expect(close.hitTestable(), findsOneWidget);
    await savePreview(tester, 'plugin-install-error-360');
    await tester.tap(install);
    await tester.pump();
    expect(progress, findsOneWidget);
    expect(find.byKey(const ValueKey('pluginInstallError')), findsNothing);
    second.complete(installedRecord(package));
    await tester.pumpAndSettle();
    expect(calls, 2);
    await tester.tap(close);
    await tester.pumpAndSettle();
    expect(results, [true]);
    expect(tester.takeException(), isNull);
  });

  testWidgets(
    'invalid preview remains visible, never installs, and returns false',
    (tester) async {
      addTearDown(() => tester.binding.setSurfaceSize(null));
      final results = <bool>[];
      var calls = 0;
      await showDialogForTest(
        tester,
        reader: (_) async =>
            throw CPluginValidationException('Missing manifest.json'),
        installer: (_) async {
          calls++;
          return installedRecord(fixturePackage());
        },
        results: results,
      );
      await tester.pumpAndSettle();
      expect(
        find.text(l10n.pluginInvalidFile('Missing manifest.json')),
        findsOneWidget,
      );
      expect(install, findsNothing);
      expect(calls, 0);
      await tester.binding.handlePopRoute();
      await tester.pumpAndSettle();
      expect(results, [false]);
      expect(tester.takeException(), isNull);
    },
  );

  testWidgets(
    'short landscape keeps progress/result and close action accessible',
    (tester) async {
      addTearDown(() => tester.binding.setSurfaceSize(null));
      final package = fixturePackage(
        description: List.filled(50, 'Long description.').join(' '),
      );
      final pending = Completer<InstalledPluginRecord>();
      final results = <bool>[];
      await showDialogForTest(
        tester,
        size: const Size(780, 340),
        textScale: 1.5,
        reader: (_) async => package,
        installer: (_) => pending.future,
        results: results,
      );
      await tester.pumpAndSettle();
      expect(install.hitTestable(), findsOneWidget);
      expect(close.hitTestable(), findsOneWidget);
      await tester.tap(install);
      await tester.pump();
      expect(progress, findsOneWidget);
      pending.completeError(StateError('Select a level library folder'));
      await tester.pumpAndSettle();
      expect(find.text(l10n.pluginNoLibraryForInstall), findsOneWidget);
      expect(close.hitTestable(), findsOneWidget);
      await tester.tap(close);
      await tester.pumpAndSettle();
      expect(results, [false]);
      expect(tester.takeException(), isNull);
    },
  );
}
