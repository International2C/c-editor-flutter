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
    }.entries)
      if (entry.value != null && entry.value! >= 0) entry.key: entry.value!,
  };

  static ApkFailureDiagnostics fromJson(Map fields) {
    String? text(String name) => fields[name] is String
        ? safeApkDiagnosticText(fields[name] as String)
        : null;
    int? count(String name) =>
        fields[name] is int && fields[name] >= 0 ? fields[name] as int : null;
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
