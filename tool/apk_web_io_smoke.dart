// Pure Dart browser checks; intentionally independent of Flutter's web engine.
// dart compile js tool/apk_web_io_smoke.dart -o web/apk_web_io_smoke.dart.js -O2
import 'dart:async';
import 'dart:convert';
import 'dart:js_interop';
import 'dart:js_interop_unsafe';
import 'dart:typed_data';

import 'package:c_editor/screens/apk_export/apk_web_io.dart';
import 'package:c_editor/screens/apk_export/apk_local_output.dart';
import 'package:c_editor/screens/apk_export/apk_planned_io.dart';
import 'package:c_editor/screens/apk_export/apk_io.dart';
import 'package:c_editor/screens/apk_export/apk_signing.dart';
import 'package:c_editor/screens/apk_export/apk_zip.dart';
import 'package:c_editor/screens/export/export_engine_base.dart';
import 'package:c_editor/screens/apk_export/apk_web_storage.dart';
import 'package:c_editor/screens/apk_export/apk_worker_protocol.dart';
import 'package:web/web.dart' as web;

extension type _LargeBlob._(JSObject _) implements JSObject {
  external factory _LargeBlob({
    required int size,
    required JSFunction slice,
    required JSFunction arrayBuffer,
  });
}

extension type _StorageStub._(JSObject _) implements JSObject {
  external factory _StorageStub({
    required JSFunction estimate,
    JSFunction? persisted,
  });
}

extension type _SyncFileStub._(JSObject _) implements JSObject {
  external factory _SyncFileStub({
    required JSFunction write,
    required JSFunction truncate,
    required JSFunction flush,
    required JSFunction close,
  });
}

Future<void> _quotaPreflight() async {
  final storage =
      _StorageStub(
            estimate: (() => Future<JSObject>.value(
              {'quota': 1024 * 1024 * 1024, 'usage': 256 * 1024 * 1024}.jsify()
                  as JSObject,
            ).toJS).toJS,
          )
          as web.StorageManager;
  final result = await estimateApkWebStorage(
    storage,
    sourceBytes: 2 * 1024 * 1024 * 1024,
    totalLevelBytes: 1024,
  );
  _check(result.location == 'browser-opfs', 'OPFS storage location preserved');
  _check(
    result.requiredBytes ==
        2 * 1024 * 1024 * 1024 + 1024 + apkStorageHeadroomBytes,
    'only additional output plus reserve is required',
  );
  _check(
    result.availableBytes == null &&
        result.browserRemainingQuotaBytes == 768 * 1024 * 1024,
    'reported origin allowance is distinct from unknown physical space',
  );
  requireApkWebSpace(result);
  final staticQuota = await estimateApkWebStorage(
    _StorageStub(
          estimate: (() => Future<JSObject>.value(
            {'quota': 10 * 1024 * 1024 * 1024 + 9, 'usage': 9}.jsify()
                as JSObject,
          ).toJS).toJS,
        )
        as web.StorageManager,
    sourceBytes: 12 * 1024 * 1024 * 1024,
    totalLevelBytes: 0,
  );
  _check(
    staticQuota.likelyStaticQuota == true && staticQuota.availableBytes == null,
    'likely static quota never becomes physical free space',
  );
  requireApkWebSpace(staticQuota);
  final notPersistent =
      _StorageStub(
            estimate: (() => Future<JSObject>.value(
              {'quota': 100, 'usage': 2}.jsify() as JSObject,
            ).toJS).toJS,
            persisted: (() => Future<JSBoolean>.value(false.toJS).toJS).toJS,
          )
          as web.StorageManager;
  _check(
    await apkWebStoragePersisted(notPersistent) == false,
    'false persistent storage remains false rather than unknown',
  );
}

Future<void> _unknownQuota() async {
  final missing = JSObject() as web.StorageManager;
  final result = await estimateApkWebStorage(
    missing,
    sourceBytes: 2048,
    totalLevelBytes: 0,
  );
  _check(result.availableBytes == null, 'missing estimate remains unknown');
  requireApkWebSpace(result);
  final partial =
      _StorageStub(
            estimate: (() => Future<JSObject>.value(
              {'quota': 1024}.jsify() as JSObject,
            ).toJS).toJS,
          )
          as web.StorageManager;
  _check(
    await availableApkWebBytes(partial) == null,
    'missing usage is not treated as zero',
  );
}

Future<void> _quotaClassification() async {
  _check(
    isApkWebQuotaError({'name': 'QuotaExceededError'}.jsify() as JSObject),
    'quota error classified independently',
  );
  _check(
    !isApkWebQuotaError(const FormatException('malformed ZIP')),
    'malformed input does not become a quota error',
  );
  final channel = web.MessageChannel();
  try {
    final received = Completer<ApkWorkerMessage>();
    channel.port1.onmessage = ((web.MessageEvent event) {
      received.complete(event.data as ApkWorkerMessage);
    }).toJS;
    channel.port2.postMessage(
      ApkWorkerMessage(
        kind: 'error',
        errorCode: 'storageSpace',
        storageLocation: 'browser-opfs',
        requiredBytes: 2 * 1024 * 1024 * 1024,
        availableBytes: null,
      ),
    );
    final message = await received.future.timeout(const Duration(seconds: 5));
    _check(
      message.errorCode == 'storageSpace' &&
          message.requiredBytes == 2 * 1024 * 1024 * 1024 &&
          message.availableBytes == null &&
          message.storageLocation == 'browser-opfs',
      'typed storage protocol preserves large byte counts and unknown capacity',
    );
  } finally {
    channel.port1.close();
    channel.port2.close();
  }
}

void _check(bool value, String label) {
  if (!value) throw StateError(label);
}

Future<void> _largeOffsets() async {
  const offset = 2 * 1024 * 1024 * 1024 + 37;
  const count = 1024 * 1024 + 19;
  final ranges = <(int, int)>[];
  var fullReads = 0;
  final fake = _LargeBlob(
    size: offset + count,
    slice: ((int start, int end) {
      ranges.add((start, end));
      final bytes = Uint8List(end - start);
      for (var i = 0; i < bytes.length; i++) {
        bytes[i] = (start + i) % 251;
      }
      return web.Blob([bytes.toJS].toJS);
    }).toJS,
    arrayBuffer: (() {
      fullReads++;
      return Uint8List(0).buffer.toJS;
    }).toJS,
  );
  final reader = ApkBlobReader(fake as web.Blob);
  _check(await reader.length() == offset + count, 'large size preserved');
  final bytes = await reader.read(offset, count);
  _check(
    bytes.length == count &&
        bytes.first == offset % 251 &&
        bytes.last == (offset + count - 1) % 251,
    'large-offset bytes preserved',
  );
  _check(
    ranges.length == 2 &&
        ranges[0] == (offset, offset + 1024 * 1024) &&
        ranges[1] == (offset + 1024 * 1024, offset + count),
    'all reads bounded to 1 MiB slices beyond 2 GiB',
  );
  _check(fullReads == 0, 'whole-source arrayBuffer was never called');
  _check((await reader.read(offset + count, 10)).isEmpty, 'EOF read bounded');
  var rejected = false;
  try {
    await reader.read(-1, 1);
  } on FormatException {
    rejected = true;
  }
  _check(rejected, 'negative offset rejected');
}

Future<void> _cloneFile() async {
  final channel = web.MessageChannel();
  try {
    final received = Completer<ApkWorkerRequest>();
    channel.port1.onmessage = ((web.MessageEvent event) {
      received.complete(event.data as ApkWorkerRequest);
    }).toJS;
    final source = web.File(
      [
        Uint8List.fromList([1, 2, 3]).toJS,
      ].toJS,
      'source.apk',
    );
    channel.port2.postMessage(
      ApkWorkerRequest(
        operation: 'build',
        jobId: 'job_protocol_smoke',
        source: source,
        levelPaths: ['egypt1.rton'.toJS].toJS,
        levelBuffers: [
          Uint8List.fromList([9, 8]).toJS,
        ].toJS,
      ),
    );
    final result = await received.future.timeout(const Duration(seconds: 5));
    _check(
      result.source!.name == 'source.apk' && result.source!.size == 3,
      'source remains a File through structured clone',
    );
    _check(
      result.levelPaths!.toDart.single.toDart == 'egypt1.rton',
      'level path survives structured clone',
    );
    final bytes = result.levelBuffers!.toDart.single.toDart;
    _check(
      bytes.length == 2 && bytes[0] == 9 && bytes[1] == 8,
      'small level bytes survive structured clone',
    );
    _check(
      result.signingBackup == null,
      'no private identity in build request',
    );
  } finally {
    channel.port1.close();
    channel.port2.close();
  }
}

Future<void> _failureDiagnostics() async {
  final quota = web.DOMException('Disk quota exceeded', 'QuotaExceededError');
  final diagnostics = apkWebErrorDiagnostics(quota);
  _check(
    diagnostics.errorType == 'QuotaExceededError',
    'original DOM type retained',
  );
  _check(
    diagnostics.message == 'Disk quota exceeded',
    'safe DOM reason retained',
  );
  _check(isApkWebStorageError(quota), 'DOM storage error recognized');
  _check(
    !isApkWebStorageError(const FormatException('bad ZIP')),
    'non-storage errors remain distinct',
  );
  final secret = web.DOMException(
    '{"privateKey":"never copy this"}',
    'OperationError',
  );
  _check(
    apkWebErrorDiagnostics(secret).message == '[redacted sensitive data]',
    'sensitive DOM message redacted',
  );
  final opaque =
      {'name': 'CustomSecret', 'message': 'key contents'}.jsify() as JSObject;
  _check(
    apkWebErrorDiagnostics(opaque).toJson().isEmpty,
    'arbitrary JS exceptions remain opaque',
  );
  final partial =
      _StorageStub(
            estimate: (() => Future<JSObject>.value(
              {'quota': 20_000_000}.jsify() as JSObject,
            ).toJS).toJS,
          )
          as web.StorageManager;
  final snapshot = await queryApkWebStorage(partial);
  _check(
    snapshot.quotaBytes == 20_000_000 &&
        snapshot.usageBytes == null &&
        snapshot.remainingQuotaBytes == null,
    'quota retained independently while incomplete available space is unknown',
  );
  _check(
    decodeApkWorkerDiagnostics('{broken') == null &&
        decodeApkWorkerDiagnostics('[]') == null &&
        decodeApkWorkerDiagnostics(' ' * (16 * 1024 + 1)) == null,
    'invalid diagnostics do not hide the worker error',
  );
}

Future<void> _partialWrites() async {
  var calls = 0;
  final operations = <String>[];
  final handle =
      _SyncFileStub(
            write: ((JSUint8Array bytes, JSObject _) {
              calls++;
              return switch (calls) {
                1 => bytes.toDart.length,
                2 => 19,
                _ => 0,
              };
            }).toJS,
            truncate: ((int _) {}).toJS,
            flush: (() {}).toJS,
            close: (() {}).toJS,
          )
          as web.FileSystemSyncAccessHandle;
  final output = ApkOpfsFile(handle, onOperation: operations.add);
  var failed = false;
  try {
    await output.write(0, Uint8List(1024 * 1024 + 40));
  } on StateError {
    failed = true;
  }
  _check(
    failed && calls == 3,
    'short write retried and zero-progress write rejected',
  );
  _check(
    output.bytesWritten == 1024 * 1024 + 19,
    'only successful complete and partial chunks count as written',
  );
  _check(
    output.trace.writeOffset == 1024 * 1024 + 19 &&
        output.trace.writeChunkSize == 21 &&
        output.trace.requestedEndOffset == 1024 * 1024 + 40,
    'diagnostics retain the next failed request after a partial write',
  );
  output.captureSizeForDiagnostics();
  _check(
    output.trace.currentOutputFileSize == null,
    'failed diagnostic query stays unknown',
  );
  await output.truncate(123);
  await output.flush();
  await output.close();
  _check(
    output.bytesWritten == 1024 * 1024 + 19,
    'cleanup preserves successful byte count',
  );
  _check(
    operations.join(',') ==
        'writeOutput,truncateOutput,flushOutput,closeOutput',
    'actual I/O operations recorded',
  );
}

Future<void> _cloneDiagnostics() async {
  final channel = web.MessageChannel();
  try {
    final received = Completer<ApkWorkerMessage>();
    channel.port1.onmessage = ((web.MessageEvent event) {
      received.complete(event.data as ApkWorkerMessage);
    }).toJS;
    channel.port2.postMessage(
      ApkWorkerMessage(
        kind: 'error',
        errorCode: 'storage',
        diagnosticJson: jsonEncode({
          'stage': 'writingApk',
          'operation': 'writeOutput',
          'errorType': 'QuotaExceededError',
          'bytesWritten': 123456789,
          'previousBrowserRemainingQuotaBytes': 10000000000,
          'storageQuotaBytes': 12000000000,
          'storageUsageBytes': 2000000000,
          'storageQuotaBeforeCleanupBytes': 13000000000,
          'storageUsageBeforeCleanupBytes': 3000000000,
          'storageQuotaAfterCleanupBytes': 12000000000,
          'storageUsageAfterCleanupBytes': 2000000000,
          'browser': 'test browser',
          'platform': 'test platform',
          'persistentStorage': false,
          'storageSample': 'after_cleanup',
          'signingBackup': 'untrusted field must be ignored',
        }),
      ),
    );
    final cloned = await received.future.timeout(const Duration(seconds: 5));
    final diagnostics = decodeApkWorkerDiagnostics(cloned.diagnosticJson)!;
    _check(
      cloned.errorCode == 'storage' && cloned.signingBackup == null,
      'diagnostics travel independently of signing backup',
    );
    _check(
      diagnostics.stage == 'writingApk' &&
          diagnostics.operation == 'writeOutput' &&
          diagnostics.errorType == 'QuotaExceededError' &&
          diagnostics.bytesWritten == 123456789,
      'actual worker failure context survives structured clone',
    );
    _check(
      diagnostics.availableBytes == null &&
          diagnostics.previousAvailableBytes == null &&
          diagnostics.previousBrowserRemainingQuotaBytes == 10000000000 &&
          diagnostics.persistentStorage == false &&
          diagnostics.storageQuotaBytes == 12000000000 &&
          diagnostics.storageUsageBytes == 2000000000 &&
          diagnostics.storageSample == 'after_cleanup' &&
          diagnostics.storageQuotaBeforeCleanupBytes != null &&
          diagnostics.storageQuotaAfterCleanupBytes != null &&
          diagnostics.browser != null &&
          diagnostics.platform != null,
      'unknown current capacity stays distinct from previous estimate and quota',
    );
    _check(
      !diagnostics.toJson().containsKey('signingBackup'),
      'non-allowlisted key data never enters copied diagnostics',
    );
  } finally {
    channel.port1.close();
    channel.port2.close();
  }
}

extension type _SmokeRsaGeneration._(JSObject _) implements JSObject {
  external factory _SmokeRsaGeneration({
    required String name,
    required int modulusLength,
    required JSUint8Array publicExponent,
    required String hash,
  });
}
extension type _SmokeRsaPair._(JSObject _) implements JSObject {
  external web.CryptoKey get privateKey;
}

Future<ApkSigningIdentity> _freshSmokeIdentity() async {
  final crypto = web.window.crypto;
  final pair =
      (await crypto.subtle
              .generateKey(
                _SmokeRsaGeneration(
                  name: 'RSASSA-PKCS1-v1_5',
                  modulusLength: 2048,
                  publicExponent: Uint8List.fromList([1, 0, 1]).toJS,
                  hash: 'SHA-256',
                ),
                true,
                ['sign'.toJS, 'verify'.toJS].toJS,
              )
              .toDart)
          as _SmokeRsaPair;
  final jwk =
      (await crypto.subtle.exportKey('jwk', pair.privateKey).toDart)
          as web.JsonWebKey;
  BigInt number(String value) => base64Url
      .decode(base64Url.normalize(value))
      .fold(BigInt.zero, (n, b) => (n << 8) | BigInt.from(b));
  return ApkSigningIdentity.fromRsaParameters(
    n: number(jwk.n),
    e: number(jwk.e),
    d: number(jwk.d),
    p: number(jwk.p),
    q: number(jwk.q),
  );
}

Future<void> _localPlanOutput() async {
  final root = await web.window.navigator.storage.getDirectory().toDart;
  final folderName = 'apk_local_smoke_${DateTime.now().microsecondsSinceEpoch}';
  final folder = await root
      .getDirectoryHandle(
        folderName,
        web.FileSystemGetDirectoryOptions(create: true),
      )
      .toDart;
  final plan = ApkPlannedFile();
  try {
    const payloadLength = 2 * 1024 * 1024 + 7;
    final eocd = Uint8List(22);
    final bytes = ByteData.sublistView(eocd);
    bytes.setUint32(0, 0x06054b50, Endian.little);
    bytes.setUint32(16, payloadLength, Endian.little);
    await plan.truncate(payloadLength);
    await plan.write(payloadLength, eocd);
    await signApkV2(plan, await _freshSmokeIdentity());
    final layout = await readApkZipLayout(plan);
    _check(
      layout.signingBlockOffset < layout.centralDirectoryOffset,
      'fixture is already APK v2 signed before local stream creation',
    );
    final destination = await folder
        .getFileHandle('signed.apk', web.FileSystemGetFileOptions(create: true))
        .toDart;
    final operations = <String>[];
    final local = ApkLocalOutput(destination, onOperation: operations.add);
    var commitRequested = false;
    await local.commit(
      plan,
      beforeCommit: () async {
        _check(
          (await destination.getFile().toDart).size == 0,
          'signed staged bytes are not visible before commit permission',
        );
        commitRequested = true;
      },
    );
    _check(
      commitRequested &&
          local.committed &&
          operations.where((x) => x == 'openLocalOutput').length == 1 &&
          operations.where((x) => x == 'commitLocalOutput').length == 1,
      'local output uses exactly one atomic writable stream and commit',
    );
    final file = await destination.getFile().toDart;
    _check(
      file.size == await plan.length() && local.trace.bytesWritten == file.size,
      'physical local bytes equal the final signed size',
    );
    final actualReader = ApkBlobReader(file);
    var equal = true;
    for (var offset = 0; offset < file.size; offset += 1024 * 1024) {
      final count = file.size - offset < 1024 * 1024
          ? file.size - offset
          : 1024 * 1024;
      final actual = await actualReader.read(offset, count);
      final expected = await plan.read(offset, count);
      for (var i = 0; i < count; i++) {
        if (actual[i] != expected[i]) {
          equal = false;
          break;
        }
      }
    }
    _check(equal, 'committed bytes exactly match the verified signed plan');
    var blocked = false;
    try {
      await ApkLocalOutput(destination).commit(plan);
    } on ApkExportException catch (error) {
      blocked = error.code == 'outputExists';
    }
    _check(
      blocked && (await destination.getFile().toDart).size == file.size,
      'nonempty destinations remain untouched',
    );
    final wrong = await folder
        .getFileHandle('wrong.json', web.FileSystemGetFileOptions(create: true))
        .toDart;
    blocked = false;
    try {
      await ApkLocalOutput(wrong).commit(plan);
    } on ApkExportException catch (error) {
      blocked = error.code == 'invalidOutputName';
    }
    _check(
      blocked && (await wrong.getFile().toDart).size == 0,
      'wrong extensions remain empty',
    );
    final cancelFile = await folder
        .getFileHandle('cancel.apk', web.FileSystemGetFileOptions(create: true))
        .toDart;
    final cancelOps = <String>[];
    final cancelled = ApkLocalOutput(cancelFile, onOperation: cancelOps.add);
    var cancel = false;
    var rejected = false;
    try {
      await cancelled.commit(
        plan,
        isCancelled: () => cancel,
        onProgress: (value, _) {
          if (value > 0) cancel = true;
        },
      );
    } on ApkBuildCancelled {
      rejected = true;
    }
    _check(
      rejected &&
          cancelled.trace.bytesWritten > 0 &&
          !cancelled.committed &&
          !cancelOps.contains('commitLocalOutput') &&
          (await cancelFile.getFile().toDart).size == 0,
      'cancellation aborts staged bytes without committing unsigned or partial data',
    );
  } finally {
    await plan.close();
    await root
        .removeEntry(folderName, web.FileSystemRemoveOptions(recursive: true))
        .toDart;
  }
}

/// Opt in with ?worker=1. The only persisted data belongs to the caller's
/// temporary browser profile; the tiny malformed APK cannot produce output.
Future<void> _realWorkerFailure({
  web.FileSystemFileHandle? destination,
  bool cancel = false,
}) async {
  final before = await queryApkWebStorage(web.window.navigator.storage);
  final url = Uri.parse(
    web.document.baseURI,
  ).resolve('../web/apk_worker.dart.js');
  final worker = web.Worker(url.toString().toJS);
  final received = Completer<ApkWorkerMessage>();
  final source = web.File(
    [
      Uint8List.fromList([0, 1, 2]).toJS,
    ].toJS,
    'malformed.apk',
  );
  final jobId =
      'job_diagnostics_smoke_${DateTime.now().microsecondsSinceEpoch}';
  final progress = <String>[];
  try {
    worker.onerror = ((web.Event _) {
      if (!received.isCompleted) {
        received.completeError(StateError('real APK worker crashed'));
      }
    }).toJS;
    worker.onmessageerror = ((web.MessageEvent _) {
      if (!received.isCompleted) {
        received.completeError(StateError('real APK worker message failed'));
      }
    }).toJS;
    worker.onmessage = ((web.MessageEvent event) {
      if (received.isCompleted) return;
      final message = event.data as ApkWorkerMessage;
      if (message.kind == 'ready') {
        _check(
          message.protocolVersion == apkWorkerProtocolVersion,
          'worker protocol version matches host',
        );
        final dummy = Uint8List.fromList([1]).toJS;
        worker.postMessage(
          ApkWorkerRequest(
            operation: 'build',
            jobId: jobId,
            source: source,
            destination: destination,
            levelPaths: ['egypt1.rton'.toJS].toJS,
            levelBuffers: [dummy].toJS,
            dex: dummy,
            arm32: dummy,
            arm64: dummy,
            originalCertificate: dummy,
          ),
        );
        if (cancel) {
          worker.postMessage(
            ApkWorkerRequest(operation: 'cancel', jobId: jobId),
          );
        }
      } else if (message.kind == 'progress') {
        if (message.phase != null) progress.add(message.phase!);
      } else if (message.kind == 'error' || message.kind == 'done') {
        received.complete(message);
      }
    }).toJS;
    final message = await received.future.timeout(const Duration(seconds: 20));
    if (cancel) {
      _check(
        message.kind == 'error' &&
            message.errorCode == 'cancelled' &&
            message.output == null,
        'real busy worker acknowledges cancellation after cleanup',
      );
      if (destination != null) {
        _check(
          (await destination.getFile().toDart).size == 0,
          'cancelled worker leaves the selected output uncommitted',
        );
      }
      return;
    }
    _check(
      message.kind == 'error' && message.errorCode == 'invalidApk',
      'real malformed APK reports its original failure category',
    );
    final diagnostics = decodeApkWorkerDiagnostics(message.diagnosticJson)!;
    _check(
      progress.contains('inspectingApk') &&
          diagnostics.stage == 'inspectingApk' &&
          diagnostics.errorType == 'FormatException' &&
          diagnostics.message != null &&
          diagnostics.bytesWritten == 0,
      'real worker reports actual parser phase, type and zero written bytes: '
      '${diagnostics.toJson()} (progress: $progress)',
    );
    _check(
      diagnostics.outputMode ==
          (destination == null ? 'browserStorage' : 'localFile'),
      'worker preserves selected output mode in failure diagnostics',
    );
    if (destination != null) {
      _check(
        (await destination.getFile().toDart).size == 0,
        'malformed source never opens the local output writer',
      );
    }
    _check(
      diagnostics.requiredBytes != null &&
          diagnostics.requiredBytes! > source.size,
      'real worker retains calculated output requirement',
    );
    if (before.remainingQuotaBytes != null) {
      _check(
        diagnostics.previousBrowserRemainingQuotaBytes != null &&
            diagnostics.availableBytes == null,
        'real worker retains preflight allowance without claiming physical space',
      );
    }
    _check(
      diagnostics.storageSample == 'after_cleanup' &&
          diagnostics.storageQuotaBeforeCleanupBytes != null &&
          diagnostics.storageQuotaAfterCleanupBytes != null &&
          diagnostics.browser != null &&
          diagnostics.platform != null,
      'real worker identifies when current capacity was sampled',
    );
    _check(
      message.signingBackup == null &&
          message.output == null &&
          !diagnostics.toJson().containsKey('signingBackup'),
      'real build failure contains no signing backup or output',
    );
  } finally {
    worker.terminate();
  }
}

Future<void> _directWorkerProtocol() async {
  final root = await web.window.navigator.storage.getDirectory().toDart;
  final name = 'apk_protocol_smoke_${DateTime.now().microsecondsSinceEpoch}';
  final folder = await root
      .getDirectoryHandle(name, web.FileSystemGetDirectoryOptions(create: true))
      .toDart;
  try {
    final target = await folder
        .getFileHandle('direct.apk', web.FileSystemGetFileOptions(create: true))
        .toDart;
    await _realWorkerFailure(destination: target);
    await _realWorkerFailure(destination: target, cancel: true);
  } finally {
    await root
        .removeEntry(name, web.FileSystemRemoveOptions(recursive: true))
        .toDart;
  }
}

Future<void> main() async {
  final lines = <String>[];
  void publish(int failed) {
    web.document.getElementById('results')!.textContent = lines.join('\n');
    web.document.title = failed == 0
        ? 'APK smoke PASS: ${lines.where((s) => s.startsWith('PASS ')).length}'
        : 'APK smoke FAIL: ${lines.last}';
    globalContext.setProperty(
      '__apkSmokeResults'.toJS,
      {
        'passed': lines.where((s) => s.startsWith('PASS ')).length,
        'failed': failed,
      }.jsify(),
    );
  }

  try {
    await _largeOffsets();
    lines.add(
      'PASS 2 GiB offsets use bounded 1 MiB Blob slices without full-source reads',
    );
    await _cloneFile();
    lines.add(
      'PASS File and small level buffers survive real browser structured clone',
    );
    await _quotaPreflight();
    lines.add(
      'PASS OPFS preflight reports additional output requirement and available capacity',
    );
    await _unknownQuota();
    lines.add(
      'PASS unavailable or incomplete browser quota stays unknown and allows attempting a build',
    );
    await _quotaClassification();
    lines.add(
      'PASS quota errors stay distinct from malformed APKs and typed storage messages survive cloning',
    );
    await _failureDiagnostics();
    lines.add(
      'PASS DOM errors and quota snapshots retain safe diagnostic fields without key data',
    );
    await _partialWrites();
    lines.add(
      'PASS partial OPFS writes count successful bytes and preserve failure context through cleanup',
    );
    await _cloneDiagnostics();
    lines.add(
      'PASS allowlisted diagnostics survive structured clone with distinct unknown current capacity',
    );
    await _localPlanOutput();
    lines.add(
      'PASS signed virtual plans commit once locally, cancel atomically, and preserve nonempty targets',
    );
    if (Uri.parse(web.window.location.href).queryParameters['worker'] == '1') {
      await _realWorkerFailure();
      lines.add(
        'PASS real APK worker reports malformed-input stage/type/writes through diagnostic protocol',
      );
      await _directWorkerProtocol();
      lines.add(
        'PASS real worker accepts local handles and acknowledges cooperative cancellation without committing output',
      );
    }
    lines.add('ALL PASSED');
    publish(0);
  } catch (error) {
    lines.add('FAIL $error');
    publish(1);
  }
}
