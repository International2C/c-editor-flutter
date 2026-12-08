@TestOn('browser')
library;

import 'dart:async';
import 'dart:convert';
import 'dart:js_interop';
import 'dart:typed_data';

import 'package:c_editor/screens/apk_export/apk_web_io.dart';
import 'package:c_editor/screens/apk_export/apk_worker_protocol.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:web/web.dart' as web;

extension type _LargeBlob._(JSObject _) implements JSObject {
  external factory _LargeBlob({
    required int size,
    required JSFunction slice,
    required JSFunction arrayBuffer,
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

void main() {
  test(
    '2 GB source reads use bounded slices with intact large offsets',
    () async {
      const offset = 2 * 1024 * 1024 * 1024 + 37;
      const count = 1024 * 1024 + 19;
      final ranges = <(int, int)>[];
      var fullReads = 0;
      final fake = _LargeBlob(
        size: offset + count,
        slice: ((int start, int end) {
          ranges.add((start, end));
          final data = Uint8List(end - start);
          for (var i = 0; i < data.length; i++) {
            data[i] = (start + i) % 251;
          }
          return web.Blob([data.toJS].toJS);
        }).toJS,
        arrayBuffer: (() {
          fullReads++;
          return Uint8List(0).buffer.toJS;
        }).toJS,
      );
      final reader = ApkBlobReader(fake as web.Blob);
      expect(await reader.length(), offset + count);
      final bytes = await reader.read(offset, count);
      expect(bytes.length, count);
      expect(bytes.first, offset % 251);
      expect(bytes.last, (offset + count - 1) % 251);
      expect(ranges, [
        (offset, offset + 1024 * 1024),
        (offset + 1024 * 1024, offset + count),
      ]);
      expect(fullReads, 0);
      expect(await reader.read(offset + count, 10), isEmpty);
      await expectLater(reader.read(-1, 1), throwsFormatException);
    },
  );

  test(
    'worker requests structured-clone the source File without byte encoding',
    () async {
      final channel = web.MessageChannel();
      addTearDown(() {
        channel.port1.close();
        channel.port2.close();
      });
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
          jobId: 'job_protocol_test',
          source: source,
          levelPaths: ['egypt1.rton'.toJS].toJS,
          levelBuffers: [
            Uint8List.fromList([9, 8]).toJS,
          ].toJS,
        ),
      );
      final cloned = await received.future.timeout(const Duration(seconds: 5));
      expect(cloned.source!.name, 'source.apk');
      expect(cloned.source!.size, 3);
      expect(cloned.levelPaths!.toDart.single.toDart, 'egypt1.rton');
      expect(cloned.levelBuffers!.toDart.single.toDart, [9, 8]);
      expect(cloned.signingBackup, isNull);
    },
  );

  test(
    'OPFS reports successful chunks and short writes before a failure',
    () async {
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
      await expectLater(
        output.write(0, Uint8List(1024 * 1024 + 40)),
        throwsStateError,
      );
      expect(calls, 3);
      expect(output.bytesWritten, 1024 * 1024 + 19);
      // Truncation does not inflate successful writes. Neither close nor flush
      // resets the counter used after cleanup.
      await output.truncate(123);
      await output.flush();
      await output.close();
      expect(output.bytesWritten, 1024 * 1024 + 19);
      expect(operations, [
        'writeOutput',
        'truncateOutput',
        'flushOutput',
        'closeOutput',
      ]);
    },
  );

  test(
    'worker errors structured-clone diagnostic context independently of keys',
    () async {
      final channel = web.MessageChannel();
      addTearDown(() {
        channel.port1.close();
        channel.port2.close();
      });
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
          }),
        ),
      );
      final cloned = await received.future.timeout(const Duration(seconds: 5));
      expect(cloned.errorCode, 'storage');
      expect(cloned.signingBackup, isNull);
      final diagnostic = decodeApkWorkerDiagnostics(cloned.diagnosticJson)!;
      expect(diagnostic.stage, 'writingApk');
      expect(diagnostic.errorType, 'QuotaExceededError');
      expect(diagnostic.bytesWritten, 123456789);
      expect(diagnostic.availableBytes, isNull);
      expect(diagnostic.previousAvailableBytes, 10000000000);
    },
  );
}
