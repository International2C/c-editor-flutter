import 'package:flutter/material.dart';

/// The same responsive list-and-preview arrangement for overview browsers.
class OverviewPreviewBrowser extends StatelessWidget {
  const OverviewPreviewBrowser({
    super.key,
    required this.preview,
    this.sidebar,
  });

  final Widget preview;
  final Widget? sidebar;

  @override
  Widget build(BuildContext context) {
    final navigation = sidebar;
    if (navigation == null) return preview;
    return LayoutBuilder(
      builder: (context, constraints) {
        if (constraints.maxWidth < 450) {
          return Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              SizedBox(height: 120, child: navigation),
              const SizedBox(height: 20),
              preview,
            ],
          );
        }
        // Lay out the preview first, then fill its actual height with the
        // selector. Fixed/flex columns avoid intrinsic measurement of canvases
        // and scroll views, including previews that contain LayoutBuilder.
        return Table(
          columnWidths: const {
            0: FixedColumnWidth(160),
            1: FixedColumnWidth(20),
            2: FlexColumnWidth(),
          },
          defaultVerticalAlignment: TableCellVerticalAlignment.top,
          children: [
            TableRow(
              children: [
                TableCell(
                  verticalAlignment: TableCellVerticalAlignment.fill,
                  child: navigation,
                ),
                const SizedBox.shrink(),
                preview,
              ],
            ),
          ],
        );
      },
    );
  }
}

/// A quiet, scrollable selector that leaves the preview as the main content.
class OverviewPreviewSidebar extends StatelessWidget {
  const OverviewPreviewSidebar({
    super.key,
    required this.labels,
    required this.selectedIndex,
    required this.onSelected,
    required this.controller,
    required this.accentColor,
    this.itemKeyBuilder,
  });

  final List<String> labels;
  final int selectedIndex;
  final ValueChanged<int> onSelected;
  final ScrollController controller;
  final Color accentColor;
  final Key Function(int)? itemKeyBuilder;

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final isMobile =
        theme.platform == TargetPlatform.android ||
        theme.platform == TargetPlatform.iOS;
    return Container(
      decoration: BoxDecoration(
        color: theme.colorScheme.surface,
        borderRadius: BorderRadius.circular(8),
        border: Border.all(
          color: theme.colorScheme.onSurface.withValues(alpha: 0.05),
        ),
      ),
      child: Scrollbar(
        controller: controller,
        thumbVisibility: !isMobile,
        interactive: true,
        child: ListView.builder(
          controller: controller,
          padding: EdgeInsets.zero,
          itemCount: labels.length,
          itemBuilder: (context, index) {
            final isSelected = index == selectedIndex;
            return Semantics(
              button: true,
              selected: isSelected,
              child: InkWell(
                key: itemKeyBuilder?.call(index),
                onTap: () => onSelected(index),
                child: Container(
                  padding: const EdgeInsets.symmetric(
                    horizontal: 12,
                    vertical: 12,
                  ),
                  decoration: BoxDecoration(
                    color: isSelected
                        ? theme.colorScheme.onSurface.withValues(alpha: 0.05)
                        : null,
                    border: isSelected
                        ? Border(left: BorderSide(color: accentColor, width: 3))
                        : null,
                  ),
                  child: Text(
                    labels[index],
                    style: TextStyle(
                      fontSize: 12,
                      color: isSelected
                          ? theme.colorScheme.onSurface
                          : theme.colorScheme.onSurface.withValues(alpha: 0.6),
                      fontWeight: isSelected
                          ? FontWeight.bold
                          : FontWeight.normal,
                    ),
                  ),
                ),
              ),
            );
          },
        ),
      ),
    );
  }
}
