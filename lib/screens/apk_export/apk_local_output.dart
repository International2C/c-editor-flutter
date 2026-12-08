import 'dart:js_interop';

import 'package:web/web.dart' as web;

import '../export/export_engine_base.dart';
import 'apk_io.dart';
import 'apk_planned_io.dart';
import 'apk_web_io.dart';

extension type _LocalWritableOptions._(JSObject _) implements JSObject {
  external factory _LocalWritableOptions({
    required bool keepExistingData,
    required String mode,
  });
}

/// One atomic browser write of an already signed and verified plan. The
/// partially written stream is never committed on failure or cancellation.
class ApkLocalOutput {
  ApkLocalOutput(this.handle, {this.onOperation});
  final web.FileSystemFileHandle handle;
  final void Function(String)? onOperation;
  final trace = ApkOutputWriteTrace();
  web.FileSystemWritableFileStream? _writer;
  bool committed = false;

  Future<void> validateEmpty() async {
    onOperation?.call('checkLocalOutput');
    if (!handle.name.toLowerCase().endsWith('.apk')) {
      throw const ApkExportException('invalidOutputName');
    }
    if ((await handle.getFile().toDart).size != 0) {
      throw const ApkExportException('outputExists');
    }
  }

  Future<void> commit(
    ApkPlannedFile plan, {
    ApkCancellationCheck? isCancelled,
    ApkProgress? onProgress,
    Future<void> Function()? beforeCommit,
  }) async {
    checkApkCancellation(isCancelled);
    await validateEmpty();
    checkApkCancellation(isCancelled);
    onOperation?.call('openLocalOutput');
    final writer = await handle
        .createWritable(
          _LocalWritableOptions(keepExistingData: false, mode: 'exclusive')
              as web.FileSystemCreateWritableOptions,
        )
        .toDart;
    _writer = writer;
    try {
      await plan.streamTo(
        (offset, bytes) async {
          checkApkCancellation(isCancelled);
          onOperation?.call('writeLocalOutput');
          trace.beforeWrite(offset, bytes.length);
          await writer
              .write(
                web.WriteParams(
                  type: 'write',
                  position: offset,
                  data: bytes.toJS,
                ),
              )
              .toDart;
          trace.bytesWritten += bytes.length;
        },
        isCancelled: isCancelled,
        onProgress: onProgress,
      );
      checkApkCancellation(isCancelled);
      // A file populated by another app/tab during generation must survive.
      await validateEmpty();
      checkApkCancellation(isCancelled);
      // The host first disables cancellation, then grants this final commit.
      // Do not check cancellation again between permission and atomic close.
      await beforeCommit?.call();
      await validateEmpty();
      onOperation?.call('commitLocalOutput');
      await writer.close().toDart;
      _writer = null;
      committed = true;
      int? actualSize;
      try {
        actualSize = (await handle.getFile().toDart).size;
        trace.currentOutputFileSize = actualSize;
      } catch (_) {
        // The stream is already committed; a diagnostic query cannot undo it.
      }
      if (actualSize != null && actualSize != await plan.length()) {
        throw const ApkExportException(
          'invalidApk',
          'Committed output size mismatch',
        );
      }
    } catch (_) {
      // An uncommitted writable stream has no readable file snapshot. Do not
      // misreport the original empty destination as its staged output size.
      if (!committed) trace.currentOutputFileSize = null;
      await abort();
      rethrow;
    }
  }

  Future<void> abort() async {
    final writer = _writer;
    _writer = null;
    if (writer == null || committed) return;
    try {
      await writer.abort().toDart;
    } catch (_) {
      // Keep the primary I/O/cancellation exception for the error report.
    }
  }
}
