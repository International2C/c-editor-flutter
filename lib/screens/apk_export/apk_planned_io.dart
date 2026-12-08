import 'dart:math' as math;
import 'dart:typed_data';

import 'apk_io.dart';

const _streamChunk = 1024 * 1024;
const _maxSafeOffset = 9007199254740991;

/// A random-access APK assembled from input ranges and small owned writes.
///
/// Unchanged ZIP members stay in the original, read-only APK. Replacement
/// buffers can also be referenced through [ApkCopyTarget.copyFrom]. Signing
/// reads the resulting virtual ZIP and overwrites its tail as usual, without
/// creating an unsigned APK on disk. [streamTo] emits the final signed bytes
/// into one writable stream. None of the referenced readers is owned here.
class ApkPlannedFile implements ApkCopyTarget {
  final List<_Span> _spans = [];
  int _length = 0;
  int _revision = 0;
  bool _closed = false;
  bool _streaming = false;

  /// Logical bytes stored inline, excluding ranges in referenced readers.
  int get inMemoryBytes => _spans.fold(
    0,
    (sum, span) => sum + (span.bytes == null ? 0 : span.length),
  );

  /// Logical bytes retained by reference, never materialized during planning.
  int get referencedBytes => _spans.fold(
    0,
    (sum, span) => sum + (span.source == null ? 0 : span.length),
  );

  void _checkOpen() {
    if (_closed) throw StateError('APK plan is closed');
  }

  void _checkMutable() {
    _checkOpen();
    if (_streaming) throw StateError('APK plan is being streamed');
  }

  static void _range(int offset, int count) {
    if (offset < 0 || count < 0 || offset > _maxSafeOffset - count) {
      throw const FormatException('Invalid APK plan range');
    }
  }

  /// First span whose end is greater than [offset]. Gaps represent zeroes.
  int _firstAfter(int offset) {
    var low = 0;
    var high = _spans.length;
    while (low < high) {
      final middle = low + (high - low) ~/ 2;
      if (_spans[middle].end <= offset) {
        low = middle + 1;
      } else {
        high = middle;
      }
    }
    return low;
  }

  void _replace(_Span span) {
    // ZIP generation appends almost all spans. Only signing and truncation
    // touch the tail, avoiding a scan or copy of the span table per ZIP entry.
    if (_spans.isEmpty || span.start >= _spans.last.end) {
      _spans.add(span);
    } else {
      final first = _firstAfter(span.start);
      var after = first;
      while (after < _spans.length && _spans[after].start < span.end) {
        after++;
      }
      final replacement = <_Span>[
        if (first < after && _spans[first].start < span.start)
          _spans[first].slice(_spans[first].start, span.start),
        span,
        if (first < after && _spans[after - 1].end > span.end)
          _spans[after - 1].slice(span.end, _spans[after - 1].end),
      ];
      _spans.replaceRange(first, after, replacement);
    }
    _length = math.max(_length, span.end);
    _revision++;
  }

  bool _references(ApkPlannedFile target, Set<ApkPlannedFile> visited) {
    if (!visited.add(this)) return false;
    for (final span in _spans) {
      final source = span.source;
      if (identical(source, target) ||
          (source is ApkPlannedFile && source._references(target, visited))) {
        return true;
      }
    }
    return false;
  }

  @override
  Future<void> write(int offset, Uint8List bytes) async {
    _checkMutable();
    _range(offset, bytes.length);
    if (bytes.isEmpty) return;
    // Match normal file semantics: a later caller mutation cannot alter a
    // completed write. Large immutable ZIP buffers use copyFrom instead.
    _replace(_Span.memory(offset, Uint8List.fromList(bytes)));
  }

  @override
  Future<void> copyFrom(
    ApkReader source, {
    required int sourceOffset,
    required int targetOffset,
    required int count,
  }) async {
    _checkMutable();
    _range(sourceOffset, count);
    _range(targetOffset, count);
    if (identical(source, this) ||
        (source is ApkPlannedFile &&
            source._references(this, Set<ApkPlannedFile>.identity()))) {
      throw ArgumentError('APK plan cannot reference itself');
    }
    if (sourceOffset + count > await source.length()) {
      throw const FormatException('Truncated APK plan source');
    }
    _checkMutable();
    if (count != 0) {
      _replace(_Span.source(targetOffset, count, source, sourceOffset));
    }
  }

  @override
  Future<int> length() async {
    _checkOpen();
    return _length;
  }

  @override
  Future<Uint8List> read(int offset, int count) async {
    _checkOpen();
    _range(offset, count);
    if (offset >= _length || count == 0) return Uint8List(0);
    final size = math.min(count, _length - offset);
    final revision = _revision;
    final result = Uint8List(size);
    final end = offset + size;
    for (var index = _firstAfter(offset); index < _spans.length; index++) {
      final span = _spans[index];
      if (span.start >= end) break;
      final start = math.max(offset, span.start);
      final stop = math.min(end, span.end);
      if (span.bytes case final Uint8List bytes) {
        result.setRange(
          start - offset,
          stop - offset,
          bytes,
          start - span.start,
        );
      } else {
        for (var at = start; at < stop; at += _streamChunk) {
          final size = math.min(_streamChunk, stop - at);
          final bytes = await readApkExact(
            span.source!,
            span.sourceOffset + at - span.start,
            size,
          );
          _checkOpen();
          if (revision != _revision) {
            throw StateError('APK plan changed during read');
          }
          result.setRange(at - offset, at - offset + size, bytes);
        }
      }
    }
    return result;
  }

  @override
  Future<void> truncate(int length) async {
    _checkMutable();
    _range(length, 0);
    if (length < _length) {
      final first = _firstAfter(length);
      if (first < _spans.length && _spans[first].start < length) {
        _spans[first] = _spans[first].slice(_spans[first].start, length);
        _spans.removeRange(first + 1, _spans.length);
      } else {
        _spans.removeRange(first, _spans.length);
      }
    }
    _length = length;
    _revision++;
  }

  @override
  Future<void> flush() async => _checkOpen();

  /// Streams only the completed APK, with backpressure and bounded buffers.
  Future<void> streamTo(
    Future<void> Function(int offset, Uint8List bytes) write, {
    ApkCancellationCheck? isCancelled,
    ApkProgress? onProgress,
  }) async {
    _checkMutable();
    _streaming = true;
    try {
      checkApkCancellation(isCancelled);
      for (var offset = 0; offset < _length; offset += _streamChunk) {
        checkApkCancellation(isCancelled);
        final bytes = await read(
          offset,
          math.min(_streamChunk, _length - offset),
        );
        checkApkCancellation(isCancelled);
        await write(offset, bytes);
        checkApkCancellation(isCancelled);
        onProgress?.call((offset + bytes.length) / _length, 'writingApk');
      }
      onProgress?.call(1, 'writingApk');
    } finally {
      _streaming = false;
    }
  }

  @override
  Future<void> close() async {
    if (_closed) return;
    _checkMutable();
    _spans.clear();
    _length = 0;
    _closed = true;
  }
}

class _Span {
  _Span.memory(this.start, Uint8List data)
    : length = data.length,
      bytes = data,
      source = null,
      sourceOffset = 0;
  _Span.source(this.start, this.length, this.source, this.sourceOffset)
    : bytes = null;

  final int start;
  final int length;
  final Uint8List? bytes;
  final ApkReader? source;
  final int sourceOffset;
  int get end => start + length;

  _Span slice(int from, int to) => bytes == null
      ? _Span.source(from, to - from, source, sourceOffset + from - start)
      : _Span.memory(
          from,
          Uint8List.sublistView(bytes!, from - start, to - start),
        );
}
