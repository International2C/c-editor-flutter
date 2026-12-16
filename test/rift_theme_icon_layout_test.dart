import 'dart:convert';

import 'package:c_editor/data/pvz_models.dart';
import 'package:c_editor/data/repository/plant_repository.dart';
import 'package:c_editor/data/repository/rift_theme_repository.dart';
import 'package:c_editor/data/repository/zombie_properties_repository.dart';
import 'package:c_editor/data/repository/zombie_repository.dart';
import 'package:c_editor/l10n/app_localizations.dart';
import 'package:c_editor/l10n/resource_names.dart';
import 'package:c_editor/screens/editor/modules/rift_theme_module_screen.dart';
import 'package:c_editor/screens/select/rift_theme_selection_screen.dart';
import 'package:c_editor/theme/app_theme.dart';
import 'package:c_editor/widgets/rift_theme_widgets.dart';
import 'package:flutter/material.dart';
import 'package:flutter/rendering.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';

Widget _app(Widget home, Brightness brightness, double textScale) =>
    MaterialApp(
      locale: const Locale('en'),
      localizationsDelegates: AppLocalizations.localizationsDelegates,
      supportedLocales: AppLocalizations.supportedLocales,
      theme: brightness == Brightness.dark ? darkTheme : lightTheme,
      builder: (context, child) => MediaQuery(
        data: MediaQuery.of(
          context,
        ).copyWith(textScaler: TextScaler.linear(textScale)),
        child: child!,
      ),
      home: home,
    );

Finder _themeIcon(Finder scope) => find.descendant(
  of: scope,
  matching: find.byWidgetPredicate(
    (widget) => widget is RiftThemeIcon && widget.themeId == 'dark',
  ),
);

void _expectIcon(WidgetTester tester, Finder icon, double width) {
  expect(icon, findsOneWidget);
  final rect = tester.getRect(icon);
  expect(rect.width, closeTo(width, .01));
  expect(rect.height, closeTo(width * 107 / 100, .01));
  final image = find.descendant(of: icon, matching: find.byType(Image));
  expect(image, findsOneWidget);
  final imageSize = tester.getSize(image);
  expect(imageSize.width, closeTo(rect.width, .01));
  expect(imageSize.height, closeTo(rect.height, .01));
  expect(tester.widget<Image>(image).fit, BoxFit.contain);
}

void _expectTextFits(WidgetTester tester, Finder finder) {
  final paragraph = tester.renderObject<RenderParagraph>(finder);
  final text = tester.widget<Text>(finder).data!;
  expect(paragraph.didExceedMaxLines, isFalse);
  for (final run in RegExp(r'\S+').allMatches(text)) {
    for (final box in paragraph.getBoxesForSelection(
      TextSelection(baseOffset: run.start, extentOffset: run.end),
    )) {
      expect(box.left, greaterThanOrEqualTo(-.5));
      expect(box.right, lessThanOrEqualTo(paragraph.size.width + .5));
      expect(box.bottom, lessThanOrEqualTo(paragraph.size.height + .5));
    }
  }
}

void _expectCardCenter(WidgetTester tester, Finder card, double iconWidth) {
  final icon = _themeIcon(card);
  _expectIcon(tester, icon, iconWidth);
  final title = find.descendant(of: card, matching: find.text('Stormy Day'));
  final code = find.descendant(of: card, matching: find.text('dark'));
  final textRect = tester.getRect(title).expandToInclude(tester.getRect(code));
  expect(tester.getCenter(icon).dy, closeTo(textRect.center.dy, .5));
  expect(
    tester.getRect(icon).top,
    greaterThanOrEqualTo(tester.getRect(card).top),
  );
  expect(
    tester.getRect(icon).bottom,
    lessThanOrEqualTo(tester.getRect(card).bottom),
  );
  _expectTextFits(tester, title);
  _expectTextFits(tester, code);
}

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();
  setUpAll(() async {
    SharedPreferences.setMockInitialValues({});
    await Future.wait([
      ResourceNames.ensureLoaded(),
      PlantRepository().init(),
      ZombieRepository().init(),
      ZombiePropertiesRepository.init(),
      RiftThemeRepository.ensureTargetListsLoaded(),
    ]);
  });

  testWidgets('theme artwork preserves 100:107 at every native icon width', (
    tester,
  ) async {
    const widths = [22.0, 42.0, 44.0, 48.0];
    await tester.pumpWidget(
      _app(
        Scaffold(
          body: Row(
            children: [
              for (final width in widths)
                RiftThemeIcon(
                  key: ValueKey(width),
                  themeId: 'dark',
                  size: width,
                ),
            ],
          ),
        ),
        Brightness.light,
        1,
      ),
    );
    await tester.pumpAndSettle();
    for (final width in widths) {
      _expectIcon(tester, find.byKey(ValueKey(width)), width);
    }
    expect(tester.takeException(), isNull);
  });

  for (final brightness in Brightness.values) {
    for (final (width, scale) in [(1000.0, 1.0), (320.0, 2.0)]) {
      testWidgets(
        '$brightness theme pages align 100:107 artwork at $width / $scale',
        (tester) async {
          tester.view.devicePixelRatio = 1;
          tester.view.physicalSize = Size(width, 1000);
          addTearDown(tester.view.reset);
          List<String>? confirmed;
          await tester.pumpWidget(
            _app(
              RiftThemeSelectionScreen(
                stateBucketId: 'ratio-$brightness-$width',
                initialSelectedIds: const [],
                accentColor: Colors.purple,
                onThemesConfirmed: (ids) => confirmed = ids,
                onBack: () {},
              ),
              brightness,
              scale,
            ),
          );
          await tester.pumpAndSettle();
          await tester.enterText(find.byType(TextField).first, 'dark');
          await tester.pumpAndSettle();
          final selectionCard = find.ancestor(
            of: find.byType(RiftThemeIcon),
            matching: find.byType(Card),
          );
          expect(selectionCard, findsOneWidget);
          _expectCardCenter(tester, selectionCard, 44);
          await tester.tap(selectionCard);
          await tester.pumpAndSettle();
          await tester.tap(find.byType(FloatingActionButton));
          expect(confirmed, ['dark']);

          final level = PvzLevelFile(
            objects: [
              PvzObject(
                aliases: ['Themes'],
                objClass: 'RiftThemeDemoModuleProperties',
                objData: {
                  ...RiftThemeDemoModulePropertiesData(
                    demoRiftThemeName: ['dark'],
                  ).toJson(),
                  'FutureSetting': {'preserve': true},
                },
              ),
            ],
          );
          final original = jsonEncode(level.toJson());
          await tester.pumpWidget(
            _app(
              RiftThemeModuleScreen(
                rtid: 'RTID(Themes@CurrentLevel)',
                levelFile: level,
                onChanged: () {},
                onBack: () {},
              ),
              brightness,
              scale,
            ),
          );
          await tester.pumpAndSettle();
          final selectedCard = find.ancestor(
            of: find.byType(RiftThemeIcon),
            matching: find.byType(Card),
          );
          _expectCardCenter(tester, selectedCard, 42);
          expect(jsonEncode(level.toJson()), original);

          await tester.longPress(find.text('Stormy Day'));
          await tester.pump();
          await tester.runAsync(
            () => Future<void>.delayed(const Duration(milliseconds: 20)),
          );
          await tester.pumpAndSettle();
          final dialog = find.byType(AlertDialog);
          expect(dialog, findsOneWidget);
          final icon = _themeIcon(dialog);
          _expectIcon(tester, icon, 48);
          final title = find.descendant(
            of: dialog,
            matching: find.text('Stormy Day'),
          );
          expect(
            tester.getCenter(icon).dy,
            closeTo(tester.getCenter(title).dy, .5),
          );
          _expectTextFits(tester, title);
          expect(jsonEncode(level.toJson()), original);
          expect(tester.takeException(), isNull);
        },
      );
    }
  }
}
