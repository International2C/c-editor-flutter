import 'dart:async';
import 'dart:io';

import 'package:c_editor/bloc/settings/settings_cubit.dart';
import 'package:c_editor/data/repository/level_repository.dart';
import 'package:c_editor/l10n/app_localizations.dart';
import 'package:c_editor/screens/level_list_screen.dart';
import 'package:c_editor/utils/apk_install_service.dart';
import 'package:c_editor/widgets/app_message.dart';
import 'package:flutter/foundation.dart';
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_bloc/flutter_bloc.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:path/path.dart' as p;
import 'package:shared_preferences/shared_preferences.dart';

class _InstallService extends ApkInstallService {
  _InstallService({this.supported = true});

  final bool supported;
  bool permission = true;
  Completer<bool>? pendingPermission;
  int permissionChecks = 0;
  int settingsOpened = 0;
  PlatformException? installError;
  final opened = <({String path, String root, bool choose, String title})>[];

  @override
  bool get isSupported => supported;

  @override
  Future<bool> hasInstallPermission() async {
    permissionChecks++;
    return pendingPermission == null
        ? permission
        : await pendingPermission!.future;
  }

  @override
  Future<void> openPermissionSettings() async => settingsOpened++;

  @override
  Future<void> openInstaller({
    required String path,
    required String workspaceRoot,
    required bool chooseInstaller,
    required String chooserTitle,
  }) async {
    opened.add((
      path: path,
      root: workspaceRoot,
      choose: chooseInstaller,
      title: chooserTitle,
    ));
    if (installError != null) throw installError!;
  }
}

class _Workspace {
  _Workspace(this.library, this.apkPath);

  final Directory library;
  final String apkPath;
  int openedLevels = 0;
}

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();
  final l10n = lookupAppLocalizations(const Locale('en'));

  Future<_Workspace> pumpWorkspace(
    WidgetTester tester,
    _InstallService service, {
    double width = 360,
  }) async {
    tester.view.devicePixelRatio = 1;
    tester.view.physicalSize = Size(width, 900);
    addTearDown(tester.view.reset);
    final library = (await tester.runAsync(() async {
      final directory = await Directory.systemTemp.createTemp(
        'apk_install_ui_',
      );
      await File(
        p.join(directory.path, 'level_test.apk'),
      ).writeAsBytes([0x50, 0x4b, 3, 4]);
      return directory;
    }))!;
    addTearDown(() async {
      await tester.pumpWidget(const SizedBox.shrink());
      AppMessage.hide();
      await tester.runAsync(() async {
        if (!p.isWithin(
          Directory.systemTemp.absolute.path,
          library.absolute.path,
        )) {
          throw StateError('Unexpected installation test library location');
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
    final workspace = _Workspace(
      library,
      p.join(library.path, 'level_test.apk'),
    );
    await tester.pumpWidget(
      BlocProvider.value(
        value: settings,
        child: MaterialApp(
          locale: const Locale('en'),
          localizationsDelegates: AppLocalizations.localizationsDelegates,
          supportedLocales: AppLocalizations.supportedLocales,
          home: LevelListScreen(
            apkInstallService: service,
            onLevelClick: (_, _, _, _, _) => workspace.openedLevels++,
            onAboutClick: () {},
            onPluginsClick: () {},
            onLanguageTap: (_) {},
          ),
        ),
      ),
    );
    final card = find.byKey(ValueKey('workspaceFile-${workspace.apkPath}'));
    for (var attempt = 0; attempt < 100; attempt++) {
      await tester.pump();
      if (card.evaluate().isNotEmpty) break;
      await tester.runAsync(
        () => Future<void>.delayed(const Duration(milliseconds: 10)),
      );
    }
    await tester.pumpAndSettle();
    expect(card, findsOneWidget);
    return workspace;
  }

  Future<void> openConfirmation(WidgetTester tester) async {
    await tester.tap(find.text('level_test.apk'));
    await tester.pumpAndSettle();
    expect(
      find.byKey(const ValueKey('workspaceApkInstallDialog')),
      findsOneWidget,
    );
  }

  Future<void> confirm(WidgetTester tester, {bool choose = false}) async {
    await openConfirmation(tester);
    await tester.tap(
      find.byKey(
        ValueKey(
          choose ? 'workspaceApkInstallChoose' : 'workspaceApkInstallContinue',
        ),
      ),
    );
    await tester.pumpAndSettle();
  }

  Future<void> returnFromSettings(WidgetTester tester) async {
    tester.binding.handleAppLifecycleStateChanged(AppLifecycleState.inactive);
    tester.binding.handleAppLifecycleStateChanged(AppLifecycleState.hidden);
    tester.binding.handleAppLifecycleStateChanged(AppLifecycleState.paused);
    tester.binding.handleAppLifecycleStateChanged(AppLifecycleState.hidden);
    tester.binding.handleAppLifecycleStateChanged(AppLifecycleState.inactive);
    tester.binding.handleAppLifecycleStateChanged(AppLifecycleState.resumed);
    await tester.pumpAndSettle();
  }

  test(
    'the default installation service is available only on native Android',
    () {
      addTearDown(() => debugDefaultTargetPlatformOverride = null);
      for (final platform in TargetPlatform.values) {
        debugDefaultTargetPlatformOverride = platform;
        expect(
          const ApkInstallService().isSupported,
          platform == TargetPlatform.android,
        );
      }
    },
  );

  testWidgets(
    'APK confirmation and cancel never query or launch native installation',
    (tester) async {
      final service = _InstallService();
      final workspace = await pumpWorkspace(tester, service);
      await openConfirmation(tester);
      expect(find.text('level_test.apk'), findsNWidgets(2));
      expect(service.permissionChecks, 0);
      expect(service.settingsOpened, 0);
      expect(service.opened, isEmpty);

      await tester.tap(find.byKey(const ValueKey('workspaceApkInstallCancel')));
      await tester.pumpAndSettle();
      expect(service.permissionChecks, 0);
      expect(service.settingsOpened, 0);
      expect(service.opened, isEmpty);
      expect(workspace.openedLevels, 0);
      expect(
        find.byKey(const ValueKey('levelConversionRequiredDialog')),
        findsNothing,
      );
      expect(tester.takeException(), isNull);
    },
  );

  for (final choose in [false, true]) {
    testWidgets(
      'confirmed APK opens ${choose ? 'the installer chooser' : 'the installer'} with the original workspace file',
      (tester) async {
        final service = _InstallService();
        final workspace = await pumpWorkspace(
          tester,
          service,
          width: choose ? 960 : 360,
        );
        await confirm(tester, choose: choose);
        expect(service.permissionChecks, 1);
        expect(service.settingsOpened, 0);
        expect(service.opened.single, (
          path: workspace.apkPath,
          root: workspace.library.path,
          choose: choose,
          title: l10n.workspaceApkChooseInstaller,
        ));
        expect(workspace.openedLevels, 0);
        expect(AppMessage.controller.message, isNull);
        expect(tester.takeException(), isNull);
      },
    );
  }

  testWidgets(
    'permission return continues once and ignores resumes before leaving settings',
    (tester) async {
      final service = _InstallService()..permission = false;
      await pumpWorkspace(tester, service);
      await confirm(tester, choose: true);
      expect(service.settingsOpened, 1);
      expect(service.opened, isEmpty);

      tester.binding.handleAppLifecycleStateChanged(AppLifecycleState.resumed);
      await tester.pumpAndSettle();
      expect(service.permissionChecks, 1);
      expect(service.opened, isEmpty);

      service.permission = true;
      await returnFromSettings(tester);
      expect(service.permissionChecks, 2);
      expect(service.opened.single.choose, isTrue);
      await returnFromSettings(tester);
      expect(service.permissionChecks, 2);
      expect(service.opened, hasLength(1));
      expect(service.settingsOpened, 1);
      expect(AppMessage.controller.message, isNull);
    },
  );

  testWidgets(
    'denied permission reports the outcome without reopening settings or retrying on resume',
    (tester) async {
      final service = _InstallService()..permission = false;
      await pumpWorkspace(tester, service);
      await confirm(tester);
      await returnFromSettings(tester);
      expect(
        AppMessage.controller.message,
        l10n.workspaceApkInstallPermissionDenied,
      );
      expect(service.opened, isEmpty);
      await returnFromSettings(tester);
      expect(service.permissionChecks, 2);
      expect(service.settingsOpened, 1);
      expect(service.opened, isEmpty);
      AppMessage.hide();
    },
  );

  testWidgets(
    'closing the workspace during a pending permission check prevents a later launch',
    (tester) async {
      final service = _InstallService()..permission = false;
      await pumpWorkspace(tester, service);
      await confirm(tester);
      final pending = Completer<bool>();
      service.pendingPermission = pending;
      tester.binding.handleAppLifecycleStateChanged(AppLifecycleState.inactive);
      tester.binding.handleAppLifecycleStateChanged(AppLifecycleState.resumed);
      await tester.pump();
      expect(service.permissionChecks, 2);

      await tester.pumpWidget(const SizedBox.shrink());
      pending.complete(true);
      await tester.pumpAndSettle();
      await returnFromSettings(tester);
      expect(service.opened, isEmpty);
      expect(service.permissionChecks, 2);
      expect(AppMessage.controller.message, isNull);
      expect(tester.takeException(), isNull);
    },
  );

  testWidgets(
    'a removed APK after settings and an unavailable installer show their actual errors',
    (tester) async {
      final service = _InstallService()
        ..permission = false
        ..installError = PlatformException(code: 'apkInstallFileUnavailable');
      await pumpWorkspace(tester, service);
      await confirm(tester);
      service.permission = true;
      await returnFromSettings(tester);
      expect(
        AppMessage.controller.message,
        l10n.workspaceApkInstallFileUnavailable,
      );
      expect(service.opened, hasLength(1));
      AppMessage.hide();

      service.installError = PlatformException(code: 'apkInstallerUnavailable');
      await confirm(tester);
      expect(
        AppMessage.controller.message,
        l10n.workspaceApkInstallerUnavailable,
      );
      expect(service.opened, hasLength(2));
      expect(service.settingsOpened, 1);
      AppMessage.hide();
    },
  );

  testWidgets(
    'unsupported platforms keep the APK information dialog and never call installation APIs',
    (tester) async {
      final service = _InstallService(supported: false);
      await pumpWorkspace(tester, service);
      await tester.tap(find.text('level_test.apk'));
      await tester.pumpAndSettle();
      expect(
        find.byKey(const ValueKey('workspaceApkInfoDialog')),
        findsOneWidget,
      );
      expect(
        find.byKey(const ValueKey('workspaceApkInstallDialog')),
        findsNothing,
      );
      expect(service.permissionChecks, 0);
      expect(service.settingsOpened, 0);
      expect(service.opened, isEmpty);
      await tester.tap(find.text(l10n.close));
      await tester.pumpAndSettle();
    },
  );

  testWidgets(
    'move mode ignores APK taps without showing installation or information dialogs',
    (tester) async {
      final service = _InstallService();
      final workspace = await pumpWorkspace(tester, service, width: 960);
      final card = find.byKey(ValueKey('workspaceFile-${workspace.apkPath}'));
      await tester.tap(
        find.descendant(of: card, matching: find.byIcon(Icons.more_vert)),
      );
      await tester.pumpAndSettle();
      await tester.tap(find.text(l10n.move));
      await tester.pumpAndSettle();
      await tester.tap(find.text('level_test.apk'));
      await tester.pumpAndSettle();
      expect(
        find.byKey(const ValueKey('workspaceApkInstallDialog')),
        findsNothing,
      );
      expect(
        find.byKey(const ValueKey('workspaceApkInfoDialog')),
        findsNothing,
      );
      expect(service.permissionChecks, 0);
      expect(service.settingsOpened, 0);
      expect(service.opened, isEmpty);
      expect(workspace.openedLevels, 0);
      expect(tester.takeException(), isNull);
    },
  );
}
