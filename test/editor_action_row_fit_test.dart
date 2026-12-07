import 'package:c_editor/data/pvz_models.dart';
import 'package:c_editor/data/repository/plant_repository.dart';
import 'package:c_editor/data/repository/reference_repository.dart';
import 'package:c_editor/l10n/app_localizations.dart';
import 'package:c_editor/l10n/resource_names.dart';
import 'package:c_editor/screens/editor/modules/protect_grid_item_challenge_screen.dart';
import 'package:c_editor/screens/editor/modules/protect_plant_challenge_screen.dart';
import 'package:c_editor/screens/editor/modules/pvz1_seeing_stars_module_screen.dart';
import 'package:c_editor/widgets/editor_components.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';

enum _Module { protectPlants, protectGridItems, seeingStars }

Widget _app({
  required Widget home,
  Locale locale = const Locale('zh'),
  double textScale = 1,
  ThemeData? theme,
}) => MaterialApp(
  locale: locale,
  localizationsDelegates: AppLocalizations.localizationsDelegates,
  supportedLocales: AppLocalizations.supportedLocales,
  theme: theme,
  builder: (context, child) => MediaQuery(
    data: MediaQuery.of(
      context,
    ).copyWith(textScaler: TextScaler.linear(textScale)),
    child: child!,
  ),
  home: home,
);

Widget _moduleScreen(_Module module) {
  final (objClass, data) = switch (module) {
    _Module.protectPlants => (
      'ProtectThePlantChallengeProperties',
      ProtectThePlantChallengePropertiesData().toJson(),
    ),
    _Module.protectGridItems => (
      'ProtectTheGridItemChallengeProperties',
      ProtectTheGridItemChallengePropertiesData().toJson(),
    ),
    _Module.seeingStars => (
      'PVZ1SeeingStarsModuleProperties',
      PVZ1SeeingStarsModulePropertiesData().toJson(),
    ),
  };
  const rtid = 'RTID(ResponsiveModule@CurrentLevel)';
  final level = PvzLevelFile(
    objects: [
      PvzObject(
        aliases: ['LevelDefinition'],
        objClass: 'LevelDefinition',
        objData: LevelDefinitionData(modules: [rtid]).toJson(),
      ),
      PvzObject(
        aliases: ['ResponsiveModule'],
        objClass: objClass,
        objData: data,
      ),
    ],
  );
  return switch (module) {
    _Module.protectPlants => ProtectPlantChallengeScreen(
      rtid: rtid,
      levelFile: level,
      onChanged: () {},
      onBack: () {},
    ),
    _Module.protectGridItems => ProtectGridItemChallengeScreen(
      rtid: rtid,
      levelFile: level,
      onChanged: () {},
      onBack: () {},
    ),
    _Module.seeingStars => PVZ1SeeingStarsModuleScreen(
      rtid: rtid,
      levelFile: level,
      onChanged: () {},
      onBack: () {},
    ),
  };
}

void _expectInline(WidgetTester tester, Finder content, Finder action) {
  final contentRect = tester.getRect(content);
  final actionRect = tester.getRect(action);
  expect(contentRect.right, lessThan(actionRect.left));
  expect(contentRect.center.dy, closeTo(actionRect.center.dy, 0.1));
}

void _expectStacked(WidgetTester tester, Finder content, Finder action) {
  final contentRect = tester.getRect(content);
  final actionRect = tester.getRect(action);
  expect(actionRect.top, greaterThan(contentRect.bottom));
}

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();

  setUpAll(() async {
    SharedPreferences.setMockInitialValues({});
    await Future.wait([
      PlantRepository().init(),
      ReferenceRepository.init(),
      ResourceNames.ensureLoaded(),
    ]);
  });

  for (final module in _Module.values) {
    for (final compact in [false, true]) {
      testWidgets(
        '$module selected position and add action '
        '${compact ? 'stack at 320px Russian 2x text' : 'stay inline at 550px Chinese'}',
        (tester) async {
          final width = compact ? 320.0 : 550.0;
          final locale = Locale(compact ? 'ru' : 'zh');
          tester.view.devicePixelRatio = 1;
          tester.view.physicalSize = Size(width, 1800);
          addTearDown(tester.view.reset);
          await tester.pumpWidget(
            _app(
              home: _moduleScreen(module),
              locale: locale,
              textScale: compact ? 2 : 1,
            ),
          );
          await tester.pumpAndSettle();

          final l10n = lookupAppLocalizations(locale);
          final rowFinder = find.ancestor(
            of: find.text(l10n.selectedPosition),
            matching: find.byType(EditorResponsiveActionRow),
          );
          expect(rowFinder, findsOneWidget);
          await tester.ensureVisible(rowFinder);
          await tester.pumpAndSettle();
          final row = tester.widget<EditorResponsiveActionRow>(rowFinder);
          final content = find.byWidget(row.content);
          final action = find.byWidget(row.action);
          expect(
            find.descendant(
              of: action,
              matching: find.text(
                module == _Module.protectGridItems
                    ? l10n.addItem
                    : l10n.addPlant,
              ),
            ),
            findsOneWidget,
          );
          if (compact) {
            _expectStacked(tester, content, action);
          } else {
            // Card margin, page padding and card padding leave less than the
            // old 520px breakpoint, but these two compact children still fit.
            expect(tester.getSize(rowFinder).width, lessThan(520));
            _expectInline(tester, content, action);
          }
          final rowRect = tester.getRect(rowFinder);
          final actionRect = tester.getRect(action);
          expect(actionRect.left, greaterThanOrEqualTo(rowRect.left));
          expect(actionRect.right, lessThanOrEqualTo(rowRect.right + 0.1));
          expect(tester.takeException(), isNull);
        },
      );
    }
  }

  final buttonCases = <String, Widget Function(Key)>{
    'editor filled button': (key) => EditorFilledButton(
      key: key,
      onPressed: () {},
      icon: const Icon(Icons.add, size: 18),
      label: const Text('添加植物'),
    ),
    'filled icon button with custom padding': (key) => FilledButton.icon(
      key: key,
      onPressed: () {},
      style: FilledButton.styleFrom(
        padding: const EdgeInsets.symmetric(horizontal: 30),
        textStyle: const TextStyle(fontSize: 19),
      ),
      icon: const Icon(Icons.add),
      label: const Text('Добавить'),
    ),
    'outlined icon button with theme minimum size': (key) =>
        OutlinedButtonTheme(
          data: const OutlinedButtonThemeData(
            style: ButtonStyle(
              minimumSize: WidgetStatePropertyAll(Size(210, 56)),
              visualDensity: VisualDensity(horizontal: 2),
            ),
          ),
          child: OutlinedButton.icon(
            key: key,
            onPressed: () {},
            icon: const Icon(Icons.add),
            label: const Text('Add target'),
          ),
        ),
    'text button with a long localized label': (key) => TextButton(
      key: key,
      onPressed: () {},
      child: const Text('Разместить выбранное растение'),
    ),
  };
  testWidgets('an explicit zero breakpoint keeps the existing inline layout', (
    tester,
  ) async {
    const contentKey = Key('forced-inline-content');
    const actionKey = Key('forced-inline-action');
    await tester.pumpWidget(
      _app(
        home: Scaffold(
          body: SizedBox(
            width: 320,
            child: EditorResponsiveActionRow(
              breakpoint: 0,
              content: const Text(
                'A long section title that intentionally wraps beside its action',
                key: contentKey,
              ),
              action: TextButton(
                key: actionKey,
                onPressed: () {},
                child: const Text('Add'),
              ),
            ),
          ),
        ),
      ),
    );
    _expectInline(tester, find.byKey(contentKey), find.byKey(actionKey));
    expect(tester.takeException(), isNull);
  });

  for (final entry in buttonCases.entries) {
    for (final useColumn in [false, true]) {
      testWidgets(
        '${entry.key} ${useColumn ? 'beside a text column' : 'beside text'} '
        'uses available width on each side of its measured fit',
        (tester) async {
          tester.view.devicePixelRatio = 1;
          tester.view.physicalSize = const Size(1600, 900);
          addTearDown(tester.view.reset);
          const contentKey = Key('measured-content');
          const actionKey = Key('measured-action');
          const rowKey = Key('measured-action-row');
          final content = useColumn
              ? const Column(
                  key: contentKey,
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text('选中位置', style: TextStyle(fontSize: 12)),
                    Text(
                      'R1 : C1',
                      style: TextStyle(
                        fontSize: 22,
                        fontWeight: FontWeight.bold,
                      ),
                    ),
                  ],
                )
              : const Text('选中位置', key: contentKey);
          final action = entry.value(actionKey);
          Future<void> pumpAtWidth(double width) async {
            await tester.pumpWidget(
              _app(
                home: Scaffold(
                  body: Align(
                    alignment: Alignment.topLeft,
                    child: SizedBox(
                      width: width,
                      child: EditorResponsiveActionRow(
                        key: rowKey,
                        content: content,
                        action: action,
                      ),
                    ),
                  ),
                ),
              ),
            );
            await tester.pumpAndSettle();
          }

          await pumpAtWidth(1400);
          final contentWidth = tester
              .renderObject<RenderBox>(find.byKey(contentKey))
              .getMaxIntrinsicWidth(double.infinity);
          final actionWidth = tester.getSize(find.byKey(actionKey)).width;
          final spacing = tester
              .widget<EditorResponsiveActionRow>(find.byKey(rowKey))
              .spacing;
          final fitWidth = contentWidth + spacing + actionWidth;
          expect(tester.takeException(), isNull);

          // Derive the transition from rendered dimensions so button themes,
          // font metrics and SDK default padding remain part of the test.
          for (final extraWidth in [4.0, -4.0, 4.0]) {
            await pumpAtWidth(fitWidth + extraWidth);
            if (extraWidth > 0) {
              _expectInline(
                tester,
                find.byKey(contentKey),
                find.byKey(actionKey),
              );
            } else {
              _expectStacked(
                tester,
                find.byKey(contentKey),
                find.byKey(actionKey),
              );
            }
            expect(tester.takeException(), isNull);
          }
        },
      );
    }
  }
}
