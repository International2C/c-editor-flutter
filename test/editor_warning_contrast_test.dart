import 'dart:math' as math;

import 'package:c_editor/data/pvz_models.dart';
import 'package:c_editor/l10n/app_localizations.dart';
import 'package:c_editor/screens/editor/events/tidal_change_event_screen.dart';
import 'package:c_editor/theme/app_theme.dart';
import 'package:c_editor/widgets/editor_components.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

double _contrast(Color foreground, Color background) {
  final visible = Color.alphaBlend(foreground, background).computeLuminance();
  final base = background.computeLuminance();
  return (math.max(visible, base) + .05) / (math.min(visible, base) + .05);
}

Widget _app(
  ThemeData theme,
  Widget child, {
  String locale = 'zh',
  double scale = 1,
}) => MaterialApp(
  theme: theme,
  locale: Locale(locale),
  localizationsDelegates: AppLocalizations.localizationsDelegates,
  supportedLocales: AppLocalizations.supportedLocales,
  builder: (context, child) => MediaQuery(
    data: MediaQuery.of(context).copyWith(textScaler: TextScaler.linear(scale)),
    child: child!,
  ),
  home: child,
);

PvzLevelFile _level({bool hasTide = false}) => PvzLevelFile(
  objects: [
    PvzObject(
      aliases: ['Wave1TidalChangeEvent0'],
      objClass: 'TidalChangeWaveActionProps',
      objData: TidalChangeWaveActionData().toJson(),
    ),
    if (hasTide)
      PvzObject(aliases: ['Tide'], objClass: 'TideProperties', objData: {}),
  ],
);

Widget _tidal(PvzLevelFile level) => TidalChangeEventScreen(
  rtid: 'RTID(Wave1TidalChangeEvent0@CurrentLevel)',
  levelFile: level,
  onChanged: () {},
  onBack: () {},
);

void main() {
  for (final brightness in Brightness.values) {
    final theme = brightness == Brightness.light ? lightTheme : darkTheme;
    final scheme = theme.colorScheme;
    test('error and warning palettes remain readable in $brightness', () {
      expect(
        _contrast(scheme.onErrorContainer, scheme.errorContainer),
        greaterThanOrEqualTo(4.5),
      );
      expect(scheme.errorContainer, isNot(scheme.error));
      expect(
        _contrast(
          editorWarningBannerForeground(brightness),
          editorWarningBannerBackground(brightness),
        ),
        greaterThanOrEqualTo(4.5),
      );
    });

    for (final size in [const Size(360, 800), const Size(1400, 700)]) {
      testWidgets(
        'missing TideProperties warning is visible in $brightness at $size',
        (tester) async {
          tester.view.physicalSize = size;
          tester.view.devicePixelRatio = 1;
          addTearDown(tester.view.reset);
          final l10n = lookupAppLocalizations(const Locale('zh'));
          await tester.pumpWidget(_app(theme, _tidal(_level())));
          await tester.pumpAndSettle();
          final banner = find
              .ancestor(
                of: find.text(l10n.missingTideModule),
                matching: find.byType(Card),
              )
              .first;
          final background = tester.widget<Card>(banner).color!;
          for (final message in [
            l10n.missingTideModule,
            l10n.levelHasNoTideProperties,
          ]) {
            final text = tester.widget<Text>(find.text(message));
            expect(
              _contrast(text.style!.color!, background),
              greaterThanOrEqualTo(4.5),
            );
          }
          final icon = tester.widget<Icon>(
            find.descendant(of: banner, matching: find.byIcon(editorErrorIcon)),
          );
          expect(_contrast(icon.color!, background), greaterThanOrEqualTo(3));
          expect(tester.takeException(), isNull);
        },
      );
    }

    testWidgets('tide warning stays conditional in $brightness', (
      tester,
    ) async {
      final l10n = lookupAppLocalizations(const Locale('zh'));
      await tester.pumpWidget(_app(theme, _tidal(_level(hasTide: true))));
      await tester.pumpAndSettle();
      expect(find.text(l10n.missingTideModule), findsNothing);
      expect(find.text(l10n.levelHasNoTideProperties), findsNothing);
      expect(tester.takeException(), isNull);
    });

    for (final locale in ['zh', 'en', 'ru']) {
      testWidgets('shared $locale warning wraps and contrasts in $brightness', (
        tester,
      ) async {
        tester.view.physicalSize = const Size(360, 800);
        tester.view.devicePixelRatio = 1;
        addTearDown(tester.view.reset);
        final l10n = lookupAppLocalizations(Locale(locale));
        await tester.pumpWidget(
          _app(
            theme,
            Scaffold(
              body: SingleChildScrollView(
                child: EditorWarningBanner(
                    title: l10n.tunnelExpeditionCompatibilityWarningTitle,
                  message: l10n.speedUpTileCompatibilityWarning,
                ),
              ),
            ),
            locale: locale,
            scale: 1.8,
          ),
        );
        await tester.pumpAndSettle();
        final background = tester.widget<Card>(find.byType(Card)).color!;
        for (final message in [
            l10n.tunnelExpeditionCompatibilityWarningTitle,
          l10n.speedUpTileCompatibilityWarning,
        ]) {
          final text = tester.widget<Text>(find.text(message));
          expect(
            _contrast(text.style!.color!, background),
            greaterThanOrEqualTo(4.5),
          );
        }
        expect(tester.takeException(), isNull);
      });
    }
  }
}
