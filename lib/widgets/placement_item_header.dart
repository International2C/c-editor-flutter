import 'package:c_editor/l10n/app_localizations.dart';
import 'package:c_editor/widgets/editor_components.dart';
import 'package:flutter/material.dart';

/// Header for placement cards with per-item parameters below it.
/// Keeps actions near the identity without squeezing localized names and codes.
class PlacementItemHeader extends StatelessWidget {
  const PlacementItemHeader({
    super.key,
    required this.icon,
    required this.title,
    required this.subtitle,
    this.onCopy,
    this.onDelete,
    this.deleteKey,
  });

  final Widget icon;
  final String title;
  final String subtitle;
  final VoidCallback? onCopy;
  final VoidCallback? onDelete;
  final Key? deleteKey;

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final identity = Row(
      crossAxisAlignment: CrossAxisAlignment.center,
      children: [
        SizedBox.square(dimension: 48, child: icon),
        const SizedBox(width: 12),
        Expanded(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(
                title,
                style: theme.textTheme.titleSmall?.copyWith(
                  fontWeight: FontWeight.w600,
                ),
              ),
              Text(subtitle, style: theme.textTheme.bodySmall),
            ],
          ),
        ),
      ],
    );
    if (onCopy == null && onDelete == null) return identity;
    final scale = MediaQuery.textScalerOf(context).scale(14) / 14;
    return EditorResponsiveActionRow(
      breakpoint: 420 * scale.clamp(1.0, double.infinity),
      content: identity,
      action: Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          if (onCopy != null) PlacementCopyButton(onPressed: onCopy!, size: 48),
          if (onCopy != null && onDelete != null) const SizedBox(width: 12),
          if (onDelete != null)
            SizedBox.square(
              dimension: 48,
              child: IconButton(
                key: deleteKey,
                tooltip: AppLocalizations.of(context)!.delete,
                icon: const Icon(Icons.delete_outline),
                onPressed: onDelete,
              ),
            ),
        ],
      ),
    );
  }
}
