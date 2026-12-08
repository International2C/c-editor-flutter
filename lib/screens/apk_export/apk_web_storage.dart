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

/// A single estimate keeps quota/usage and availability from the same sample.
class ApkWebStorageSnapshot {
  const ApkWebStorageSnapshot({this.quotaBytes, this.usageBytes});
  final int? quotaBytes;
  final int? usageBytes;
  int? get availableBytes => quotaBytes == null || usageBytes == null
      ? null
      : math.max(0, quotaBytes! - usageBytes!);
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

Future<int?> availableApkWebBytes(web.StorageManager storage) async =>
    (await queryApkWebStorage(storage)).availableBytes;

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
}) async => ApkStorageRequirement(
  location: apkWebStorageLocation,
  requiredBytes: estimateApkOutputBytes(sourceBytes, totalLevelBytes),
  availableBytes: await availableApkWebBytes(storage),
);

void requireApkWebSpace(ApkStorageRequirement estimate) {
  final available = estimate.availableBytes;
  if (available != null && available < estimate.requiredBytes) {
    throw ApkStorageException(
      location: estimate.location,
      requiredBytes: estimate.requiredBytes,
      availableBytes: available,
    );
  }
}

bool isApkWebQuotaError(Object error) {
  try {
    final name = (error as JSObject).getProperty<JSString>('name'.toJS).toDart;
    return name == 'QuotaExceededError' || name == 'NS_ERROR_DOM_QUOTA_REACHED';
  } catch (_) {
    return false;
  }
}
