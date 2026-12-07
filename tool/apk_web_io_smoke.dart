// Pure Dart browser checks; intentionally independent of Flutter's web engine.
// dart compile js tool/apk_web_io_smoke.dart -o web/apk_web_io_smoke.dart.js -O2
import 'dart:async';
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

Future<void> main() async {
  final lines = <String>[];
  void publish(int failed) {
    web.document.getElementById('results')!.textContent = lines.join('\n');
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
    lines.add('ALL PASSED');
    publish(0);
  } catch (error) {
    lines.add('FAIL $error');
    publish(1);
  }
}
