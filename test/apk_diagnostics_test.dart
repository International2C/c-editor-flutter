import 'package:c_editor/screens/export/export_engine_base.dart';
import 'package:flutter_test/flutter_test.dart';

class _SensitiveError implements Exception {
  @override
  String toString() => throw StateError('Must never stringify this error');
}

void main() {
  test('diagnostic protocol retains only known, valid fields', () {
    final result = ApkFailureDiagnostics.fromJson({
      'stage': 'writingApk',
      'operation': 'write',
      'errorType': 'QuotaExceededError',
      'message': 'Quota exceeded',
      'location': 'browser-opfs',
      'bytesWritten': 2147483667,
      'requiredBytes': 2190000000,
      'previousAvailableBytes': 10730000000,
      'availableBytes': null,
      'storageQuotaBytes': 20000000000,
      'storageUsageBytes': -1,
      'signingBackup': {'privateKey': 'DO NOT COPY'},
      'stack': 'DO NOT COPY',
    });
    expect(result.toJson(), {
      'stage': 'writingApk',
      'operation': 'write',
      'errorType': 'QuotaExceededError',
      'message': 'Quota exceeded',
      'location': 'browser-opfs',
      'bytesWritten': 2147483667,
      'requiredBytes': 2190000000,
      'previousAvailableBytes': 10730000000,
      'storageQuotaBytes': 20000000000,
    });
    expect(result.availableBytes, isNull);
  });

  test('inner failure context survives outer normalization', () {
    final inner = ApkExportException(
      'unsupportedApk',
      'Unsupported APK library loader: classes9.dex',
      const ApkFailureDiagnostics(stage: 'inspectingApk', bytesWritten: 0),
    );
    final result =
        withApkDiagnostics(
              inner,
              const ApkFailureDiagnostics(
                stage: 'finalizing',
                location: 'Output',
                requiredBytes: 2048,
              ),
            )
            as ApkExportException;
    expect(result.code, 'unsupportedApk');
    expect(result.detail, contains('classes9.dex'));
    expect(result.diagnostics!.stage, 'inspectingApk');
    expect(result.diagnostics!.bytesWritten, 0);
    expect(result.diagnostics!.requiredBytes, 2048);
  });

  test(
    'storage normalization preserves category, OS code and unknown space',
    () {
      const input = ApkStorageAccessException(
        location: 'Output',
        operation: 'write',
        osErrorCode: 5,
        reason: 'Access denied',
      );
      final result =
          withApkDiagnostics(
                input,
                apkDiagnosticForError(input, stage: 'writingApk'),
              )
              as ApkStorageAccessException;
      expect(result.osErrorCode, 5);
      expect(result.operation, 'write');
      expect(result.diagnostics!.availableBytes, isNull);
      expect(result.diagnostics!.message, 'Access denied · OS 5');
    },
  );

  test(
    'parsing diagnostics never include source or arbitrary error values',
    () {
      final format = apkDiagnosticForError(
        const FormatException('Truncated APK', 'PRIVATE SOURCE DATA'),
        stage: 'inspectingApk',
      );
      expect(format.message, 'Truncated APK');
      expect(
        format.toJson().toString(),
        isNot(contains('PRIVATE SOURCE DATA')),
      );
      final unknown = apkDiagnosticForError(
        _SensitiveError(),
        stage: 'writingApk',
      );
      expect(unknown.errorType, '_SensitiveError');
      expect(unknown.message, isNull);
    },
  );

  test('signing parser errors and backup contents are excluded', () {
    for (final operation in [
      'preparingSigning',
      'signing',
      'restoreIdentity',
    ]) {
      final result = apkDiagnosticForError(
        const FormatException('secret private exponent 12345'),
        stage: operation,
      );
      expect(result.message, isNull);
      expect(result.toJson().toString(), isNot(contains('12345')));
    }
    for (final value in [
      '-----BEGIN PRIVATE KEY----- secret',
      '{"key":"secret"}',
      'privateExponent=12345',
      'signingBackup: secret',
    ]) {
      expect(safeApkDiagnosticText(value), '[redacted sensitive data]');
    }
    expect(safeApkDiagnosticText('x' * 5000)!.length, lessThan(1100));
  });
}
