import 'dart:math' as math;
import 'dart:typed_data';

import 'package:c_editor/data/time_energy_module_data.dart';

/// A trigger's inclusive energy range expressed in elapsed game seconds.
class TimeEnergyWindow {
  const TimeEnergyWindow({
    required this.index,
    required this.start,
    required this.end,
  });

  final int index;
  final double start;
  final double end;
}

class TimeEnergyActivation {
  const TimeEnergyActivation(
    this.index,
    this.time,
    this.cooldown, {
    double? cooldownEnd,
  }) : cooldownEnd = cooldownEnd ?? time + cooldown;
  final int index;
  final double time;
  final double cooldown;
  final double cooldownEnd;
}

/// Counts across the sampled update intervals, not bounds on real gameplay.
class TimeEnergyActivationEstimate {
  const TimeEnergyActivationEstimate(this.minCount, this.maxCount);
  final int minCount;
  final int maxCount;
  bool get isBoundarySensitive => minCount != maxCount;
}

class _TriggerRule {
  const _TriggerRule(this.index, this.min, this.max, this.cooldown);
  final int index;
  final double min;
  final double max;
  final double cooldown;
}

/// Baseline preview: full energy and one energy unit drained per game second.
/// Native float arithmetic and strict shared deadlines are sampled at several
/// update intervals. These samples do not reproduce the game's frame schedule.
/// No Plant Food or external energy effects are included.
/// Zero cooldown depends on the game's update rate, so only ranges are shown
/// when such a trigger exists. Imported unknown/invalid triggers also disable
/// occurrence prediction rather than silently altering priority or timing.
class TimeEnergyTrajectory {
  TimeEnergyTrajectory(
    TimeEnergyModuleData source, {
    int activationLimit = 2000,
    int simulationStepLimit = 180000,
  }) : data = TimeEnergyModuleData.fromJson(source.toJson()) {
    final maximum = data.toJson()['TimeEnergyValueMax'];
    _duration = maximum is num ? maximum.toDouble() : 0;
    final duration = this.duration;
    if (!duration.isFinite || duration <= 0) return;
    for (var i = 0; i < data.triggers.length; i++) {
      final trigger = data.triggers[i];
      final raw = trigger.toJson();
      final range = raw['TriggerRange'];
      if (range is! Map ||
          range['Min'] is! num ||
          range['Max'] is! num ||
          raw['Cooldown'] is! num) {
        hasInvalidTriggers = true;
        continue;
      }
      final min = (range['Min'] as num).toDouble();
      final max = (range['Max'] as num).toDouble();
      final cooldown = (raw['Cooldown'] as num).toDouble();
      if (!timeEnergyTriggerTypes.contains(trigger.type) ||
          !min.isFinite ||
          !max.isFinite ||
          min < 0 ||
          max > 1 ||
          min > max ||
          !cooldown.isFinite ||
          cooldown < 0) {
        hasInvalidTriggers = true;
        continue;
      }
      windows.add(
        TimeEnergyWindow(
          index: i,
          start: duration * (1 - max),
          end: duration * (1 - min),
        ),
      );
      if (cooldown == 0) hasZeroCooldown = true;
    }
    if (!canPredictActivations) return;

    final rounding = Float32List(1);
    double float32(double value) => (rounding..[0] = value)[0];
    final maximum32 = float32(duration);
    final rules = [
      for (var i = 0; i < data.triggers.length; i++)
        _TriggerRule(
          i,
          float32(data.triggers[i].rangeMin.toDouble()),
          float32(data.triggers[i].rangeMax.toDouble()),
          float32(data.triggers[i].cooldown.toDouble()),
        ),
    ];
    if (rules.isEmpty) return;
    if (!maximum32.isFinite ||
        maximum32 <= 0 ||
        rules.any((rule) => !rule.cooldown.isFinite)) {
      truncated = true;
      return;
    }
    for (final updatesPerSecond in const [30, 60, 120]) {
      final sample = <TimeEnergyActivation>[];
      _samples.add(sample);
      final dt = float32(1 / updatesPerSecond);
      var now = 0.0;
      var energy = maximum32;
      var cooldownEnd = 0.0;
      var checks = 0;
      var depleted = false;
      for (var step = 0; step < simulationStepLimit; step++) {
        final nextTime = float32(now + dt);
        final nextEnergy = math.max(0.0, float32(energy - dt));
        // Very large imported values can stop advancing in native precision.
        if (nextTime <= now || nextEnergy == energy) break;
        now = nextTime;
        energy = nextEnergy;
        if (energy <= 0) {
          depleted = true;
          break;
        }
        if (now <= cooldownEnd) continue;
        final ratio = float32(energy / maximum32);
        for (final rule in rules) {
          if (++checks > 3000000) break;
          // No epsilon: the native range includes its exact float endpoints.
          if (rule.min <= ratio && ratio <= rule.max) {
            if (sample.length >= activationLimit) break;
            cooldownEnd = float32(now + rule.cooldown);
            sample.add(
              TimeEnergyActivation(
                rule.index,
                now,
                rule.cooldown,
                cooldownEnd: cooldownEnd,
              ),
            );
            // With nonnegative cooldowns, later rules fail the same deadline.
            break;
          }
        }
        if (checks > 3000000 || sample.length >= activationLimit) break;
      }
      if (!depleted) truncated = true;
    }
    activations.addAll(_samples.first);
  }

  final TimeEnergyModuleData data;
  late final double _duration;
  final windows = <TimeEnergyWindow>[];
  final activations = <TimeEnergyActivation>[];
  final _samples = <List<TimeEnergyActivation>>[];
  bool hasInvalidTriggers = false;
  bool hasZeroCooldown = false;
  bool truncated = false;

  double get duration => _duration;
  bool get validMaximum => duration.isFinite && duration > 0;
  bool get canPredictActivations =>
      validMaximum && !hasInvalidTriggers && !hasZeroCooldown;

  TimeEnergyActivationEstimate estimateFor(int index) {
    final counts = [
      for (final sample in _samples)
        sample.where((activation) => activation.index == index).length,
    ];
    if (counts.isEmpty) return const TimeEnergyActivationEstimate(0, 0);
    return TimeEnergyActivationEstimate(
      counts.reduce(math.min),
      counts.reduce(math.max),
    );
  }

  // The energy panel shows the ideal natural-drain curve, not a sampled frame.
  // Its labels distinguish these values from the reference event trajectory.
  double energyAt(double time) =>
      validMaximum ? (duration - time).clamp(0, duration) : 0;
  int hudAt(double time) => validMaximum
      ? math.min(99, (energyAt(time) / duration * 100 + 1e-10).floor())
      : 0;

  double cooldownRemainingAt(double time) {
    for (final activation in activations.reversed) {
      if (activation.time <= time) {
        return math.max(0, activation.cooldownEnd - time);
      }
    }
    return 0;
  }
}
