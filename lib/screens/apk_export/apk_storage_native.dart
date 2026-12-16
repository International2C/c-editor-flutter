import 'dart:async';
import 'dart:convert';
import 'dart:ffi';
import 'dart:io';

import 'package:ffi/ffi.dart';
import 'package:jni/jni.dart' as jni;
import 'package:path/path.dart' as p;
import 'package:win32/win32.dart' as win32;

import 'apk_storage.dart' show ApkStorageSpace;
import 'apk_storage_parse.dart';

/// Capacity available to the calling user, rather than total unused bytes.
/// Failure is unknown (null). [onError] receives the original exception/OS code
/// for callers that retain a diagnostic; no capacity is guessed on failure.
Future<ApkStorageSpace?> queryApkStorageSpace(
  String path, {
  void Function(Object error, StackTrace stackTrace)? onError,
}) async {
  try {
    if (path.trim().isEmpty ||
        path.contains('\x00') ||
        RegExp(r'^[a-zA-Z][a-zA-Z0-9+.-]*://').hasMatch(path)) {
      throw const FormatException(
        'Disk space query requires a filesystem path',
      );
    }
    if (Platform.isWindows) {
      if (RegExp(
        r'^\\(?:Device|DosDevices)\\',
        caseSensitive: false,
      ).hasMatch(path)) {
        throw const FormatException(
          'NT device namespace is not a Win32 storage path',
        );
      }
      return _windowsSpace(p.absolute(path));
    }
    final directory = await _existingDirectory(path);
    if (Platform.isAndroid) {
      try {
        final available = _androidAvailableBytes(directory);
        String? location;
        try {
          location = parseApkMountLocation(
            await File('/proc/self/mountinfo').readAsString(),
            directory,
          );
        } on FileSystemException {
          // StatFs already succeeded; an inaccessible mount table only limits
          // the label. The queried path is exact and does not invent a root.
        }
        return ApkStorageSpace(
          location: location ?? directory,
          availableBytes: available,
        );
      } catch (error, stack) {
        onError?.call(error, stack);
        // A system df probe is best effort if the existing JNI bridge is
        // unavailable in this runtime. No shell or installed helper is used.
      }
    }
    if (Platform.isAndroid || Platform.isLinux || Platform.isMacOS) {
      return await _dfSpace(directory);
    }
    return null;
  } catch (error, stack) {
    onError?.call(error, stack);
    return null;
  }
}

ApkStorageSpace _windowsSpace(String path) {
  // Mount/junction paths may belong to another volume even under C:\.
  // Ask the OS; splitting at a drive letter would query the wrong device.
  final input = path.toNativeUtf16();
  final root = calloc<Uint16>(32768).cast<Utf16>();
  final available = calloc<Uint64>();
  try {
    if (win32.GetVolumePathName(input, root, 32768) == 0) {
      _throwWindowsError('GetVolumePathNameW', path);
    }
    final location = root.toDartString();
    if (location.isEmpty) {
      throw const FormatException('Windows returned an empty volume root');
    }
    // lpFreeBytesAvailableToCaller is quota-aware and is a full ULARGE_INTEGER.
    if (win32.GetDiskFreeSpaceEx(root, available, nullptr, nullptr) == 0) {
      _throwWindowsError('GetDiskFreeSpaceExW', location);
    }
    final bytes = available.value;
    if (bytes < 0) {
      throw const FormatException('Invalid Windows free-space counter');
    }
    return ApkStorageSpace(location: location, availableBytes: bytes);
  } finally {
    calloc.free(input);
    calloc.free(root);
    calloc.free(available);
  }
}

Never _throwWindowsError(String operation, String path) {
  final code = win32.GetLastError();
  throw FileSystemException(
    '$operation failed',
    path,
    OSError(win32.WindowsException(code).toString(), code),
  );
}

Future<String> _existingDirectory(String path) async {
  var current = p.absolute(path);
  while (true) {
    final type = await FileSystemEntity.type(current);
    if (type == FileSystemEntityType.directory) {
      return Directory(current).resolveSymbolicLinks();
    }
    final parent = p.dirname(current);
    if (parent == current) {
      throw FileSystemException('No existing storage directory', path);
    }
    current = parent;
  }
}

int _androidAvailableBytes(String directory) {
  // android.os.StatFs.getAvailableBytes() is available since API 18; the app's
  // Android floor is higher. System classes are available on worker JNI threads.
  final type = jni.JClass.forName('android/os/StatFs');
  final path = directory.toJString();
  jni.JObject? stat;
  try {
    stat = type.constructorId('(Ljava/lang/String;)V').call(type, [path]);
    final bytes = type
        .instanceMethodId('getAvailableBytes', '()J')
        .call(stat, jni.jlong.type, const []);
    if (bytes < 0) {
      throw const FormatException('Invalid Android free-space counter');
    }
    return bytes;
  } finally {
    stat?.release();
    path.release();
    type.release();
  }
}

Future<ApkStorageSpace> _dfSpace(String directory) async {
  final args = ['-Pk', directory];
  final process = await Process.start('df', args, environment: {'LC_ALL': 'C'});
  final output = process.stdout
      .transform(const Utf8Decoder(allowMalformed: true))
      .join();
  final errors = process.stderr
      .transform(const Utf8Decoder(allowMalformed: true))
      .join();
  final code = await process.exitCode.timeout(
    const Duration(seconds: 3),
    onTimeout: () {
      process.kill(ProcessSignal.sigkill);
      throw TimeoutException('System df storage probe timed out');
    },
  );
  final values = await Future.wait([output, errors]);
  if (code != 0) throw ProcessException('df', args, values[1], code);
  final parsed = parseApkDfSpace(values[0]);
  if (parsed == null) {
    throw const FormatException('Unrecognized system df output');
  }
  return parsed;
}
