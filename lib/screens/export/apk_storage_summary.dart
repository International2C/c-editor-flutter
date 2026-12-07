import 'package:flutter/material.dart';
import 'package:intl/intl.dart';

import 'package:c_editor/plugin_api/c_plugin_host.dart';
import 'package:c_editor/bundled_plugins/level_test_cplugin/lib/src/level_test_localizations.dart';
import 'package:c_editor/screens/apk_export/apk_storage.dart';

String apkStorageLocation(LevelTestLocalizations text, String location) =>
    location == 'browser-opfs' ? text.exportApkStorageBrowser : location;

/// Rounds requirements up and availability down, so a rounded figure never
/// promises slightly more free space or less required space than was measured.
String formatApkStorageBytes(
  LevelTestLocalizations text,
  int bytes, {
  bool requirement = false,
}) {
  final value = bytes < 0 ? 0 : bytes;
  const units = [(1000 * 1000 * 1000, 'GB'), (1000 * 1000, 'MB'), (1000, 'KB')];
  for (final (scale, suffix) in units) {
    if (value < scale) continue;
    // Integer hundredths keep exact decimal values from rounding up again.
    final remainder = value % scale * 100;
    final hundredths =
        value ~/ scale * 100 +
        (requirement ? (remainder + scale - 1) ~/ scale : remainder ~/ scale);
    final rounded = hundredths / 100;
    final format = NumberFormat.decimalPattern(text.localeName)
      ..maximumFractionDigits = 2;
    return '${format.format(rounded)} $suffix';
  }
  return '${NumberFormat.decimalPattern(text.localeName).format(value)} B';
}

String apkStorageDetails(
  LevelTestLocalizations text,
  ApkStorageRequirement space, {
  bool failure = false,
}) {
  final location = apkStorageLocation(text, space.location);
  final required = formatApkStorageBytes(
    text,
    space.requiredBytes,
    requirement: true,
  );
  final available = space.availableBytes == null
      ? text.exportApkStorageUnknown
      : formatApkStorageBytes(text, space.availableBytes!);
  final description = failure
      ? text.exportApkStorageDetails(location, required, available)
      : text.exportApkStorageEstimate(location, required, available);
  return space.location == 'browser-opfs'
      ? '$description\n\n${text.exportApkStorageBrowserQuotaNotice}'
      : description;
}

class ApkStorageSummary extends StatelessWidget {
  const ApkStorageSummary({
    super.key,
    required this.host,
    required this.space,
    this.onRefresh,
  });
  final CPluginHost host;
  final ApkStorageRequirement space;
  final VoidCallback? onRefresh;

  @override
  Widget build(BuildContext context) {
    final text = LevelTestLocalizations(host, context);
    final theme = Theme.of(context);
    final insufficient =
        space.availableBytes != null &&
        space.availableBytes! < space.requiredBytes;
    return Card(
      key: const ValueKey('exportApkStorageSummary'),
      child: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(
              text.exportApkStorageEstimateTitle,
              style: theme.textTheme.titleSmall?.copyWith(
                fontWeight: FontWeight.bold,
                color: insufficient ? theme.colorScheme.error : null,
              ),
            ),
            const SizedBox(height: 8),
            if (onRefresh == null)
              SelectableText(apkStorageDetails(text, space))
            else
              // Real child sizes decide whether the action fits beside the
              // figures. Long paths and larger text wrap within the card.
              OverflowBar(
                alignment: MainAxisAlignment.spaceBetween,
                overflowAlignment: OverflowBarAlignment.end,
                spacing: 16,
                overflowSpacing: 8,
                children: [
                  SelectableText(apkStorageDetails(text, space)),
                  TextButton.icon(
                    onPressed: onRefresh,
                    icon: const Icon(Icons.refresh),
                    label: Text(text.exportApkStorageRecheck),
                  ),
                ],
              ),
          ],
        ),
      ),
    );
  }
}
