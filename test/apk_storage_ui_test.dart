import 'dart:convert';
import 'dart:typed_data';

import 'package:c_editor/l10n/app_localizations.dart';
import 'package:c_editor/screens/export/apk_storage_summary.dart';
import 'package:c_editor/screens/export/export_engine.dart';
import 'package:c_editor/screens/export/export_screen.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';

import 'support/level_test_host.dart';

class _StorageEngine extends ExportEngine {
  _StorageEngine({this.failure, this.requirement});
  final Object? failure;
  ApkStorageRequirement? requirement;
  int estimates = 0;
  @override
  Future<ExportEntry?> pickArchive() async {
    if (failure != null) throw failure!;
    return null;
  }

  @override
  Future<void> saveResult() async {
    if (failure != null) throw failure!;
  }

  @override
  Future<void> backupSigningIdentity() async {
    if (failure != null) throw failure!;
  }

  @override
  Future<ApkStorageRequirement?> estimateStorage({
    required String archivePath,
    required List<String> levelPaths,
  }) async {
    estimates++;
    return requirement;
  }

  @override
  Future<bool> hasEligibleArchive(String rootPath) async => false;
  @override
  Future<List<ExportEntry>> listDirectory(
    String path, {
    required bool archiveStep,
  }) async => [];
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
    _StorageEngine engine, {
    ExportStep? initialStep,
  }) async {
    await tester.pumpWidget(const SizedBox());
    await tester.pump();
    SharedPreferences.setMockInitialValues({
      'folder_path': 'library',
      'apk_test_disclaimer_v2_skip': true,
    });
    await tester.pumpWidget(
      MaterialApp(
        locale: const Locale('en'),
        localizationsDelegates: AppLocalizations.localizationsDelegates,
        supportedLocales: AppLocalizations.supportedLocales,
        home: ExportScreen(
          host: createLevelTestHost(),
          engine: engine,
          initialStepForTesting: initialStep,
        ),
      ),
    );
    for (var i = 0; i < 12; i++) {
      await tester.pump(const Duration(milliseconds: 100));
    }
  }

  Future<void> pumpStorageSummary(
    WidgetTester tester, {
    required double width,
    required VoidCallback onRefresh,
    double textScale = 1,
    String language = 'en',
    String location = 'Output',
    String? refreshLabel,
    int? availableBytes = 3 * 1000 * 1000 * 1000,
  }) async {
    await tester.binding.setSurfaceSize(const Size(1200, 1800));
    addTearDown(() => tester.binding.setSurfaceSize(null));
    var host = createLevelTestHost();
    if (refreshLabel != null) {
      final messages =
          jsonDecode(await host.assets.readString('l10n/$language.arb'))
              as Map<String, dynamic>;
      messages['exportApkStorageRecheck'] = refreshLabel;
      host = createLevelTestHost(
        arbOverrides: {'l10n/$language.arb': jsonEncode(messages)},
      );
    }
    await tester.pumpWidget(
      MaterialApp(
        locale: Locale(language),
        localizationsDelegates: AppLocalizations.localizationsDelegates,
        supportedLocales: AppLocalizations.supportedLocales,
        builder: (context, child) => MediaQuery(
          data: MediaQuery.of(
            context,
          ).copyWith(textScaler: TextScaler.linear(textScale)),
          child: child!,
        ),
        home: Scaffold(
          body: SingleChildScrollView(
            child: Align(
              alignment: Alignment.topLeft,
              child: SizedBox(
                width: width,
                child: ApkStorageSummary(
                  host: host,
                  space: ApkStorageRequirement(
                    location: location,
                    requiredBytes: 2 * 1000 * 1000 * 1000,
                    availableBytes: availableBytes,
                  ),
                  onRefresh: onRefresh,
                ),
              ),
            ),
          ),
        ),
      ),
    );
    await tester.pumpAndSettle();
  }

  void expectStorageContentInsideCard(WidgetTester tester) {
    final card = tester.getRect(
      find.byKey(const ValueKey('exportApkStorageSummary')),
    );
    for (final finder in [
      find.byType(SelectableText),
      find.byType(TextButton),
    ]) {
      final bounds = tester.getRect(finder);
      expect(bounds.left, greaterThanOrEqualTo(card.left));
      expect(bounds.right, lessThanOrEqualTo(card.right));
      expect(bounds.top, greaterThanOrEqualTo(card.top));
      expect(bounds.bottom, lessThanOrEqualTo(card.bottom));
    }
    expect(tester.takeException(), isNull);
  }

  test('storage units use decimal boundaries and conservative rounding', () {
    final text = levelTestL10n();
    for (final (bytes, expected) in [
      (-1, '0 B'),
      (0, '0 B'),
      (999, '999 B'),
      (1000, '1 KB'),
      (999999, '999.99 KB'),
      (1000000, '1 MB'),
      (999999999, '999.99 MB'),
      (1000000000, '1 GB'),
    ]) {
      expect(formatApkStorageBytes(text, bytes), expected);
    }
    for (final (bytes, required, available) in [
      (1099999, '1.1 MB', '1.09 MB'),
      (1100000, '1.1 MB', '1.1 MB'),
      (1100001, '1.11 MB', '1.1 MB'),
      (1000000001, '1.01 GB', '1 GB'),
    ]) {
      expect(formatApkStorageBytes(text, bytes, requirement: true), required);
      expect(formatApkStorageBytes(text, bytes), available);
    }
  });

  for (final (language, required, available) in [
    ('en', '1.24 MB', '1.23 MB'),
    ('zh', '1.24 MB', '1.23 MB'),
    ('ru', '1,24 MB', '1,23 MB'),
  ]) {
    test('$language storage figures retain locale decimal formatting', () {
      final text = levelTestL10n(language);
      expect(formatApkStorageBytes(text, 1234567, requirement: true), required);
      expect(formatApkStorageBytes(text, 1234567), available);
    });
  }

  testWidgets('refresh shares the figures row when its contents fit', (
    tester,
  ) async {
    var refreshes = 0;
    await pumpStorageSummary(tester, width: 1000, onRefresh: () => refreshes++);
    final figures = tester.getRect(find.byType(SelectableText));
    final refresh = tester.getRect(find.byType(TextButton));
    expect(refresh.left, greaterThan(figures.right));
    expect(refresh.top, lessThan(figures.bottom));
    expect(
      find.textContaining('Estimated additional space required: 2 GB'),
      findsOneWidget,
    );
    expect(find.textContaining('Currently available: 3 GB'), findsOneWidget);
    expectStorageContentInsideCard(tester);
    await tester.tap(find.byType(TextButton));
    expect(refreshes, 1);
  });

  testWidgets('text length changes refresh placement at the same card width', (
    tester,
  ) async {
    await pumpStorageSummary(tester, width: 1000, onRefresh: () {});
    var figures = tester.getRect(find.byType(SelectableText));
    var refresh = tester.getRect(find.byType(TextButton));
    final framingWidth =
        tester
            .getSize(find.byKey(const ValueKey('exportApkStorageSummary')))
            .width -
        tester.getSize(find.byType(OverflowBar)).width;
    // Measure the actual text, action and card framing instead of assuming a
    // particular font will fit at a fixed screen width. Include room for a gap.
    final width = framingWidth + figures.width + refresh.width + 32;
    await pumpStorageSummary(tester, width: width, onRefresh: () {});
    figures = tester.getRect(find.byType(SelectableText));
    refresh = tester.getRect(find.byType(TextButton));
    expect(refresh.left, greaterThan(figures.right));
    expectStorageContentInsideCard(tester);

    const longLabel =
        'Check the available storage space at this output location again';
    var refreshes = 0;
    await pumpStorageSummary(
      tester,
      width: width,
      refreshLabel: longLabel,
      onRefresh: () => refreshes++,
    );
    figures = tester.getRect(find.byType(SelectableText));
    refresh = tester.getRect(find.byType(TextButton));
    expect(refresh.top, greaterThanOrEqualTo(figures.bottom));
    expectStorageContentInsideCard(tester);
    await tester.tap(find.text(longLabel));
    expect(refreshes, 1);

    final longPath = '/output/${'long_level_folder_' * 16}/test.apk';
    await pumpStorageSummary(
      tester,
      width: width,
      location: longPath,
      onRefresh: () {},
    );
    figures = tester.getRect(find.byType(SelectableText));
    refresh = tester.getRect(find.byType(TextButton));
    expect(refresh.top, greaterThanOrEqualTo(figures.bottom));
    expect(find.textContaining(longPath), findsOneWidget);
    expectStorageContentInsideCard(tester);
  });

  for (final language in ['en', 'zh', 'ru']) {
    testWidgets(
      '$language narrow large text keeps unknown and low space readable',
      (tester) async {
        final text = levelTestL10n(language);
        for (final available in [null, 0]) {
          var refreshes = 0;
          await pumpStorageSummary(
            tester,
            width: 300,
            language: language,
            textScale: 2,
            availableBytes: available,
            onRefresh: () => refreshes++,
          );
          final figures = tester.getRect(find.byType(SelectableText));
          final refresh = tester.getRect(find.byType(TextButton));
          expect(refresh.top, greaterThanOrEqualTo(figures.bottom));
          expect(
            find.textContaining(
              available == null ? text.exportApkStorageUnknown : '0 B',
            ),
            findsOneWidget,
          );
          final title = tester.widget<Text>(
            find.text(text.exportApkStorageEstimateTitle),
          );
          if (available == 0) {
            expect(
              title.style?.color,
              Theme.of(
                tester.element(find.byType(ApkStorageSummary)),
              ).colorScheme.error,
            );
          }
          expectStorageContentInsideCard(tester);
          await tester.tap(find.byType(TextButton));
          expect(refreshes, 1);
        }
      },
    );
  }

  testWidgets(
    'space failure keeps location and required/available figures visible',
    (tester) async {
      final engine = _StorageEngine(
        failure: const ApkStorageException(
          location: r'D:\Level output',
          requiredBytes: 2 * 1024 * 1024 * 1024,
          availableBytes: 512 * 1024 * 1024,
        ),
      );
      await pumpScreen(tester, engine);
      await tester.tap(find.byKey(const ValueKey('exportPickApkButton')));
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
        isNotNull,
      );
      expect(
        find.byKey(const ValueKey('exportApkStorageErrorDialog')),
        findsOneWidget,
      );
      expect(find.textContaining(r'D:\Level output'), findsOneWidget);
      expect(
        find.textContaining('Additional space required: 2.15 GB'),
        findsOneWidget,
      );
      expect(
        find.textContaining('Currently available: 536.87 MB'),
        findsOneWidget,
      );
      await tester.pump(const Duration(seconds: 10));
      expect(find.byType(AlertDialog), findsOneWidget);
      expect(tester.takeException(), isNull);
    },
  );

  testWidgets(
    'unknown capacity stays unknown and access failures use a separate title',
    (tester) async {
      final l10n = levelTestL10n();
      final appL10n = lookupAppLocalizations(const Locale('en'));
      await pumpScreen(
        tester,
        _StorageEngine(
          failure: const ApkStorageException(
            location: 'browser-opfs',
            requiredBytes: 3 * 1024 * 1024 * 1024,
            availableBytes: null,
          ),
        ),
      );
      await tester.tap(find.byKey(const ValueKey('exportPickApkButton')));
      await tester.pumpAndSettle();
      expect(find.textContaining(l10n.exportApkStorageUnknown), findsOneWidget);
      expect(find.textContaining(l10n.exportApkStorageBrowser), findsOneWidget);
      expect(find.textContaining('Currently available: 0'), findsNothing);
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
        isNotNull,
      );
      await tester.tap(find.text(appL10n.close));
      await tester.pumpAndSettle();
      await pumpScreen(
        tester,
        _StorageEngine(
          failure: const ApkStorageAccessException(
            location: r'D:\Read-only output',
            operation: 'write',
            osErrorCode: 5,
            reason: 'Access is denied.',
          ),
        ),
      );
      await tester.tap(find.byKey(const ValueKey('exportPickApkButton')));
      await tester.pumpAndSettle();
      expect(find.text(l10n.exportApkStorageAccessTitle), findsOneWidget);
      expect(find.text(l10n.exportApkStorageTitle), findsNothing);
      expect(find.textContaining(r'D:\Read-only output'), findsOneWidget);
      expect(find.textContaining('Access is denied.'), findsOneWidget);
      expect(find.textContaining('OS 5'), findsOneWidget);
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
        isNotNull,
      );
      expect(tester.takeException(), isNull);
    },
  );

  testWidgets('final check displays output storage estimate before building', (
    tester,
  ) async {
    await tester.binding.setSurfaceSize(const Size(1000, 1000));
    addTearDown(() => tester.binding.setSurfaceSize(null));
    final engine = _StorageEngine(
      requirement: const ApkStorageRequirement(
        location: r'D:\APK output',
        requiredBytes: 2 * 1024 * 1024 * 1024 + 64 * 1024 * 1024,
        availableBytes: 5 * 1024 * 1024 * 1024,
      ),
    );
    await pumpScreen(tester, engine, initialStep: ExportStep.finalCheck);
    expect(find.byType(ApkStorageSummary), findsOneWidget);
    expect(
      find.textContaining('Estimated additional space required: 2.22 GB'),
      findsOneWidget,
    );
    expect(find.textContaining('Currently available: 5.36 GB'), findsOneWidget);
    expect(find.textContaining(r'D:\APK output'), findsOneWidget);
    engine.requirement = const ApkStorageRequirement(
      location: r'D:\APK output',
      requiredBytes: 2 * 1024 * 1024 * 1024 + 64 * 1024 * 1024,
      availableBytes: 6 * 1024 * 1024 * 1024,
    );
    await tester.tap(find.text(levelTestL10n().exportApkStorageRecheck));
    await tester.pumpAndSettle();
    expect(engine.estimates, 2);
    expect(find.textContaining('Currently available: 6.44 GB'), findsOneWidget);
    expect(tester.takeException(), isNull);
  });

  testWidgets(
    'failed signing backup clears busy and leaves the actions available',
    (tester) async {
      final text = levelTestL10n();
      final appL10n = lookupAppLocalizations(const Locale('en'));
      await tester.binding.setSurfaceSize(const Size(1000, 1000));
      addTearDown(() => tester.binding.setSurfaceSize(null));
      await pumpScreen(
        tester,
        _StorageEngine(
          failure: const ApkStorageException(
            location: r'D:\Output',
            requiredBytes: 1000,
            availableBytes: 0,
          ),
        ),
        initialStep: ExportStep.success,
      );
      await tester.tap(find.byKey(const ValueKey('exportBackupSigningButton')));
      await tester.pumpAndSettle();
      await tester.tap(
        find.widgetWithText(FilledButton, text.exportApkBackupSigning),
      );
      await tester.pumpAndSettle();
      expect(
        find.byKey(const ValueKey('exportApkStorageErrorDialog')),
        findsOneWidget,
      );
      expect(
        tester
            .widget<OutlinedButton>(
              find.byKey(const ValueKey('exportBackupSigningButton')),
            )
            .onPressed,
        isNotNull,
      );
      expect(
        find.byType(CircularProgressIndicator, skipOffstage: false),
        findsNothing,
      );
      await tester.tap(
        find.descendant(
          of: find.byKey(const ValueKey('exportApkStorageErrorDialog')),
          matching: find.text(appL10n.close),
        ),
      );
      await tester.pumpAndSettle();
      final exitButton = find
          .ancestor(
            of: find.text(text.exportExitScreen),
            matching: find.byWidgetPredicate(
              (widget) => widget is ButtonStyleButton,
            ),
          )
          .first;
      expect(tester.widget<ButtonStyleButton>(exitButton).onPressed, isNotNull);
      expect(
        tester
            .widget<OutlinedButton>(
              find.byKey(const ValueKey('exportBackupSigningButton')),
            )
            .onPressed,
        isNotNull,
      );
      expect(tester.takeException(), isNull);
    },
  );
}
