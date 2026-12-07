import 'dart:js_interop';
import 'dart:js_interop_unsafe';
import 'dart:math' as math;

import 'package:web/web.dart' as web;

import 'apk_storage.dart';

const apkWebStorageLocation = 'browser-opfs';

extension type _StorageEstimate._(JSObject _) implements JSObject {
  external int? get quota;
  external int? get usage;
}

/// Browser quota is an estimate of origin storage, not a claim about the
/// destination download drive. Missing/denied estimates remain unknown.
Future<int?> availableApkWebBytes(web.StorageManager storage) async {
  if (!storage.hasProperty('estimate'.toJS).toDart) return null;
  try {
    final value = (await storage.estimate().toDart) as _StorageEstimate;
    final quota = value.quota;
    final usage = value.usage;
    if (quota == null || usage == null || quota < 0 || usage < 0) return null;
    return math.max(0, quota - usage);
  } catch (_) {
    return null;
  }
}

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
