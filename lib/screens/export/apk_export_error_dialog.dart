import 'package:flutter/material.dart';
import 'package:flutter/services.dart';

import 'package:c_editor/bundled_plugins/level_test_cplugin/lib/src/level_test_localizations.dart';
import 'package:c_editor/l10n/app_localizations.dart';
import 'package:c_editor/plugin_api/c_plugin_host.dart';

import '../apk_export/apk_diagnostics.dart';
import 'apk_storage_summary.dart';

/// A failure stays visible until dismissed; detailed diagnostics are opt-in.
class ApkExportErrorDialog extends StatefulWidget {
  const ApkExportErrorDialog({
    super.key,
    required this.host,
    required this.title,
    required this.message,
    required this.diagnostics,
    this.filesPreserved = false,
  });

  final CPluginHost host;
  final String title;
  final String message;
  final ApkFailureDiagnostics diagnostics;
  final bool filesPreserved;

  @override
  State<ApkExportErrorDialog> createState() => _ApkExportErrorDialogState();
}

class _ApkExportErrorDialogState extends State<ApkExportErrorDialog> {
  bool _copied = false;
  bool _copyFailed = false;

  // Round-trip through the allowlist even when a native caller supplied a
  // diagnostics object directly. No arbitrary exception strings or stacks.
  ApkFailureDiagnostics get _diagnostics =>
      ApkFailureDiagnostics.fromJson(widget.diagnostics.toJson());

  String _technicalReport(ApkFailureDiagnostics diagnostics) => [
    if (diagnostics.stage != null) 'Stage: ${diagnostics.stage}',
    if (diagnostics.operation != null) 'Operation: ${diagnostics.operation}',
    if (diagnostics.errorType != null) 'Error: ${diagnostics.errorType}',
    if (diagnostics.message != null) 'Message: ${diagnostics.message}',
    if (diagnostics.location != null) 'Location: ${diagnostics.location}',
    if (diagnostics.browser != null) 'Browser: ${diagnostics.browser}',
    if (diagnostics.platform != null) 'Platform: ${diagnostics.platform}',
    if (diagnostics.outputMode != null)
      'Output mode: ${diagnostics.outputMode}',
    if (diagnostics.browser != null || diagnostics.persistentStorage != null)
      'Persistent storage: ${diagnostics.persistentStorage ?? 'unknown'}',
    if (diagnostics.likelyStaticQuota != null)
      'Likely static quota: ${diagnostics.likelyStaticQuota}',
    if (diagnostics.bytesWritten != null)
      'Bytes written: ${diagnostics.bytesWritten}',
    if (diagnostics.writeOffset != null)
      'Write offset: ${diagnostics.writeOffset}',
    if (diagnostics.writeChunkSize != null)
      'Write chunk size: ${diagnostics.writeChunkSize}',
    if (diagnostics.requestedEndOffset != null)
      'Requested end offset: ${diagnostics.requestedEndOffset}',
    if (diagnostics.currentOutputFileSize != null)
      'Current output file size: ${diagnostics.currentOutputFileSize}',
    if (diagnostics.truncateLength != null)
      'Truncate length: ${diagnostics.truncateLength}',
    if (diagnostics.requiredBytes != null)
      'Required bytes: ${diagnostics.requiredBytes}',
    if (diagnostics.previousAvailableBytes != null)
      'Previous available bytes: ${diagnostics.previousAvailableBytes}',
    if (diagnostics.requiredBytes != null ||
        diagnostics.previousAvailableBytes != null ||
        diagnostics.availableBytes != null ||
        diagnostics.storageQuotaBytes != null ||
        diagnostics.storageUsageBytes != null)
      'Current available bytes: ${diagnostics.availableBytes ?? 'unknown'}',
    if (diagnostics.storageQuotaBytes != null)
      'Storage quota: ${diagnostics.storageQuotaBytes}',
    if (diagnostics.storageUsageBytes != null)
      'Storage usage: ${diagnostics.storageUsageBytes}',
    if (diagnostics.storageSample != null)
      'Storage sample: ${diagnostics.storageSample}',
    if (diagnostics.browserRemainingQuotaBytes != null)
      'Browser remaining quota: ${diagnostics.browserRemainingQuotaBytes}',
    if (diagnostics.previousBrowserRemainingQuotaBytes != null)
      'Previous browser remaining quota: ${diagnostics.previousBrowserRemainingQuotaBytes}',
    if (diagnostics.storageQuotaBeforeCleanupBytes != null)
      'Storage quota before cleanup: ${diagnostics.storageQuotaBeforeCleanupBytes}',
    if (diagnostics.storageUsageBeforeCleanupBytes != null)
      'Storage usage before cleanup: ${diagnostics.storageUsageBeforeCleanupBytes}',
    if (diagnostics.storageQuotaAfterCleanupBytes != null)
      'Storage quota after cleanup: ${diagnostics.storageQuotaAfterCleanupBytes}',
    if (diagnostics.storageUsageAfterCleanupBytes != null)
      'Storage usage after cleanup: ${diagnostics.storageUsageAfterCleanupBytes}',
  ].join('\n');

  Future<void> _copy(LevelTestLocalizations text) async {
    final diagnostics = _diagnostics;
    final report = [
      widget.title,
      widget.message,
      if (widget.filesPreserved) text.exportApkFilesPreserved,
      '',
      _technicalReport(diagnostics),
    ].join('\n');
    try {
      await Clipboard.setData(ClipboardData(text: report));
      if (mounted) {
        setState(() {
          _copied = true;
          _copyFailed = false;
        });
      }
    } catch (_) {
      if (mounted) setState(() => _copyFailed = true);
    }
  }

  @override
  Widget build(BuildContext context) {
    final text = LevelTestLocalizations(widget.host, context);
    final appText = AppLocalizations.of(context)!;
    final diagnostics = _diagnostics;
    final theme = Theme.of(context);
    final browserStorage =
        diagnostics.location == 'browser-opfs' ||
        (diagnostics.browser != null &&
            diagnostics.outputMode == 'browserStorage');
    final browserLocal = diagnostics.outputMode == 'localFile';
    final hasStorage =
        diagnostics.requiredBytes != null ||
        diagnostics.previousAvailableBytes != null ||
        diagnostics.availableBytes != null ||
        diagnostics.storageQuotaBytes != null ||
        diagnostics.storageUsageBytes != null ||
        diagnostics.browserRemainingQuotaBytes != null ||
        diagnostics.previousBrowserRemainingQuotaBytes != null;
    String size(int? bytes, {bool requirement = false, bool quota = false}) =>
        bytes == null
        ? text.exportApkFailureUnavailable
        : formatApkStorageBytes(
            text,
            bytes,
            requirement: requirement,
            quota: quota,
          );
    return AlertDialog(
      key: const ValueKey('exportApkErrorDialog'),
      title: Text(widget.title),
      constraints: const BoxConstraints(maxWidth: 760),
      content: SizedBox(
        width: 680,
        child: SingleChildScrollView(
          child: Column(
            mainAxisSize: MainAxisSize.min,
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              if (diagnostics.location != null) ...[
                SelectableText(
                  text.exportApkFailureLocation(
                    apkStorageLocation(text, diagnostics.location!),
                  ),
                ),
                const SizedBox(height: 16),
              ],
              if (hasStorage) ...[
                if (diagnostics.requiredBytes != null)
                  _Metric(
                    label: text.exportApkFailureRequired,
                    value: size(diagnostics.requiredBytes, requirement: true),
                  ),
                if (browserStorage &&
                    (diagnostics.previousBrowserRemainingQuotaBytes != null ||
                        diagnostics.previousAvailableBytes != null))
                  _Metric(
                    label: text.exportApkStoragePreviousBrowserRemaining,
                    value: size(
                      diagnostics.previousBrowserRemainingQuotaBytes ??
                          diagnostics.previousAvailableBytes,
                      quota: true,
                    ),
                  ),
                if (browserStorage &&
                    diagnostics.browserRemainingQuotaBytes != null)
                  _Metric(
                    label: text.exportApkStorageBrowserRemaining,
                    value: size(
                      diagnostics.browserRemainingQuotaBytes,
                      quota: true,
                    ),
                  ),
                if (!browserStorage &&
                    diagnostics.previousAvailableBytes != null)
                  _Metric(
                    label: text.exportApkFailurePreviousAvailable,
                    value: size(diagnostics.previousAvailableBytes),
                  ),
                _Metric(
                  label: browserStorage || browserLocal
                      ? text.exportApkStorageActualAvailable
                      : text.exportApkFailureCurrentAvailable,
                  value: size(
                    browserStorage || browserLocal
                        ? null
                        : diagnostics.availableBytes,
                  ),
                ),
                if (browserStorage) ...[
                  const SizedBox(height: 8),
                  Text(
                    diagnostics.likelyStaticQuota == true
                        ? text.exportApkStorageStaticQuotaNotice
                        : text.exportApkStorageBrowserQuotaNotice,
                  ),
                ],
                const SizedBox(height: 16),
              ],
              SelectableText(widget.message),
              if (widget.filesPreserved) ...[
                const SizedBox(height: 16),
                Text(text.exportApkFilesPreserved),
              ],
              const SizedBox(height: 8),
              ExpansionTile(
                key: const ValueKey('exportApkTechnicalDetails'),
                tilePadding: EdgeInsets.zero,
                childrenPadding: EdgeInsets.zero,
                title: Text(text.exportApkTechnicalDetails),
                expandedCrossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Container(
                    width: double.infinity,
                    padding: const EdgeInsets.all(12),
                    decoration: BoxDecoration(
                      color: theme.colorScheme.surfaceContainerHighest,
                      borderRadius: BorderRadius.circular(8),
                    ),
                    child: SelectableText(
                      _technicalReport(diagnostics),
                      key: const ValueKey('exportApkDiagnosticText'),
                      style: theme.textTheme.bodySmall?.copyWith(
                        fontFamily: 'monospace',
                      ),
                    ),
                  ),
                ],
              ),
              if (_copyFailed)
                Text(
                  text.exportApkDiagnosticsCopyFailed,
                  style: TextStyle(color: theme.colorScheme.error),
                ),
            ],
          ),
        ),
      ),
      actions: [
        TextButton.icon(
          key: const ValueKey('exportApkCopyDiagnostics'),
          onPressed: () => _copy(text),
          icon: Icon(_copied ? Icons.check : Icons.copy),
          label: Text(
            _copied
                ? text.exportApkDiagnosticsCopied
                : text.exportApkCopyDiagnostics,
          ),
        ),
        TextButton(
          onPressed: () => Navigator.pop(context),
          child: Text(appText.close),
        ),
      ],
    );
  }
}

class _Metric extends StatelessWidget {
  const _Metric({required this.label, required this.value});
  final String label;
  final String value;

  @override
  Widget build(BuildContext context) {
    final labelStyle = Theme.of(context).textTheme.bodyMedium;
    final valueStyle = labelStyle?.copyWith(fontWeight: FontWeight.bold);
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 4),
      child: LayoutBuilder(
        builder: (context, constraints) {
          double width(String text, TextStyle? style) {
            final painter = TextPainter(
              text: TextSpan(text: text, style: style),
              textDirection: Directionality.of(context),
              textScaler: MediaQuery.textScalerOf(context),
            )..layout();
            final result = painter.width;
            painter.dispose();
            return result;
          }

          final labelWidget = Text(label, style: labelStyle);
          final valueWidget = Text(value, style: valueStyle);
          if (width(label, labelStyle) + width(value, valueStyle) + 24 >
              constraints.maxWidth) {
            return Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [labelWidget, valueWidget],
            );
          }
          return Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [labelWidget, const SizedBox(width: 24), valueWidget],
          );
        },
      ),
    );
  }
}
