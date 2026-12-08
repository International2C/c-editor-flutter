import 'dart:js_interop';
import 'dart:math' as math;
import 'dart:typed_data';

import 'package:web/web.dart' as web;

import 'apk_io.dart';
import 'apk_diagnostics.dart';

const apkPrivateDirectory = 'c_editor_apk_testing';
const apkJobsDirectory = 'jobs';
const apkIdentityFile = 'identity.json';
const maxApkSigningBackupBytes = 64 * 1024;
const _ioChunk = 1024 * 1024;

/// Tracks the actual low-level request, including the request that throws.
/// Counts confirmed writes only, while preserving the next failed offset.
class ApkOutputWriteTrace {
  int bytesWritten = 0;
  int? writeOffset;
  int? writeChunkSize;
  int? requestedEndOffset;
  int? currentOutputFileSize;
  int? truncateLength;

  void beforeWrite(int offset, int count) {
    writeOffset = offset;
    writeChunkSize = count;
    requestedEndOffset = offset + count;
    truncateLength = null;
  }

  void beforeTruncate(int length) {
    writeOffset = null;
    writeChunkSize = null;
    requestedEndOffset = null;
    truncateLength = length;
  }

  ApkFailureDiagnostics get diagnostics => ApkFailureDiagnostics(
    bytesWritten: bytesWritten,
    writeOffset: writeOffset,
    writeChunkSize: writeChunkSize,
    requestedEndOffset: requestedEndOffset,
    currentOutputFileSize: currentOutputFileSize,
    truncateLength: truncateLength,
  );
}

Future<web.FileSystemDirectoryHandle> apkPrivateRoot(
  web.StorageManager storage,
) async {
  final root = await storage.getDirectory().toDart;
  return root
      .getDirectoryHandle(
        apkPrivateDirectory,
        web.FileSystemGetDirectoryOptions(create: true),
      )
      .toDart;
}

Future<web.FileSystemDirectoryHandle> apkJobsRoot(
  web.StorageManager storage,
) async {
  final root = await apkPrivateRoot(storage);
  return root
      .getDirectoryHandle(
        apkJobsDirectory,
        web.FileSystemGetDirectoryOptions(create: true),
      )
      .toDart;
}

/// Deletes only the caller's randomly named job, never identities or the level
/// library. Terminating a worker releases its OPFS locks asynchronously; retry
/// briefly so cancellation does not strand a partial 2 GB output.
Future<void> removeApkWebJob(web.StorageManager storage, String jobId) async {
  if (!RegExp(r'^job_[a-zA-Z0-9_]+$').hasMatch(jobId)) return;
  for (var attempt = 0; attempt < 8; attempt++) {
    try {
      final root = await apkJobsRoot(storage);
      await root
          .removeEntry(jobId, web.FileSystemRemoveOptions(recursive: true))
          .toDart;
      return;
    } catch (_) {
      if (attempt == 7) return;
      await Future<void>.delayed(Duration(milliseconds: 50 * (attempt + 1)));
    }
  }
}

/// Blob slices provide bounded random-access reads even for multi-gigabyte
/// APKs. The only full buffers are individual ZIP entries bounded by the core.
class ApkBlobReader implements ApkReader {
  ApkBlobReader(this.blob, {this.onOperation});
  final web.Blob blob;
  final void Function(String operation)? onOperation;

  @override
  Future<int> length() async => blob.size;

  @override
  Future<Uint8List> read(int offset, int count) async {
    onOperation?.call('readSource');
    if (offset < 0 || count < 0 || offset > blob.size) {
      throw const FormatException('Invalid APK read range');
    }
    final length = math.min(count, blob.size - offset);
    final result = Uint8List(length);
    for (var done = 0; done < length;) {
      final size = math.min(_ioChunk, length - done);
      final slice = blob.slice(offset + done, offset + done + size);
      final buffer = await slice.arrayBuffer().toDart;
      final bytes = buffer.toDart.asUint8List();
      if (bytes.length != size) {
        throw const FormatException('Truncated APK slice');
      }
      result.setRange(done, done + size, bytes);
      done += size;
    }
    return result;
  }

  @override
  Future<void> close() async {}
}

/// Available only in dedicated workers. Each write/read uses a typed-array
/// view, and the persistent file is never materialized as a single APK buffer.
class ApkOpfsFile implements ApkFile {
  ApkOpfsFile(this.handle, {this.onOperation});
  final web.FileSystemSyncAccessHandle handle;
  final void Function(String operation)? onOperation;

  /// Counts successful write calls, including partial chunks and rewrites.
  final trace = ApkOutputWriteTrace();
  int get bytesWritten => trace.bytesWritten;
  bool _closed = false;

  @override
  Future<int> length() async {
    onOperation?.call('readOutputSize');
    return handle.getSize();
  }

  @override
  Future<Uint8List> read(int offset, int count) async {
    onOperation?.call('readOutput');
    if (offset < 0 || count < 0) {
      throw const FormatException('Invalid APK read range');
    }
    final available = math.max(0, handle.getSize() - offset);
    final result = Uint8List(math.min(count, available));
    var done = 0;
    while (done < result.length) {
      final end = math.min(done + _ioChunk, result.length);
      final view = Uint8List.sublistView(result, done, end);
      final n = handle.read(
        view.toJS,
        web.FileSystemReadWriteOptions(at: offset + done),
      );
      if (n <= 0) throw const FormatException('Truncated OPFS APK');
      done += n;
    }
    return result;
  }

  @override
  Future<void> write(int offset, Uint8List bytes) async {
    onOperation?.call('writeOutput');
    if (offset < 0) throw const FormatException('Invalid APK write range');
    var done = 0;
    while (done < bytes.length) {
      final end = math.min(done + _ioChunk, bytes.length);
      final view = Uint8List.sublistView(bytes, done, end);
      trace.beforeWrite(offset + done, view.length);
      final n = handle.write(
        view.toJS,
        web.FileSystemReadWriteOptions(at: offset + done),
      );
      if (n <= 0 || n > view.length) {
        throw StateError('OPFS write made no progress');
      }
      trace.bytesWritten += n;
      done += n;
    }
  }

  @override
  Future<void> truncate(int length) async {
    onOperation?.call('truncateOutput');
    trace.beforeTruncate(length);
    handle.truncate(length);
  }

  @override
  Future<void> flush() async {
    onOperation?.call('flushOutput');
    handle.flush();
  }

  @override
  Future<void> close() async {
    if (_closed) return;
    _closed = true;
    onOperation?.call('closeOutput');
    handle.close();
  }

  /// Read before closing/deleting a failed output. Diagnostics must not replace
  /// the original write exception if the handle cannot report its size.
  void captureSizeForDiagnostics() {
    try {
      trace.currentOutputFileSize = handle.getSize();
    } catch (_) {
      trace.currentOutputFileSize = null;
    }
  }
}
