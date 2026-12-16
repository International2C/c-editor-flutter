import 'package:flutter/material.dart';
import 'package:intl/intl.dart';

import 'package:c_editor/plugin_api/c_plugin_host.dart';
import 'package:c_editor/bundled_plugins/level_test_cplugin/lib/src/level_test_localizations.dart';
import 'package:c_editor/screens/apk_export/apk_storage.dart';

String apkStorageLocation(LevelTestLocalizations text, String location) =>
    switch (location) {
      'browser-opfs' => text.exportApkStorageBrowser,
      'browser-local-file' => text.exportApkStorageLocal,
      _ => location,
    };

/// Requirements round up and measured free space rounds down. Browser quota
/// is an approximate report, so it uses normal rounding when [quota] is true.
String formatApkStorageBytes(
  LevelTestLocalizations text,
  int bytes, {
  bool requirement = false,
  bool quota = false,
}) {
  assert(!requirement || !quota);
  final value = bytes < 0 ? 0 : bytes;
  const units = [(1000 * 1000 * 1000, 'GB'), (1000 * 1000, 'MB'), (1000, 'KB')];
  for (final (scale, suffix) in units) {
    if (value < scale) continue;
    // Integer hundredths keep exact decimal values from rounding up again.
    final remainder = value % scale * 100;
    final hundredths =
        value ~/ scale * 100 +
        (requirement
            ? (remainder + scale - 1) ~/ scale
            : quota
            ? (remainder + scale ~/ 2) ~/ scale
            : remainder ~/ scale);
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
  if (space.location == 'browser-opfs' ||
      space.location == 'browser-local-file') {
    final browserQuota =
        space.browserRemainingQuotaBytes ?? space.availableBytes;
    return [
      text.exportApkFailureLocation(location),
      '${text.exportApkFailureRequired}: $required',
      if (space.location == 'browser-opfs')
        '${text.exportApkStorageBrowserRemaining}: ${browserQuota == null ? text.exportApkFailureUnavailable : formatApkStorageBytes(text, browserQuota, quota: true)}',
      '${text.exportApkStorageActualAvailable}: ${text.exportApkFailureUnavailable}',
      if (space.location == 'browser-opfs') ...[
        '',
        space.likelyStaticQuota == true
            ? text.exportApkStorageStaticQuotaNotice
            : text.exportApkStorageBrowserQuotaNotice,
      ],
    ].join('\n');
  }
  final description = failure
      ? text.exportApkStorageDetails(location, required, available)
      : text.exportApkStorageEstimate(location, required, available);
  return description;
}

class ApkStorageSummary extends StatelessWidget {
  const ApkStorageSummary({super.key, required this.host, required this.space});
  final CPluginHost host;
  final ApkStorageRequirement space;

  @override
  Widget build(BuildContext context) {
    final text = LevelTestLocalizations(host, context);
    final theme = Theme.of(context);
    final insufficient =
        space.availableBytes != null &&
        space.availableBytes! < space.requiredBytes;
    return Card(
      key: const ValueKey('exportApkStorageSummary'),
      margin: const EdgeInsets.only(bottom: 8),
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
            SelectableText(apkStorageDetails(text, space)),
          ],
        ),
      ),
    );
  }
}
