@TestOn('browser')
library;

import 'dart:async';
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
}
