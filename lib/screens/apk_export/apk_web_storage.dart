import 'dart:js_interop';
import 'dart:js_interop_unsafe';
import 'dart:math' as math;

import 'package:web/web.dart' as web;

import 'apk_diagnostics.dart';
import 'apk_storage.dart';

const apkWebStorageLocation = 'browser-opfs';

extension type _StorageEstimate._(JSObject _) implements JSObject {
  external int? get quota;
  external int? get usage;
}

/// A single browser estimate. It cannot measure physical free disk space.
class ApkWebStorageSnapshot {
  const ApkWebStorageSnapshot({this.quotaBytes, this.usageBytes});
  final int? quotaBytes;
  final int? usageBytes;
  int? get remainingQuotaBytes => quotaBytes == null || usageBytes == null
      ? null
      : math.max(0, quotaBytes! - usageBytes!);
  bool? get likelyStaticQuota => remainingQuotaBytes == null
      ? null
      : remainingQuotaBytes == 10 * 1024 * 1024 * 1024;

  /// Compatibility alias for origin allowance, never actual disk space.
  int? get availableBytes => remainingQuotaBytes;
}

/// Browser quota is an origin estimate, not physical free disk space.
/// Missing/denied estimates remain unknown, including quota/usage individually.
Future<ApkWebStorageSnapshot> queryApkWebStorage(
  web.StorageManager storage,
) async {
  if (!storage.hasProperty('estimate'.toJS).toDart) {
    return const ApkWebStorageSnapshot();
  }
  try {
    final value = (await storage.estimate().toDart) as _StorageEstimate;
    final quota = value.quota;
    final usage = value.usage;
    return ApkWebStorageSnapshot(
      quotaBytes: quota != null && quota >= 0 ? quota : null,
      usageBytes: usage != null && usage >= 0 ? usage : null,
    );
  } catch (_) {
    return const ApkWebStorageSnapshot();
  }
}

Future<int?> availableApkWebBytes(web.StorageManager storage) async => null;

Future<bool?> apkWebStoragePersisted(web.StorageManager storage) async {
  try {
    if (!storage.hasProperty('persisted'.toJS).toDart) return null;
    return (await storage.persisted().toDart).toDart;
  } catch (_) {
    return null;
  }
}

/// Read only standard DOM exception fields. Arbitrary Dart/JS errors, input
/// contents, JSON, stacks and key material are never serialized.
ApkFailureDiagnostics apkWebErrorDiagnostics(Object error) {
  try {
    final object = error as JSObject;
    final name = object.getProperty<JSString>('name'.toJS).toDart;
    if (!const {
      'QuotaExceededError',
      'NS_ERROR_DOM_QUOTA_REACHED',
      'NotAllowedError',
      'SecurityError',
      'NotFoundError',
      'NotReadableError',
      'InvalidStateError',
      'NoModificationAllowedError',
      'UnknownError',
      'AbortError',
      'NotSupportedError',
      'DataError',
      'OperationError',
    }.contains(name)) {
      return const ApkFailureDiagnostics();
    }
    String? message;
    try {
      message = object.getProperty<JSString>('message'.toJS).toDart;
    } catch (_) {}
    return ApkFailureDiagnostics(
      errorType: name,
      message: safeApkDiagnosticText(message),
    );
  } catch (_) {
    return const ApkFailureDiagnostics();
  }
}

bool isApkWebStorageError(Object error) => const {
  'QuotaExceededError',
  'NS_ERROR_DOM_QUOTA_REACHED',
  'NotAllowedError',
  'SecurityError',
  'NotFoundError',
  'NotReadableError',
  'InvalidStateError',
  'NoModificationAllowedError',
  'UnknownError',
}.contains(apkWebErrorDiagnostics(error).errorType);

Future<ApkStorageRequirement> estimateApkWebStorage(
  web.StorageManager storage, {
  required int sourceBytes,
  required int totalLevelBytes,
}) async {
  final snapshot = await queryApkWebStorage(storage);
  return ApkStorageRequirement(
    location: apkWebStorageLocation,
    requiredBytes: estimateApkOutputBytes(sourceBytes, totalLevelBytes),
    availableBytes: null,
    browserRemainingQuotaBytes: snapshot.remainingQuotaBytes,
    likelyStaticQuota: snapshot.likelyStaticQuota,
  );
}

void requireApkWebSpace(ApkStorageRequirement estimate) {
  // The exposed allowance may be a privacy-preserving static value, and does
  // not change the enforced quota. Only an actual I/O failure is authoritative.
}

bool isApkWebQuotaError(Object error) {
  try {
    final name = (error as JSObject).getProperty<JSString>('name'.toJS).toDart;
    return name == 'QuotaExceededError' || name == 'NS_ERROR_DOM_QUOTA_REACHED';
  } catch (_) {
    return false;
  }
}
