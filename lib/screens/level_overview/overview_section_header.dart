import 'package:flutter/material.dart';

/// Keeps section icons centered beside the full, wrapping title.
class OverviewSectionHeader extends StatelessWidget {
  const OverviewSectionHeader({
    super.key,
    required this.icon,
    required this.title,
    required this.color,
    this.iconColor,
  });

  final IconData icon;
  final String title;
  final Color color;
  final Color? iconColor;

  @override
  Widget build(BuildContext context) => Row(
    crossAxisAlignment: CrossAxisAlignment.center,
    children: [
      Icon(
        icon,
        size: MediaQuery.textScalerOf(context).scale(20),
        color: iconColor ?? color,
      ),
      const SizedBox(width: 8),
      Expanded(
        child: Text(
          title,
          softWrap: true,
          style: Theme.of(context).textTheme.titleMedium?.copyWith(
            color: color,
            fontWeight: FontWeight.bold,
          ),
        ),
      ),
    ],
  );
}
