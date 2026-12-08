import 'apk_diagnostics.dart';

const apkStorageHeadroomBytes = 64 * 1024 * 1024;

/// Space available to this user on the volume containing a chosen directory.
class ApkStorageSpace {
  const ApkStorageSpace({required this.location, required this.availableBytes});
  final String location;
  final int availableBytes;
}

/// An estimate of *additional* free space; the source APK is already on disk.
class ApkStorageRequirement {
  const ApkStorageRequirement({
    required this.location,
    required this.requiredBytes,
    required this.availableBytes,
    this.browserRemainingQuotaBytes,
    this.likelyStaticQuota,
  });
  final String location;
  final int requiredBytes;
  final int? availableBytes;

  /// Browser-reported origin allowance, never physical free disk space.
  final int? browserRemainingQuotaBytes;
  final bool? likelyStaticQuota;
  bool get hasEnoughSpace =>
      availableBytes == null || availableBytes! >= requiredBytes;
}

class ApkStorageException implements Exception {
  const ApkStorageException({
    required this.location,
    required this.requiredBytes,
    required this.availableBytes,
    this.diagnostics,
  });
  final String location;
  final int requiredBytes;
  final int? availableBytes;
  final ApkFailureDiagnostics? diagnostics;
  @override
  String toString() =>
      'ApkStorageException(location: $location, required: $requiredBytes, available: $availableBytes)';
}

/// An access error must not be mislabeled as a full disk. OS reasons contain
/// filesystem diagnostics only; never include source data or signing JSON.
class ApkStorageAccessException implements Exception {
  const ApkStorageAccessException({
    required this.location,
    required this.operation,
    this.osErrorCode,
    this.reason,
    this.diagnostics,
  });
  final String location;
  final String operation;
  final int? osErrorCode;
  final String? reason;
  final ApkFailureDiagnostics? diagnostics;
  @override
  String toString() =>
      'ApkStorageAccessException($operation, $location, OS $osErrorCode)';
}

/// Preview before level encoding. A second check uses the rebuilt member sizes
/// before writing output; compression changes can change the estimate.
int estimateApkOutputBytes(int sourceBytes, int totalLevelBytes) {
  if (sourceBytes < 0 || totalLevelBytes < 0) {
    throw ArgumentError('APK storage byte counts must be nonnegative');
  }
  return sourceBytes + totalLevelBytes + apkStorageHeadroomBytes;
}

int estimatePatchedApkOutputBytes(
  int sourceBytes,
  Iterable<(int, int)> replacements,
) {
  if (sourceBytes < 0) throw ArgumentError.value(sourceBytes);
  var bytes = sourceBytes + apkStorageHeadroomBytes;
  for (final (oldCompressedBytes, newStoredBytes) in replacements) {
    if (oldCompressedBytes < 0 || newStoredBytes < 0) {
      throw ArgumentError('APK member byte counts must be nonnegative');
    }
    bytes += newStoredBytes - oldCompressedBytes;
  }
  return bytes < apkStorageHeadroomBytes ? apkStorageHeadroomBytes : bytes;
}

bool isApkNoSpaceError(int? osErrorCode, {bool isWindows = false}) =>
    (isWindows ? const {39, 112, 1295} : const {28, 69, 122}).contains(
      osErrorCode,
    );
