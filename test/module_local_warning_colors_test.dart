import 'package:c_editor/data/pvz_models.dart';
import 'package:c_editor/l10n/app_localizations.dart';
import 'package:c_editor/screens/editor/modules/mechanism_plank_properties_screen.dart';
import 'package:c_editor/screens/editor/modules/railcart_properties_screen.dart';
import 'package:c_editor/screens/editor/modules/seed_rain_properties_screen.dart';
import 'package:c_editor/screens/editor/modules/statue_maze_module_screen.dart';
import 'package:c_editor/theme/app_theme.dart';
import 'package:flutter/material.dart';
import 'package:flutter/rendering.dart';
import 'package:flutter_test/flutter_test.dart';

double _contrast(Color foreground, Color background) {
  final first = Color.alphaBlend(foreground, background).computeLuminance();
  final second = background.computeLuminance();
  return ((first > second ? first : second) + 0.05) /
      ((first > second ? second : first) + 0.05);
}

Color _paintedTextColor(WidgetTester tester, Finder text) =>
    tester.renderObject<RenderParagraph>(text).text.style!.color!;

Widget _app(ThemeData theme, Widget home) => MaterialApp(
  theme: theme,
  locale: const Locale('en'),
  localizationsDelegates: AppLocalizations.localizationsDelegates,
  supportedLocales: AppLocalizations.supportedLocales,
  home: home,
);

void main() {
  for (final dark in [false, true]) {
    final name = dark ? 'dark' : 'light';
    final theme = dark ? darkTheme : lightTheme;
    final scheme = theme.colorScheme;
    final l10n = lookupAppLocalizations(const Locale('en'));

    testWidgets('$name connected minecart notices remain readable', (
      tester,
    ) async {
      tester.view.physicalSize = const Size(1100, 1700);
      tester.view.devicePixelRatio = 1;
      addTearDown(tester.view.reset);
      final module = PvzObject(
        aliases: ['Mechanism'],
        objClass: 'MechanismPlankProperties',
        objData: {
          // X/width are normalized on load; Y/height are deliberately preserved.
          'MechanismGearsRect': {'mX': 0, 'mY': 1, 'mWidth': 4, 'mHeight': 5},
          'MechanismPlankRows': ['0', '4'],
        },
      );
      await tester.pumpWidget(
        _app(
          theme,
          MechanismPlankPropertiesScreen(
            rtid: 'RTID(Mechanism@CurrentLevel)',
            levelFile: PvzLevelFile(objects: [module]),
            onChanged: () {},
            onBack: () {},
          ),
        ),
      );
      await tester.pumpAndSettle();
      final warningText = find.text(l10n.mechanismPlankOutOfAreaWarning);
      expect(warningText, findsOneWidget);
      final warning = find
          .ancestor(of: warningText, matching: find.byType(Card))
          .first;
      final warningColor = tester.widget<Card>(warning).color!;
      final warningSurface = Color.alphaBlend(warningColor, scheme.surface);
      final warningIcon = tester.widget<Icon>(
        find.descendant(
          of: warning,
          matching: find.byIcon(Icons.warning_amber),
        ),
      );
      expect(warningIcon.color, scheme.onErrorContainer);
      expect(
        _contrast(_paintedTextColor(tester, warningText), warningSurface),
        greaterThanOrEqualTo(4.5),
      );
      expect(
        _contrast(warningIcon.color!, warningSurface),
        greaterThanOrEqualTo(3),
      );

      final notice = find.byKey(const ValueKey('mechanismPlankEditNoticeCard'));
      final noticeMaterial = tester.widget<Material>(
        find.descendant(of: notice, matching: find.byType(Material)).first,
      );
      final noticeText = find.descendant(
        of: notice,
        matching: find.text(l10n.mechanismPlankEditNotice),
      );
      final noticeIcon = tester.widget<Icon>(
        find.descendant(of: notice, matching: find.byIcon(Icons.info_outline)),
      );
      expect(
        _contrast(_paintedTextColor(tester, noticeText), noticeMaterial.color!),
        greaterThanOrEqualTo(4.5),
      );
      expect(
        _contrast(noticeIcon.color!, noticeMaterial.color!),
        greaterThanOrEqualTo(3),
      );
      expect(tester.takeException(), isNull);
    });

    testWidgets('$name maze deletion highlight contrasts all its contents', (
      tester,
    ) async {
      tester.view.physicalSize = const Size(1100, 1700);
      tester.view.devicePixelRatio = 1;
      addTearDown(tester.view.reset);
      final module = PvzObject(
        aliases: ['Maze'],
        objClass: 'StatueMazeModuleProperties',
        objData: StatueMazeModulePropertiesData(
          setInfos: [
            StatueSetInfo(matrixInfos: [StatueMatrixInfo()]),
          ],
        ).toJson(),
      );
      await tester.pumpWidget(
        _app(
          theme,
          StatueMazeModuleScreen(
            rtid: 'RTID(Maze@CurrentLevel)',
            levelFile: PvzLevelFile(objects: [module]),
            onChanged: () {},
            onBack: () {},
          ),
        ),
      );
      await tester.pumpAndSettle();
      final step = find.byKey(const ValueKey('statueMazeRotation-0'));
      final gesture = tester.widget<GestureDetector>(
        find.ancestor(of: step, matching: find.byType(GestureDetector)).first,
      );
      gesture.onLongPressStart!(const LongPressStartDetails());
      await tester.pumpAndSettle();
      final decoration =
          tester.widget<AnimatedContainer>(step).decoration! as BoxDecoration;
      expect(decoration.color, scheme.errorContainer);
      final arrow = tester.widget<Icon>(
        find.descendant(of: step, matching: find.byIcon(Icons.rotate_right)),
      );
      expect(arrow.color, scheme.onErrorContainer);
      for (final text in [
        find.descendant(of: step, matching: find.text('C')),
        find.descendant(of: step, matching: find.text('2.0s / 1.5s')),
      ]) {
        expect(
          _contrast(_paintedTextColor(tester, text), decoration.color!),
          greaterThanOrEqualTo(4.5),
        );
      }
      expect(
        _contrast(arrow.color!, decoration.color!),
        greaterThanOrEqualTo(3),
      );
      gesture.onLongPressCancel!();
      await tester.pumpAndSettle();
      expect(
        tester
            .widget<Icon>(
              find.descendant(
                of: step,
                matching: find.byIcon(Icons.rotate_right),
              ),
            )
            .color,
        scheme.primary,
      );
      expect(
        (module.objData as Map)['SetInfos'][0]['MatrixInfos'],
        hasLength(1),
      );
      expect(tester.takeException(), isNull);
    });

    testWidgets('$name destructive module buttons use the error foreground', (
      tester,
    ) async {
      tester.view.physicalSize = const Size(1100, 1700);
      tester.view.devicePixelRatio = 1;
      addTearDown(tester.view.reset);
      // A host's primary and error foregrounds need not have the same color.
      final actionTheme = theme.copyWith(
        colorScheme: scheme.copyWith(
          onPrimary: dark ? Colors.white : Colors.black,
        ),
      );
      final rails = PvzObject(
        aliases: ['Railcart'],
        objClass: 'RailcartProperties',
        objData: RailcartPropertiesData().toJson(),
      );
      await tester.pumpWidget(
        _app(
          actionTheme,
          RailcartPropertiesScreen(
            rtid: 'RTID(Railcart@CurrentLevel)',
            levelFile: PvzLevelFile(objects: [rails]),
            onChanged: () {},
            onBack: () {},
          ),
        ),
      );
      await tester.pumpAndSettle();
      final clear = find.widgetWithText(FilledButton, l10n.clearAll);
      final clearLabel = find.descendant(
        of: clear,
        matching: find.text(l10n.clearAll),
      );
      expect(_paintedTextColor(tester, clearLabel), scheme.onError);
      expect(
        _contrast(_paintedTextColor(tester, clearLabel), scheme.error),
        greaterThanOrEqualTo(4.5),
      );

      final rain = PvzObject(
        aliases: ['SeedRain'],
        objClass: 'SeedRainProperties',
        objData: SeedRainPropertiesData(
          seedRains: [SeedRainItem(seedRainType: 2)],
        ).toJson(),
      );
      await tester.pumpWidget(
        _app(
          actionTheme,
          SeedRainPropertiesScreen(
            rtid: 'RTID(SeedRain@CurrentLevel)',
            levelFile: PvzLevelFile(objects: [rain]),
            onChanged: () {},
            onBack: () {},
          ),
        ),
      );
      await tester.pumpAndSettle();
      final remove = find.byIcon(Icons.delete);
      await tester.ensureVisible(remove);
      await tester.tap(remove);
      await tester.pumpAndSettle();
      final delete = find.widgetWithText(FilledButton, l10n.delete);
      final deleteLabel = find.descendant(
        of: delete,
        matching: find.text(l10n.delete),
      );
      expect(_paintedTextColor(tester, deleteLabel), scheme.onError);
      expect(
        _contrast(_paintedTextColor(tester, deleteLabel), scheme.error),
        greaterThanOrEqualTo(4.5),
      );
      expect(tester.takeException(), isNull);
    });
  }
}
