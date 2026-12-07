import 'dart:io';

import 'package:c_editor/bloc/settings/settings_cubit.dart';
import 'package:c_editor/data/repository/level_repository.dart';
import 'package:c_editor/l10n/app_localizations.dart';
import 'package:c_editor/screens/level_list_screen.dart';
import 'package:c_editor/widgets/app_message.dart';
import 'package:flutter/foundation.dart';
import 'package:flutter/material.dart';
import 'package:flutter_bloc/flutter_bloc.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:path/path.dart' as p;
import 'package:shared_preferences/shared_preferences.dart';

void main() {
  for (final width in [360.0, 960.0]) {
    testWidgets('APK has its Android icon and file-only actions at width $width', (
      tester,
    ) async {
      final previousPlatform = debugDefaultTargetPlatformOverride;
      debugDefaultTargetPlatformOverride = TargetPlatform.windows;
      addTearDown(() => debugDefaultTargetPlatformOverride = previousPlatform);
      try {
        tester.view.devicePixelRatio = 1;
        tester.view.physicalSize = Size(width, 900);
        addTearDown(tester.view.reset);
        final library = (await tester.runAsync(() async {
          final directory = await Directory.systemTemp.createTemp(
            'workspace_apk_',
          );
          // Extension recognition and metadata rendering must not parse the APK
          // or send its bytes through the level cache/editor pipeline.
          await File(
            p.join(directory.path, 'level_test.apk'),
          ).writeAsBytes([0x50, 0x4b, 3, 4]);
          return directory;
        }))!;
        addTearDown(() async {
          await tester.pumpWidget(const SizedBox.shrink());
          await tester.runAsync(() async {
            final tempRoot = Directory.systemTemp.absolute.path;
            if (!p.isWithin(tempRoot, library.absolute.path)) {
              throw StateError('Unexpected APK test library location');
            }
            await library.delete(recursive: true);
          });
        });
        SharedPreferences.setMockInitialValues({
          'folder_path': library.path,
          'locale': 'en',
          'theme_mode': 'light',
        });
        final prefs = await SharedPreferences.getInstance();
        await LevelRepository.preloadLibrarySettings(prefs);
        final settings = SettingsCubit(prefs);
        addTearDown(settings.close);
        var openedLevels = 0;
        await tester.pumpWidget(
          BlocProvider.value(
            value: settings,
            child: MaterialApp(
              locale: const Locale('en'),
              localizationsDelegates: AppLocalizations.localizationsDelegates,
              supportedLocales: AppLocalizations.supportedLocales,
              home: LevelListScreen(
                onLevelClick: (_, _, _, _, _) => openedLevels++,
                onAboutClick: () {},
                onPluginsClick: () {},
                onLanguageTap: (_) {},
              ),
            ),
          ),
        );
        final apkPath = p.join(library.path, 'level_test.apk');
        final card = find.byKey(ValueKey('workspaceFile-$apkPath'));
        for (var attempt = 0; attempt < 100; attempt++) {
          await tester.pump();
          if (card.evaluate().isNotEmpty) break;
          await tester.runAsync(
            () => Future<void>.delayed(const Duration(milliseconds: 10)),
          );
        }
        await tester.pumpAndSettle();
        expect(card, findsOneWidget);
        expect(
          tester
              .widget<Icon>(find.byKey(ValueKey('workspaceApkIcon-$apkPath')))
              .icon,
          Icons.android,
        );
        final l10n = lookupAppLocalizations(const Locale('en'));
        expect(
          find.byKey(ValueKey('workspaceApkType-$apkPath')),
          findsOneWidget,
        );
        expect(find.text(l10n.workspaceApkFileType), findsOneWidget);
        await tester.tap(find.text('level_test.apk'));
        await tester.pumpAndSettle();
        expect(
          find.byKey(const ValueKey('workspaceApkInfoDialog')),
          findsOneWidget,
        );
        expect(openedLevels, 0);
        expect(
          find.byKey(const ValueKey('levelConversionRequiredDialog')),
          findsNothing,
        );
        await tester.tap(find.text(l10n.close));
        await tester.pumpAndSettle();
        await tester.tap(
          find.descendant(of: card, matching: find.byIcon(Icons.more_vert)),
        );
        await tester.pumpAndSettle();
        expect(find.text(l10n.rename), findsOneWidget);
        expect(find.text(l10n.copy), findsOneWidget);
        expect(find.text(l10n.move), findsOneWidget);
        expect(find.text(l10n.delete), findsOneWidget);
        expect(find.text(l10n.convertHelpTooltip), findsNothing);
        expect(find.text(l10n.levelOverview), findsNothing);
        expect(openedLevels, 0);
        // The APK rename editor starts from a basename; accepting a new basename
        // must preserve the package's extension through the existing file flow.
        await tester.tap(find.text(l10n.rename));
        await tester.pumpAndSettle();
        final nameField = find.descendant(
          of: find.byType(AlertDialog),
          matching: find.byType(TextField),
        );
        expect(
          tester.widget<TextField>(nameField).controller!.text,
          'level_test',
        );
        await tester.enterText(nameField, 'renamed_test');
        await tester.tap(find.widgetWithText(FilledButton, l10n.confirm));
        final renamedPath = p.join(library.path, 'renamed_test.apk');
        final renamed = find.byKey(ValueKey('workspaceFile-$renamedPath'));
        for (var attempt = 0; attempt < 100; attempt++) {
          await tester.pump();
          if (renamed.evaluate().isNotEmpty) break;
          await tester.runAsync(
            () => Future<void>.delayed(const Duration(milliseconds: 10)),
          );
        }
        expect(
          await tester.runAsync(() => File(renamedPath).exists()),
          isTrue,
          reason: 'The APK must actually be renamed on disk.',
        );
        expect(
          await tester.runAsync(() => File(apkPath).exists()),
          isFalse,
          reason: 'The old package path must no longer exist.',
        );
        expect(
          renamed,
          findsOneWidget,
          reason: 'The workspace must reload the successfully renamed APK.',
        );
        expect(openedLevels, 0);
        AppMessage.hide();
        expect(tester.takeException(), isNull);
      } finally {
        // Flutter verifies debug globals before addTearDown callbacks run.
        debugDefaultTargetPlatformOverride = previousPlatform;
      }
    });
  }
}
