import 'package:c_editor/l10n/app_localizations.dart';
import 'package:c_editor/screens/export/apk_export_error_dialog.dart';
import 'package:c_editor/screens/export/export_engine.dart';
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';

import 'support/level_test_host.dart';

void main() {
  setUpAll(loadLevelTestAssets);

  const diagnostics = ApkFailureDiagnostics(
    stage: 'writingApk',
    operation: 'write',
    errorType: 'QuotaExceededError',
    message: 'The requested file could not be written.',
    location: 'browser-opfs',
    bytesWritten: 123456789,
    requiredBytes: 2190000000,
    previousBrowserRemainingQuotaBytes: 10730000000,
    browserRemainingQuotaBytes: 10730000000,
    browser: 'Test Browser',
    platform: 'Test Platform',
    persistentStorage: false,
    likelyStaticQuota: true,
    writeOffset: 123456789,
    writeChunkSize: 1048576,
    requestedEndOffset: 124505365,
    currentOutputFileSize: 123456789,
    storageQuotaBeforeCleanupBytes: 20000000000,
    storageUsageBeforeCleanupBytes: 9393456789,
    storageQuotaAfterCleanupBytes: 20000000000,
    storageUsageAfterCleanupBytes: 9270000000,
    storageQuotaBytes: 20000000000,
    storageUsageBytes: 9270000000,
    storageSample: 'after_cleanup',
  );

  Future<void> pumpDialog(
    WidgetTester tester, {
    ApkFailureDiagnostics detail = diagnostics,
    String language = 'en',
    double scale = 1,
  }) async {
    final text = levelTestL10n(language);
    final host = createLevelTestHost();
    await tester.pumpWidget(
      MaterialApp(
        locale: Locale(language),
        localizationsDelegates: AppLocalizations.localizationsDelegates,
        supportedLocales: AppLocalizations.supportedLocales,
        builder: (context, child) => MediaQuery(
          data: MediaQuery.of(
            context,
          ).copyWith(textScaler: TextScaler.linear(scale)),
          child: child!,
        ),
        home: Builder(
          builder: (context) => Scaffold(
            body: TextButton(
              onPressed: () => showDialog<void>(
                context: context,
                builder: (_) => ApkExportErrorDialog(
                  host: host,
                  title: text.exportApkFailureTitle,
                  message: text.exportApkStorageFailureBody,
                  diagnostics: detail,
                  filesPreserved: true,
                ),
              ),
              child: const Text('Open'),
            ),
          ),
        ),
      ),
    );
    await tester.tap(find.text('Open'));
    await tester.pumpAndSettle();
  }

  testWidgets('keeps last capacity distinct from unknown current capacity', (
    tester,
  ) async {
    await pumpDialog(tester);
    final text = levelTestL10n();
    expect(
      find.text(text.exportApkStoragePreviousBrowserRemaining),
      findsOneWidget,
    );
    expect(find.text(text.exportApkStorageBrowserRemaining), findsOneWidget);
    expect(find.text('10.73 GB'), findsNWidgets(2));
    expect(find.text('2.19 GB'), findsOneWidget);
    expect(find.text(text.exportApkFailureUnavailable), findsOneWidget);
    expect(find.text(text.exportApkStorageFailureBody), findsOneWidget);
    expect(find.text(text.exportApkStorageTitle), findsNothing);
    expect(find.text(text.exportApkFilesPreserved), findsOneWidget);
    expect(find.byKey(const ValueKey('exportApkDiagnosticText')), findsNothing);
    await tester.ensureVisible(
      find.byKey(const ValueKey('exportApkTechnicalDetails')),
    );
    await tester.tap(find.byKey(const ValueKey('exportApkTechnicalDetails')));
    await tester.pumpAndSettle();
    expect(find.textContaining('Stage: writingApk'), findsOneWidget);
    expect(find.textContaining('Bytes written: 123456789'), findsOneWidget);
    expect(find.textContaining('Storage quota: 20000000000'), findsOneWidget);
    expect(find.textContaining('Storage usage: 9270000000'), findsOneWidget);
    expect(
      find.textContaining('Current available bytes: unknown'),
      findsOneWidget,
    );
    expect(tester.takeException(), isNull);
  });

  testWidgets('copies allowlisted detail while the panel is collapsed', (
    tester,
  ) async {
    String? copied;
    tester.binding.defaultBinaryMessenger.setMockMethodCallHandler(
      SystemChannels.platform,
      (call) async {
        if (call.method == 'Clipboard.setData') {
          copied = (call.arguments as Map)['text'] as String;
        }
        return null;
      },
    );
    addTearDown(
      () => tester.binding.defaultBinaryMessenger.setMockMethodCallHandler(
        SystemChannels.platform,
        null,
      ),
    );
    await pumpDialog(tester);
    await tester.tap(find.byKey(const ValueKey('exportApkCopyDiagnostics')));
    await tester.pumpAndSettle();
    expect(copied, contains('Stage: writingApk'));
    expect(copied, contains('Previous browser remaining quota: 10730000000'));
    expect(copied, contains('Current available bytes: unknown'));
    expect(copied, contains('Storage sample: after_cleanup'));
    for (final detail in [
      'Browser: Test Browser',
      'Platform: Test Platform',
      'Persistent storage: false',
      'Likely static quota: true',
      'Write offset: 123456789',
      'Write chunk size: 1048576',
      'Requested end offset: 124505365',
      'Current output file size: 123456789',
      'Storage quota before cleanup: 20000000000',
      'Storage usage before cleanup: 9393456789',
      'Storage quota after cleanup: 20000000000',
      'Storage usage after cleanup: 9270000000',
    ]) {
      expect(copied, contains(detail));
    }
    expect(
      find.text(levelTestL10n().exportApkDiagnosticsCopied),
      findsOneWidget,
    );
  });

  testWidgets(
    'does not expose signing material in a direct diagnostics object',
    (tester) async {
      await pumpDialog(
        tester,
        detail: const ApkFailureDiagnostics(
          stage: 'preparingSigning',
          errorType: 'FormatException',
          message: '{"privateKey":"secret-test-value"}',
        ),
      );
      await tester.ensureVisible(
        find.byKey(const ValueKey('exportApkTechnicalDetails')),
      );
      await tester.tap(find.byKey(const ValueKey('exportApkTechnicalDetails')));
      await tester.pumpAndSettle();
      expect(find.textContaining('secret-test-value'), findsNothing);
      expect(find.textContaining('[redacted sensitive data]'), findsOneWidget);
      expect(tester.takeException(), isNull);
    },
  );

  for (final language in ['en', 'zh', 'ru']) {
    testWidgets('$language dialog fits a narrow screen with large text', (
      tester,
    ) async {
      await tester.binding.setSurfaceSize(const Size(360, 800));
      addTearDown(() => tester.binding.setSurfaceSize(null));
      await pumpDialog(tester, language: language, scale: 2);
      expect(tester.takeException(), isNull);
      final dialog = tester.getRect(find.byType(AlertDialog));
      expect(dialog.left, greaterThanOrEqualTo(0));
      expect(dialog.right, lessThanOrEqualTo(360));
      for (final element
          in find
              .descendant(
                of: find.byType(AlertDialog),
                matching: find.byType(Text),
              )
              .evaluate()) {
        final rect = tester.getRect(find.byWidget(element.widget));
        expect(rect.left, greaterThanOrEqualTo(dialog.left));
        expect(rect.right, lessThanOrEqualTo(dialog.right));
      }
    });
  }
}
