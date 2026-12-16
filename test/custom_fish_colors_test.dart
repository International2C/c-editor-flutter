import 'dart:math' as math;

import 'package:c_editor/data/pvz_models.dart';
import 'package:c_editor/l10n/app_localizations.dart';
import 'package:c_editor/screens/editor/others/custom_fish_properties_screen.dart';
import 'package:c_editor/screens/select/fish_selection_screen.dart';
import 'package:c_editor/theme/app_theme.dart';
import 'package:c_editor/widgets/editor_components.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

double _contrast(Color foreground, Color background) {
  final visible = Color.alphaBlend(foreground, background).computeLuminance();
  final base = background.computeLuminance();
  return (math.max(visible, base) + .05) / (math.min(visible, base) + .05);
}

Widget _app(ThemeData theme, Widget child) => MaterialApp(
  theme: theme,
  locale: const Locale('zh'),
  supportedLocales: AppLocalizations.supportedLocales,
  localizationsDelegates: AppLocalizations.localizationsDelegates,
  home: child,
);

void main() {
  for (final brightness in Brightness.values) {
    final theme = brightness == Brightness.light ? lightTheme : darkTheme;
    final l10n = lookupAppLocalizations(const Locale('zh'));

    testWidgets('custom fish headings and header are readable in $brightness', (
      tester,
    ) async {
      tester.view.physicalSize = const Size(760, 1200);
      tester.view.devicePixelRatio = 1;
      addTearDown(tester.view.reset);
      final level = PvzLevelFile(
        objects: [
          PvzObject(
            aliases: ['hermitcrab_1'],
            objClass: 'CreatureType',
            objData: {
              'TypeName': 'hermitcrab',
              'Properties': 'RTID(hermitcrab_props_1@CurrentLevel)',
            },
          ),
          PvzObject(
            aliases: ['hermitcrab_props_1'],
            objClass: 'CreatureProperties',
            objData: {
              'Speed': 0,
              'Scarerect': {'mX': 10, 'mY': 10, 'mWidth': 32, 'mHeight': 30},
              'ArtCenter': {'x': -31, 'y': 33},
            },
          ),
        ],
      );
      await tester.pumpWidget(
        _app(
          theme,
          CustomFishPropertiesScreen(
            rtid: 'RTID(hermitcrab_1@CurrentLevel)',
            levelFile: level,
            onChanged: () {},
            onBack: () {},
          ),
        ),
      );
      await tester.pumpAndSettle();
      final bar = tester.widget<AppBar>(find.byType(AppBar));
      expect(
        _contrast(bar.foregroundColor!, bar.backgroundColor!),
        greaterThanOrEqualTo(4.5),
      );
      for (final heading in [
        l10n.aliasLabel,
        l10n.baseStats,
        l10n.hitPosition,
      ]) {
        final text = tester.widget<Text>(
          find.byWidgetPredicate(
            (widget) =>
                widget is Text &&
                widget.data == heading &&
                widget.style?.fontWeight == FontWeight.bold,
          ),
        );
        expect(
          _contrast(text.style!.color!, theme.colorScheme.surface),
          greaterThanOrEqualTo(4.5),
        );
      }
      for (final icon in [Icons.aspect_ratio, Icons.center_focus_strong]) {
        final color = tester.widget<Icon>(find.byIcon(icon)).color!;
        expect(
          _contrast(color, theme.colorScheme.surface),
          greaterThanOrEqualTo(4.5),
        );
      }
      await tester.tap(find.byIcon(Icons.help_outline));
      await tester.pumpAndSettle();
      final helpTitle = tester.widget<Text>(find.text(l10n.customFish));
      expect(
        _contrast(helpTitle.style!.color!, theme.colorScheme.surface),
        greaterThanOrEqualTo(4.5),
      );
      expect(tester.takeException(), isNull);
    });

    testWidgets(
      'fish picker search shares the readable header in $brightness',
      (tester) async {
        await tester.pumpWidget(
          _app(
            theme,
            FishSelectionScreen(
              stateBucketId: 'contrast-${brightness.name}',
              onFishSelected: (_) {},
              onBack: () {},
            ),
          ),
        );
        await tester.pumpAndSettle();
        final bar = tester.widget<AppBar>(find.byType(AppBar));
        expect(
          _contrast(bar.foregroundColor!, bar.backgroundColor!),
          greaterThanOrEqualTo(4.5),
        );
        final search = tester.widget<AppBarSearchField>(
          find.byType(AppBarSearchField),
        );
        expect(search.foregroundColor, bar.foregroundColor);
        expect(tester.takeException(), isNull);
      },
    );
  }
}
