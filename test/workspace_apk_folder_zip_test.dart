import 'package:c_editor/data/repository/level_repository.dart';
import 'package:c_editor/l10n/app_localizations.dart';
import 'package:c_editor/screens/level_list_screen.dart';
import 'package:c_editor/widgets/labeled_progress_bar.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

void main() {
  for (final locale in ['en', 'zh', 'ru']) {
    testWidgets('APK folder download explains the limitation in $locale', (
      tester,
    ) async {
      var calls = 0;
      await tester.pumpWidget(
        MaterialApp(
          locale: Locale(locale),
          localizationsDelegates: AppLocalizations.localizationsDelegates,
          supportedLocales: AppLocalizations.supportedLocales,
          home: Builder(
            builder: (context) => Scaffold(
              body: TextButton(
                onPressed: () => runWorkspaceFolderZipDownload(
                  context,
                  task: (_) async {
                    calls++;
                    throw const ApkFolderZipUnsupportedException(
                      'web://with-apk',
                    );
                  },
                ),
                child: const Text('DOWNLOAD FOLDER'),
              ),
            ),
          ),
        ),
      );
      await tester.tap(find.text('DOWNLOAD FOLDER'));
      await tester.pumpAndSettle();
      final l10n = lookupAppLocalizations(Locale(locale));
      expect(calls, 1);
      expect(
        find.byKey(const ValueKey('workspaceApkFolderZipUnsupportedDialog')),
        findsOneWidget,
      );
      expect(
        find.text(l10n.workspaceApkFolderDownloadUnsupported),
        findsOneWidget,
      );
      expect(find.byType(LabeledProgressBar), findsNothing);
      await tester.tap(find.text(l10n.close));
      await tester.pumpAndSettle();
      expect(find.byType(AlertDialog), findsNothing);
      expect(tester.takeException(), isNull);
    });
  }

  testWidgets(
    'ordinary folder download closes progress without an APK notice',
    (tester) async {
      var calls = 0;
      await tester.pumpWidget(
        MaterialApp(
          locale: const Locale('en'),
          localizationsDelegates: AppLocalizations.localizationsDelegates,
          supportedLocales: AppLocalizations.supportedLocales,
          home: Builder(
            builder: (context) => Scaffold(
              body: TextButton(
                onPressed: () => runWorkspaceFolderZipDownload(
                  context,
                  task: (report) async {
                    calls++;
                    report(1, 1, 'folder');
                  },
                ),
                child: const Text('DOWNLOAD FOLDER'),
              ),
            ),
          ),
        ),
      );
      await tester.tap(find.text('DOWNLOAD FOLDER'));
      await tester.pumpAndSettle();
      expect(calls, 1);
      expect(find.byType(AlertDialog), findsNothing);
      expect(tester.takeException(), isNull);
    },
  );
}
