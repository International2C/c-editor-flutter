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
  } catch (_) {
    throw const ApkExportException('signing');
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
  final root = await apkPrivateRoot(storage);
  onProgress?.call(0.001);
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
  final lock = await acquireApkMetadataLock(lockFile);
  onProgress?.call(0.002);
  try {
    final file = await root
        .getFileHandle(
          apkIdentityFile,
          web.FileSystemGetFileOptions(create: true),
        )
        .toDart;
    if (!file.hasProperty('createWritable'.toJS).toDart) {
      throw const ApkExportException('unsupportedBrowser');
    }
    final snapshot = await file.getFile().toDart;
    final length = snapshot.size;
    ApkSigningIdentity identity;
    if (replacement != null) {
      identity = replacement;
    } else if (length == 0) {
      onProgress?.call(0.003);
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
      } catch (_) {
        throw const ApkStorageAccessException(
          location: apkWebStorageLocation,
          operation: 'read',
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
    return identity;
  } finally {
    lock.close();
  }
}

Future<void> _run(
  web.DedicatedWorkerGlobalScope scope,
  ApkWorkerRequest request,
) async {
  ApkOpfsFile? output;
  var keepOutput = false;
  final storage = scope.navigator.storage;
  var requiredOutputBytes = maxApkSigningBackupBytes;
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
      final estimate = await estimateApkWebStorage(
        storage,
        sourceBytes: source.size,
        totalLevelBytes: totalLevels,
      );
      requiredOutputBytes = estimate.requiredBytes;
      requireApkWebSpace(estimate);
    }
    scope.postMessage(
      ApkWorkerMessage(kind: 'progress', value: 0, phase: 'preparingSigning'),
    );
    final identity = await _identity(
      storage,
      crypto: scope.crypto,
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
    final jobs = await apkJobsRoot(storage);
    final job = await jobs
        .getDirectoryHandle(
          request.jobId,
          web.FileSystemGetDirectoryOptions(create: true),
        )
        .toDart;
    final file = await job
        .getFileHandle('test.apk', web.FileSystemGetFileOptions(create: true))
        .toDart;
    output = ApkOpfsFile(await file.createSyncAccessHandle().toDart);
    await output.truncate(0);
    final report = await buildLevelTestApk(
      ApkBlobReader(source),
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
        requiredOutputBytes = bytes;
        requireApkWebSpace(
          ApkStorageRequirement(
            location: apkWebStorageLocation,
            requiredBytes: bytes,
            availableBytes: await availableApkWebBytes(storage),
          ),
        );
      },
      onProgress: (value, phase) => scope.postMessage(
        ApkWorkerMessage(kind: 'progress', value: value, phase: phase),
      ),
    );
    await output.flush();
    await output.close();
    output = null;
    final result = await file.getFile().toDart;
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
    // A quota failure after writing must still report space, never malformed
    // input. Release/delete the partial output before measuring capacity again.
    final quotaError = isApkWebQuotaError(error);
    if (output != null) {
      try {
        await output.close();
      } catch (_) {}
      output = null;
    }
    if (request.operation == 'build') {
      await removeApkWebJob(storage, request.jobId);
    }
    final measuredAvailable = quotaError
        ? await availableApkWebBytes(storage)
        : null;
    // Quota estimates may exceed physical free disk space. If a real write
    // already failed despite a nominally sufficient quota, do not claim that
    // contradictory estimate is currently usable capacity.
    final quotaAvailable =
        measuredAvailable != null && measuredAvailable < requiredOutputBytes
        ? measuredAvailable
        : null;
    final space = error is ApkStorageException
        ? error
        : quotaError
        ? ApkStorageException(
            location: apkWebStorageLocation,
            requiredBytes: requiredOutputBytes,
            availableBytes: quotaAvailable,
          )
        : null;
    final code = space != null
        ? 'storageSpace'
        : error is ApkStorageAccessException
        ? 'storageAccess'
        : error is ApkExportException
        ? error.code
        : error is FormatException
        ? 'invalidApk'
        : error is ApkBuildCancelled
        ? 'cancelled'
        : 'storageAccess';
    // Do not serialize arbitrary exceptions, JSON or stacks: they may contain
    // key material. Only the selected missing-slot name is public detail.
    scope.postMessage(
      ApkWorkerMessage(
        kind: 'error',
        errorCode: code,
        detail: error is ApkExportException && error.code == 'missingLevelSlot'
            ? error.detail
            : null,
        storageLocation:
            space?.location ??
            (error is ApkStorageAccessException
                ? error.location
                : apkWebStorageLocation),
        storageOperation: error is ApkStorageAccessException
            ? error.operation
            : 'write',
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
