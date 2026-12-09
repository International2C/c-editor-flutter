/// Allowlisted, serializable APK failure context. Never store input contents,
/// signing backups, private keys, certificates, or stack traces here.
class ApkFailureDiagnostics {
  const ApkFailureDiagnostics({
    this.stage,
    this.operation,
    this.errorType,
    this.message,
    this.location,
    this.storageSample,
    this.bytesWritten,
    this.requiredBytes,
    this.previousAvailableBytes,
    this.availableBytes,
    this.storageQuotaBytes,
    this.storageUsageBytes,
    this.browser,
    this.platform,
    this.outputMode,
    this.persistentStorage,
    this.likelyStaticQuota,
    this.writeOffset,
    this.writeChunkSize,
    this.requestedEndOffset,
    this.currentOutputFileSize,
    this.truncateLength,
    this.browserRemainingQuotaBytes,
    this.previousBrowserRemainingQuotaBytes,
    this.storageQuotaBeforeCleanupBytes,
    this.storageUsageBeforeCleanupBytes,
    this.storageQuotaAfterCleanupBytes,
    this.storageUsageAfterCleanupBytes,
  });

  final String? stage;
  final String? operation;
  final String? errorType;
  final String? message;
  final String? location;

  /// When the current capacity was sampled, e.g. `after_cleanup`.
  final String? storageSample;

  /// Successfully written bytes, including rewrites; not allocated file size.
  final int? bytesWritten;
  final int? requiredBytes;
  final int? previousAvailableBytes;
  final int? availableBytes;
  final int? storageQuotaBytes;
  final int? storageUsageBytes;
  final String? browser;
  final String? platform;
  final String? outputMode;
  final bool? persistentStorage;
  final bool? likelyStaticQuota;
  final int? writeOffset;
  final int? writeChunkSize;
  final int? requestedEndOffset;
  final int? currentOutputFileSize;
  final int? truncateLength;
  final int? browserRemainingQuotaBytes;
  final int? previousBrowserRemainingQuotaBytes;
  final int? storageQuotaBeforeCleanupBytes;
  final int? storageUsageBeforeCleanupBytes;
  final int? storageQuotaAfterCleanupBytes;
  final int? storageUsageAfterCleanupBytes;

  /// Keep the most specific context, filling gaps from an outer layer.
  ApkFailureDiagnostics merge(ApkFailureDiagnostics fallback) =>
      ApkFailureDiagnostics.fromJson({...fallback.toJson(), ...toJson()});

  Map<String, Object> toJson() => {
    for (final entry in <String, String?>{
      'stage': stage,
      'operation': operation,
      'errorType': errorType,
      'message': message,
      'location': location,
      'storageSample': storageSample,
      'browser': browser,
      'platform': platform,
      'outputMode': outputMode,
    }.entries)
      if (safeApkDiagnosticText(entry.value) case final String value)
        entry.key: value,
    for (final entry in <String, int?>{
      'bytesWritten': bytesWritten,
      'requiredBytes': requiredBytes,
      'previousAvailableBytes': previousAvailableBytes,
      'availableBytes': availableBytes,
      'storageQuotaBytes': storageQuotaBytes,
      'storageUsageBytes': storageUsageBytes,
      'writeOffset': writeOffset,
      'writeChunkSize': writeChunkSize,
      'requestedEndOffset': requestedEndOffset,
      'currentOutputFileSize': currentOutputFileSize,
      'truncateLength': truncateLength,
      'browserRemainingQuotaBytes': browserRemainingQuotaBytes,
      'previousBrowserRemainingQuotaBytes': previousBrowserRemainingQuotaBytes,
      'storageQuotaBeforeCleanupBytes': storageQuotaBeforeCleanupBytes,
      'storageUsageBeforeCleanupBytes': storageUsageBeforeCleanupBytes,
      'storageQuotaAfterCleanupBytes': storageQuotaAfterCleanupBytes,
      'storageUsageAfterCleanupBytes': storageUsageAfterCleanupBytes,
    }.entries)
      if (entry.value != null && entry.value! >= 0) entry.key: entry.value!,
    for (final entry in <String, bool?>{
      'persistentStorage': persistentStorage,
      'likelyStaticQuota': likelyStaticQuota,
    }.entries)
      if (entry.value != null) entry.key: entry.value!,
  };

  static ApkFailureDiagnostics fromJson(Map fields) {
    String? text(String name) => fields[name] is String
        ? safeApkDiagnosticText(fields[name] as String)
        : null;
    int? count(String name) =>
        fields[name] is int && fields[name] >= 0 ? fields[name] as int : null;
    bool? flag(String name) =>
        fields[name] is bool ? fields[name] as bool : null;
    return ApkFailureDiagnostics(
      stage: text('stage'),
      operation: text('operation'),
      errorType: text('errorType'),
      message: text('message'),
      location: text('location'),
      storageSample: text('storageSample'),
      bytesWritten: count('bytesWritten'),
      requiredBytes: count('requiredBytes'),
      previousAvailableBytes: count('previousAvailableBytes'),
      availableBytes: count('availableBytes'),
      storageQuotaBytes: count('storageQuotaBytes'),
      storageUsageBytes: count('storageUsageBytes'),
      browser: text('browser'),
      platform: text('platform'),
      outputMode: text('outputMode'),
      persistentStorage: flag('persistentStorage'),
      likelyStaticQuota: flag('likelyStaticQuota'),
      writeOffset: count('writeOffset'),
      writeChunkSize: count('writeChunkSize'),
      requestedEndOffset: count('requestedEndOffset'),
      currentOutputFileSize: count('currentOutputFileSize'),
      truncateLength: count('truncateLength'),
      browserRemainingQuotaBytes: count('browserRemainingQuotaBytes'),
      previousBrowserRemainingQuotaBytes: count(
        'previousBrowserRemainingQuotaBytes',
      ),
      storageQuotaBeforeCleanupBytes: count('storageQuotaBeforeCleanupBytes'),
      storageUsageBeforeCleanupBytes: count('storageUsageBeforeCleanupBytes'),
      storageQuotaAfterCleanupBytes: count('storageQuotaAfterCleanupBytes'),
      storageUsageAfterCleanupBytes: count('storageUsageAfterCleanupBytes'),
    );
  }
}

/// A second boundary against accidentally copying a backup or key into an
/// error report. Callers still must select safe exception fields first.
String? safeApkDiagnosticText(String? text) {
  if (text == null || text.trim().isEmpty) return null;
  var value = text.trim();
  if (RegExp(
        r'-----BEGIN|private[\s_ -]*key|privateExponent|prime1|prime2|signingBackup|"(?:d|p|q|dp|dq|qi)"\s*:',
        caseSensitive: false,
      ).hasMatch(value) ||
      value.startsWith('{') ||
      value.startsWith('[')) {
    return '[redacted sensitive data]';
  }
  value = value.replaceAll(RegExp(r'[A-Za-z0-9+/=_-]{80,}'), '[redacted data]');
  value = value.replaceAll(RegExp(r'[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]'), '');
  return value.length <= 1024 ? value : '${value.substring(0, 1024)}…';
}
