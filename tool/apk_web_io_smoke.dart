// Pure Dart browser checks; intentionally independent of Flutter's web engine.
// dart compile js tool/apk_web_io_smoke.dart -o web/apk_web_io_smoke.dart.js -O2
import 'dart:async';
import 'dart:convert';
import 'dart:js_interop';
import 'dart:js_interop_unsafe';
import 'dart:typed_data';

import 'package:c_editor/screens/apk_export/apk_web_io.dart';
import 'package:c_editor/screens/apk_export/apk_storage.dart';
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
  external factory _StorageStub({required JSFunction estimate});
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
    result.availableBytes == 768 * 1024 * 1024,
    'available origin capacity equals quota minus usage',
  );
  var rejected = false;
  try {
    requireApkWebSpace(result);
  } on ApkStorageException catch (error) {
    rejected =
        error.requiredBytes == result.requiredBytes &&
        error.availableBytes == result.availableBytes;
  }
  _check(
    rejected,
    'insufficient capacity reports typed requirement and availability',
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
        snapshot.availableBytes == null,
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
          'previousAvailableBytes': 10000000000,
          'storageQuotaBytes': 12000000000,
          'storageUsageBytes': 2000000000,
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
          diagnostics.previousAvailableBytes == 10000000000 &&
          diagnostics.storageQuotaBytes == 12000000000 &&
          diagnostics.storageUsageBytes == 2000000000 &&
          diagnostics.storageSample == 'after_cleanup',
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

/// Opt in with ?worker=1. The only persisted data belongs to the caller's
/// temporary browser profile; the tiny malformed APK cannot produce output.
Future<void> _realWorkerFailure() async {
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
        final dummy = Uint8List.fromList([1]).toJS;
        worker.postMessage(
          ApkWorkerRequest(
            operation: 'build',
            jobId:
                'job_diagnostics_smoke_${DateTime.now().microsecondsSinceEpoch}',
            source: source,
            levelPaths: ['egypt1.rton'.toJS].toJS,
            levelBuffers: [dummy].toJS,
            dex: dummy,
            arm32: dummy,
            arm64: dummy,
            originalCertificate: dummy,
          ),
        );
      } else if (message.kind == 'progress') {
        if (message.phase != null) progress.add(message.phase!);
      } else if (message.kind == 'error' || message.kind == 'done') {
        received.complete(message);
      }
    }).toJS;
    final message = await received.future.timeout(const Duration(seconds: 20));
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
      diagnostics.requiredBytes != null &&
          diagnostics.requiredBytes! > source.size,
      'real worker retains calculated output requirement',
    );
    if (before.availableBytes != null) {
      _check(
        diagnostics.previousAvailableBytes != null,
        'real worker retains measurable preflight availability',
      );
    }
    _check(
      diagnostics.storageSample == 'after_cleanup',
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
    if (Uri.parse(web.window.location.href).queryParameters['worker'] == '1') {
      await _realWorkerFailure();
      lines.add(
        'PASS real APK worker reports malformed-input stage/type/writes through diagnostic protocol',
      );
    }
    lines.add('ALL PASSED');
    publish(0);
  } catch (error) {
    lines.add('FAIL $error');
    publish(1);
  }
}
