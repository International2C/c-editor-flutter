import 'dart:async';
import 'dart:io';

import 'package:c_editor/bloc/settings/settings_cubit.dart';
import 'package:c_editor/data/interface_menu_config.dart';
import 'package:c_editor/data/repository/level_repository.dart';
import 'package:c_editor/l10n/app_localizations.dart';
import 'package:c_editor/screens/level_list_screen.dart';
// file_picker 11 exposes its testable platform interface under src/.
// ignore: implementation_imports
import 'package:file_picker/src/platform/file_picker_platform_interface.dart';
import 'package:flutter/material.dart';
import 'package:flutter_bloc/flutter_bloc.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:path/path.dart' as p;
import 'package:shared_preferences/shared_preferences.dart';

String _fileName(String prefix, int index) =>
    '${prefix}_${index.toString().padLeft(2, '0')}.json';

Finder _fileCard(String path) => find.byKey(ValueKey('workspaceFile-$path'));

ScrollController _listController(WidgetTester tester) =>
    tester.widget<ListView>(find.byType(ListView)).controller!;

class _DirectoryPicker extends FilePickerPlatform {
  String? picked;
  int calls = 0;

  @override
  Future<String?> getDirectoryPath({
    String? dialogTitle,
    bool lockParentWindow = false,
    String? initialDirectory,
  }) async {
    calls++;
    return picked;
  }
}

class _LibraryFixture {
  final Directory temporaryRoot;
  final Directory first;
  final Directory second;
  final Directory child;

  _LibraryFixture(this.temporaryRoot, this.first, this.second, this.child);
}

Future<void> _waitUntil(
  WidgetTester tester,
  bool Function() condition, {
  required String reason,
}) async {
  for (var attempt = 0; attempt < 100; attempt++) {
    await tester.pump();
    if (condition()) return;
    // Real file-system futures must run outside the test's fake timer zone.
    await tester.runAsync(
      () => Future<void>.delayed(const Duration(milliseconds: 10)),
    );
  }
  fail(reason);
}

bool _hasListFor(WidgetTester tester, Directory directory) {
  if (find.byType(ListView).evaluate().isEmpty) return false;
  const prefix = 'workspaceFile-';
  return tester.widgetList<Card>(find.byType(Card)).any((card) {
    final key = card.key;
    return key is ValueKey<String> &&
        key.value.startsWith(prefix) &&
        p.equals(p.dirname(key.value.substring(prefix.length)), directory.path);
  });
}

Future<void> _waitForList(WidgetTester tester, Directory directory) =>
    _waitUntil(
      tester,
      () => _hasListFor(tester, directory),
      reason: 'The contents of ${directory.path} did not appear automatically',
    );

Future<_LibraryFixture> _openLibrary(
  WidgetTester tester, {
  TargetPlatform platform = TargetPlatform.windows,
  int childFileCount = 30,
  double returnOffset = 700,
  bool returnInsideChild = false,
}) async {
  tester.view.devicePixelRatio = 1;
  tester.view.physicalSize = const Size(720, 720);
  addTearDown(tester.view.reset);

  final fixture = (await tester.runAsync(() async {
    final temporaryRoot = await Directory.systemTemp.createTemp(
      'level_list_folder_navigation_',
    );
    final first = await Directory(
      p.join(temporaryRoot.path, 'library_a'),
    ).create();
    final second = await Directory(
      p.join(temporaryRoot.path, 'library_b'),
    ).create();
    final child = await Directory(p.join(first.path, 'nested_folder')).create();
    for (final (directory, prefix, count) in [
      (first, 'first', 30),
      (second, 'second', 30),
      (child, 'nested', childFileCount),
    ]) {
      for (var index = 0; index < count; index++) {
        await File(
          p.join(directory.path, _fileName(prefix, index)),
        ).writeAsString('{}');
      }
    }
    return _LibraryFixture(temporaryRoot, first, second, child);
  }))!;
  addTearDown(() async {
    await tester.pumpWidget(const SizedBox.shrink());
    await tester.runAsync(() async {
      final temporaryPath = p.normalize(fixture.temporaryRoot.absolute.path);
      // Limit recursive cleanup to the isolated temporary directory we created.
      expect(
        p.isWithin(Directory.systemTemp.absolute.path, temporaryPath),
        isTrue,
      );
      expect(
        p.basename(temporaryPath),
        startsWith('level_list_folder_navigation_'),
      );
      await fixture.temporaryRoot.delete(recursive: true);
    });
  });

  SharedPreferences.setMockInitialValues({
    'folder_path': fixture.first.path,
    'locale': 'en',
    'theme_mode': 'light',
  });
  final prefs = await SharedPreferences.getInstance();
  await LevelRepository.preloadLibrarySettings(prefs);
  final settings = SettingsCubit(prefs);
  addTearDown(settings.close);

  final returnDirectory = returnInsideChild ? fixture.child : fixture.first;
  final returnPrefix = returnInsideChild ? 'nested' : 'first';
  await tester.pumpWidget(
    BlocProvider.value(
      value: settings,
      child: MaterialApp(
        locale: const Locale('en'),
        theme: ThemeData(platform: platform),
        localizationsDelegates: AppLocalizations.localizationsDelegates,
        supportedLocales: AppLocalizations.supportedLocales,
        home: LevelListScreen(
          returnToLevelPath: p.join(
            returnDirectory.path,
            _fileName(returnPrefix, 0),
          ),
          returnToScrollOffset: returnOffset,
          showUploadAfterLevelReturn: true,
          onLevelClick: (_, _, _, _, _) {},
          onAboutClick: () {},
          onPluginsClick: () {},
          onLanguageTap: (_) {},
        ),
      ),
    ),
  );
  await _waitForList(tester, returnDirectory);
  expect(_listController(tester).offset, returnOffset);
  await tester.pumpAndSettle();
  expect(tester.takeException(), isNull);
  return fixture;
}

Future<void> _workspaceAction(WidgetTester tester, String id) async {
  final toolbar = find.byKey(ValueKey('workspaceToolbarAction_$id'));
  if (toolbar.evaluate().isNotEmpty) {
    await tester.tap(toolbar);
  } else {
    await tester.tap(find.byKey(const ValueKey('workspaceOverflowMenu')));
    // A held directory request can leave the underlying loading spinner active.
    // Advance only the popup animation so switching remains testable mid-load.
    await tester.pump(const Duration(milliseconds: 300));
    final action = find.byKey(ValueKey('workspaceOverflowAction_$id'));
    expect(action, findsOneWidget);
    await tester.tap(action);
  }
}

Future<void> _expectStableTop(
  WidgetTester tester,
  Directory directory,
  String firstFile,
) async {
  await _waitForList(tester, directory);
  // Check the first populated frame, before scroll physics can repair an old
  // initial offset. A final pumpAndSettle alone misses the iOS rebound.
  expect(_listController(tester).offset, 0);
  expect(_fileCard(p.join(directory.path, firstFile)), findsOneWidget);
  for (var frame = 0; frame < 60; frame++) {
    await tester.pump(const Duration(milliseconds: 16));
    expect(_listController(tester).offset, 0, reason: 'Frame $frame rebounded');
  }
  expect(tester.takeException(), isNull);
}

// Hold the content enumeration, after the repository's preliminary access check,
// without adding a production-only loading hook or mocking the repository.
class _DirectoryLoadGate {
  final Completer<void> release = Completer<void>();
  bool started = false;
  bool completed = false;
  int remainingStats = 0;
  int remainingAccessChecks = 1;
  bool fail = false;
}

final class _GatedDirectories extends IOOverrides {
  final String heldPath;
  final _DirectoryLoadGate gate;

  _GatedDirectories(this.heldPath, this.gate);

  @override
  Directory createDirectory(String path) {
    final directory = super.createDirectory(path);
    return p.equals(path, heldPath)
        ? _GatedDirectory(directory, gate)
        : directory;
  }
}

class _GatedDirectory implements Directory {
  final Directory directory;
  final _DirectoryLoadGate gate;

  _GatedDirectory(this.directory, this.gate);

  @override
  String get path => directory.path;

  @override
  Future<bool> exists() => directory.exists();

  @override
  Stream<FileSystemEntity> list({
    bool recursive = false,
    bool followLinks = true,
  }) {
    final contents = directory.list(
      recursive: recursive,
      followLinks: followLinks,
    );
    if (gate.remainingAccessChecks-- > 0 || gate.started) return contents;
    gate.started = true;
    return _hold(contents);
  }

  Stream<FileSystemEntity> _hold(Stream<FileSystemEntity> contents) async* {
    final entries = await contents.toList();
    await gate.release.future;
    if (gate.fail) {
      gate.completed = true;
      throw FileSystemException('Delayed directory failure', path);
    }
    gate.remainingStats = entries.length;
    for (final entry in entries) {
      yield _ObservedEntity(entry, gate);
    }
  }

  @override
  dynamic noSuchMethod(Invocation invocation) => super.noSuchMethod(invocation);
}

class _ObservedEntity implements FileSystemEntity {
  final FileSystemEntity entity;
  final _DirectoryLoadGate gate;

  _ObservedEntity(this.entity, this.gate);

  @override
  String get path => entity.path;

  @override
  Future<FileStat> stat() async {
    final result = await entity.stat();
    if (--gate.remainingStats == 0) gate.completed = true;
    return result;
  }

  @override
  dynamic noSuchMethod(Invocation invocation) => super.noSuchMethod(invocation);
}

_DirectoryLoadGate _holdNextLoad(Directory directory, {bool fail = false}) {
  final previousOverrides = IOOverrides.current;
  final gate = _DirectoryLoadGate()..fail = fail;
  IOOverrides.global = _GatedDirectories(directory.path, gate);
  addTearDown(() {
    if (!gate.release.isCompleted) gate.release.complete();
    IOOverrides.global = previousOverrides;
  });
  return gate;
}

void main() {
  for (final platform in [TargetPlatform.iOS, TargetPlatform.windows]) {
    for (final childFileCount in [1, 30]) {
      testWidgets(
        'first folder entry stays at the top after editor return on ${platform.name} with $childFileCount files',
        (tester) async {
          final fixture = await _openLibrary(
            tester,
            platform: platform,
            childFileCount: childFileCount,
          );
          _listController(tester).jumpTo(0);
          await tester.pump();
          await tester.tap(_fileCard(fixture.child.path));
          await _expectStableTop(tester, fixture.child, _fileName('nested', 0));
        },
      );
    }
  }

  testWidgets(
    'refresh keeps the current offset instead of the editor return offset',
    (tester) async {
      final fixture = await _openLibrary(tester);
      _listController(tester).jumpTo(420);
      await tester.pump();
      final gate = _holdNextLoad(fixture.first);
      await _workspaceAction(tester, InterfaceMenuActionIds.refresh);
      await _waitUntil(
        tester,
        () => gate.started,
        reason: 'Refresh did not enumerate the current library',
      );
      // Force a detached loading frame before checking the replacement list.
      expect(find.byType(ListView), findsNothing);
      gate.release.complete();
      await _waitForList(tester, fixture.first);
      expect(_listController(tester).offset, 420);
      await tester.pumpAndSettle();
      expect(_listController(tester).offset, 420);
      expect(tester.takeException(), isNull);
    },
  );

  testWidgets(
    'the parent breadcrumb resets an editor return offset immediately',
    (tester) async {
      final fixture = await _openLibrary(tester, returnInsideChild: true);
      await tester.tap(find.text(p.basename(fixture.first.path)));
      await _expectStableTop(tester, fixture.first, _fileName('first', 0));
    },
  );

  testWidgets(
    'choosing another library loads its files automatically at the top',
    (tester) async {
      final fixture = await _openLibrary(tester);
      final previousPicker = FilePickerPlatform.instance;
      final picker = _DirectoryPicker()..picked = fixture.second.path;
      FilePickerPlatform.instance = picker;
      addTearDown(() => FilePickerPlatform.instance = previousPicker);

      await _workspaceAction(tester, InterfaceMenuActionIds.switchFolder);
      await _expectStableTop(tester, fixture.second, _fileName('second', 0));
      expect(picker.calls, 1);
      expect(await LevelRepository.getSavedFolderPath(), fixture.second.path);
      expect(
        LevelRepository.startupCache?.savedFolderPath,
        fixture.second.path,
      );
      expect(find.text(p.basename(fixture.first.path)), findsNothing);
      expect(_fileCard(fixture.child.path), findsNothing);
    },
  );

  for (final fail in [false, true]) {
    testWidgets(
      'a stale directory ${fail ? 'failure' : 'result'} cannot replace the newly selected library',
      (tester) async {
        final fixture = await _openLibrary(tester);
        final previousPicker = FilePickerPlatform.instance;
        final picker = _DirectoryPicker()..picked = fixture.second.path;
        FilePickerPlatform.instance = picker;
        addTearDown(() => FilePickerPlatform.instance = previousPicker);
        final gate = _holdNextLoad(fixture.first, fail: fail);

        await _workspaceAction(tester, InterfaceMenuActionIds.refresh);
        await _waitUntil(
          tester,
          () => gate.started,
          reason: 'The original library enumeration was not held',
        );
        await _workspaceAction(tester, InterfaceMenuActionIds.switchFolder);
        await _expectStableTop(tester, fixture.second, _fileName('second', 0));

        gate.release.complete();
        await _waitUntil(
          tester,
          () => gate.completed,
          reason: 'The original directory request did not complete',
        );
        for (var frame = 0; frame < 10; frame++) {
          await tester.pump(const Duration(milliseconds: 16));
          expect(_hasListFor(tester, fixture.second), isTrue);
          expect(_listController(tester).offset, 0);
        }
        expect(find.text(p.basename(fixture.second.path)), findsOneWidget);
        expect(_fileCard(fixture.child.path), findsNothing);
        expect(tester.takeException(), isNull);
      },
    );
  }
}
