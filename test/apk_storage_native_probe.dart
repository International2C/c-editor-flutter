// Read-only standalone native probe: dart <this-file> [filesystem paths...].
import 'dart:convert';
import 'dart:io';

import 'package:c_editor/screens/apk_export/apk_storage_native.dart';
import 'package:c_editor/screens/apk_export/apk_storage.dart';
import 'package:c_editor/screens/apk_export/apk_storage_parse.dart';

void _check(bool value, String message) {
  if (!value) throw StateError(message);
}

Future<void> main(List<String> args) async {
  final df = parseApkDfSpace(
    '/dev/fuse 99999999 1 8589934592 1% /storage/emulated',
  );
  _check(
    df?.availableBytes == 8589934592 * 1024 &&
        df?.location == '/storage/emulated',
    '64-bit df counter',
  );
  _check(parseApkDfSpace('df: denied') == null, 'Unknown df is not zero');
  _check(
    parseApkDfSpace('/dev/x 100 100 0 100% /')?.availableBytes == 0,
    'Actual zero capacity',
  );
  _check(
    parseApkDfSpace('dev\n 1000 10 990 1% /Volumes/Photo Disk')?.location ==
        '/Volumes/Photo Disk',
    'Wrapped df/mount spaces',
  );
  _check(
    parseApkMountLocation(
          '1 0 0:1 / / rw - rootfs rootfs rw\n2 1 0:2 / /storage rw - tmpfs tmpfs rw\n3 2 0:3 / /storage/emulated rw - fuse fuse rw',
          '/storage/emulated22/apk',
        ) ==
        '/storage',
    'Mount path boundary',
  );
  _check(
    estimateApkOutputBytes(2014621709, 16 * 1024 * 1024) ==
        2014621709 + 80 * 1024 * 1024,
    'Single output estimate',
  );
  _check(
    isApkNoSpaceError(112, isWindows: true) &&
        !isApkNoSpaceError(122, isWindows: true) &&
        isApkNoSpaceError(122),
    'Platform-specific OS error classification',
  );
  Object? invalidError;
  final invalid = await queryApkStorageSpace(
    'content://not-a-local-filesystem',
    onError: (error, _) => invalidError = error,
  );
  _check(
    invalid == null && invalidError is FormatException,
    'Unknown query retains error classification',
  );
  if (Platform.isWindows) {
    Object? nativeError;
    final missing = await queryApkStorageSpace(
      r'\\?\Volume{00000000-0000-0000-0000-000000000000}\missing',
      onError: (error, _) => nativeError = error,
    );
    _check(
      missing == null &&
          nativeError is FileSystemException &&
          (nativeError as FileSystemException).osError != null,
      'Native Windows query retains original OS code',
    );
  }
  final paths = args.isEmpty && Platform.isWindows ? ['C:\\', 'D:\\'] : args;
  final results = <Map<String, Object?>>[];
  for (final path in paths) {
    final diagnostics = <String>[];
    final space = await queryApkStorageSpace(
      path,
      onError: (error, _) {
        diagnostics.add(
          error is FileSystemException
              ? '${error.runtimeType}: OS ${error.osError?.errorCode}'
              : error.runtimeType.toString(),
        );
      },
    );
    results.add({
      'path': path,
      'location': space?.location,
      'availableBytes': space?.availableBytes,
      'diagnosticTypes': diagnostics,
    });
  }
  stdout.writeln(jsonEncode(results));
}
