import 'dart:convert';

import 'package:c_editor/data/time_energy_module_data.dart';
import 'package:c_editor/data/time_energy_trajectory.dart';
import 'package:c_editor/l10n/app_localizations.dart';
import 'package:c_editor/screens/editor/modules/time_energy_trajectory_screen.dart';
import 'package:c_editor/theme/app_theme.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

TimeEnergyModuleData _data(
  List<Map<String, Object>> triggers, {
  num max = 100,
}) => TimeEnergyModuleData.fromJson({
  'TimeEnergyValueMax': max,
  'TimeEnergyTriggers': triggers,
});

Map<String, Object> _trigger(String type, num min, num max, num cooldown) => {
  'TriggerType': type,
  'TriggerRange': {'Min': min, 'Max': max},
  'Cooldown': cooldown,
};

String _displayNumber(num value) =>
    value.toStringAsFixed(2).replaceFirst(RegExp(r'\.?0+$'), '');

double _contrast(Color first, Color second) {
  final a = first.computeLuminance();
  final b = second.computeLuminance();
  return a > b ? (a + .05) / (b + .05) : (b + .05) / (a + .05);
}

void main() {
  test('default trajectory uses one shared cooldown across all events', () {
    final preview = TimeEnergyTrajectory(TimeEnergyModuleData());
    expect(preview.duration, 300);
    expect(preview.truncated, isFalse);
    expect(preview.activations.take(4).map((a) => a.index), [0, 0, 1, 2]);
    expect(preview.activations[2].time, closeTo(90, .2));
    expect(preview.activations[3].time, closeTo(98, .2));
    for (var i = 1; i < preview.activations.length; i++) {
      // All types, including repeated wormholes, use the previous deadline.
      expect(
        preview.activations[i].time,
        greaterThan(preview.activations[i - 1].cooldownEnd),
      );
    }
    expect(preview.cooldownRemainingAt(0), 0);
    final wormhole = preview.estimateFor(0);
    expect(wormhole.minCount, 2);
    expect(wormhole.maxCount, 3);
    for (final index in [1, 2]) {
      final portal = preview.estimateFor(index);
      expect(portal.isBoundarySensitive, isTrue);
      expect(portal.minCount, 0);
      expect(portal.maxCount, 1);
    }
  });

  test('overlapping and duplicate types retain list priority', () {
    final preview = TimeEnergyTrajectory(
      _data([
        _trigger('portal', .5, .8, 10),
        _trigger('portal', .5, .8, 1),
        _trigger('wormhole', .1, .4, 25),
      ]),
    );
    expect(preview.activations.first.index, 0);
    expect(preview.activations.any((a) => a.index == 1), isFalse);
    expect(preview.activations.any((a) => a.index == 2), isTrue);
    expect(preview.activations.every((a) => a.time < 100), isTrue);
  });

  test('shared cooldown can skip a whole eligible window', () {
    final preview = TimeEnergyTrajectory(
      _data([
        _trigger('portal', .8, .9, 50),
        _trigger('wormhole', .5, .6, 5),
        _trigger('blackhole', .2, .3, 20),
      ]),
    );
    expect(preview.activations.map((a) => a.index), [0, 2]);
    expect(preview.activations.first.time, closeTo(10, .1));
    expect(preview.activations.last.time, closeTo(70, .1));
  });

  test('depletion is checked before an event at exactly zero energy', () {
    final preview = TimeEnergyTrajectory(
      _data([_trigger('blackhole', 0, 0, 1)], max: 1),
    );
    expect(preview.truncated, isFalse);
    expect(preview.activations, isEmpty);
    expect(preview.estimateFor(0).maxCount, 0);
  });

  test(
    'float endpoints are inclusive without an epsilon outside the range',
    () {
      // Exact float32 ratio after the first 1/30-second update at M=1.
      const firstRatio = 0.9666666388511658;
      final exact = TimeEnergyTrajectory(
        _data([_trigger('portal', firstRatio, firstRatio, 1)], max: 1),
      );
      expect(exact.activations, hasLength(1));
      expect(exact.activations.single.time, closeTo(1 / 30, 1e-7));
      final preview = TimeEnergyTrajectory(
        _data([_trigger('portal', 1, 1, 1)], max: 1),
      );
      // The first simulated update has already consumed energy; it is not full.
      expect(preview.activations, isEmpty);
      expect(preview.truncated, isFalse);
    },
  );

  test('HUD formula, snapshot and invalid maximum are safe', () {
    final source = _data([], max: 300);
    final before = jsonEncode(source.toJson());
    final preview = TimeEnergyTrajectory(source);
    expect(preview.hudAt(0), 99);
    expect(preview.hudAt(60), 80);
    expect(preview.hudAt(298), 0);
    expect(preview.energyAt(400), 0);
    expect(jsonEncode(source.toJson()), before);
    source.maxValue = 30;
    expect(preview.duration, 300);
    final invalid = TimeEnergyTrajectory(_data([], max: 0));
    expect(invalid.validMaximum, isFalse);
    expect(invalid.activations, isEmpty);
    expect(invalid.energyAt(0), 0);
    expect(invalid.hudAt(0), 0);
  });

  test(
    'zero cooldown shows ranges without inventing frame-dependent counts',
    () {
      final preview = TimeEnergyTrajectory(
        _data([_trigger('portal', .1, .8, 0)]),
      );
      expect(preview.hasZeroCooldown, isTrue);
      expect(preview.windows, hasLength(1));
      expect(preview.canPredictActivations, isFalse);
      expect(preview.activations, isEmpty);
    },
  );

  test(
    'invalid or unknown events are preserved and not silently simulated',
    () {
      final source = _data([
        _trigger('future', 0, 1, 10),
        _trigger('portal', .8, .2, 10),
        _trigger('blackhole', 0, 1, 10),
      ]);
      final original = source.toJson();
      final preview = TimeEnergyTrajectory(source);
      expect(preview.hasInvalidTriggers, isTrue);
      expect(preview.windows.single.index, 2);
      expect(preview.activations, isEmpty);
      expect(source.toJson(), original);
    },
  );

  test('very small cooldowns have bounded preview cost', () {
    final preview = TimeEnergyTrajectory(
      _data([_trigger('wormhole', 0, 1, .000001)]),
      activationLimit: 20,
    );
    expect(preview.activations, hasLength(20));
    expect(preview.truncated, isTrue);
  });

  test(
    'step limits and native float stagnation report incomplete estimates',
    () {
      final limited = TimeEnergyTrajectory(
        _data([_trigger('portal', .1, .2, 1)]),
        simulationStepLimit: 10,
      );
      expect(limited.truncated, isTrue);
      final stagnant = TimeEnergyTrajectory(
        _data([_trigger('portal', 0, 1, 1)], max: 1e20),
      );
      expect(stagnant.truncated, isTrue);
      final overflow = TimeEnergyTrajectory(
        _data([_trigger('portal', 0, 1, 1)], max: 1e100),
      );
      expect(overflow.truncated, isTrue);
    },
  );

  test('malformed imported numbers are not replaced by editor defaults', () {
    final raw = {
      'TimeEnergyValueMax': 300,
      'TimeEnergyTriggers': [
        {
          'TriggerType': 'portal',
          'TriggerRange': {'Min': 'bad', 'Max': .8},
          'Cooldown': 30,
        },
      ],
    };
    final source = TimeEnergyModuleData.fromJson(raw);
    final preview = TimeEnergyTrajectory(source);
    expect(preview.hasInvalidTriggers, isTrue);
    expect(preview.canPredictActivations, isFalse);
    expect(preview.activations, isEmpty);
    expect(source.toJson(), raw);
    final invalidMaximum = TimeEnergyTrajectory(
      TimeEnergyModuleData.fromJson({'TimeEnergyValueMax': 'bad'}),
    );
    expect(invalidMaximum.validMaximum, isFalse);
  });

  testWidgets(
    'boundary-sensitive portals show sampled counts instead of no activation',
    (tester) async {
      await tester.pumpWidget(
        MaterialApp(
          localizationsDelegates: AppLocalizations.localizationsDelegates,
          supportedLocales: AppLocalizations.supportedLocales,
          home: TimeEnergyTrajectoryScreen(data: TimeEnergyModuleData()),
        ),
      );
      await tester.pumpAndSettle();
      await tester.drag(find.byType(ListView), const Offset(0, -1300));
      await tester.pumpAndSettle();
      final l10n = lookupAppLocalizations(const Locale('en'));
      expect(
        find.text(l10n.timeEnergyTrajectoryVariableFires(0, 1)),
        findsNWidgets(2),
      );
      expect(find.text(l10n.timeEnergyTrajectoryNoFires), findsNothing);
      expect(tester.takeException(), isNull);
    },
  );

  testWidgets(
    'truncated prediction does not label uncomputed events as skipped',
    (tester) async {
      final source = _data([
        _trigger('wormhole', 0, 1, .000001),
        _trigger('portal', .2, .3, 10),
      ]);
      await tester.pumpWidget(
        MaterialApp(
          localizationsDelegates: AppLocalizations.localizationsDelegates,
          supportedLocales: AppLocalizations.supportedLocales,
          home: TimeEnergyTrajectoryScreen(data: source),
        ),
      );
      await tester.pumpAndSettle();
      await tester.drag(find.byType(ListView), const Offset(0, -1800));
      await tester.pumpAndSettle();
      final l10n = lookupAppLocalizations(const Locale('en'));
      expect(find.text(l10n.timeEnergyTrajectoryNoFires), findsNothing);
      expect(find.text(l10n.timeEnergyTrajectoryTruncated), findsOneWidget);
      expect(tester.takeException(), isNull);
    },
  );

  for (final locale in ['zh', 'en', 'ru']) {
    for (final boundarySensitive in [false, true]) {
      testWidgets(
        '$locale estimates separate counts and individually formatted times: boundary=$boundarySensitive',
        (tester) async {
          tester.view.physicalSize = const Size(360, 900);
          tester.view.devicePixelRatio = 1;
          addTearDown(tester.view.reset);
          final source = boundarySensitive
              ? TimeEnergyModuleData()
              : _data([_trigger('blackhole', 0, 1, 30)]);
          final original = jsonEncode(source.toJson());
          final screen = TimeEnergyTrajectoryScreen(data: source);
          final trajectory = screen.trajectory;
          final activations = trajectory.activations
              .where((activation) => activation.index == 0)
              .toList();
          final estimate = trajectory.estimateFor(0);
          expect(estimate.isBoundarySensitive, boundarySensitive);
          expect(activations, isNotEmpty);
          final l10n = lookupAppLocalizations(Locale(locale));
          await tester.pumpWidget(
            MaterialApp(
              locale: Locale(locale),
              theme: darkTheme,
              localizationsDelegates: AppLocalizations.localizationsDelegates,
              supportedLocales: AppLocalizations.supportedLocales,
              builder: (context, child) => MediaQuery(
                data: MediaQuery.of(
                  context,
                ).copyWith(textScaler: const TextScaler.linear(1.6)),
                child: child!,
              ),
              home: screen,
            ),
          );
          await tester.pumpAndSettle();
          final countFinder = find.byKey(
            const ValueKey('timeEnergyTrajectoryEventCount0'),
          );
          await tester.scrollUntilVisible(
            countFinder,
            180,
            scrollable: find.byType(Scrollable).first,
          );
          final timesFinder = find.byKey(
            const ValueKey('timeEnergyTrajectoryEventTimes0'),
          );
          final count = tester.widget<Text>(countFinder);
          final times = tester.widget<Text>(timesFinder);
          expect(
            count.data,
            boundarySensitive
                ? l10n.timeEnergyTrajectoryVariableFires(
                    estimate.minCount,
                    estimate.maxCount,
                  )
                : l10n.timeEnergyTrajectoryFires(activations.length),
          );
          final formattedTimes = activations
              .take(12)
              .map(
                (activation) =>
                    l10n.timeEnergyElapsed(_displayNumber(activation.time)),
              )
              .join(', ');
          expect(
            times.data,
            l10n.timeEnergyTrajectoryExampleTimes(
              '$formattedTimes${activations.length > 12 ? ', …' : ''}',
            ),
          );
          expect(
            tester.getRect(timesFinder).top,
            greaterThanOrEqualTo(tester.getRect(countFinder).bottom),
          );
          for (final redundantNotice in [
            '触发次数和时间均为估算',
            'Activations are estimates and may change near range boundaries.',
            'Срабатывания рассчитаны приблизительно и могут меняться у границ диапазонов.',
          ]) {
            expect(find.textContaining(redundantNotice), findsNothing);
          }
          expect(jsonEncode(source.toJson()), original);
          expect(tester.takeException(), isNull);
        },
      );
    }

    testWidgets('read-only energy scrubbing fits narrow $locale large text', (
      tester,
    ) async {
      tester.view.physicalSize = const Size(360, 800);
      tester.view.devicePixelRatio = 1;
      addTearDown(tester.view.reset);
      final source = _data([_trigger('portal', 0, 1, 30)], max: 300);
      final original = source.toJson();
      final l10n = lookupAppLocalizations(Locale(locale));
      await tester.pumpWidget(
        MaterialApp(
          locale: Locale(locale),
          localizationsDelegates: AppLocalizations.localizationsDelegates,
          supportedLocales: AppLocalizations.supportedLocales,
          builder: (context, child) => MediaQuery(
            data: MediaQuery.of(
              context,
            ).copyWith(textScaler: const TextScaler.linear(1.8)),
            child: child!,
          ),
          home: TimeEnergyTrajectoryScreen(data: source),
        ),
      );
      await tester.pumpAndSettle();
      expect(find.text(l10n.timeEnergyTrajectory), findsOneWidget);
      expect(find.text(l10n.timeEnergyTrajectoryAssumptions), findsNothing);
      expect(find.text(l10n.timeEnergyTrajectoryLegend), findsNothing);
      await tester.tap(find.byKey(const ValueKey('timeEnergyTrajectoryHelp')));
      await tester.pumpAndSettle();
      expect(find.text(l10n.timeEnergyTrajectoryHelpTitle), findsOneWidget);
      expect(
        find.text('• ${l10n.timeEnergyTrajectoryAssumptionsTitle}'),
        findsOneWidget,
      );
      expect(
        find.text('• ${l10n.timeEnergyTrajectoryLegendTitle}'),
        findsOneWidget,
      );
      expect(find.text(l10n.timeEnergyTrajectoryAssumptions), findsOneWidget);
      expect(find.text(l10n.timeEnergyTrajectoryLegend), findsOneWidget);
      expect(tester.takeException(), isNull);
      await tester.tap(find.text(l10n.helpDialogGotIt));
      await tester.pumpAndSettle();
      expect(find.text(l10n.timeEnergyTrajectoryAssumptions), findsNothing);
      expect(find.text(l10n.timeEnergyTrajectoryLegend), findsNothing);
      final sliderFinder = find.byKey(
        const ValueKey('timeEnergyTrajectorySlider'),
      );
      await tester.scrollUntilVisible(
        sliderFinder,
        150,
        scrollable: find.descendant(
          of: find.byType(ListView),
          matching: find.byType(Scrollable),
        ),
      );
      final slider = tester.widget<Slider>(sliderFinder);
      slider.onChanged!(60);
      await tester.pumpAndSettle();
      expect(
        find.text(l10n.timeEnergyCurrentEnergy('240', '80')),
        findsOneWidget,
      );
      slider.onChanged!(300);
      await tester.pumpAndSettle();
      expect(find.text(l10n.timeEnergyTrajectoryDepleted), findsOneWidget);
      expect(source.toJson(), original);
      await tester.drag(find.byType(ListView), const Offset(0, -1500));
      await tester.pumpAndSettle();
      expect(tester.takeException(), isNull);
    });
  }

  for (final brightness in Brightness.values) {
    testWidgets('black hole text and chart retain $brightness purple accents', (
      tester,
    ) async {
      final theme = brightness == Brightness.dark ? darkTheme : lightTheme;
      final expectedColor = brightness == Brightness.dark
          ? const Color(0xFFCEB6FF)
          : const Color(0xFF673AB7);
      await tester.pumpWidget(
        MaterialApp(
          theme: theme,
          localizationsDelegates: AppLocalizations.localizationsDelegates,
          supportedLocales: AppLocalizations.supportedLocales,
          home: TimeEnergyTrajectoryScreen(
            data: _data([_trigger('blackhole', 0, 1, 30)]),
          ),
        ),
      );
      await tester.pumpAndSettle();
      final titleFinder = find.byKey(
        const ValueKey('timeEnergyTrajectoryEventTitle0'),
      );
      await tester.scrollUntilVisible(
        titleFinder,
        150,
        scrollable: find.byType(Scrollable).first,
      );
      final color = tester.widget<Text>(titleFinder).style!.color!;
      final chartFinder = find.byKey(
        const ValueKey('timeEnergyTrajectoryEventChart0'),
      );
      final chart = tester.widget<CustomPaint>(chartFinder);
      expect((chart.painter as dynamic).color, color);
      expect(color, expectedColor);
      if (brightness == Brightness.dark) {
        expect(color, isNot(purpleHeaderColor(brightness)));
      }
      expect(
        chartFinder,
        paints
          ..rrect(color: expectedColor.withValues(alpha: 0.3))
          ..circle(color: expectedColor, radius: 3.5)
          ..line(color: expectedColor, strokeWidth: 2),
      );
      expect(
        _contrast(color, theme.colorScheme.surface),
        greaterThanOrEqualTo(brightness == Brightness.dark ? 7 : 4.5),
      );
      expect(tester.takeException(), isNull);
    });
  }
}
