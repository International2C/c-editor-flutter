import 'dart:convert';

import 'package:c_editor/data/pvz_models.dart';
import 'package:c_editor/l10n/app_localizations.dart';
import 'package:c_editor/l10n/resource_names.dart';
import 'package:c_editor/screens/editor/modules/initial_grid_item_entry_screen.dart';
import 'package:c_editor/screens/editor/modules/initial_plant_entry_screen.dart';
import 'package:c_editor/screens/editor/modules/initial_zombie_entry_screen.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

enum _Placement { plants, zombies, gridItems }

PvzLevelFile _level(_Placement kind) => PvzLevelFile(
  objects: [
    switch (kind) {
      _Placement.plants => PvzObject(
        aliases: ['Placement'],
        objClass: 'InitialPlantEntryProperties',
        objData: InitialPlantEntryData().toJson(),
      ),
      _Placement.zombies => PvzObject(
        aliases: ['Placement'],
        objClass: 'InitialZombieProperties',
        objData: InitialZombieEntryData().toJson(),
      ),
      _Placement.gridItems => PvzObject(
        aliases: ['Placement'],
        objClass: 'InitialGridItemProperties',
        objData: InitialGridItemEntryData().toJson(),
      ),
    },
  ],
);

Widget _screen(_Placement kind, PvzLevelFile level, VoidCallback changed) {
  const rtid = 'RTID(Placement@CurrentLevel)';
  return switch (kind) {
    _Placement.plants => InitialPlantEntryScreen(
      rtid: rtid,
      levelFile: level,
      onChanged: changed,
      onBack: () {},
    ),
    _Placement.zombies => InitialZombieEntryScreen(
      rtid: rtid,
      levelFile: level,
      onChanged: changed,
      onBack: () {},
    ),
    _Placement.gridItems => InitialGridItemEntryScreen(
      rtid: rtid,
      levelFile: level,
      onChanged: changed,
      onBack: () {},
    ),
  };
}

String _helpKey(_Placement kind) => switch (kind) {
  _Placement.plants => 'initialPlantEntryHelp',
  _Placement.zombies => 'initialZombieEntryHelp',
  _Placement.gridItems => 'initialGridItemEntryHelp',
};

({String title, List<String> headings, List<String> bodies}) _copy(
  _Placement kind,
  String locale,
) {
  final l10n = lookupAppLocalizations(Locale(locale));
  final moduleTitle = switch (kind) {
    _Placement.plants => l10n.moduleTitle_InitialPlantEntryProperties,
    _Placement.zombies => l10n.moduleTitle_InitialZombieProperties,
    _Placement.gridItems => l10n.moduleTitle_InitialGridItemProperties,
  };
  final title = switch (locale) {
    'zh' => '$moduleTitle模块说明',
    'ru' => 'Модуль «$moduleTitle»',
    _ => '$moduleTitle module',
  };
  return (
    title: title,
    headings: [
      l10n.overview,
      l10n.initialPlacementHelpCoordinatesTitle,
      if (kind == _Placement.zombies) l10n.initialZombieEntryHelpConditionTitle,
      if (kind == _Placement.gridItems)
        l10n.initialGridItemEntryHelpLilyPadsTitle,
    ],
    bodies: switch (kind) {
      _Placement.plants => [
        l10n.initialPlantEntryHelpOverviewBody,
        l10n.initialPlantEntryHelpCoordinatesBody,
      ],
      _Placement.zombies => [
        l10n.initialZombieEntryHelpOverviewBody(
          ResourceNames.lookupWithLocale(locale, 'stage_IceageStage'),
        ),
        l10n.initialZombieEntryHelpCoordinatesBody,
        l10n.initialZombieEntryHelpConditionBody,
      ],
      _Placement.gridItems => [
        l10n.initialGridItemEntryHelpOverviewBody,
        l10n.initialGridItemEntryHelpCoordinatesBody,
        l10n.initialGridItemEntryHelpLilyPadsBody(
          ResourceNames.lookupWithLocale(locale, 'stage_BeachStage'),
        ),
      ],
    },
  );
}

Widget _app(Widget screen, String locale, {double scale = 1}) => MaterialApp(
  locale: Locale(locale),
  localizationsDelegates: AppLocalizations.localizationsDelegates,
  supportedLocales: AppLocalizations.supportedLocales,
  builder: (context, child) => MediaQuery(
    data: MediaQuery.of(context).copyWith(textScaler: TextScaler.linear(scale)),
    child: child!,
  ),
  home: screen,
);

Finder _inDialog(Finder matching) =>
    find.descendant(of: find.byType(AlertDialog), matching: matching);

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();
  setUpAll(ResourceNames.ensureLoaded);

  for (final kind in _Placement.values) {
    for (final locale in ['zh', 'en', 'ru']) {
      testWidgets('${kind.name} exposes its localized $locale module help', (
        tester,
      ) async {
        tester.view.physicalSize = const Size(900, 900);
        tester.view.devicePixelRatio = 1;
        addTearDown(tester.view.reset);
        final level = _level(kind);
        final original = jsonEncode(level.toJson());
        var changes = 0;
        await tester.pumpWidget(
          _app(_screen(kind, level, () => changes++), locale),
        );
        await tester.pumpAndSettle();
        await tester.tap(find.byKey(ValueKey(_helpKey(kind))));
        await tester.pumpAndSettle();
        final copy = _copy(kind, locale);
        expect(_inDialog(find.text(copy.title)), findsOneWidget);
        for (final heading in copy.headings) {
          expect(_inDialog(find.text('• $heading')), findsOneWidget);
        }
        for (final body in copy.bodies) {
          expect(_inDialog(find.text(body)), findsOneWidget);
        }
        if (locale == 'en' && kind == _Placement.zombies) {
          expect(
            _inDialog(find.textContaining('Frostbite Caves')),
            findsOneWidget,
          );
        }
        if (locale == 'en' && kind == _Placement.gridItems) {
          expect(
            _inDialog(find.textContaining('Big Wave Beach')),
            findsOneWidget,
          );
        }
        final l10n = lookupAppLocalizations(Locale(locale));
        await tester.tap(_inDialog(find.text(l10n.helpDialogGotIt)));
        await tester.pumpAndSettle();
        expect(find.byType(AlertDialog), findsNothing);
        expect(changes, 0);
        expect(jsonEncode(level.toJson()), original);
        expect(tester.takeException(), isNull);
      });
    }

    testWidgets('${kind.name} help scrolls at narrow width with large text', (
      tester,
    ) async {
      tester.view.physicalSize = const Size(320, 500);
      tester.view.devicePixelRatio = 1;
      addTearDown(tester.view.reset);
      final level = _level(kind);
      final original = jsonEncode(level.toJson());
      await tester.pumpWidget(
        _app(_screen(kind, level, () {}), 'en', scale: 1.6),
      );
      await tester.pumpAndSettle();
      await tester.tap(find.byKey(ValueKey(_helpKey(kind))));
      await tester.pumpAndSettle();
      final scrollable = _inDialog(find.byType(Scrollable)).first;
      final position = tester.state<ScrollableState>(scrollable).position;
      expect(position.maxScrollExtent, greaterThan(0));
      await tester.drag(
        _inDialog(find.byType(SingleChildScrollView)).first,
        const Offset(0, -400),
      );
      await tester.pumpAndSettle();
      expect(position.pixels, greaterThan(0));
      final copy = _copy(kind, 'en');
      await tester.ensureVisible(_inDialog(find.text(copy.bodies.last)));
      await tester.pumpAndSettle();
      final close = _inDialog(
        find.text(lookupAppLocalizations(const Locale('en')).helpDialogGotIt),
      );
      expect(close.hitTestable(), findsOneWidget);
      await tester.tap(close);
      await tester.pumpAndSettle();
      expect(find.byType(AlertDialog), findsNothing);
      expect(jsonEncode(level.toJson()), original);
      expect(tester.takeException(), isNull);
    });
  }
}
