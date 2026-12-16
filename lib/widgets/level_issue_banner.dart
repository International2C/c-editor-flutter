import 'package:c_editor/data/registry/issue_registry.dart';
import 'package:c_editor/widgets/editor_components.dart';
import 'package:flutter/material.dart';

/// Keeps module pages in sync with the severity shown in level settings.
class LevelIssueBanner extends StatelessWidget {
  const LevelIssueBanner({super.key, required this.issue, this.margin});

  final LevelIssue issue;
  final EdgeInsetsGeometry? margin;

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    if (!issue.isError) {
      return EditorWarningBanner(
        title: issue.title,
        message: issue.message,
        margin: margin,
        children: [
          for (final bullet in issue.bulletPoints)
            Text(
              '• $bullet',
              style: TextStyle(
                color: editorWarningBannerForeground(theme.brightness),
              ),
            ),
        ],
      );
    }
    final colors = theme.colorScheme;
    final style = TextStyle(color: colors.onErrorContainer);
    return Card(
      margin: margin,
      color: colors.errorContainer,
      child: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              crossAxisAlignment: CrossAxisAlignment.center,
              children: [
                Icon(editorErrorIcon, color: colors.onErrorContainer),
                const SizedBox(width: 8),
                Expanded(
                  child: Text(
                    issue.title,
                    style: style.copyWith(fontWeight: FontWeight.bold),
                  ),
                ),
              ],
            ),
            const SizedBox(height: 8),
            Text(issue.message, style: style),
            for (final bullet in issue.bulletPoints)
              Text('• $bullet', style: style),
          ],
        ),
      ),
    );
  }
}
