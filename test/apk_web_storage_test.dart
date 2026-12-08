@TestOn('browser')
library;

import 'dart:js_interop';

import 'package:c_editor/screens/apk_export/apk_storage.dart';
import 'package:c_editor/screens/apk_export/apk_worker_protocol.dart';
import 'package:c_editor/screens/apk_export/apk_web_storage.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:web/web.dart' as web;

extension type _StorageStub._(JSObject _) implements JSObject {
  external factory _StorageStub({required JSFunction estimate});
}

void main() {
  test(
    'OPFS preflight separates reported allowance from unknown disk space',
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
      expect(result.availableBytes, isNull);
      expect(result.browserRemainingQuotaBytes, 768 * 1024 * 1024);
      expect(result.likelyStaticQuota, isFalse);
      expect(() => requireApkWebSpace(result), returnsNormally);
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

  test(
    'static reported allowance remains advisory and disk stays unknown',
    () async {
      const tenGiB = 10 * 1024 * 1024 * 1024;
      final storage =
          _StorageStub(
                estimate: (() => Future<JSObject>.value(
                  {'quota': tenGiB + 12345, 'usage': 12345}.jsify() as JSObject,
                ).toJS).toJS,
              )
              as web.StorageManager;
      final snapshot = await queryApkWebStorage(storage);
      expect(snapshot.remainingQuotaBytes, tenGiB);
      expect(snapshot.likelyStaticQuota, isTrue);
      expect(await availableApkWebBytes(storage), isNull);
      final estimate = await estimateApkWebStorage(
        storage,
        sourceBytes: tenGiB + 1,
        totalLevelBytes: 0,
      );
      expect(estimate.availableBytes, isNull);
      expect(estimate.browserRemainingQuotaBytes, tenGiB);
      expect(() => requireApkWebSpace(estimate), returnsNormally);
    },
  );

  test('quota errors are distinct from malformed APK errors', () {
    expect(
      isApkWebQuotaError({'name': 'QuotaExceededError'}.jsify() as JSObject),
      isTrue,
    );
    expect(isApkWebQuotaError(const FormatException('malformed ZIP')), isFalse);
  });

  test(
    'diagnostics retain quota/usage even with an incomplete estimate',
    () async {
      final storage =
          _StorageStub(
                estimate: (() => Future<JSObject>.value(
                  {'quota': 20_000_000, 'usage': 7_000_000}.jsify() as JSObject,
                ).toJS).toJS,
              )
              as web.StorageManager;
      final snapshot = await queryApkWebStorage(storage);
      expect(snapshot.quotaBytes, 20_000_000);
      expect(snapshot.usageBytes, 7_000_000);
      expect(snapshot.remainingQuotaBytes, 13_000_000);
      final incomplete =
          _StorageStub(
                estimate: (() => Future<JSObject>.value(
                  {'quota': 20_000_000}.jsify() as JSObject,
                ).toJS).toJS,
              )
              as web.StorageManager;
      final partial = await queryApkWebStorage(incomplete);
      expect(partial.quotaBytes, 20_000_000);
      expect(partial.usageBytes, isNull);
      expect(partial.remainingQuotaBytes, isNull);
    },
  );

  test(
    'only standard DOM fields enter diagnostics, with sensitive text removed',
    () {
      final quota = web.DOMException(
        'Disk quota exceeded',
        'QuotaExceededError',
      );
      final diagnostics = apkWebErrorDiagnostics(quota);
      expect(diagnostics.errorType, 'QuotaExceededError');
      expect(diagnostics.message, 'Disk quota exceeded');
      expect(isApkWebStorageError(quota), isTrue);
      expect(
        isApkWebStorageError(const FormatException('bad archive')),
        isFalse,
      );
      final secret = web.DOMException(
        '{"privateKey":"should never be copied"}',
        'OperationError',
      );
      expect(
        apkWebErrorDiagnostics(secret).message,
        '[redacted sensitive data]',
      );
      // Arbitrary JS error objects with unrecognized names/messages stay opaque.
      final unknown =
          {'name': 'CustomSecret', 'message': 'key contents'}.jsify()
              as JSObject;
      expect(apkWebErrorDiagnostics(unknown).toJson(), isEmpty);
    },
  );

  test('worker diagnostics are optional, bounded and allowlisted', () {
    final value = decodeApkWorkerDiagnostics(
      '{"stage":"writingApk","operation":"writeOutput",'
      '"errorType":"QuotaExceededError","bytesWritten":1025,'
      '"requiredBytes":2000,"previousAvailableBytes":5000,'
      '"storageQuotaBytes":6000,"storageUsageBytes":1000,'
      '"storageSample":"after_cleanup","signingBackup":"secret"}',
    )!;
    expect(value.stage, 'writingApk');
    expect(value.operation, 'writeOutput');
    expect(value.errorType, 'QuotaExceededError');
    expect(value.bytesWritten, 1025);
    expect(value.previousAvailableBytes, 5000);
    expect(value.availableBytes, isNull);
    expect(value.storageQuotaBytes, 6000);
    expect(value.storageUsageBytes, 1000);
    expect(value.toJson().containsKey('signingBackup'), isFalse);
    expect(decodeApkWorkerDiagnostics(null), isNull);
    expect(decodeApkWorkerDiagnostics('{broken'), isNull);
    expect(decodeApkWorkerDiagnostics('[]'), isNull);
    expect(decodeApkWorkerDiagnostics(' ' * (16 * 1024 + 1)), isNull);
  });
}
