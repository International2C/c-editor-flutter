import 'package:c_editor/data/pvz_models.dart';
import 'package:c_editor/l10n/app_localizations.dart';
import 'package:c_editor/screens/common/level_preview_grid_helpers.dart';
import 'package:c_editor/screens/level_overview/overview_equal_height_wrap.dart';
import 'package:c_editor/screens/level_overview/overview_info_chip.dart';
import 'package:c_editor/screens/level_overview/overview_info_palette.dart';
import 'package:flutter/material.dart';

/// A read-only summary of the configured wind appearances and affected rows.
class HeianWindOverviewCard extends StatelessWidget {
  const HeianWindOverviewCard({super.key, required this.levelFile});

  final PvzLevelFile levelFile;

  String _summary(AppLocalizations l10n, HeianWindWaveWindInfoData info) {
    final rows = info.windInfos
        .map((wind) => wind.row == -1 ? l10n.all : l10n.rowN(wind.row + 1))
        .join(', ');
    return '${l10n.customZombieWaveItem(info.waveNumber + 1)}: $rows';
  }

  @override
  Widget build(BuildContext context) {
    final data = readHeianWindData(levelFile);
    if (data == null || data.waveWindInfos.isEmpty) {
      return const SizedBox.shrink();
    }
    final l10n = AppLocalizations.of(context)!;
    final theme = Theme.of(context);
    final accent = overviewInfoColor(context, OverviewInfoTone.position);
    return Container(
      decoration: BoxDecoration(
        color: theme.colorScheme.onSurface.withValues(alpha: 0.05),
        borderRadius: BorderRadius.circular(16),
        border: Border.all(
          color: theme.colorScheme.onSurface.withValues(alpha: 0.1),
        ),
      ),
      child: LayoutBuilder(
        builder: (context, constraints) => Padding(
          padding: EdgeInsets.symmetric(
            horizontal: (constraints.maxWidth * 0.06).clamp(0.0, 20.0),
            vertical: 20,
          ),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              Row(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Icon(Icons.air, size: 20, color: accent),
                  const SizedBox(width: 8),
                  Expanded(
                    child: Text(
                      l10n.heianWind,
                      style: theme.textTheme.titleMedium?.copyWith(
                        color: accent,
                        fontWeight: FontWeight.bold,
                      ),
                    ),
                  ),
                ],
              ),
              const SizedBox(height: 16),
              OverviewEqualHeightWrap(
                children: [
                  for (final (index, info) in data.waveWindInfos.indexed)
                    OverviewInfoChip(
                      key: ValueKey('overviewHeianWindWave-$index'),
                      icon: Icons.air,
                      label: _summary(l10n, info),
                      color: overviewConfigurationColor(context, index),
                    ),
                ],
              ),
            ],
          ),
        ),
      ),
    );
  }
}
