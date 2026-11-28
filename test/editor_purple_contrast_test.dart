import 'package:c_editor/data/pvz_models.dart';
import 'package:c_editor/l10n/app_localizations.dart';
import 'package:c_editor/screens/editor/modules/pickup_collectable_tutorial_screen.dart';
import 'package:c_editor/screens/editor/modules/rift_theme_module_screen.dart';
import 'package:c_editor/screens/editor/modules/zombie_sun_drop_module_screen.dart';
import 'package:c_editor/screens/editor/modules/level_escalation_module_screen.dart';
import 'package:c_editor/screens/editor/modules/wave_manager_module_screen.dart';
import 'package:c_editor/screens/editor/modules/wave_generator_module_screen.dart';
import 'package:c_editor/screens/select/rift_theme_selection_screen.dart';
import 'package:c_editor/theme/app_theme.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

double _contrast(Color first, Color second) {
  final a = Color.alphaBlend(first, second).computeLuminance();
  final b = second.computeLuminance();
  return a > b ? (a + .05) / (b + .05) : (b + .05) / (a + .05);
}

void main() {
  test('purple accents contrast with dark editor cards and surfaces', () {
    final scheme = darkTheme.colorScheme;
    for (final background in [scheme.surface, scheme.surfaceContainerHighest]) {
      expect(_contrast(pvzPurpleDark, background), greaterThanOrEqualTo(7));
    }
    expect(
      _contrast(pvzPurpleLight, lightTheme.colorScheme.surface),
      greaterThanOrEqualTo(4.5),
    );
  });

  test(
    'purple headers and their subtitles have separate readable palettes',
    () {
      for (final brightness in Brightness.values) {
        final background = purpleHeaderColor(brightness);
        final foreground = purpleOnHeaderColor(brightness);
        expect(_contrast(foreground, background), greaterThanOrEqualTo(4.5));
        expect(
          _contrast(foreground.withValues(alpha: .85), background),
          greaterThanOrEqualTo(4.5),
        );
      }
      expect(purpleHeaderColor(Brightness.dark), pvzPurpleDarkHeader);
      expect(purpleHeaderColor(Brightness.dark), isNot(pvzPurpleDark));
    },
  );

  for (final brightness in Brightness.values) {
    final theme = brightness == Brightness.dark ? darkTheme : lightTheme;
    for (final screen in [
      'rift',
      'sun',
      'pickup',
      'riftSelection',
      'waveManager',
      'waveGenerator',
      'escalation',
    ]) {
      testWidgets('$screen purple header stays readable in $brightness', (
        tester,
      ) async {
        tester.view.physicalSize = const Size(800, 1200);
        tester.view.devicePixelRatio = 1;
        addTearDown(tester.view.reset);
        final level = PvzLevelFile(objects: []);
        final home = switch (screen) {
          'rift' => RiftThemeModuleScreen(
            rtid: 'RTID(Rift@CurrentLevel)',
            levelFile: level,
            onChanged: () {},
            onBack: () {},
          ),
          'sun' => ZombieSunDropModuleScreen(
            rtid: 'RTID(SunDrop@CurrentLevel)',
            levelFile: level,
            onChanged: () {},
            onBack: () {},
            onRequestZombieSelection: (_) {},
          ),
          'pickup' => PickupCollectableTutorialScreen(
            rtid: 'RTID(Pickup@CurrentLevel)',
            levelFile: level,
            onChanged: () {},
            onBack: () {},
            onRequestZombieSelection: (_) {},
          ),
          'waveManager' => WaveManagerModuleScreen(
            rtid: 'RTID(Waves@CurrentLevel)',
            levelFile: level,
            onChanged: () {},
            onBack: () {},
            onRequestZombieSelection: (_) {},
            onOpenWaveTimeline: () {},
          ),
          'waveGenerator' => WaveGeneratorModuleScreen(
            rtid: 'RTID(WaveGenerator@CurrentLevel)',
            levelFile: level,
            onChanged: () {},
            onBack: () {},
            onRequestZombieSelection: (_) {},
          ),
          'escalation' => LevelEscalationModuleScreen(
            rtid: 'RTID(Escalation@CurrentLevel)',
            levelFile: level,
            onChanged: () {},
            onBack: () {},
            onRequestZombieSelection: (_) {},
          ),
          _ => RiftThemeSelectionScreen(
            initialSelectedIds: const [],
            accentColor: brightness == Brightness.dark
                ? pvzPurpleDark
                : pvzPurpleLight,
            onThemesConfirmed: (_) {},
            onBack: () {},
          ),
        };
        await tester.pumpWidget(
          MaterialApp(
            theme: theme,
            locale: const Locale('zh'),
            localizationsDelegates: AppLocalizations.localizationsDelegates,
            supportedLocales: AppLocalizations.supportedLocales,
            home: home,
          ),
        );
        await tester.pumpAndSettle();
        final bar = tester.widget<AppBar>(find.byType(AppBar));
        expect(bar.backgroundColor, purpleHeaderColor(brightness));
        expect(
          _contrast(bar.foregroundColor!, bar.backgroundColor!),
          greaterThanOrEqualTo(4.5),
        );
        for (final button in tester.widgetList<FloatingActionButton>(
          find.byType(FloatingActionButton),
        )) {
          expect(
            _contrast(button.foregroundColor!, button.backgroundColor!),
            greaterThanOrEqualTo(4.5),
          );
        }
        expect(tester.takeException(), isNull);
      });
    }
  }
}
