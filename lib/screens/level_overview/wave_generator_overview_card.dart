import 'package:c_editor/data/pvz_models.dart';
import 'package:c_editor/data/registry/module_registry.dart';
import 'package:c_editor/data/wave_generator_level_utils.dart';
import 'package:c_editor/data/zombie_display_utils.dart';
import 'package:c_editor/l10n/app_localizations.dart';
import 'package:c_editor/screens/level_overview/level_overview_widgets.dart';
import 'package:c_editor/screens/level_overview/overview_info_palette.dart';
import 'package:c_editor/screens/level_overview/overview_info_row.dart';
import 'package:flutter/material.dart';

/// Global settings only; wave contents belong to the level's content preview.
class WaveGeneratorOverviewCard extends StatelessWidget {
  const WaveGeneratorOverviewCard({super.key, required this.levelFile});

  final PvzLevelFile levelFile;

  @override
  Widget build(BuildContext context) {
    final data = WaveGeneratorLevelUtils.readData(levelFile);
    if (data == null) return const SizedBox.shrink();
    final l10n = AppLocalizations.of(context)!;
    final theme = Theme.of(context);
    final accent = overviewInfoColor(context, OverviewInfoTone.tutorial);
    String status(bool value) =>
        value ? l10n.pluginEnabled : l10n.pluginDisabled;

    Widget fact(String label, IconData icon) =>
        OverviewInfoRow(label: label, icon: icon);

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
            horizontal: (constraints.maxWidth * .06).clamp(0.0, 20.0),
            vertical: 20,
          ),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              Row(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Icon(
                    ModuleRegistry.getMetadata('WaveGeneratorProperties').icon,
                    size: 20,
                    color: accent,
                  ),
                  const SizedBox(width: 8),
                  Expanded(
                    child: Text(
                      l10n.moduleTitle_WaveGeneratorProperties,
                      style: theme.textTheme.titleMedium?.copyWith(
                        color: accent,
                        fontWeight: FontWeight.bold,
                      ),
                    ),
                  ),
                ],
              ),
              const SizedBox(height: 16),
              _Section(
                title: l10n.waveGeneratorModuleGlobalParams,
                children: [
                  fact(
                    l10n.waveGeneratorWaveCountSummary(data.waves.length),
                    Icons.waves,
                  ),
                  fact(
                    '${l10n.flagWaveInterval}: ${data.flagWaveInterval}',
                    Icons.flag_outlined,
                  ),
                  fact(
                    '${l10n.waveGeneratorRiseFromGround}: '
                    '${status(data.isRiseFromGroundMode)}',
                    Icons.vertical_align_top,
                  ),
                  fact(
                    '${l10n.waveGeneratorIgnoreFlagCarriers}: '
                    '${status(data.ignoreFlagCarriers)}',
                    Icons.flag_circle_outlined,
                  ),
                  if (data.spawnColStart != null)
                    fact(
                      '${l10n.waveGeneratorSpawnColStart}: ${data.spawnColStart}',
                      Icons.first_page,
                    ),
                  if (data.spawnColEnd != null)
                    fact(
                      '${l10n.waveGeneratorSpawnColEnd}: ${data.spawnColEnd}',
                      Icons.last_page,
                    ),
                ],
              ),
              const SizedBox(height: 16),
              _Section(
                title: l10n.waveGeneratorModuleHelpSpending,
                children: [
                  fact(
                    '${l10n.waveGeneratorSpendingPoints}: '
                    '${data.waveSpendingPoints}',
                    Icons.toll_outlined,
                  ),
                  fact(
                    '${l10n.waveGeneratorSpendingPointIncrement}: '
                    '${data.waveSpendingPointIncrement}',
                    Icons.trending_up,
                  ),
                ],
              ),
              const SizedBox(height: 16),
              _Section(
                title: l10n.waveGeneratorInitialPool,
                children: [
                  if (data.addToZombiePool.isEmpty)
                    fact(l10n.waveGeneratorEmptyPool, Icons.people_outline),
                  for (final entry in data.addToZombiePool)
                    OverviewInfoRow(
                      leading: ZombieIcon(
                        id: entry.type,
                        size: 28,
                        levelFile: levelFile,
                      ),
                      label: [
                        ZombieDisplayUtils.localizedName(
                          context,
                          typeOrRtid: entry.type,
                          levelFile: levelFile,
                        ),
                        if (entry.cost != -1) l10n.zombiePointCost(entry.cost),
                        if (entry.weight != -1)
                          '${l10n.weight}: ${entry.weight}',
                      ].join('\n'),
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

class _Section extends StatelessWidget {
  const _Section({required this.title, required this.children});

  final String title;
  final List<Widget> children;

  @override
  Widget build(BuildContext context) => Column(
    crossAxisAlignment: CrossAxisAlignment.stretch,
    children: [
      Text(
        title,
        style: Theme.of(
          context,
        ).textTheme.titleSmall?.copyWith(fontWeight: FontWeight.bold),
      ),
      const SizedBox(height: 10),
      for (final (index, child) in children.indexed) ...[
        if (index > 0) const SizedBox(height: 8),
        child,
      ],
    ],
  );
}
