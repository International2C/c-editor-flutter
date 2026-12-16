import 'package:flutter/material.dart';

/// Stable semantic colors shared by the minigame overview statistics.
enum OverviewInfoTone {
  score,
  reward,
  duration,
  delay,
  speed,
  slowdown,
  health,
  tutorial,
  position,
  quantity,
  clockwise,
  counterclockwise,
}

Color overviewInfoColor(BuildContext context, OverviewInfoTone tone) {
  final dark = Theme.of(context).brightness == Brightness.dark;
  return switch (tone) {
    OverviewInfoTone.score =>
      dark ? Colors.deepOrange.shade200 : Colors.deepOrange.shade900,
    OverviewInfoTone.reward =>
      dark ? Colors.amber.shade300 : const Color(0xFF8D6500),
    OverviewInfoTone.duration =>
      dark ? Colors.orange.shade200 : const Color(0xFFAD4C00),
    OverviewInfoTone.delay ||
    OverviewInfoTone.speed ||
    OverviewInfoTone.clockwise =>
      dark ? Colors.lightBlue.shade200 : Colors.blue.shade800,
    OverviewInfoTone.slowdown || OverviewInfoTone.counterclockwise =>
      dark ? Colors.deepPurple.shade200 : Colors.deepPurple.shade700,
    OverviewInfoTone.health => dark ? Colors.red.shade200 : Colors.red.shade800,
    OverviewInfoTone.tutorial =>
      dark ? Colors.green.shade300 : Colors.green.shade800,
    OverviewInfoTone.position =>
      dark ? Colors.teal.shade200 : Colors.teal.shade800,
    OverviewInfoTone.quantity =>
      dark ? Colors.indigo.shade200 : Colors.indigo.shade700,
  };
}

/// Repeated configurations keep a stable accent for each position in the list.
Color overviewConfigurationColor(BuildContext context, int index) {
  const tones = [
    OverviewInfoTone.score,
    OverviewInfoTone.speed,
    OverviewInfoTone.slowdown,
    OverviewInfoTone.position,
  ];
  return overviewInfoColor(context, tones[index % tones.length]);
}
