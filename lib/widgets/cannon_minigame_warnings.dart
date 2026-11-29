import 'package:c_editor/data/pvz_models.dart';
import 'package:c_editor/data/registry/issue_registry.dart';
import 'package:c_editor/widgets/level_issue_banner.dart';
import 'package:flutter/material.dart';

/// The same active cannon advisories and errors as the level settings.
class CannonMinigameWarnings extends StatelessWidget {
  const CannonMinigameWarnings({
    super.key,
    required this.levelFile,
    this.showTutorialWarning = true,
  });

  final PvzLevelFile levelFile;
  final bool showTutorialWarning;

  @override
  Widget build(BuildContext context) {
    final issues = LevelIssueRegistry.forLevel(context, levelFile).where(
      (issue) =>
          issue.id == 'cannonWaveGeneratorWarning' ||
          issue.id == 'cannonMechBossWarning' ||
          issue.id == 'cannonNonMechBossWarning' ||
          issue.id == 'cannonChineseExclamationWarning' ||
          issue.id == 'cannonEmptyExclamationWarning' ||
          (showTutorialWarning && issue.id == 'cannonTutorialIntroWarning'),
    );
    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        for (final issue in issues)
          Padding(
            padding: const EdgeInsets.only(bottom: 12),
            child: LevelIssueBanner(key: ValueKey(issue.id), issue: issue),
          ),
      ],
    );
  }
}
