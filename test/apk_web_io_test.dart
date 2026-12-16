@TestOn('browser')
library;

import 'dart:async';
import 'dart:convert';
import 'dart:js_interop';
import 'dart:typed_data';

import 'package:c_editor/screens/apk_export/apk_web_io.dart';
import 'package:c_editor/screens/apk_export/apk_local_output.dart';
import 'package:c_editor/screens/apk_export/apk_planned_io.dart';
import 'package:c_editor/screens/apk_export/apk_io.dart';
import 'package:c_editor/screens/export/export_engine_base.dart';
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

extension type _LocalHandleStub._(JSObject _) implements JSObject {
  external factory _LocalHandleStub({
    required String name,
    required JSFunction getFile,
    required JSFunction createWritable,
  });
}
extension type _WritableStub._(JSObject _) implements JSObject {
  external factory _WritableStub({
    required JSFunction write,
    required JSFunction close,
    required JSFunction abort,
  });
}

class _LocalFixture {
  _LocalFixture({this.name = 'test.apk', Uint8List? initial})
    : committed = initial ?? Uint8List(0);
  final String name;
  Uint8List committed;
  int creates = 0;
  int closes = 0;
  int aborts = 0;
  bool failWrite = false;
  bool? keepExistingData;
  web.FileSystemFileHandle get handle =>
      _LocalHandleStub(
            name: name,
            getFile: (() => Future<web.File>.value(
              web.File([committed.toJS].toJS, name),
            ).toJS).toJS,
            createWritable: ((JSObject options) {
              creates++;
              keepExistingData =
                  (options as web.FileSystemCreateWritableOptions)
                      .keepExistingData;
              var staged = Uint8List(0);
              return Future<JSObject>.value(
                _WritableStub(
                  write: ((JSObject object) {
                    if (failWrite) {
                      return Future<JSAny?>.error(
                        web.DOMException('Disk full', 'QuotaExceededError'),
                      ).toJS;
                    }
                    final command = object as web.WriteParams;
                    final offset = command.position!;
                    final bytes = (command.data as JSUint8Array).toDart;
                    final resized = Uint8List(offset + bytes.length);
                    resized.setRange(0, staged.length, staged);
                    resized.setRange(offset, resized.length, bytes);
                    staged = resized;
                    return Future<JSAny?>.value(null).toJS;
                  }).toJS,
                  close: (() {
                    closes++;
                    committed = staged;
                    return Future<JSAny?>.value(null).toJS;
                  }).toJS,
                  abort: (() {
                    aborts++;
                    return Future<JSAny?>.value(null).toJS;
                  }).toJS,
                ),
              ).toJS;
            }).toJS,
          )
          as web.FileSystemFileHandle;
}

void main() {
  test(
    'local commit permission is awaited before close, and denial aborts',
    () async {
      final plan = ApkPlannedFile();
      addTearDown(plan.close);
      await plan.write(0, Uint8List.fromList([1, 2, 3]));
      final fixture = _LocalFixture();
      final ready = Completer<void>();
      final permission = Completer<void>();
      final pending = ApkLocalOutput(fixture.handle).commit(
        plan,
        beforeCommit: () {
          ready.complete();
          return permission.future;
        },
      );
      final failure = expectLater(pending, throwsA(isA<ApkBuildCancelled>()));
      await ready.future;
      expect(fixture.closes, 0);
      expect(fixture.committed, isEmpty);
      permission.completeError(const ApkBuildCancelled());
      await failure;
      expect(fixture.closes, 0);
      expect(fixture.aborts, 1);
      expect(fixture.committed, isEmpty);
    },
  );

  test(
    'local signed-plan output commits through one writable stream',
    () async {
      final plan = ApkPlannedFile();
      addTearDown(plan.close);
      await plan.write(0, Uint8List.fromList([1, 2, 3]));
      final fixture = _LocalFixture();
      final output = ApkLocalOutput(fixture.handle);
      await output.commit(plan);
      expect(fixture.committed, [1, 2, 3]);
      expect(fixture.creates, 1);
      expect(fixture.closes, 1);
      expect(fixture.aborts, 0);
      expect(fixture.keepExistingData, isFalse);
      expect(output.trace.bytesWritten, 3);
      expect(output.trace.currentOutputFileSize, 3);
    },
  );

  test(
    'local failures abort pending data and retain the failed write request',
    () async {
      final plan = ApkPlannedFile();
      addTearDown(plan.close);
      await plan.write(0, Uint8List.fromList([1, 2, 3]));
      final fixture = _LocalFixture()..failWrite = true;
      final output = ApkLocalOutput(fixture.handle);
      await expectLater(output.commit(plan), throwsA(anything));
      expect(fixture.committed, isEmpty);
      expect(fixture.closes, 0);
      expect(fixture.aborts, 1);
      expect(output.trace.bytesWritten, 0);
      expect(output.trace.writeOffset, 0);
      expect(output.trace.writeChunkSize, 3);
      expect(output.trace.requestedEndOffset, 3);
      expect(output.trace.currentOutputFileSize, isNull);
    },
  );

  test(
    'local destination validation keeps existing data and rejects wrong extensions',
    () async {
      final plan = ApkPlannedFile();
      addTearDown(plan.close);
      await plan.write(0, Uint8List.fromList([1]));
      for (final (fixture, code) in [
        (_LocalFixture(initial: Uint8List.fromList([9])), 'outputExists'),
        (_LocalFixture(name: 'level.json'), 'invalidOutputName'),
      ]) {
        await expectLater(
          ApkLocalOutput(fixture.handle).commit(plan),
          throwsA(
            isA<ApkExportException>().having((e) => e.code, 'code', code),
          ),
        );
        expect(fixture.creates, 0);
      }
    },
  );

  test('local cancellation after a chunk aborts without committing', () async {
    final plan = ApkPlannedFile();
    addTearDown(plan.close);
    await plan.truncate(2 * 1024 * 1024);
    final fixture = _LocalFixture();
    var cancelled = false;
    final output = ApkLocalOutput(fixture.handle);
    await expectLater(
      output.commit(
        plan,
        isCancelled: () => cancelled,
        onProgress: (value, _) {
          if (value > 0) cancelled = true;
        },
      ),
      throwsA(isA<ApkBuildCancelled>()),
    );
    expect(fixture.committed, isEmpty);
    expect(fixture.closes, 0);
    expect(fixture.aborts, 1);
    expect(output.trace.bytesWritten, greaterThan(0));
  });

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
      expect(output.trace.writeOffset, 1024 * 1024 + 19);
      expect(output.trace.writeChunkSize, 21);
      expect(output.trace.requestedEndOffset, 1024 * 1024 + 40);
      output.captureSizeForDiagnostics();
      expect(output.trace.currentOutputFileSize, isNull);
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
