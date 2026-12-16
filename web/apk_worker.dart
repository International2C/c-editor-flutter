// dart compile js web/apk_worker.dart -o web/apk_worker.dart.js -O2
// No Flutter imports: signing and all APK I/O run in this dedicated worker.
import 'dart:convert';
import 'dart:async';
import 'dart:js_interop';
import 'dart:js_interop_unsafe';
import 'dart:typed_data';

import 'package:web/web.dart' as web;

import 'package:c_editor/screens/apk_export/apk_build.dart';
import 'package:c_editor/screens/apk_export/apk_io.dart';
import 'package:c_editor/screens/apk_export/apk_local_output.dart';
import 'package:c_editor/screens/apk_export/apk_planned_io.dart';
import 'package:c_editor/screens/apk_export/apk_signing.dart';
import 'package:c_editor/screens/apk_export/apk_web_io.dart';
import 'package:c_editor/screens/apk_export/apk_web_output_name.dart';
import 'package:c_editor/screens/apk_export/apk_web_storage.dart';
import 'package:c_editor/screens/apk_export/apk_worker_protocol.dart';
import 'package:c_editor/screens/export/export_engine_base.dart';

bool _busy = false;
String? _activeJob;
bool _cancelled = false;
Completer<void>? _commitPermission;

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
    final request = event.data as ApkWorkerRequest;
    if (request.operation == 'cancel') {
      if (_busy && request.jobId == _activeJob) {
        _cancelled = true;
        final permission = _commitPermission;
        if (permission != null && !permission.isCompleted) {
          permission.completeError(const ApkBuildCancelled());
        }
      }
      return;
    }
    if (request.operation == 'commit') {
      final permission = _commitPermission;
      if (_busy &&
          request.jobId == _activeJob &&
          !_cancelled &&
          permission != null &&
          !permission.isCompleted) {
        permission.complete();
      }
      return;
    }
    if (_busy) {
      scope.postMessage(
        ApkWorkerMessage(kind: 'error', errorCode: 'operationFailed'),
      );
      return;
    }
    _busy = true;
    _activeJob = request.jobId;
    _cancelled = false;
    _run(scope, request);
  }).toJS;
  scope.postMessage(
    ApkWorkerMessage(kind: 'ready', protocolVersion: apkWorkerProtocolVersion),
  );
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
  var identityComplete = false;
  try {
    onProgress?.call(0.002);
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
  ApkPlannedFile? plan;
  ApkLocalOutput? local;
  var keepOutput = false;
  var jobRemoved = false;
  final storage = scope.navigator.storage;
  final direct = request.destination != null;
  final location = request.destination?.name ?? apkWebStorageLocation;
  var requiredOutputBytes = request.operation == 'build'
      ? 0
      : maxApkSigningBackupBytes;
  int? lastRemainingQuota;
  var stage = 'preparingSigning';
  var operation = 'checkBrowser';
  bool? persistentStorage;
  String? browser;
  String? platform;
  ApkOutputWriteTrace? outputTrace;
  void onOperation(String value) => operation = value;
  bool isCancelled() => _cancelled;
  void progress(double value, String phase) {
    checkApkCancellation(isCancelled);
    stage = phase;
    operation = phase;
    scope.postMessage(
      ApkWorkerMessage(kind: 'progress', value: value, phase: phase),
    );
  }

  try {
    if (!scope.isSecureContext ||
        !scope.navigator.hasProperty('storage'.toJS).toDart ||
        !storage.hasProperty('getDirectory'.toJS).toDart) {
      throw const ApkExportException('unsupportedBrowser');
    }
    try {
      browser = scope.navigator.userAgent;
    } catch (_) {}
    try {
      platform = scope.navigator.platform;
    } catch (_) {}
    persistentStorage = await apkWebStoragePersisted(storage);
    checkApkCancellation(isCancelled);
    if (!RegExp(r'^job_[a-zA-Z0-9_]+$').hasMatch(request.jobId) ||
        !['build', 'backup', 'restore'].contains(request.operation)) {
      throw const ApkExportException('operationFailed');
    }
    if (request.operation == 'restore' && request.signingBackup == null) {
      throw const ApkExportException('invalidSigningBackup');
    }
    if (request.operation == 'build') {
      final source = request.source;
      if (source == null) throw const ApkExportException('invalidApk');
      if (direct) {
        local = ApkLocalOutput(request.destination!, onOperation: onOperation);
        outputTrace = local.trace;
        await local.validateEmpty();
      }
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
      lastRemainingQuota = estimate.browserRemainingQuotaBytes;
    }
    progress(0, 'preparingSigning');
    final identity = await _identity(
      storage,
      crypto: scope.crypto,
      onOperation: onOperation,
      restore: request.operation == 'restore' ? request.signingBackup : null,
      onProgress: (value) => progress(value, 'preparingSigning'),
    );
    checkApkCancellation(isCancelled);
    if (request.operation != 'build') {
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
    web.FileSystemFileHandle? file;
    final ApkFile target;
    if (direct) {
      plan = ApkPlannedFile();
      target = plan;
    } else {
      operation = 'openOutputDirectory';
      final jobs = await apkJobsRoot(storage);
      final job = await jobs
          .getDirectoryHandle(
            request.jobId,
            web.FileSystemGetDirectoryOptions(create: true),
          )
          .toDart;
      operation = 'createOutput';
      file = await job
          .getFileHandle('test.apk', web.FileSystemGetFileOptions(create: true))
          .toDart;
      output = ApkOpfsFile(
        await file.createSyncAccessHandle().toDart,
        onOperation: onOperation,
      );
      outputTrace = output.trace;
      await output.truncate(0);
      target = output;
    }
    final report = await buildLevelTestApk(
      ApkBlobReader(source, onOperation: onOperation),
      target,
      levels: levels,
      payload: ApkHookPayload(
        dex: request.dex!.toDart,
        arm32: request.arm32!.toDart,
        arm64: request.arm64!.toDart,
        originalCertificate: request.originalCertificate!.toDart,
      ),
      identity: identity,
      isCancelled: isCancelled,
      checkOutputSpace: (bytes) async {
        operation = 'checkOutputSpace';
        requiredOutputBytes = bytes;
        final snapshot = await queryApkWebStorage(storage);
        lastRemainingQuota = snapshot.remainingQuotaBytes ?? lastRemainingQuota;
        checkApkCancellation(isCancelled);
      },
      onProgress: (value, phase) =>
          progress(direct ? value * .9 : value, phase),
    );
    checkApkCancellation(isCancelled);
    stage = 'finalizing';
    if (direct) {
      // The entire APK has been signed and verified through bounded virtual
      // reads. Only final signed bytes are committed to the selected file.
      await local!.commit(
        plan!,
        isCancelled: isCancelled,
        onProgress: (value, _) => progress(.9 + value * .1, 'finalizing'),
        beforeCommit: () async {
          checkApkCancellation(isCancelled);
          operation = 'awaitCommitPermission';
          final permission = Completer<void>();
          _commitPermission = permission;
          scope.postMessage(ApkWorkerMessage(kind: 'commitReady'));
          try {
            await permission.future;
          } finally {
            if (identical(_commitPermission, permission)) {
              _commitPermission = null;
            }
          }
        },
      );
      keepOutput = true;
      scope.postMessage(
        ApkWorkerMessage(
          kind: 'done',
          savedLocally: true,
          outputName: request.destination!.name,
          reportJson: jsonEncode(report.toJson()),
          fingerprint: identity.certificateSha256,
        ),
      );
    } else {
      await output!.flush();
      await output.close();
      output = null;
      operation = 'readCompletedOutput';
      final result = await file!.getFile().toDart;
      operation = 'allocateOutputName';
      final outputName = await allocateApkTestOutputName(storage, source.name);
      checkApkCancellation(isCancelled);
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
    }
  } catch (error) {
    final failedStage = stage;
    final failedOperation = operation;
    output?.captureSizeForDiagnostics();
    final trace =
        outputTrace?.diagnostics ??
        const ApkFailureDiagnostics(bytesWritten: 0);
    // Snapshot before close/delete. Sampling is best-effort and cannot replace
    // the actual write error or claim physical free disk space.
    final before = await queryApkWebStorage(storage);
    final errorDiagnostics = apkWebErrorDiagnostics(error)
        .merge(
          apkDiagnosticForError(
            error,
            stage: failedStage,
            operation: failedOperation,
            location: location,
          ),
        )
        .merge(trace);
    await local?.abort();
    if (output != null) {
      try {
        await output.close();
      } catch (_) {}
      output = null;
    }
    if (!direct && request.operation == 'build') {
      await removeApkWebJob(storage, request.jobId);
      jobRemoved = true;
    }
    final after = await queryApkWebStorage(storage);
    final diagnostics = errorDiagnostics.merge(
      ApkFailureDiagnostics(
        location: location,
        browser: browser,
        platform: platform,
        outputMode: direct ? 'localFile' : 'browserStorage',
        persistentStorage: persistentStorage,
        likelyStaticQuota: after.likelyStaticQuota ?? before.likelyStaticQuota,
        requiredBytes: requiredOutputBytes > 0 ? requiredOutputBytes : null,
        browserRemainingQuotaBytes: after.remainingQuotaBytes,
        previousBrowserRemainingQuotaBytes: lastRemainingQuota,
        storageQuotaBytes: after.quotaBytes,
        storageUsageBytes: after.usageBytes,
        storageQuotaBeforeCleanupBytes: before.quotaBytes,
        storageUsageBeforeCleanupBytes: before.usageBytes,
        storageQuotaAfterCleanupBytes: after.quotaBytes,
        storageUsageAfterCleanupBytes: after.usageBytes,
        storageSample: 'after_cleanup',
      ),
    );
    final code = error is ApkBuildCancelled
        ? 'cancelled'
        : error is ApkExportException
        ? error.code
        : error is FormatException
        ? 'invalidApk'
        : isApkWebQuotaError(error) ||
              (error is StateError &&
                  error.message == 'OPFS write made no progress')
        ? 'storage'
        : error is ApkStorageAccessException || isApkWebStorageError(error)
        ? 'storageAccess'
        : 'operationFailed';
    scope.postMessage(
      ApkWorkerMessage(
        kind: 'error',
        errorCode: code,
        detail: error is ApkExportException && error.code == 'missingLevelSlot'
            ? error.detail
            : null,
        diagnosticJson: jsonEncode(diagnostics.toJson()),
        storageLocation: location,
        storageOperation: failedOperation,
        requiredBytes: requiredOutputBytes > 0 ? requiredOutputBytes : null,
      ),
    );
  } finally {
    await local?.abort();
    try {
      await output?.close();
    } catch (_) {}
    await plan?.close();
    if (!keepOutput && !jobRemoved && !direct && request.operation == 'build') {
      await removeApkWebJob(storage, request.jobId);
    }
    _busy = false;
    _activeJob = null;
    _cancelled = false;
    _commitPermission = null;
  }
}
