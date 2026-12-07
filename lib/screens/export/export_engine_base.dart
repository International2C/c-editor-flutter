import 'dart:typed_data';

import '../apk_export/apk_storage.dart';
export '../apk_export/apk_storage.dart';

/// A filesystem entry surfaced by an [ExportEngine], independent of the
/// underlying platform (`dart:io` on native, OPFS on web).
class ExportEntry {
  const ExportEntry({
    required this.name,
    required this.path,
    required this.isDirectory,
  });

  final String name;
  final String path;
  final bool isDirectory;
}

/// Public package metadata only; installed game data is never accessed.
class InstalledGameApk {
  const InstalledGameApk({
    required this.label,
    required this.packageName,
    required this.versionName,
    required this.versionCode,
    required this.isSplit,
    this.iconPng,
  });

  final String label;
  final String packageName;
  final String versionName;
  final int versionCode;
  final bool isSplit;
  final Uint8List? iconPng;
}

/// Thrown by [ExportEngine.performExport] when the user cancels the run via
/// [ExportEngine.cancelExport]. The UI treats this as a cancellation rather than
/// an error.
class ExportCancelledException implements Exception {
  const ExportCancelledException();

  @override
  String toString() => 'ExportCancelledException';
}

/// Progress phases reported during an export run, mapped to localized strings
/// by the UI.
enum ExportPhase {
  creatingRton,
  unpackingRsb,
  unpackingRsg,
  injecting,
  repackingRsg,
  repackingRsb,
  finalizing,
  inspectingApk,
  preparingSigning,
  writingApk,
  signing,
  verifyingApk,
}

/// Platform-specific backend for local APK selection, level browsing, and
/// building a separately signed Android level-testing APK.
abstract class ExportEngine {
  /// Whether APK creation is available on this device (IPA is unsupported).
  bool get isPlatformSupported => true;

  /// Selects an APK without importing it into the level library.
  Future<ExportEntry?> pickArchive() async => null;

  /// Android can use the public APK of an installed Chinese PvZ2 game.
  bool get canSelectInstalledGameApk => false;

  Future<List<InstalledGameApk>> listInstalledGameApks() async => const [];

  /// Re-resolves the package and rejects split or unreadable installations.
  Future<ExportEntry?> selectInstalledGameApk(String packageName) async => null;

  /// Preview disk/quota space before building. Unknown capacity stays unknown.
  Future<ApkStorageRequirement?> estimateStorage({
    required String archivePath,
    required List<String> levelPaths,
  }) async => null;

  /// Name/path of the separately generated APK. The source is never replaced.
  String? get outputPath => null;

  /// Public fingerprint of the locally persisted test-signing certificate.
  String? get signingFingerprint => null;

  /// Saves/downloads/shares the completed APK through a user action.
  Future<void> saveResult() async {}

  /// Explicit user-controlled backup/restore of the local signing identity.
  Future<void> backupSigningIdentity() async {}
  Future<void> restoreSigningIdentity() async {}

  /// Releases active work and temporary input handles when the screen closes.
  void dispose() => cancelExport();

  /// Legacy discovery API; APK selection now uses [pickArchive].
  Future<bool> hasEligibleArchive(String rootPath);

  /// Lists directories plus eligible files under [path]. When [archiveStep] is
  /// true only APK files are returned; otherwise JSON/RTON/HUJSON levels.
  Future<List<ExportEntry>> listDirectory(
    String path, {
    required bool archiveStep,
  });

  /// Returns the parent directory path for [path] in this engine's scheme.
  String parentDirectory(String path);

  /// Builds a new APK from [archivePath] with [rtonLevels] injected.
  /// The source is read-only. [onProgress] is called with a
  /// 0..1 fraction and the current [ExportPhase].
  Future<void> performExport({
    required String archivePath,
    required Map<String, Uint8List> rtonLevels,
    required void Function(double progress, ExportPhase phase) onProgress,
  });

  /// Requests cancellation of an in-flight [performExport]. On success the
  /// pending [performExport] future completes with an [ExportCancelledException]
  /// and the target archive is left untouched. Safe to call when nothing is
  /// running.
  void cancelExport();

  /// Clears any pending cancellation state before a new export run starts.
  ///
  /// The UI calls this at the very beginning of an export (before the level
  /// encoding stage), so a cancellation requested while the pipeline is not
  /// running yet still applies to the run about to start instead of being
  /// silently dropped.
  void resetExportState() {}

  /// True while a cancellation request is pending for this engine. The UI
  /// polls it during stages it runs on its own (e.g. level RTON encoding)
  /// to abort as early as possible.
  bool get isCancelledByUser => false;
}

/// User-facing failure categories; private key data never appears in details.
class ApkExportException implements Exception {
  const ApkExportException(this.code, [this.detail]);
  final String code;
  final String? detail;

  @override
  String toString() =>
      'ApkExportException($code${detail == null ? '' : ': $detail'})';
}
