import 'package:flutter/material.dart';

/// A compact, wrapping line for text-heavy overview sections.
class OverviewInfoRow extends StatelessWidget {
  const OverviewInfoRow({
    super.key,
    required this.label,
    this.icon,
    this.leading,
    this.iconColor,
    this.textColor,
  }) : assert(icon == null || leading == null);

  final String label;
  final IconData? icon;
  final Widget? leading;
  final Color? iconColor;
  final Color? textColor;

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    return Row(
      crossAxisAlignment: CrossAxisAlignment.center,
      children: [
        if (leading != null) ...[
          leading!,
          const SizedBox(width: 8),
        ] else if (icon != null) ...[
          Icon(icon, size: 18, color: iconColor ?? theme.colorScheme.primary),
          const SizedBox(width: 8),
        ],
        Expanded(
          child: Text(
            label,
            softWrap: true,
            style: TextStyle(
              fontSize: 14,
              color:
                  textColor ??
                  theme.colorScheme.onSurface.withValues(alpha: .8),
              fontWeight: FontWeight.normal,
            ),
          ),
        ),
      ],
    );
  }
}
