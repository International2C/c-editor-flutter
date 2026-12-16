import 'dart:convert';

import 'package:c_editor/data/level_parser.dart';
import 'package:c_editor/data/pvz_models.dart';
import 'package:c_editor/data/repository/grid_item_repository.dart';
import 'package:c_editor/data/repository/plant_repository.dart';
import 'package:c_editor/data/repository/reference_repository.dart';
import 'package:c_editor/data/repository/rift_theme_repository.dart';
import 'package:c_editor/data/repository/stage_repository.dart';
import 'package:c_editor/data/repository/zomboss_battle_repository.dart';
import 'package:c_editor/data/repository/zomboss_mech_repository.dart';
import 'package:c_editor/data/repository/zombie_repository.dart';
import 'package:c_editor/l10n/app_localizations.dart';
import 'package:c_editor/l10n/resource_names.dart';
import 'package:c_editor/screens/level_overview/level_overview_dialog.dart';
import 'package:c_editor/theme/app_theme.dart';
import 'package:c_editor/widgets/rift_theme_widgets.dart';
import 'package:flutter/material.dart';
import 'package:flutter/rendering.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';

const _longTheme =
    'future_theme_with_a_very_long_name_that_stays_fully_visible_on_small_screens';
const _themes = ['ko', 'zombie', 'plant_seed', _longTheme];

PvzLevelFile _level() => PvzLevelFile(
  objects: [
    PvzObject(
      aliases: ['LevelDefinition'],
      objClass: 'LevelDefinition',
      objData: LevelDefinitionData(
        name: 'Theme alignment',
        modules: ['RTID(Themes@CurrentLevel)'],
      ).toJson(),
    ),
    PvzObject(
      aliases: ['Themes'],
      objClass: 'RiftThemeDemoModuleProperties',
      objData: RiftThemeDemoModulePropertiesData(
        demoRiftThemeName: _themes,
      ).toJson(),
    ),
  ],
);

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();

  setUpAll(() async {
    SharedPreferences.setMockInitialValues({});
    await Future.wait([
      ReferenceRepository.init(),
      PlantRepository().init(),
      ZombieRepository().init(),
      GridItemRepository.init(),
      StageRepository.init(),
      ZombossMechRepository.ensureLoaded(),
      ZombossBattleRepository.init(),
      ResourceNames.ensureLoaded(),
    ]);
  });

  for (final brightness in Brightness.values) {
    for (final (width, textScale) in [(1200.0, 1.0), (320.0, 2.0)]) {
      testWidgets(
        '${brightness.name} theme icons center on full labels at $width / $textScale',
        (tester) async {
          tester.view.devicePixelRatio = 1;
          tester.view.physicalSize = Size(width, 1800);
          addTearDown(tester.view.reset);
          final level = _level();
          final original = jsonEncode(level.toJson());
          await tester.pumpWidget(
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
              home: LevelOverviewDialog(
                levelFile: level,
                parsed: LevelParser.parseLevel(level),
                fileName: 'theme-alignment.json',
                onClose: () {},
              ),
            ),
          );
          await tester.pumpAndSettle();

          for (final themeId in _themes) {
            final icon = find.byWidgetPredicate(
              (widget) => widget is RiftThemeIcon && widget.themeId == themeId,
            );
            expect(icon, findsOneWidget);
            final iconSize = tester.getSize(icon);
            expect(iconSize.width, closeTo(22, .01));
            expect(iconSize.height, closeTo(22 * 107 / 100, .01));
            final chip = find.byKey(ValueKey('overviewRiftTheme-$themeId'));
            expect(chip, findsOneWidget);
            await tester.ensureVisible(chip);
            await tester.pumpAndSettle();

            final nameKey = RiftThemeRepository.nameKey(themeId);
            final localized = ResourceNames.lookupWithLocale('en', nameKey);
            final title = localized == nameKey ? themeId : localized;
            final text = find.descendant(of: chip, matching: find.text(title));
            expect(text, findsOneWidget);
            final paragraph = find.descendant(
              of: text,
              matching: find.byType(RichText),
            );
            final renderText = tester.renderObject<RenderParagraph>(paragraph);
            expect(renderText.didExceedMaxLines, isFalse);
            expect(
              tester.getCenter(icon).dy,
              closeTo(tester.getCenter(paragraph).dy, 0.5),
              reason: '$themeId must center against its complete text block',
            );
            final chipRect = tester.getRect(chip);
            final textRect = tester.getRect(text);
            expect(textRect.left, greaterThanOrEqualTo(chipRect.left));
            expect(textRect.right, lessThanOrEqualTo(chipRect.right + 0.5));
            expect(textRect.bottom, lessThanOrEqualTo(chipRect.bottom + 0.5));
            expect(
              (tester.widget<Container>(chip).decoration as ShapeDecoration)
                  .color,
              Colors.blue.withValues(alpha: 0.15),
            );
            if (width == 320 && themeId == _longTheme) {
              final glyphBoxes = renderText.getBoxesForSelection(
                TextSelection(baseOffset: 0, extentOffset: title.length),
              );
              expect(
                glyphBoxes.map((box) => box.top).toSet().length,
                greaterThan(1),
                reason: 'The long theme name must wrap instead of truncating',
              );
              expect(
                glyphBoxes.last.bottom,
                lessThanOrEqualTo(renderText.size.height + 0.5),
                reason: 'The final line must remain visible',
              );
              for (final box in glyphBoxes) {
                expect(box.left, greaterThanOrEqualTo(-0.5));
                expect(
                  box.right,
                  lessThanOrEqualTo(renderText.size.width + 0.5),
                );
              }
            }
          }
          expect(jsonEncode(level.toJson()), original);
          expect(tester.takeException(), isNull);
        },
      );
    }
  }
}
