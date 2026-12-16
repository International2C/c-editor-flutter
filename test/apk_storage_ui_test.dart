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
    double textScale = 1,
    String language = 'en',
    String location = 'Output',
    int? availableBytes = 3 * 1000 * 1000 * 1000,
    int? browserRemainingQuotaBytes,
    bool? likelyStaticQuota,
  }) async {
    await tester.binding.setSurfaceSize(const Size(1200, 1800));
    addTearDown(() => tester.binding.setSurfaceSize(null));
    final host = createLevelTestHost();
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
                    browserRemainingQuotaBytes: browserRemainingQuotaBytes,
                    likelyStaticQuota: likelyStaticQuota,
                  ),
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
    final summary = find.byKey(const ValueKey('exportApkStorageSummary'));
    final card = tester.getRect(summary);
    for (final finder in [
      find.descendant(of: summary, matching: find.byType(Text)),
      find.descendant(of: summary, matching: find.byType(SelectableText)),
    ]) {
      final bounds = tester.getRect(finder);
      expect(bounds.left, greaterThanOrEqualTo(card.left));
      expect(bounds.right, lessThanOrEqualTo(card.right));
      expect(bounds.top, greaterThanOrEqualTo(card.top));
      expect(bounds.bottom, lessThanOrEqualTo(card.bottom));
    }
    expect(
      find.descendant(of: summary, matching: find.byType(TextButton)),
      findsNothing,
    );
    expect(
      find.descendant(of: summary, matching: find.byIcon(Icons.refresh)),
      findsNothing,
    );
    expect(tester.takeException(), isNull);
  }

  test('storage units use decimal boundaries and conservative rounding', () {
    final text = levelTestL10n();
    expect(formatApkStorageBytes(text, 10737418240, quota: true), '10.74 GB');
    expect(formatApkStorageBytes(text, 10737418240), '10.73 GB');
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

  testWidgets(
    'summary displays the output location and decimal space figures',
    (tester) async {
      await pumpStorageSummary(tester, width: 1000);
      expect(
        find.textContaining('Estimated additional space required: 2 GB'),
        findsOneWidget,
      );
      expect(find.textContaining('Currently available: 3 GB'), findsOneWidget);
      expect(find.textContaining('Output'), findsOneWidget);
      expectStorageContentInsideCard(tester);
    },
  );

  testWidgets('long output paths wrap within wide and narrow storage cards', (
    tester,
  ) async {
    final longPath = '/output/${'long_level_folder_' * 16}/test.apk';
    for (final width in [1000.0, 320.0]) {
      await pumpStorageSummary(
        tester,
        width: width,
        textScale: width == 320 ? 2 : 1,
        location: longPath,
      );
      expect(find.textContaining(longPath), findsOneWidget);
      expectStorageContentInsideCard(tester);
    }
  });

  testWidgets('browser quota is distinct from unknown physical free space', (
    tester,
  ) async {
    for (final language in ['en', 'zh', 'ru']) {
      final text = levelTestL10n(language);
      await pumpStorageSummary(
        tester,
        width: 320,
        textScale: 2,
        language: language,
        location: 'browser-opfs',
        availableBytes: null,
        browserRemainingQuotaBytes: 10 * 1024 * 1024 * 1024,
        likelyStaticQuota: true,
      );
      expect(
        find.textContaining(text.exportApkStorageBrowserRemaining),
        findsOneWidget,
      );
      expect(
        find.textContaining(
          '${text.exportApkStorageActualAvailable}: ${text.exportApkFailureUnavailable}',
        ),
        findsOneWidget,
      );
      expect(
        find.textContaining(text.exportApkStorageStaticQuotaNotice),
        findsOneWidget,
      );
      expect(
        find.textContaining(text.exportApkFailureCurrentAvailable),
        findsNothing,
      );
      expectStorageContentInsideCard(tester);
    }
    await pumpStorageSummary(
      tester,
      width: 600,
      location: 'browser-local-file',
      availableBytes: null,
    );
    expect(
      find.textContaining(levelTestL10n().exportApkStorageBrowserRemaining),
      findsNothing,
    );
    expect(
      find.textContaining(levelTestL10n().exportApkStorageLocal),
      findsOneWidget,
    );
  });

  for (final language in ['en', 'zh', 'ru']) {
    testWidgets(
      '$language narrow large text keeps unknown and low space readable',
      (tester) async {
        final text = levelTestL10n(language);
        for (final available in [null, 0]) {
          await pumpStorageSummary(
            tester,
            width: 320,
            language: language,
            textScale: 2,
            availableBytes: available,
          );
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
        find.byKey(const ValueKey('exportApkErrorDialog')),
        findsOneWidget,
      );
      expect(find.textContaining(r'D:\Level output'), findsOneWidget);
      expect(find.text('2.15 GB'), findsOneWidget);
      expect(find.text('536.87 MB'), findsOneWidget);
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
      expect(find.text(l10n.exportApkFailureUnavailable), findsOneWidget);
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
      await tester.tap(find.byKey(const ValueKey('exportApkTechnicalDetails')));
      await tester.pumpAndSettle();
      expect(find.textContaining('Access is denied.'), findsOneWidget);
      expect(find.textContaining('Operation: write'), findsOneWidget);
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

  testWidgets('unsupported APK failures retain their technical reason', (
    tester,
  ) async {
    const reason = 'Application wrapper has unsupported initialization';
    await pumpScreen(
      tester,
      _StorageEngine(
        failure: const ApkExportException(
          'unsupportedApk',
          reason,
          ApkFailureDiagnostics(
            stage: 'inspectingApk',
            operation: 'application',
          ),
        ),
      ),
    );
    await tester.tap(find.byKey(const ValueKey('exportPickApkButton')));
    await tester.pumpAndSettle();
    final text = levelTestL10n();
    expect(find.text(text.exportApkActionFailureTitle), findsOneWidget);
    expect(find.text(text.exportApkFailureTitle), findsNothing);
    expect(find.text(text.exportApkErrorUnsupported), findsOneWidget);
    await tester.tap(find.byKey(const ValueKey('exportApkTechnicalDetails')));
    await tester.pumpAndSettle();
    expect(find.textContaining(reason), findsOneWidget);
    expect(find.textContaining('Stage: inspectingApk'), findsOneWidget);
    expect(tester.takeException(), isNull);
  });

  testWidgets('final check estimates storage once without a refresh action', (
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
    expect(find.byIcon(Icons.refresh), findsNothing);
    expect(find.byType(TextButton), findsNothing);
    expect(engine.estimates, 1);
    await tester.binding.setSurfaceSize(const Size(900, 1100));
    await tester.pumpAndSettle();
    expect(find.textContaining('Currently available: 5.36 GB'), findsOneWidget);
    expect(engine.estimates, 1);
    expect(tester.takeException(), isNull);
  });

  testWidgets('unavailable final-check storage has no retry action', (
    tester,
  ) async {
    await tester.binding.setSurfaceSize(const Size(1000, 1000));
    addTearDown(() => tester.binding.setSurfaceSize(null));
    final engine = _StorageEngine();
    await pumpScreen(tester, engine, initialStep: ExportStep.finalCheck);
    expect(
      find.byKey(const ValueKey('exportApkStorageUnknown')),
      findsOneWidget,
    );
    expect(
      find.text(levelTestL10n().exportApkStorageEstimateUnavailable),
      findsOneWidget,
    );
    expect(find.byType(ApkStorageSummary), findsNothing);
    expect(find.byIcon(Icons.refresh), findsNothing);
    expect(find.byType(TextButton), findsNothing);
    expect(engine.estimates, 1);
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
        find.byKey(const ValueKey('exportApkErrorDialog')),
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
          of: find.byKey(const ValueKey('exportApkErrorDialog')),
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
