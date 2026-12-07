@TestOn('browser')
library;

import 'dart:js_interop';

import 'package:c_editor/screens/apk_export/apk_storage.dart';
import 'package:c_editor/screens/apk_export/apk_web_storage.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:web/web.dart' as web;

extension type _StorageStub._(JSObject _) implements JSObject {
  external factory _StorageStub({required JSFunction estimate});
}

void main() {
  test(
    'OPFS quota preflight reports additional required and available bytes',
    () async {
      final storage =
          _StorageStub(
                estimate: (() => Future<JSObject>.value(
                  {
                        'quota': 1024 * 1024 * 1024,
                        'usage': 256 * 1024 * 1024,
                      }.jsify()
                      as JSObject,
                ).toJS).toJS,
              )
              as web.StorageManager;
      final result = await estimateApkWebStorage(
        storage,
        sourceBytes: 2 * 1024 * 1024 * 1024,
        totalLevelBytes: 1024,
      );
      expect(result.location, 'browser-opfs');
      expect(
        result.requiredBytes,
        2 * 1024 * 1024 * 1024 + 1024 + apkStorageHeadroomBytes,
      );
      expect(result.availableBytes, 768 * 1024 * 1024);
      expect(
        () => requireApkWebSpace(result),
        throwsA(
          isA<ApkStorageException>()
              .having(
                (e) => e.requiredBytes,
                'requiredBytes',
                result.requiredBytes,
              )
              .having(
                (e) => e.availableBytes,
                'availableBytes',
                768 * 1024 * 1024,
              ),
        ),
      );
    },
  );

  test('unavailable quota is unknown and does not become zero', () async {
    final missing = JSObject() as web.StorageManager;
    final result = await estimateApkWebStorage(
      missing,
      sourceBytes: 2048,
      totalLevelBytes: 0,
    );
    expect(result.availableBytes, isNull);
    expect(() => requireApkWebSpace(result), returnsNormally);
  });

  test('quota errors are distinct from malformed APK errors', () {
    expect(
      isApkWebQuotaError({'name': 'QuotaExceededError'}.jsify() as JSObject),
      isTrue,
    );
    expect(isApkWebQuotaError(const FormatException('malformed ZIP')), isFalse);
  });
}
