import 'package:c_editor/data/oak_archery_preview.dart';
import 'package:c_editor/data/pvz_models.dart';
import 'package:c_editor/data/registry/module_registry.dart';
import 'package:c_editor/l10n/app_localizations.dart';
import 'package:c_editor/screens/common/level_preview_grid_helpers.dart';
import 'package:c_editor/screens/level_overview/overview_equal_height_wrap.dart';
import 'package:c_editor/screens/level_overview/overview_info_chip.dart';
import 'package:c_editor/screens/level_overview/overview_info_palette.dart';
import 'package:c_editor/screens/level_overview/overview_preview_browser.dart';
import 'package:c_editor/widgets/asset_image.dart';
import 'package:c_editor/widgets/oak_train_warnings.dart';
import 'package:c_editor/widgets/statue_maze_playback_preview.dart';
import 'package:flutter/material.dart';

/// An overview of the Oak Archer, its supplies and the optional opening lesson.
Widget buildOakTrainOverviewCard({
  required BuildContext context,
  required PvzLevelFile levelFile,
}) {
  final module = findModuleObject(levelFile, 'OakTrainProperties');
  final tutorial = findModuleObject(levelFile, 'OakTrainIntroProperties');
  if (module == null && tutorial == null) return const SizedBox.shrink();
  final l10n = AppLocalizations.of(context)!;
  final theme = Theme.of(context);
  final accent = theme.brightness == Brightness.dark
      ? Colors.lightGreen.shade300
      : Colors.green.shade700;
  OakTrainPropertiesData? data;
  try {
    if (module?.objData case final Map raw) {
      data = OakTrainPropertiesData.fromJson(Map<String, dynamic>.from(raw));
    }
  } catch (_) {
    // Imported malformed values must not prevent opening the level overview.
  }
  final fields = data == null
      ? <OakArcheryField>[]
      : oakArcheryFields(data, l10n);
  return _ModeOverviewCard(
    key: const ValueKey('overviewOakTrainCard'),
    icon: ModuleRegistry.getMetadata('OakTrainProperties').icon,
    title: module == null
        ? l10n.moduleTitle_OakTrainIntroProperties
        : l10n.moduleTitle_OakTrainProperties,
    accent: accent,
    children: [
      OakTrainWarnings(levelFile: levelFile),
      if (module != null) ...[
        if (data == null)
          Text(l10n.noItems)
        else ...[
          _OakFieldSection(
            title: l10n.oakTrainHealthTitle,
            fields: fields.take(2).toList(),
            accent: overviewInfoColor(context, OverviewInfoTone.health),
          ),
          const SizedBox(height: 16),
          _OakFieldSection(
            title: l10n.oakTrainScoresTitle,
            fields: fields.skip(2).take(4).toList(),
            accent: overviewInfoColor(context, OverviewInfoTone.score),
          ),
          const SizedBox(height: 16),
          _OakFieldSection(
            title: l10n.oakTrainArrowsTitle,
            fields: fields.skip(6).toList(),
            accent: overviewInfoColor(context, OverviewInfoTone.quantity),
          ),
        ],
      ],
      if (tutorial != null) ...[
        if (module != null) const SizedBox(height: 16),
        KeyedSubtree(
          key: const ValueKey('overviewOakTrainTutorial'),
          child: module == null
              ? Text(l10n.moduleDesc_OakTrainIntroProperties)
              : OverviewEqualHeightWrap(
                  children: [
                    _OverviewFact(
                      icon: Icons.school_outlined,
                      label: l10n.moduleTitle_OakTrainIntroProperties,
                      value: l10n.pluginEnabled,
                      accent: overviewInfoColor(
                        context,
                        OverviewInfoTone.tutorial,
                      ),
                    ),
                  ],
                ),
        ),
      ],
    ],
  );
}

/// Keeps the actual round and step order, including an explicitly empty list.
Widget buildStatueMazeOverviewCard({
  required BuildContext context,
  required PvzLevelFile levelFile,
}) {
  final module = findModuleObject(levelFile, 'StatueMazeModuleProperties');
  if (module == null) return const SizedBox.shrink();
  return _StatueMazeOverview(module: module, levelFile: levelFile);
}

class _StatueMazeOverview extends StatefulWidget {
  const _StatueMazeOverview({required this.module, required this.levelFile});

  final PvzObject module;
  final PvzLevelFile levelFile;

  @override
  State<_StatueMazeOverview> createState() => _StatueMazeOverviewState();
}

class _StatueMazeOverviewState extends State<_StatueMazeOverview> {
  final ScrollController _sidebarController = ScrollController(
    keepScrollOffset: false,
  );
  int _selectedRound = 0;

  @override
  void didUpdateWidget(covariant _StatueMazeOverview oldWidget) {
    super.didUpdateWidget(oldWidget);
    if (!identical(oldWidget.module, widget.module)) _selectedRound = 0;
  }

  @override
  void dispose() {
    _sidebarController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final l10n = AppLocalizations.of(context)!;
    final theme = Theme.of(context);
    final accent = theme.brightness == Brightness.dark
        ? Colors.amber.shade200
        : Colors.amber.shade900;
    final raw = widget.module.objData;
    final rawRounds = raw is Map ? raw['SetInfos'] : null;
    final rounds = rawRounds is List ? rawRounds : const <dynamic>[];
    final index = rounds.isEmpty
        ? 0
        : _selectedRound.clamp(0, rounds.length - 1).toInt();
    return _ModeOverviewCard(
      key: const ValueKey('overviewStatueMazeCard'),
      icon: ModuleRegistry.getMetadata('StatueMazeModuleProperties').icon,
      title: l10n.moduleTitle_StatueMazeModuleProperties,
      accent: accent,
      children: [
        OverviewEqualHeightWrap(
          children: [
            _OverviewFact(
              icon: Icons.layers_outlined,
              label: l10n.statueMazeSets,
              value: '${rounds.length}',
              accent: overviewInfoColor(context, OverviewInfoTone.quantity),
            ),
          ],
        ),
        if (rounds.isNotEmpty) ...[
          const SizedBox(height: 16),
          OverviewPreviewBrowser(
            key: const ValueKey('overviewStatueMazeBrowser'),
            sidebar: OverviewPreviewSidebar(
              key: const ValueKey('overviewStatueMazeSidebar'),
              labels: [
                for (var round = 0; round < rounds.length; round++)
                  l10n.overviewStatueMazeRound(round + 1),
              ],
              selectedIndex: index,
              onSelected: (round) => setState(() => _selectedRound = round),
              controller: _sidebarController,
              accentColor: accent,
              itemKeyBuilder: (round) =>
                  ValueKey('overviewStatueMazeRound-$round'),
            ),
            preview: _StatueRound(
              key: const ValueKey('overviewStatueMazeRoundPreview'),
              raw: rounds[index],
              index: index,
              accent: accent,
              levelFile: widget.levelFile,
            ),
          ),
        ],
      ],
    );
  }
}

class _ModeOverviewCard extends StatelessWidget {
  const _ModeOverviewCard({
    super.key,
    required this.icon,
    required this.title,
    required this.accent,
    required this.children,
  });

  final IconData icon;
  final String title;
  final Color accent;
  final List<Widget> children;

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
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
                  Padding(
                    padding: const EdgeInsets.only(top: 2),
                    child: Icon(icon, size: 20, color: accent),
                  ),
                  const SizedBox(width: 8),
                  Expanded(
                    child: Text(
                      title,
                      style: theme.textTheme.titleMedium?.copyWith(
                        color: accent,
                        fontWeight: FontWeight.bold,
                      ),
                    ),
                  ),
                ],
              ),
              const SizedBox(height: 16),
              ...children,
            ],
          ),
        ),
      ),
    );
  }
}

class _OakFieldSection extends StatelessWidget {
  const _OakFieldSection({
    required this.title,
    required this.fields,
    required this.accent,
  });

  final String title;
  final List<OakArcheryField> fields;
  final Color accent;

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        Text(
          title,
          style: theme.textTheme.titleSmall?.copyWith(
            fontWeight: FontWeight.bold,
          ),
        ),
        const SizedBox(height: 10),
        OverviewEqualHeightWrap(
          spacing: 12,
          runSpacing: 10,
          children: [
            for (final field in fields)
              OverviewInfoChip(
                leading: AssetImageWidget(
                  assetPath: 'assets/images/${field.icon}',
                  width: 32,
                  height: 32,
                  fit: BoxFit.contain,
                  altCandidates: imageAltCandidates(
                    'assets/images/${field.icon}',
                  ),
                ),
                label: '${field.label}: ${field.value}',
                color: accent,
              ),
          ],
        ),
      ],
    );
  }
}

class _OverviewFact extends StatelessWidget {
  const _OverviewFact({
    required this.icon,
    required this.label,
    required this.value,
    required this.accent,
  });

  final IconData icon;
  final String label;
  final String value;
  final Color accent;

  @override
  Widget build(BuildContext context) =>
      OverviewInfoChip(icon: icon, label: '$label: $value', color: accent);
}

class _StatueRound extends StatelessWidget {
  const _StatueRound({
    super.key,
    required this.raw,
    required this.index,
    required this.accent,
    required this.levelFile,
  });

  final dynamic raw;
  final int index;
  final Color accent;
  final PvzLevelFile levelFile;

  @override
  Widget build(BuildContext context) {
    final l10n = AppLocalizations.of(context)!;
    final theme = Theme.of(context);
    final data = raw is Map ? raw as Map : null;
    final rawSteps = data?['MatrixInfos'];
    final steps = rawSteps is List ? rawSteps : const <dynamic>[];
    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        Text(
          l10n.overviewStatueMazeRound(index + 1),
          style: theme.textTheme.titleSmall?.copyWith(
            fontWeight: FontWeight.bold,
            color: accent,
          ),
        ),
        const SizedBox(height: 10),
        if (data == null)
          const Text('—')
        else ...[
          OverviewEqualHeightWrap(
            spacing: 12,
            runSpacing: 10,
            children: [
              _OverviewFact(
                icon: Icons.grid_on_outlined,
                label: l10n.statueMazeGridSize,
                value:
                    '${_value(data['MatrixSize'], 4)} × ${_value(data['MatrixSize'], 4)}',
                accent: overviewInfoColor(context, OverviewInfoTone.position),
              ),
              _OverviewFact(
                icon: Icons.timer_outlined,
                label: l10n.statueMazeDisplayTime,
                value: _value(data['DisplayTime'], 3),
                accent: overviewInfoColor(context, OverviewInfoTone.duration),
              ),
              _OverviewFact(
                icon: Icons.person_search_outlined,
                label: l10n.statueMazeTargetNum,
                value: _value(data['TargetNum'], 3),
                accent: overviewInfoColor(context, OverviewInfoTone.quantity),
              ),
              _OverviewFact(
                icon: Icons.favorite_outline,
                label: l10n.statueMazeBonusLife,
                value: _value(data['BonusLife'], 0),
                accent: overviewInfoColor(context, OverviewInfoTone.health),
              ),
            ],
          ),
          const SizedBox(height: 12),
          StatueMazePlaybackPreview(
            key: ValueKey('overviewStatueMazePlayback-$index'),
            matrixSize: data['MatrixSize'] is int
                ? data['MatrixSize'] as int
                : 4,
            rows: getGridDimensions(levelFile).$1,
            columns: getGridDimensions(levelFile).$2,
            displayTime: data['DisplayTime'] is num
                ? data['DisplayTime'] as num
                : 3,
            steps: steps,
          ),
          const SizedBox(height: 12),
          OverviewEqualHeightWrap(
            children: [
              OverviewInfoChip(
                icon: Icons.rotate_right,
                label: '${l10n.statueMazeRotations}: ${steps.length}',
                color: overviewInfoColor(context, OverviewInfoTone.quantity),
              ),
            ],
          ),
          const SizedBox(height: 8),
          if (steps.isEmpty)
            Text(
              l10n.statueMazeNoRotations,
              style: theme.textTheme.bodySmall?.copyWith(
                color: theme.colorScheme.onSurfaceVariant,
              ),
            )
          else
            LayoutBuilder(
              builder: (context, constraints) {
                final scale = MediaQuery.textScalerOf(context).scale(16) / 16;
                final minWidth = 290 * (scale < 1 ? 1 : scale);
                final columns = ((constraints.maxWidth + 8) / (minWidth + 8))
                    .floor()
                    .clamp(1, 3);
                final width =
                    (constraints.maxWidth - 8 * (columns - 1)) / columns;
                return OverviewEqualHeightWrap(
                  spacing: 8,
                  runSpacing: 8,
                  children: [
                    for (var step = 0; step < steps.length; step++)
                      SizedBox(
                        width: width,
                        child: _StatueRotation(
                          key: ValueKey(
                            'overviewStatueMazeRotation-$index-$step',
                          ),
                          raw: steps[step],
                          number: step + 1,
                        ),
                      ),
                  ],
                );
              },
            ),
        ],
      ],
    );
  }
}

class _StatueRotation extends StatelessWidget {
  const _StatueRotation({super.key, required this.raw, required this.number});

  final dynamic raw;
  final int number;

  @override
  Widget build(BuildContext context) {
    final l10n = AppLocalizations.of(context)!;
    final theme = Theme.of(context);
    final data = raw is Map ? raw as Map : null;
    final type = data?['Type'] ?? 'c';
    final direction = type is String ? type.toLowerCase() : '';
    final clockwise = direction == 'c';
    final known = clockwise || direction == 'ac';
    final stepColor = known
        ? overviewInfoColor(
            context,
            clockwise
                ? OverviewInfoTone.clockwise
                : OverviewInfoTone.counterclockwise,
          )
        : theme.colorScheme.onSurfaceVariant;
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
      decoration: overviewInfoDecoration(stepColor),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Icon(
            !known
                ? Icons.help_outline
                : clockwise
                ? Icons.rotate_right
                : Icons.rotate_left,
            size: 22,
            color: stepColor,
          ),
          const SizedBox(width: 8),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  '#$number · ${data == null ? '—' : '$type'.toUpperCase()}',
                  style: theme.textTheme.bodyMedium?.copyWith(
                    color: stepColor,
                    fontWeight: FontWeight.bold,
                  ),
                ),
                if (data != null) ...[
                  const SizedBox(height: 6),
                  Text(
                    '${l10n.statueMazeWaitDuration}: ${_value(data['WaitDuration'], 2)}',
                    style: theme.textTheme.bodySmall?.copyWith(
                      color: stepColor,
                    ),
                  ),
                  const SizedBox(height: 4),
                  Text(
                    '${l10n.statueMazeRotateTime}: ${_value(data['RotateTime'], 1.5)}',
                    style: theme.textTheme.bodySmall?.copyWith(
                      color: stepColor,
                    ),
                  ),
                ],
              ],
            ),
          ),
        ],
      ),
    );
  }
}

String _value(dynamic value, num fallback) {
  final current = value ?? fallback;
  if (current is num &&
      current.isFinite &&
      current == current.roundToDouble()) {
    return current.toInt().toString();
  }
  return current.toString();
}
