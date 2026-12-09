import 'dart:io';
import 'dart:math' as math;
import 'dart:typed_data';

import 'apk_io.dart';

/// A random-access APK handle. The source can be opened read only and a target
/// is explicitly created separately. Reads/writes use bounded 1 MiB OS calls;
/// no operation implicitly reads an entire APK into memory.
class ApkNativeFile implements ApkFile {
  final RandomAccessFile _handle;
  final bool _readOnly;
  Future<void> _pending = Future.value();
  bool _closed = false;
  bool _closing = false;

  /// Confirmed writes, including rewrites. A failed OS call may have written
  /// more bytes; only completed bounded calls contribute to this counter.
  int bytesWritten = 0;
  String? failureOperation;

  ApkNativeFile._(this._handle, this._readOnly);

  static Future<ApkNativeFile> openRead(String path) async =>
      ApkNativeFile._(await File(path).open(mode: FileMode.read), true);

  /// Creates/truncates a task-owned output. Never call this on the source APK.
  static Future<ApkNativeFile> create(String path) async =>
      ApkNativeFile._(await File(path).open(mode: FileMode.write), false);

  // Seeking and reading must be one serialized operation even if callers issue
  // concurrent bounded reads. RandomAccessFile has only one shared position.
  Future<T> _serial<T>(String name, Future<T> Function() operation) {
    if (_closing || _closed) {
      failureOperation = name;
      return Future.error(StateError('APK file is closed'));
    }
    final result = _pending.then((_) async {
      failureOperation = null;
      try {
        return await operation();
      } catch (_) {
        failureOperation = name;
        rethrow;
      }
    });
    _pending = result.then<void>((_) {}, onError: (Object _, StackTrace _) {});
    return result;
  }

  @override
  Future<int> length() => _serial('length', _handle.length);

  @override
  Future<Uint8List> read(int offset, int count) => _serial('read', () async {
    if (offset < 0 || count < 0 || count > 256 * 1024 * 1024) {
      throw const FormatException('APK read range exceeds the bounded limit');
    }
    final length = await _handle.length();
    if (offset >= length || count == 0) return Uint8List(0);
    final result = Uint8List(math.min(count, length - offset));
    await _handle.setPosition(offset);
    var at = 0;
    while (at < result.length) {
      final read = await _handle.readInto(
        result,
        at,
        math.min(result.length, at + 1024 * 1024),
      );
      if (read == 0) return Uint8List.sublistView(result, 0, at);
      at += read;
    }
    return result;
  });

  void _checkWritable() {
    if (_readOnly) throw StateError('The source APK is read only');
  }

  @override
  Future<void> write(int offset, Uint8List bytes) => _serial('write', () async {
    _checkWritable();
    if (offset < 0) throw const FormatException('Invalid APK write offset');
    await _handle.setPosition(offset);
    for (var at = 0; at < bytes.length; at += 1024 * 1024) {
      final end = math.min(bytes.length, at + 1024 * 1024);
      await _handle.writeFrom(bytes, at, end);
      bytesWritten += end - at;
    }
  });

  @override
  Future<void> truncate(int length) => _serial('truncate', () async {
    _checkWritable();
    if (length < 0) throw const FormatException('Invalid APK file length');
    await _handle.truncate(length);
  });

  @override
  Future<void> flush() => _serial('flush', () async {
    if (!_readOnly) await _handle.flush();
  });

  @override
  Future<void> close() {
    if (_closing || _closed) return _pending;
    _closing = true;
    final result = _pending.then((_) async {
      await _handle.close();
      _closed = true;
    });
    _pending = result;
    return result;
  }
}
