import 'package:flutter/material.dart';

/// The shared surface for overview statistics and their multiline details.
BoxDecoration overviewInfoDecoration(Color color) => BoxDecoration(
  color: color.withValues(alpha: 0.1),
  borderRadius: BorderRadius.circular(10),
  border: Border.all(color: color.withValues(alpha: 0.2)),
);

/// A statistic that can wrap both its icon and localized text on narrow cards.
class OverviewInfoChip extends StatelessWidget {
  const OverviewInfoChip({
    super.key,
    required this.label,
    required this.color,
    this.icon,
    this.leading,
  }) : assert(icon == null || leading == null);

  final String label;
  final Color color;
  final IconData? icon;
  final Widget? leading;

  @override
  Widget build(BuildContext context) => Container(
    padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
    decoration: overviewInfoDecoration(color),
    child: Wrap(
      spacing: 8,
      runSpacing: 4,
      crossAxisAlignment: WrapCrossAlignment.center,
      children: [
        if (leading != null)
          leading!
        else if (icon != null)
          Icon(icon, size: 16, color: color),
        Text(
          label,
          style: TextStyle(
            color: color,
            fontSize: 13,
            fontWeight: FontWeight.bold,
          ),
        ),
      ],
    ),
  );
}
