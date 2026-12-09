import 'dart:async';
import 'dart:convert';
import 'dart:typed_data';

import 'package:c_editor/l10n/app_localizations.dart';
import 'package:c_editor/screens/export/export_engine.dart';
import 'package:c_editor/screens/export/export_screen.dart';
import 'package:c_editor/widgets/app_message.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';

import 'support/level_test_host.dart';

const _officialGame = InstalledGameApk(
  label: 'Plants vs. Zombies 2',
  packageName: 'com.popcap.pvz2cthd',
  versionName: '4.3.2',
  versionCode: 432,
  isSplit: false,
);

const _splitGame = InstalledGameApk(
  label: 'Plants vs. Zombies 2 · Channel',
  packageName: 'com.popcap.pvz2cthd.channel',
  versionName: '4.3.0',
  versionCode: 430,
  isSplit: true,
);

class _InstalledGameEngine extends ExportEngine {
  _InstalledGameEngine({this.available = true});

  final bool available;
  List<InstalledGameApk> games = const [_officialGame, _splitGame];
  Future<List<InstalledGameApk>> Function()? loadGames;
  Object? selectionError;
  int listCalls = 0;
  int filePicks = 0;
  final selectedPackages = <String>[];
  final levelDirectories = <String>[];

  @override
  bool get canSelectInstalledGameApk => available;

  @override
  Future<List<InstalledGameApk>> listInstalledGameApks() async {
    listCalls++;
    return loadGames == null ? games : await loadGames!();
  }

  @override
  Future<ExportEntry?> selectInstalledGameApk(String packageName) async {
    selectedPackages.add(packageName);
    if (selectionError != null) throw selectionError!;
    return const ExportEntry(
      name: 'Plants vs. Zombies 2_4.3.2.apk',
      path: '/data/app/installed-pvz2/base.apk',
      isDirectory: false,
    );
  }

  @override
  Future<ExportEntry?> pickArchive() async {
    filePicks++;
    return null;
  }

  @override
  Future<bool> hasEligibleArchive(String rootPath) async => false;

  @override
  Future<List<ExportEntry>> listDirectory(
    String path, {
    required bool archiveStep,
  }) async {
    if (!archiveStep) levelDirectories.add(path);
    return const [
      ExportEntry(
        name: 'sample.json',
        path: 'library/sample.json',
        isDirectory: false,
      ),
    ];
  }

  @override
  String parentDirectory(String path) => 'library';

  @override
  Future<void> performExport({
    required String archivePath,
    required Map<String, Uint8List> rtonLevels,
    required void Function(double, ExportPhase) onProgress,
  }) async {}

  @override
  void cancelExport() {}
}

void main() {
  setUpAll(loadLevelTestAssets);

  Future<void> pumpScreen(
    WidgetTester tester,
    _InstalledGameEngine engine, {
    Locale locale = const Locale('en'),
  }) async {
    SharedPreferences.setMockInitialValues({
      'folder_path': 'library',
      'apk_test_disclaimer_v2_skip': true,
    });
    addTearDown(AppMessage.hide);
    await tester.pumpWidget(
      MaterialApp(
        locale: locale,
        localizationsDelegates: AppLocalizations.localizationsDelegates,
        supportedLocales: AppLocalizations.supportedLocales,
        home: ExportScreen(host: createLevelTestHost(), engine: engine),
      ),
    );
    for (var i = 0; i < 12; i++) {
      await tester.pump(const Duration(milliseconds: 100));
    }
  }

  Future<void> openInstalledGames(WidgetTester tester) async {
    await tester.ensureVisible(
      find.byKey(const ValueKey('exportPickInstalledGameButton')),
    );
    await tester.tap(
      find.byKey(const ValueKey('exportPickInstalledGameButton')),
    );
    await tester.pumpAndSettle();
    expect(
      find.byType(CircularProgressIndicator, skipOffstage: false),
      findsNothing,
    );
    expect(
      tester
          .widget<FilledButton>(
            find.byKey(const ValueKey('exportPickApkButton')),
          )
          .onPressed,
      isNull,
    );
    expect(
      tester
          .widget<OutlinedButton>(
            find.byKey(const ValueKey('exportPickInstalledGameButton')),
          )
          .onPressed,
      isNull,
    );
  }

  testWidgets(
    'platforms without installed APK access keep only the file picker',
    (tester) async {
      final engine = _InstalledGameEngine(available: false);
      await pumpScreen(tester, engine);

      expect(
        find.byKey(const ValueKey('exportPickInstalledGameButton')),
        findsNothing,
      );
      await tester.tap(find.byKey(const ValueKey('exportPickApkButton')));
      await tester.pumpAndSettle();

      expect(engine.filePicks, 1);
      expect(engine.listCalls, 0);
      expect(engine.selectedPackages, isEmpty);
    },
  );

  testWidgets(
    'installed channels show identity and split packages cannot be selected',
    (tester) async {
      final engine = _InstalledGameEngine();
      final l10n = levelTestL10n();
      await pumpScreen(tester, engine);
      await openInstalledGames(tester);

      expect(find.text(_officialGame.label), findsOneWidget);
      expect(find.text(_officialGame.packageName), findsOneWidget);
      expect(
        find.text(l10n.exportApkInstalledGameVersion('4.3.2')),
        findsOneWidget,
      );
      expect(find.text(_splitGame.label), findsOneWidget);
      expect(find.text(_splitGame.packageName), findsOneWidget);
      expect(find.text(l10n.exportApkInstalledGameSplit), findsOneWidget);
      expect(find.text(l10n.exportApkInstalledGamesNotice), findsOneWidget);
      final split = find.byKey(
        ValueKey('exportInstalledGame:${_splitGame.packageName}'),
      );
      expect(tester.widget<ListTile>(split).enabled, isFalse);
      await tester.tap(split);
      await tester.pump();
      expect(engine.selectedPackages, isEmpty);
      expect(
        find.byKey(const ValueKey('exportInstalledGamesDialog')),
        findsOneWidget,
      );

      await tester.tap(
        find.byKey(
          ValueKey('exportInstalledGame:${_officialGame.packageName}'),
        ),
      );
      await tester.pumpAndSettle();

      expect(engine.selectedPackages, [_officialGame.packageName]);
      expect(engine.levelDirectories, ['library']);
      expect(engine.filePicks, 0);
      expect(find.text('sample'), findsOneWidget);
      expect(find.text('.json'), findsOneWidget);
      expect(
        find.byKey(const ValueKey('exportInstalledGamesDialog')),
        findsNothing,
      );
      expect(tester.takeException(), isNull);
    },
  );

  testWidgets('installed games show their icons with a safe Android fallback', (
    tester,
  ) async {
    final png = base64Decode(
      'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR4nGNQmhn6HwAEAQIQFBfgAAAAAABJRU5ErkJggg==',
    );
    InstalledGameApk game(String suffix, Uint8List? icon) => InstalledGameApk(
      label: suffix,
      packageName: '${_officialGame.packageName}.$suffix',
      versionName: _officialGame.versionName,
      versionCode: _officialGame.versionCode,
      isSplit: false,
      iconPng: icon,
    );
    final valid = game('valid', png);
    final missing = game('missing', null);
    final invalid = game(
      'invalid',
      Uint8List.fromList([137, 80, 78, 71, 13, 10, 26, 10]),
    );
    final engine = _InstalledGameEngine()..games = [valid, missing, invalid];
    await pumpScreen(tester, engine);
    await openInstalledGames(tester);
    Finder row(InstalledGameApk game) =>
        find.byKey(ValueKey('exportInstalledGame:${game.packageName}'));
    Future<void> decodeIcon(InstalledGameApk game) async {
      final finder = find.descendant(
        of: row(game),
        matching: find.byType(Image),
      );
      if (finder.evaluate().isEmpty) return;
      final image = tester.widget<Image>(finder);
      await tester.runAsync(() async {
        final stream = image.image.resolve(ImageConfiguration.empty);
        final done = Completer<void>();
        final listener = ImageStreamListener(
          (_, _) {
            if (!done.isCompleted) done.complete();
          },
          onError: (Object _, StackTrace? _) {
            if (!done.isCompleted) done.complete();
          },
        );
        stream.addListener(listener);
        try {
          await done.future.timeout(const Duration(seconds: 5));
        } finally {
          stream.removeListener(listener);
        }
      });
      await tester.pumpAndSettle();
    }

    await decodeIcon(valid);
    await decodeIcon(invalid);
    expect(
      find.descendant(of: row(valid), matching: find.byType(Image)),
      findsOneWidget,
    );
    expect(
      find.descendant(of: row(valid), matching: find.byIcon(Icons.android)),
      findsNothing,
    );
    expect(
      find.descendant(of: row(missing), matching: find.byIcon(Icons.android)),
      findsOneWidget,
    );
    expect(
      find.descendant(of: row(invalid), matching: find.byIcon(Icons.android)),
      findsOneWidget,
    );
    expect(tester.takeException(), isNull);
  });

  testWidgets(
    'failed and empty lists can be refreshed and cancelled without selecting',
    (tester) async {
      final engine = _InstalledGameEngine();
      final l10n = levelTestL10n();
      engine.loadGames = () async {
        if (engine.listCalls == 1) {
          throw const ApkExportException('installedAppsUnavailable');
        }
        return engine.listCalls == 2 ? [] : [_officialGame];
      };
      await pumpScreen(tester, engine);
      await openInstalledGames(tester);
      expect(
        find.text(l10n.exportApkInstalledGamesUnavailable),
        findsOneWidget,
      );

      await tester.tap(
        find.byKey(const ValueKey('exportInstalledGamesRefreshButton')),
      );
      await tester.pumpAndSettle();
      expect(find.text(l10n.exportApkInstalledGamesEmpty), findsOneWidget);

      await tester.tap(
        find.byKey(const ValueKey('exportInstalledGamesRefreshButton')),
      );
      await tester.pumpAndSettle();
      expect(find.text(_officialGame.packageName), findsOneWidget);
      await tester.tap(
        find.byKey(const ValueKey('exportInstalledGamesCancelButton')),
      );
      await tester.pumpAndSettle();

      expect(engine.listCalls, 3);
      expect(engine.selectedPackages, isEmpty);
      expect(engine.levelDirectories, isEmpty);
      expect(find.byKey(const ValueKey('exportPickApkButton')), findsOneWidget);
      expect(
        tester
            .widget<OutlinedButton>(
              find.byKey(const ValueKey('exportPickInstalledGameButton')),
            )
            .onPressed,
        isNotNull,
      );
    },
  );

  testWidgets('a loading list can be cancelled before its response arrives', (
    tester,
  ) async {
    final engine = _InstalledGameEngine();
    final pending = Completer<List<InstalledGameApk>>();
    engine.loadGames = () => pending.future;
    final l10n = levelTestL10n();
    await pumpScreen(tester, engine);
    await tester.tap(
      find.byKey(const ValueKey('exportPickInstalledGameButton')),
    );
    await tester.pump(const Duration(milliseconds: 300));
    expect(find.text(l10n.exportApkInstalledGamesLoading), findsOneWidget);
    expect(
      find.byType(CircularProgressIndicator, skipOffstage: false),
      findsOneWidget,
    );

    await tester.tap(
      find.byKey(const ValueKey('exportInstalledGamesCancelButton')),
    );
    await tester.pumpAndSettle();
    pending.complete([_officialGame]);
    await tester.pumpAndSettle();

    expect(engine.selectedPackages, isEmpty);
    expect(
      find.byKey(const ValueKey('exportInstalledGamesDialog')),
      findsNothing,
    );
    expect(tester.takeException(), isNull);
  });

  for (final code in [
    'installedAppUnavailable',
    'installedAppUnreadable',
    'installedAppSplit',
  ]) {
    testWidgets('$code after selection keeps the source picker available', (
      tester,
    ) async {
      final engine = _InstalledGameEngine()
        ..selectionError = ApkExportException(code);
      final l10n = levelTestL10n();
      await pumpScreen(tester, engine);
      await openInstalledGames(tester);
      await tester.tap(
        find.byKey(
          ValueKey('exportInstalledGame:${_officialGame.packageName}'),
        ),
      );
      await tester.pumpAndSettle();

      final expected = switch (code) {
        'installedAppUnavailable' => l10n.exportApkInstalledGameUnavailable,
        'installedAppUnreadable' => l10n.exportApkInstalledGameUnreadable,
        _ => l10n.exportApkInstalledGameSplit,
      };
      expect(
        find.byKey(const ValueKey('exportApkErrorDialog')),
        findsOneWidget,
      );
      expect(find.text(expected), findsOneWidget);
      expect(
        find.byType(CircularProgressIndicator, skipOffstage: false),
        findsNothing,
      );
      expect(engine.levelDirectories, isEmpty);
      expect(find.byKey(const ValueKey('exportPickApkButton')), findsOneWidget);
      expect(
        tester
            .widget<OutlinedButton>(
              find.byKey(const ValueKey('exportPickInstalledGameButton')),
            )
            .onPressed,
        isNotNull,
      );
      expect(tester.takeException(), isNull);
      await tester.tap(
        find.text(lookupAppLocalizations(const Locale('en')).close),
      );
      await tester.pumpAndSettle();
      expect(find.byKey(const ValueKey('exportApkErrorDialog')), findsNothing);
    });
  }

  testWidgets(
    'installed-game identity and split explanation fit a narrow Chinese screen',
    (tester) async {
      await tester.binding.setSurfaceSize(const Size(360, 640));
      addTearDown(() => tester.binding.setSurfaceSize(null));
      final engine = _InstalledGameEngine();
      await pumpScreen(tester, engine, locale: const Locale('zh'));
      await openInstalledGames(tester);

      expect(find.text(_officialGame.packageName), findsOneWidget);
      expect(
        find.byKey(const ValueKey('exportInstalledGamesCancelButton')),
        findsOneWidget,
      );
      expect(tester.takeException(), isNull);
    },
  );
}
