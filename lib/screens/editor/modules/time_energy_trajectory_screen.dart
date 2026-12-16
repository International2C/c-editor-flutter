import 'dart:math' as math;

import 'package:c_editor/data/time_energy_module_data.dart';
import 'package:c_editor/data/time_energy_trajectory.dart';
import 'package:c_editor/l10n/app_localizations.dart';
import 'package:c_editor/theme/app_theme.dart'
    show pvzPurpleDark, pvzPurpleLight;
import 'package:c_editor/widgets/editor_components.dart'
    show HelpSectionData, showEditorHelpDialog;
import 'package:flutter/material.dart';

String _number(num value) =>
    value.toStringAsFixed(2).replaceFirst(RegExp(r'\.?0+$'), '');

String _triggerName(AppLocalizations l10n, String type) => switch (type) {
  'wormhole' => l10n.timeEnergyTriggerWormhole,
  'portal' => l10n.timeEnergyTriggerPortal,
  'blackhole' => l10n.timeEnergyTriggerBlackhole,
  _ => l10n.timeEnergyUnknownTrigger,
};

Color _triggerColor(ThemeData theme, String type) => switch (type) {
  'wormhole' => Colors.blue,
  'portal' => theme.colorScheme.primary,
  'blackhole' =>
    theme.brightness == Brightness.dark ? pvzPurpleDark : pvzPurpleLight,
  _ => theme.colorScheme.outline,
};

/// An independent, read-only snapshot; scrubbing never edits module settings.
class TimeEnergyTrajectoryScreen extends StatefulWidget {
  TimeEnergyTrajectoryScreen({super.key, required TimeEnergyModuleData data})
    : trajectory = TimeEnergyTrajectory(data);

  final TimeEnergyTrajectory trajectory;

  @override
  State<TimeEnergyTrajectoryScreen> createState() =>
      _TimeEnergyTrajectoryScreenState();
}

class _TimeEnergyTrajectoryScreenState
    extends State<TimeEnergyTrajectoryScreen> {
  double _time = 0;

  void _showHelp() {
    final l10n = AppLocalizations.of(context)!;
    showEditorHelpDialog(
      context,
      title: l10n.timeEnergyTrajectoryHelpTitle,
      sections: [
        HelpSectionData(
          title: l10n.timeEnergyTrajectoryAssumptionsTitle,
          body: l10n.timeEnergyTrajectoryAssumptions,
        ),
        HelpSectionData(
          title: l10n.timeEnergyTrajectoryLegendTitle,
          body: l10n.timeEnergyTrajectoryLegend,
        ),
      ],
    );
  }

  @override
  Widget build(BuildContext context) {
    final l10n = AppLocalizations.of(context)!;
    final theme = Theme.of(context);
    final trajectory = widget.trajectory;
    final duration = trajectory.duration;
    return Scaffold(
      appBar: AppBar(
        title: Text(l10n.timeEnergyTrajectory),
        actions: [
          IconButton(
            key: const ValueKey('timeEnergyTrajectoryHelp'),
            icon: const Icon(Icons.help_outline),
            tooltip: l10n.tooltipAboutSection,
            onPressed: _showHelp,
          ),
        ],
      ),
      body: !trajectory.validMaximum
          ? Center(child: Text(l10n.timeEnergyTrajectoryInvalidMaximum))
          : ListView(
              padding: const EdgeInsets.all(16),
              children: [
                Card(
                  child: Padding(
                    padding: const EdgeInsets.all(16),
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.stretch,
                      children: [
                        Text(
                          l10n.timeEnergyDrainRate,
                          style: theme.textTheme.titleMedium,
                        ),
                        const SizedBox(height: 8),
                        Text(l10n.timeEnergyDuration(_number(duration))),
                        Text(
                          l10n.timeEnergyPercentStep(_number(duration / 100)),
                        ),
                        const SizedBox(height: 24),
                        Text(l10n.timeEnergyTrajectoryEnergy),
                        const SizedBox(height: 8),
                        Semantics(
                          label: l10n.timeEnergyTrajectoryEnergy,
                          child: SizedBox(
                            height: 180,
                            child: Row(
                              children: [
                                const Column(
                                  mainAxisAlignment:
                                      MainAxisAlignment.spaceBetween,
                                  children: [Text('100%'), Text('0%')],
                                ),
                                const SizedBox(width: 8),
                                Expanded(
                                  child: CustomPaint(
                                    key: const ValueKey(
                                      'timeEnergyTrajectoryChart',
                                    ),
                                    painter: _EnergyPainter(
                                      progress: _time / duration,
                                      color: theme.colorScheme.primary,
                                      axisColor: theme.colorScheme.outline,
                                    ),
                                    child: const SizedBox.expand(),
                                  ),
                                ),
                              ],
                            ),
                          ),
                        ),
                        Row(
                          mainAxisAlignment: MainAxisAlignment.spaceBetween,
                          children: [
                            Expanded(child: Text(l10n.timeEnergyElapsed('0'))),
                            const SizedBox(width: 12),
                            Expanded(
                              child: Text(
                                l10n.timeEnergyElapsed(_number(duration)),
                                textAlign: TextAlign.end,
                              ),
                            ),
                          ],
                        ),
                        const SizedBox(height: 16),
                        Text(
                          l10n.timeEnergyElapsed(_number(_time)),
                          style: theme.textTheme.titleMedium,
                        ),
                        Text(
                          l10n.timeEnergyCurrentEnergy(
                            _number(trajectory.energyAt(_time)),
                            trajectory.hudAt(_time).toString().padLeft(2, '0'),
                          ),
                          key: const ValueKey('timeEnergyTrajectoryReadout'),
                        ),
                        if (_time >= duration)
                          Text(l10n.timeEnergyTrajectoryDepleted)
                        else if (trajectory.canPredictActivations &&
                            !trajectory.truncated)
                          Text(
                            trajectory.cooldownRemainingAt(_time) > 0
                                ? l10n.timeEnergyTrajectoryCooling(
                                    _number(
                                      trajectory.cooldownRemainingAt(_time),
                                    ),
                                  )
                                : l10n.timeEnergyTrajectoryReady,
                          ),
                        Slider(
                          key: const ValueKey('timeEnergyTrajectorySlider'),
                          value: _time,
                          min: 0,
                          max: duration,
                          label: l10n.timeEnergyElapsed(_number(_time)),
                          onChanged: (value) => setState(() => _time = value),
                        ),
                        Text(l10n.timeEnergyTrajectoryCursorHint),
                      ],
                    ),
                  ),
                ),
                const SizedBox(height: 24),
                Text(
                  l10n.timeEnergyTrajectoryEvents,
                  style: theme.textTheme.titleLarge,
                ),
                const SizedBox(height: 8),
                if (trajectory.hasZeroCooldown)
                  _notice(l10n.timeEnergyTrajectoryZeroCooldown),
                if (trajectory.hasInvalidTriggers)
                  _notice(l10n.timeEnergyTrajectoryInvalid),
                if (trajectory.truncated)
                  _notice(l10n.timeEnergyTrajectoryTruncated),
                for (final window in trajectory.windows)
                  _eventCard(context, window),
              ],
            ),
    );
  }

  Widget _notice(String text) => Padding(
    padding: const EdgeInsets.symmetric(vertical: 8),
    child: Text(text),
  );

  Widget _eventCard(BuildContext context, TimeEnergyWindow window) {
    final l10n = AppLocalizations.of(context)!;
    final theme = Theme.of(context);
    final trajectory = widget.trajectory;
    final trigger = trajectory.data.triggers[window.index];
    final color = _triggerColor(theme, trigger.type);
    final activations = trajectory.activations
        .where((activation) => activation.index == window.index)
        .toList();
    final times = activations
        .take(12)
        .map((activation) => l10n.timeEnergyElapsed(_number(activation.time)))
        .join(', ');
    final estimate = trajectory.estimateFor(window.index);
    return Card(
      key: ValueKey('timeEnergyTrajectoryEvent${window.index}'),
      margin: const EdgeInsets.only(top: 12),
      child: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            Text(
              '${window.index + 1}. ${_triggerName(l10n, trigger.type)}',
              key: ValueKey('timeEnergyTrajectoryEventTitle${window.index}'),
              style: theme.textTheme.titleMedium?.copyWith(color: color),
            ),
            const SizedBox(height: 8),
            Text(
              l10n.timeEnergyTrajectoryWindow(
                _number(window.start),
                _number(window.end),
                _number(trigger.rangeMin * 100),
                _number(trigger.rangeMax * 100),
              ),
            ),
            Text(l10n.timeEnergyTrajectoryCooldown(_number(trigger.cooldown))),
            const SizedBox(height: 12),
            SizedBox(
              height: 28,
              child: CustomPaint(
                key: ValueKey('timeEnergyTrajectoryEventChart${window.index}'),
                painter: _EventWindowPainter(
                  start: window.start / trajectory.duration,
                  end: window.end / trajectory.duration,
                  progress: _time / trajectory.duration,
                  occurrences: [
                    if (trajectory.canPredictActivations &&
                        !trajectory.truncated)
                      for (final activation in activations)
                        (activation.time / trajectory.duration).clamp(0.0, 1.0),
                  ],
                  color: color,
                  axisColor: theme.colorScheme.outlineVariant,
                ),
              ),
            ),
            if (trajectory.canPredictActivations && !trajectory.truncated) ...[
              const SizedBox(height: 8),
              if (estimate.isBoundarySensitive)
                Text(
                  key: ValueKey(
                    'timeEnergyTrajectoryEventCount${window.index}',
                  ),
                  l10n.timeEnergyTrajectoryVariableFires(
                    estimate.minCount,
                    estimate.maxCount,
                  ),
                )
              else
                Text(
                  key: ValueKey(
                    'timeEnergyTrajectoryEventCount${window.index}',
                  ),
                  activations.isEmpty
                      ? l10n.timeEnergyTrajectoryNoFires
                      : l10n.timeEnergyTrajectoryFires(activations.length),
                ),
              if (activations.isNotEmpty)
                Text(
                  key: ValueKey(
                    'timeEnergyTrajectoryEventTimes${window.index}',
                  ),
                  l10n.timeEnergyTrajectoryExampleTimes(
                    '$times${activations.length > 12 ? ', …' : ''}',
                  ),
                ),
            ],
          ],
        ),
      ),
    );
  }
}

class _EnergyPainter extends CustomPainter {
  const _EnergyPainter({
    required this.progress,
    required this.color,
    required this.axisColor,
  });
  final double progress;
  final Color color;
  final Color axisColor;

  @override
  void paint(Canvas canvas, Size size) {
    const inset = 8.0;
    final width = math.max(0.0, size.width - inset * 2);
    final height = size.height - inset * 2;
    final start = const Offset(inset, inset);
    final end = Offset(inset + width, inset + height);
    final axis = Paint()..color = axisColor.withValues(alpha: 0.4);
    for (var i = 0; i <= 4; i++) {
      final y = inset + height * i / 4;
      canvas.drawLine(Offset(inset, y), Offset(end.dx, y), axis);
    }
    canvas.drawLine(start, Offset(inset, end.dy), axis);
    final line = Paint()
      ..color = color
      ..strokeWidth = 3
      ..strokeCap = StrokeCap.round;
    canvas.drawLine(start, end, line);
    final cursor = Offset(inset + width * progress, inset + height * progress);
    canvas.drawLine(
      Offset(cursor.dx, inset),
      Offset(cursor.dx, end.dy),
      Paint()
        ..color = color.withValues(alpha: 0.5)
        ..strokeWidth = 1.5,
    );
    canvas.drawCircle(cursor, 5, line);
  }

  @override
  bool shouldRepaint(_EnergyPainter oldDelegate) =>
      oldDelegate.progress != progress ||
      oldDelegate.color != color ||
      oldDelegate.axisColor != axisColor;
}

class _EventWindowPainter extends CustomPainter {
  const _EventWindowPainter({
    required this.start,
    required this.end,
    required this.progress,
    required this.occurrences,
    required this.color,
    required this.axisColor,
  });
  final double start;
  final double end;
  final double progress;
  final List<double> occurrences;
  final Color color;
  final Color axisColor;

  @override
  void paint(Canvas canvas, Size size) {
    const inset = 6.0;
    final width = math.max(0.0, size.width - inset * 2);
    final y = size.height / 2;
    double x(double progress) => inset + width * progress;
    canvas.drawLine(
      Offset(inset, y),
      Offset(inset + width, y),
      Paint()..color = axisColor,
    );
    canvas.drawRRect(
      RRect.fromRectAndRadius(
        Rect.fromLTRB(x(start), y - 6, x(end), y + 6),
        const Radius.circular(4),
      ),
      Paint()..color = color.withValues(alpha: 0.3),
    );
    for (final occurrence in occurrences) {
      canvas.drawCircle(Offset(x(occurrence), y), 3.5, Paint()..color = color);
    }
    canvas.drawLine(
      Offset(x(progress), 0),
      Offset(x(progress), size.height),
      Paint()
        ..color = color
        ..strokeWidth = 2,
    );
  }

  @override
  bool shouldRepaint(_EventWindowPainter oldDelegate) => true;
}
