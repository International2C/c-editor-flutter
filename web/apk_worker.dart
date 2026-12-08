// dart compile js web/apk_worker.dart -o web/apk_worker.dart.js -O2
// No Flutter imports: signing and all APK I/O run in this dedicated worker.
import 'dart:convert';
import 'dart:js_interop';
import 'dart:js_interop_unsafe';
import 'dart:typed_data';

import 'package:web/web.dart' as web;

import 'package:c_editor/screens/apk_export/apk_build.dart';
import 'package:c_editor/screens/apk_export/apk_io.dart';
import 'package:c_editor/screens/apk_export/apk_signing.dart';
import 'package:c_editor/screens/apk_export/apk_web_io.dart';
import 'package:c_editor/screens/apk_export/apk_web_output_name.dart';
import 'package:c_editor/screens/apk_export/apk_web_storage.dart';
import 'package:c_editor/screens/apk_export/apk_worker_protocol.dart';
import 'package:c_editor/screens/export/export_engine_base.dart';

bool _busy = false;

extension type _RsaGeneration._(JSObject _) implements JSObject {
  external factory _RsaGeneration({
    required String name,
    required int modulusLength,
    required JSUint8Array publicExponent,
    required String hash,
  });
}

extension type _RsaKeyPair._(JSObject _) implements JSObject {
  external web.CryptoKey get privateKey;
}

BigInt _jwkNumber(String value) {
  final bytes = base64Url.decode(base64Url.normalize(value));
  if (bytes.isEmpty || bytes.length > 512) {
    throw const FormatException('Invalid Web Crypto RSA parameter');
  }
  var number = BigInt.zero;
  for (final byte in bytes) {
    number = (number << 8) | BigInt.from(byte);
  }
  return number;
}

Future<ApkSigningIdentity> _generateIdentity(web.Crypto crypto) async {
  if (!crypto.hasProperty('subtle'.toJS).toDart ||
      !crypto.subtle.hasProperty('generateKey'.toJS).toDart ||
      !crypto.subtle.hasProperty('exportKey'.toJS).toDart) {
    throw const ApkExportException('unsupportedBrowser');
  }
  try {
    final pair =
        (await crypto.subtle
                .generateKey(
                  _RsaGeneration(
                    name: 'RSASSA-PKCS1-v1_5',
                    modulusLength: 2048,
                    publicExponent: Uint8List.fromList([1, 0, 1]).toJS,
                    hash: 'SHA-256',
                  ),
                  true,
                  ['sign'.toJS, 'verify'.toJS].toJS,
                )
                .toDart)
            as _RsaKeyPair;
    final key =
        (await crypto.subtle.exportKey('jwk', pair.privateKey).toDart)
            as web.JsonWebKey;
    // The JWK exists only in this worker's memory. Persist the validated host
    // identity schema in private OPFS; export it only on explicit backup.
    return ApkSigningIdentity.fromRsaParameters(
      n: _jwkNumber(key.n),
      e: _jwkNumber(key.e),
      d: _jwkNumber(key.d),
      p: _jwkNumber(key.p),
      q: _jwkNumber(key.q),
    );
  } catch (error) {
    throw ApkExportException('signing', null, apkWebErrorDiagnostics(error));
  }
}

void main() {
  final scope = globalContext as web.DedicatedWorkerGlobalScope;
  scope.onmessage = ((web.MessageEvent event) {
    if (_busy) {
      scope.postMessage(
        ApkWorkerMessage(kind: 'error', errorCode: 'operationFailed'),
      );
      return;
    }
    _busy = true;
    _run(scope, event.data as ApkWorkerRequest);
  }).toJS;
  scope.postMessage(ApkWorkerMessage(kind: 'ready'));
}

Future<ApkSigningIdentity> _identity(
  web.StorageManager storage, {
  required web.Crypto crypto,
  String? restore,
  void Function(double)? onProgress,
  void Function(String)? onOperation,
}) async {
  ApkSigningIdentity? replacement;
  if (restore != null) {
    try {
      if (utf8.encode(restore).length > maxApkSigningBackupBytes) {
        throw const FormatException('Signing backup exceeds size limit');
      }
      replacement = ApkSigningIdentity.fromJson(
        jsonDecode(restore) as Map<String, dynamic>,
      );
    } catch (_) {
      throw const ApkExportException('invalidSigningBackup');
    }
  }
  onOperation?.call('openSigningDirectory');
  final root = await apkPrivateRoot(storage);
  onProgress?.call(0.001);
  onOperation?.call('openSigningLock');
  final lockFile = await root
      .getFileHandle(
        'identity.lock',
        web.FileSystemGetFileOptions(create: true),
      )
      .toDart;
  if (!lockFile.hasProperty('createSyncAccessHandle'.toJS).toDart) {
    throw const ApkExportException('unsupportedBrowser');
  }
  // A separate exclusive lock serializes tabs. The identity itself uses an
  // atomic writable stream: terminating a restore never truncates the old key.
  onOperation?.call('acquireSigningLock');
  final lock = await acquireApkMetadataLock(lockFile);
  onProgress?.call(0.002);
  var identityComplete = false;
  try {
    onOperation?.call('openSigningIdentity');
    final file = await root
        .getFileHandle(
          apkIdentityFile,
          web.FileSystemGetFileOptions(create: true),
        )
        .toDart;
    if (!file.hasProperty('createWritable'.toJS).toDart) {
      throw const ApkExportException('unsupportedBrowser');
    }
    onOperation?.call('readSigningIdentity');
    final snapshot = await file.getFile().toDart;
    final length = snapshot.size;
    ApkSigningIdentity identity;
    if (replacement != null) {
      identity = replacement;
    } else if (length == 0) {
      onProgress?.call(0.003);
      onOperation?.call('generateSigningIdentity');
      identity = await _generateIdentity(crypto);
      onProgress?.call(0.004);
    } else {
      if (length > maxApkSigningBackupBytes) {
        throw const ApkExportException('invalidSigningBackup');
      }
      Uint8List bytes;
      try {
        // The private identity is bounded to 64 KB; APK data never takes this
        // whole-file path.
        bytes = (await snapshot.arrayBuffer().toDart).toDart.asUint8List();
      } catch (error) {
        throw ApkStorageAccessException(
          location: apkWebStorageLocation,
          operation: 'readSigningIdentity',
          diagnostics: apkWebErrorDiagnostics(error),
        );
      }
      try {
        identity = ApkSigningIdentity.fromJson(
          jsonDecode(utf8.decode(bytes)) as Map<String, dynamic>,
        );
      } catch (_) {
        // Never overwrite an invalid existing identity with a fresh one.
        throw const ApkExportException('invalidSigningBackup');
      }
    }
    if (replacement != null || length == 0) {
      final bytes = Uint8List.fromList(
        utf8.encode(jsonEncode(identity.toJson())),
      );
      onOperation?.call('writeSigningIdentity');
      final writable = await file.createWritable().toDart;
      try {
        await writable.write(bytes.toJS).toDart;
        await writable.close().toDart;
      } catch (_) {
        try {
          await writable.abort().toDart;
        } catch (_) {}
        rethrow;
      }
    }
    identityComplete = true;
    return identity;
  } finally {
    // A cleanup call must not replace the original failure's operation or
    // exception. On a successful path a close failure is the actual failure.
    if (identityComplete) onOperation?.call('closeSigningLock');
    try {
      lock.close();
    } catch (_) {
      if (identityComplete) rethrow;
    }
  }
}

Future<void> _run(
  web.DedicatedWorkerGlobalScope scope,
  ApkWorkerRequest request,
) async {
  ApkOpfsFile? output;
  var keepOutput = false;
  final storage = scope.navigator.storage;
  var requiredOutputBytes = request.operation == 'build'
      ? 0
      : maxApkSigningBackupBytes;
  int? lastAvailableBytes;
  var bytesWritten = 0;
  var stage = 'preparingSigning';
  var operation = 'checkBrowser';
  void onOperation(String value) => operation = value;
  try {
    if (!scope.isSecureContext ||
        !scope.navigator.hasProperty('storage'.toJS).toDart ||
        !storage.hasProperty('getDirectory'.toJS).toDart) {
      throw const ApkExportException('unsupportedBrowser');
    }
    if (!RegExp(r'^job_[a-zA-Z0-9_]+$').hasMatch(request.jobId)) {
      throw const ApkExportException('operationFailed');
    }
    if (!['build', 'backup', 'restore'].contains(request.operation)) {
      throw const ApkExportException('operationFailed');
    }
    if (request.operation == 'restore' && request.signingBackup == null) {
      throw const ApkExportException('invalidSigningBackup');
    }
    if (request.operation == 'build') {
      final source = request.source;
      if (source == null) throw const ApkExportException('invalidApk');
      final totalLevels =
          request.levelBuffers?.toDart.fold<int>(
            0,
            (sum, bytes) => sum + bytes.toDart.length,
          ) ??
          0;
      operation = 'checkOutputSpace';
      final estimate = await estimateApkWebStorage(
        storage,
        sourceBytes: source.size,
        totalLevelBytes: totalLevels,
      );
      requiredOutputBytes = estimate.requiredBytes;
      lastAvailableBytes = estimate.availableBytes;
      requireApkWebSpace(estimate);
    }
    scope.postMessage(
      ApkWorkerMessage(kind: 'progress', value: 0, phase: 'preparingSigning'),
    );
    final identity = await _identity(
      storage,
      crypto: scope.crypto,
      onOperation: onOperation,
      restore: request.operation == 'restore' ? request.signingBackup : null,
      onProgress: (value) => scope.postMessage(
        ApkWorkerMessage(
          kind: 'progress',
          value: value,
          phase: 'preparingSigning',
        ),
      ),
    );
    if (request.operation != 'build') {
      if (request.operation == 'restore' && request.signingBackup == null) {
        throw const ApkExportException('invalidSigningBackup');
      }
      scope.postMessage(
        ApkWorkerMessage(
          kind: 'done',
          fingerprint: identity.certificateSha256,
          signingBackup: request.operation == 'backup'
              ? jsonEncode(identity.toJson())
              : null,
        ),
      );
      return;
    }
    final source = request.source;
    if (source == null || !source.name.toLowerCase().endsWith('.apk')) {
      throw const ApkExportException('invalidApk');
    }
    final paths = request.levelPaths?.toDart;
    final buffers = request.levelBuffers?.toDart;
    if (paths == null ||
        buffers == null ||
        paths.length != buffers.length ||
        request.dex == null ||
        request.arm32 == null ||
        request.arm64 == null ||
        request.originalCertificate == null) {
      throw const ApkExportException('operationFailed');
    }
    final levels = <String, Uint8List>{
      for (var i = 0; i < paths.length; i++) paths[i].toDart: buffers[i].toDart,
    };
    operation = 'openOutputDirectory';
    final jobs = await apkJobsRoot(storage);
    final job = await jobs
        .getDirectoryHandle(
          request.jobId,
          web.FileSystemGetDirectoryOptions(create: true),
        )
        .toDart;
    operation = 'createOutput';
    final file = await job
        .getFileHandle('test.apk', web.FileSystemGetFileOptions(create: true))
        .toDart;
    output = ApkOpfsFile(
      await file.createSyncAccessHandle().toDart,
      onOperation: onOperation,
    );
    await output.truncate(0);
    final report = await buildLevelTestApk(
      ApkBlobReader(source, onOperation: onOperation),
      output,
      levels: levels,
      payload: ApkHookPayload(
        dex: request.dex!.toDart,
        arm32: request.arm32!.toDart,
        arm64: request.arm64!.toDart,
        originalCertificate: request.originalCertificate!.toDart,
      ),
      identity: identity,
      checkOutputSpace: (bytes) async {
        operation = 'checkOutputSpace';
        requiredOutputBytes = bytes;
        final snapshot = await queryApkWebStorage(storage);
        lastAvailableBytes = snapshot.availableBytes ?? lastAvailableBytes;
        requireApkWebSpace(
          ApkStorageRequirement(
            location: apkWebStorageLocation,
            requiredBytes: bytes,
            availableBytes: snapshot.availableBytes,
          ),
        );
      },
      onProgress: (value, phase) {
        stage = phase;
        operation = phase;
        scope.postMessage(
          ApkWorkerMessage(kind: 'progress', value: value, phase: phase),
        );
      },
    );
    stage = 'finalizing';
    await output.flush();
    await output.close();
    bytesWritten = output.bytesWritten;
    output = null;
    operation = 'readCompletedOutput';
    final result = await file.getFile().toDart;
    operation = 'allocateOutputName';
    final outputName = await allocateApkTestOutputName(storage, source.name);
    scope.postMessage(
      ApkWorkerMessage(
        kind: 'done',
        output: result,
        outputName: outputName,
        reportJson: jsonEncode(report.toJson()),
        fingerprint: identity.certificateSha256,
      ),
    );
    keepOutput = true;
  } catch (error) {
    // Preserve failure context before cleanup callbacks change the operation.
    final failedStage = stage;
    final failedOperation = operation;
    bytesWritten = output?.bytesWritten ?? bytesWritten;
    final quotaError = isApkWebQuotaError(error);
    final errorDiagnostics = apkWebErrorDiagnostics(error).merge(
      apkDiagnosticForError(
        error,
        stage: failedStage,
        operation: failedOperation,
        location: apkWebStorageLocation,
        bytesWritten: bytesWritten,
      ),
    );
    if (output != null) {
      try {
        await output.close();
      } catch (_) {}
      output = null;
    }
    if (request.operation == 'build') {
      await removeApkWebJob(storage, request.jobId);
    }
    // Capacity is sampled after the task's partial output has been removed,
    // so it describes a fresh attempt. Raw quota/usage remain estimates.
    final snapshot = await queryApkWebStorage(storage);
    final measuredAvailable = snapshot.availableBytes;
    final currentAvailable =
        quotaError &&
            (measuredAvailable == null ||
                measuredAvailable >= requiredOutputBytes)
        ? null
        : measuredAvailable;
    final diagnostics = ApkFailureDiagnostics(
      stage: errorDiagnostics.stage,
      operation: errorDiagnostics.operation,
      errorType: errorDiagnostics.errorType,
      message: errorDiagnostics.message,
      location: errorDiagnostics.location,
      bytesWritten: bytesWritten,
      requiredBytes: requiredOutputBytes > 0 ? requiredOutputBytes : null,
      previousAvailableBytes: lastAvailableBytes,
      availableBytes: currentAvailable,
      storageQuotaBytes: snapshot.quotaBytes,
      storageUsageBytes: snapshot.usageBytes,
      storageSample: 'after_cleanup',
    );
    // Only a measured shortage is called insufficient space. A real quota
    // failure can also mean a browser/physical-disk restriction not reflected
    // in navigator.storage.estimate().
    final space = error is ApkStorageException
        ? error
        : quotaError && currentAvailable != null
        ? ApkStorageException(
            location: apkWebStorageLocation,
            requiredBytes: requiredOutputBytes,
            availableBytes: currentAvailable,
          )
        : null;
    final code = space != null
        ? 'storageSpace'
        : quotaError ||
              (error is StateError &&
                  error.message == 'OPFS write made no progress')
        ? 'storage'
        : error is ApkStorageAccessException || isApkWebStorageError(error)
        ? 'storageAccess'
        : error is ApkExportException
        ? error.code
        : error is FormatException
        ? 'invalidApk'
        : error is ApkBuildCancelled
        ? 'cancelled'
        : 'operationFailed';
    scope.postMessage(
      ApkWorkerMessage(
        kind: 'error',
        errorCode: code,
        detail: error is ApkExportException && error.code == 'missingLevelSlot'
            ? error.detail
            : null,
        diagnosticJson: jsonEncode(diagnostics.toJson()),
        storageLocation:
            space?.location ??
            (error is ApkStorageAccessException
                ? error.location
                : apkWebStorageLocation),
        storageOperation: error is ApkStorageAccessException
            ? error.operation
            : failedOperation,
        requiredBytes: space?.requiredBytes,
        availableBytes: space?.availableBytes,
      ),
    );
  } finally {
    await output?.close();
    if (!keepOutput && request.operation == 'build') {
      await removeApkWebJob(storage, request.jobId);
    }
    _busy = false;
  }
}
