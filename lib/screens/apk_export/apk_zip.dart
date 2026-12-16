import 'dart:convert';
import 'dart:math' as math;
import 'dart:typed_data';

import 'package:archive/archive.dart';

import 'apk_io.dart';

const _max32 = 0xffffffff;
const _copyChunk = 1024 * 1024;
const _maxDirectory = 64 * 1024 * 1024;

int _u16(Uint8List b, int p) =>
    ByteData.sublistView(b).getUint16(p, Endian.little);
int _u32(Uint8List b, int p) =>
    ByteData.sublistView(b).getUint32(p, Endian.little);
void _put16(Uint8List b, int p, int n) =>
    ByteData.sublistView(b).setUint16(p, n, Endian.little);
void _put32(Uint8List b, int p, int n) =>
    ByteData.sublistView(b).setUint32(p, n, Endian.little);
void _require32(int n) {
  if (n < 0 || n >= _max32) {
    throw const FormatException('APK exceeds the supported non-ZIP64 size');
  }
}

/// Small ZIP tail needed by both streaming rewriting and APK v2 signing.
class ApkZipLayout {
  final int centralDirectoryOffset;
  final int centralDirectorySize;
  final int eocdOffset;
  final int entryCount;
  final Uint8List eocd;
  final int signingBlockOffset;

  ApkZipLayout._(
    this.centralDirectoryOffset,
    this.centralDirectorySize,
    this.eocdOffset,
    this.entryCount,
    this.eocd,
    this.signingBlockOffset,
  );
}

/// Finds an exact, single-disk ZIP EOCD, including its optional comment.
Future<ApkZipLayout> readApkZipLayout(ApkReader source) async {
  final length = await source.length();
  _require32(length);
  if (length < 22) throw const FormatException('APK is not a ZIP archive');
  final start = math.max(0, length - 65557);
  final tail = await readApkExact(source, start, length - start);
  var position = -1;
  for (var p = tail.length - 22; p >= 0; p--) {
    if (_u32(tail, p) == 0x06054b50 &&
        p + 22 + _u16(tail, p + 20) == tail.length) {
      position = p;
      break;
    }
  }
  if (position < 0) throw const FormatException('Missing ZIP end record');
  final eocd = Uint8List.fromList(tail.sublist(position));
  final count = _u16(eocd, 10);
  final size = _u32(eocd, 12);
  final offset = _u32(eocd, 16);
  if (_u16(eocd, 4) != 0 || _u16(eocd, 6) != 0 || _u16(eocd, 8) != count) {
    throw const FormatException('Multi-disk APK archives are unsupported');
  }
  if (count == 0xffff || size == _max32 || offset == _max32) {
    throw const FormatException('ZIP64 APK archives are unsupported');
  }
  if (size > _maxDirectory || offset + size != start + position) {
    throw const FormatException('Invalid or oversized ZIP central directory');
  }
  var blockStart = offset;
  if (offset >= 24) {
    final footer = await readApkExact(source, offset - 24, 24);
    if (ascii.decode(footer.sublist(8), allowInvalid: true) ==
        'APK Sig Block 42') {
      // Read each uint32 separately: Dart compiled to JS must not use shifts >31.
      final low = _u32(footer, 0);
      final high = _u32(footer, 4);
      if (high != 0 || low < 24 || low + 8 > offset) {
        throw const FormatException('Invalid APK signing block size');
      }
      blockStart = offset - low - 8;
      final prefix = await readApkExact(source, blockStart, 8);
      if (_u32(prefix, 0) != low || _u32(prefix, 4) != 0) {
        throw const FormatException('APK signing block sizes differ');
      }
    }
  }
  return ApkZipLayout._(
    offset,
    size,
    start + position,
    count,
    eocd,
    blockStart,
  );
}

class ApkZipEntry {
  final String name;
  final int size;
  final int compressedSize;
  final int crc;
  final int compression;
  final Uint8List _central;
  final Uint8List _name;
  final int _offset;
  final int _flags;

  ApkZipEntry._(
    this.name,
    this.size,
    this.compressedSize,
    this.crc,
    this.compression,
    this._central,
    this._name,
    this._offset,
    this._flags,
  );
}

bool isApkSignatureEntry(String name) {
  final upper = name.toUpperCase();
  if (!upper.startsWith('META-INF/')) return false;
  final basename = upper.substring(9);
  return upper == 'META-INF/MANIFEST.MF' ||
      basename.startsWith('SIG-') ||
      ['.SF', '.RSA', '.DSA', '.EC'].any(upper.endsWith);
}

void _validateFlags(int flags) {
  if (flags & 0x2041 != 0) {
    throw const FormatException('Encrypted ZIP entries are unsupported');
  }
}

void _checkExtra(Uint8List extra) {
  var p = 0;
  while (p < extra.length) {
    // zipalign's traditional zero padding is accepted as an empty extra field.
    if (p + 4 > extra.length) {
      if (extra.sublist(p).every((n) => n == 0)) return;
      throw const FormatException('Truncated ZIP extra field');
    }
    final id = _u16(extra, p);
    final length = _u16(extra, p + 2);
    if (id == 1) {
      throw const FormatException('ZIP64 extra fields are unsupported');
    }
    p += 4 + length;
    if (p > extra.length) {
      throw const FormatException('Invalid ZIP extra field length');
    }
  }
}

Uint8List _localExtraForRewrite(Uint8List original) {
  final result = BytesBuilder(copy: false);
  var position = 0;
  while (position + 4 <= original.length) {
    final id = _u16(original, position);
    final end = position + 4 + _u16(original, position + 2);
    // Remove old zipalign padding. Trailing 1-3 zero bytes also belong to it;
    // inserting a new field after those bytes would make malformed extras.
    if (id != 0 && id != 0xd935) {
      result.add(Uint8List.sublistView(original, position, end));
    }
    position = end;
  }
  return result.takeBytes();
}

class _LocalEntry {
  final Uint8List header;
  final int dataOffset;
  final int endOffset;
  _LocalEntry(this.header, this.dataOffset, this.endOffset);
}

/// Only directory metadata and individual requested entries are held in memory.
/// Untouched entry compressed payloads are copied verbatim in 1 MiB chunks.
class ApkZipArchive {
  final ApkReader _source;
  final ApkZipLayout layout;
  final List<ApkZipEntry> entries;
  final Map<String, ApkZipEntry> _byName;

  ApkZipArchive._(this._source, this.layout, this.entries)
    : _byName = {for (final entry in entries) entry.name: entry};

  Iterable<String> get entryNames => _byName.keys;
  bool contains(String name) => _byName.containsKey(name);

  static Future<ApkZipArchive> open(ApkReader source) async {
    final layout = await readApkZipLayout(source);
    final bytes = await readApkExact(
      source,
      layout.centralDirectoryOffset,
      layout.centralDirectorySize,
    );
    final entries = <ApkZipEntry>[];
    final names = <String>{};
    final offsets = <int>{};
    var p = 0;
    for (var index = 0; index < layout.entryCount; index++) {
      if (p + 46 > bytes.length || _u32(bytes, p) != 0x02014b50) {
        throw const FormatException('Invalid ZIP central directory entry');
      }
      final nameLength = _u16(bytes, p + 28);
      final extraLength = _u16(bytes, p + 30);
      final recordSize = 46 + nameLength + extraLength + _u16(bytes, p + 32);
      if (p + recordSize > bytes.length) {
        throw const FormatException('Truncated ZIP directory');
      }
      final central = Uint8List.sublistView(bytes, p, p + recordSize);
      final nameBytes = Uint8List.sublistView(central, 46, 46 + nameLength);
      final flags = _u16(central, 8);
      _validateFlags(flags);
      final name = flags & 0x800 != 0
          ? utf8.decode(nameBytes)
          : latin1.decode(nameBytes);
      if (name.isEmpty || name.contains('\x00') || !names.add(name)) {
        throw FormatException('Invalid or duplicate APK entry: $name');
      }
      final size = _u32(central, 24);
      final compressed = _u32(central, 20);
      final offset = _u32(central, 42);
      if (size == _max32 ||
          compressed == _max32 ||
          offset == _max32 ||
          _u16(central, 34) != 0) {
        throw const FormatException(
          'ZIP64 or multi-disk entries are unsupported',
        );
      }
      if (!offsets.add(offset) || offset + 30 > layout.signingBlockOffset) {
        throw const FormatException('Invalid or shared ZIP local record');
      }
      _checkExtra(
        Uint8List.sublistView(
          central,
          46 + nameLength,
          46 + nameLength + extraLength,
        ),
      );
      final method = _u16(central, 10);
      if (method != 0 && method != 8) {
        throw FormatException('Unsupported APK ZIP compression: $method');
      }
      if (method == 0 && size != compressed) {
        throw const FormatException('Stored ZIP sizes differ');
      }
      entries.add(
        ApkZipEntry._(
          name,
          size,
          compressed,
          _u32(central, 16),
          method,
          central,
          nameBytes,
          offset,
          flags,
        ),
      );
      p += recordSize;
    }
    if (p != bytes.length) {
      throw const FormatException('Unexpected data in ZIP directory');
    }
    return ApkZipArchive._(source, layout, List.unmodifiable(entries));
  }

  Future<_LocalEntry> _local(ApkZipEntry entry) async {
    final head = await readApkExact(_source, entry._offset, 30);
    if (_u32(head, 0) != 0x04034b50 ||
        _u16(head, 8) != entry.compression ||
        _u16(head, 6) != entry._flags) {
      throw FormatException('ZIP local header mismatch: ${entry.name}');
    }
    final nameLength = _u16(head, 26);
    final extraLength = _u16(head, 28);
    final rest = await readApkExact(
      _source,
      entry._offset + 30,
      nameLength + extraLength,
    );
    if (nameLength != entry._name.length ||
        !_same(Uint8List.sublistView(rest, 0, nameLength), entry._name)) {
      throw FormatException('ZIP local name mismatch: ${entry.name}');
    }
    _checkExtra(Uint8List.sublistView(rest, nameLength));
    if (_u32(head, 18) == _max32 || _u32(head, 22) == _max32) {
      throw const FormatException('ZIP64 local entries are unsupported');
    }
    final dataOffset = entry._offset + 30 + rest.length;
    var end = dataOffset + entry.compressedSize;
    if (end > layout.signingBlockOffset) {
      throw const FormatException('ZIP entry payload is out of bounds');
    }
    if (entry._flags & 8 != 0) {
      final descriptor = await readApkExact(
        _source,
        end,
        math.min(16, layout.signingBlockOffset - end),
      );
      bool matches(int p) =>
          descriptor.length >= p + 12 &&
          _u32(descriptor, p) == entry.crc &&
          _u32(descriptor, p + 4) == entry.compressedSize &&
          _u32(descriptor, p + 8) == entry.size;
      final signed =
          descriptor.length >= 16 &&
          _u32(descriptor, 0) == 0x08074b50 &&
          matches(4);
      // A CRC may itself equal the optional descriptor signature.
      if (!signed && !matches(0)) {
        throw FormatException('ZIP data descriptor mismatch: ${entry.name}');
      }
      end += signed ? 16 : 12;
    } else if (_u32(head, 14) != entry.crc ||
        _u32(head, 18) != entry.compressedSize ||
        _u32(head, 22) != entry.size) {
      throw FormatException('ZIP local size or CRC mismatch: ${entry.name}');
    }
    final header = Uint8List(30 + rest.length)
      ..setRange(0, 30, head)
      ..setRange(30, 30 + rest.length, rest);
    return _LocalEntry(header, dataOffset, end);
  }

  Future<Uint8List> readEntry(
    String name, {
    int maxBytes = 64 * 1024 * 1024,
  }) async {
    final entry = _byName[name];
    if (entry == null) throw FormatException('APK entry not found: $name');
    if (maxBytes < 0 ||
        entry.size > maxBytes ||
        entry.compressedSize > maxBytes + 1024 * 1024) {
      throw FormatException('APK entry exceeds the read limit: $name');
    }
    final local = await _local(entry);
    final compressed = await readApkExact(
      _source,
      local.dataOffset,
      entry.compressedSize,
    );
    final Uint8List result;
    if (entry.compression == 0) {
      result = compressed;
    } else if (entry.compression == 8) {
      final output = _BoundedOutput(entry.size);
      final decoder = Inflate(compressed, output: output, throwOnError: true);
      if (!decoder.isFinished) {
        throw FormatException('Truncated deflate entry: $name');
      }
      result = output.getBytes();
    } else {
      throw FormatException(
        'Unsupported ZIP compression: ${entry.compression}',
      );
    }
    if (result.length != entry.size || getCrc32(result) != entry.crc) {
      throw FormatException('APK entry size or CRC mismatch: $name');
    }
    return result;
  }

  /// Writes to a DIFFERENT temporary file; the source must remain readable.
  /// Replacements are stored without additional compression (SMF is compressed).
  Future<void> rewrite(
    ApkFile output,
    Map<String, Uint8List> replacements, {
    Set<String> removals = const {},
    ApkProgress? onProgress,
    ApkCancellationCheck? isCancelled,
  }) async {
    if (identical(output, _source)) {
      throw ArgumentError('APK rewrite requires a separate output file');
    }
    final pending = Map<String, Uint8List>.of(replacements);
    for (final name in pending.keys) {
      if (name.isEmpty ||
          name.contains('\x00') ||
          name.startsWith('/') ||
          name.contains('\\') ||
          name.split('/').contains('..')) {
        throw FormatException('Invalid replacement APK path: $name');
      }
      if (removals.contains(name) || isApkSignatureEntry(name)) {
        throw FormatException('Conflicting APK replacement: $name');
      }
      _require32(pending[name]!.length);
    }
    final directories = <Uint8List>[];
    var offset = 0;
    var completed = 0;
    final work =
        entries.fold<int>(0, (sum, e) => sum + e.compressedSize) +
        pending.values.fold<int>(0, (sum, e) => sum + e.length);
    void report() => onProgress?.call(
      work == 0 ? 1 : math.min(1, completed / work),
      '重建 APK',
    );
    await output.truncate(0);

    Future<void> writeRecord(
      ApkZipEntry? entry,
      String name,
      Uint8List? replacement,
      _LocalEntry? local,
    ) async {
      checkApkCancellation(isCancelled);
      final rawName = entry?._name ?? Uint8List.fromList(utf8.encode(name));
      final size = replacement?.length ?? entry!.size;
      final compressedSize = replacement?.length ?? entry!.compressedSize;
      final crc = replacement != null ? getCrc32(replacement) : entry!.crc;
      final method = replacement != null ? 0 : entry!.compression;
      final flags = (entry?._flags ?? 0x800) & (replacement != null ? ~14 : ~8);
      var extra = local == null
          ? Uint8List(0)
          : _localExtraForRewrite(
              Uint8List.sublistView(local.header, 30 + rawName.length),
            );
      final alignment = name.startsWith('lib/') && name.endsWith('.so')
          ? 16384
          : 4;
      if (method == 0 &&
          (offset + 30 + rawName.length + extra.length) % alignment != 0) {
        final pad =
            (alignment -
                ((offset + 30 + rawName.length + extra.length + 6) %
                    alignment)) %
            alignment;
        final aligned = Uint8List(extra.length + 6 + pad)
          ..setRange(0, extra.length, extra);
        _put16(aligned, extra.length, 0xd935);
        _put16(aligned, extra.length + 2, 2 + pad);
        _put16(aligned, extra.length + 4, alignment);
        extra = aligned;
      }
      if (rawName.length > 0xffff || extra.length > 0xffff) {
        throw const FormatException('ZIP name or extra field is too large');
      }
      _require32(offset + 30 + rawName.length + extra.length + compressedSize);
      final header = Uint8List(30 + rawName.length + extra.length);
      _put32(header, 0, 0x04034b50);
      _put16(header, 4, 20);
      _put16(header, 6, flags);
      _put16(header, 8, method);
      if (entry != null) header.setRange(10, 14, entry._central, 12);
      _put32(header, 14, crc);
      _put32(header, 18, compressedSize);
      _put32(header, 22, size);
      _put16(header, 26, rawName.length);
      _put16(header, 28, extra.length);
      header.setRange(30, 30 + rawName.length, rawName);
      header.setRange(30 + rawName.length, header.length, extra);
      final localOffset = offset;
      await output.write(offset, header);
      offset += header.length;
      if (output is ApkCopyTarget) {
        await output.copyFrom(
          replacement == null ? _source : _ReplacementReader(replacement),
          sourceOffset: replacement == null ? local!.dataOffset : 0,
          targetOffset: offset,
          count: compressedSize,
        );
        offset += compressedSize;
        completed += compressedSize;
        report();
      } else {
        for (var p = 0; p < compressedSize; p += _copyChunk) {
          checkApkCancellation(isCancelled);
          final count = math.min(_copyChunk, compressedSize - p);
          final chunk = replacement != null
              ? Uint8List.sublistView(replacement, p, p + count)
              : await readApkExact(_source, local!.dataOffset + p, count);
          await output.write(offset, chunk);
          offset += count;
          completed += count;
          report();
        }
      }
      final central = entry == null
          ? Uint8List(46 + rawName.length)
          : Uint8List.fromList(entry._central);
      _put32(central, 0, 0x02014b50);
      if (entry == null) {
        _put16(central, 4, 20);
        _put16(central, 28, rawName.length);
        central.setRange(46, central.length, rawName);
      }
      _put16(central, 6, 20);
      _put16(central, 8, flags);
      _put16(central, 10, method);
      _put32(central, 16, crc);
      _put32(central, 20, compressedSize);
      _put32(central, 24, size);
      _put32(central, 42, localOffset);
      directories.add(central);
    }

    // Validate local record bounds in physical order, even for removed entries.
    final physical = entries.toList()
      ..sort((a, b) => a._offset.compareTo(b._offset));
    var previousEnd = 0;
    for (final entry in physical) {
      checkApkCancellation(isCancelled);
      final local = await _local(entry);
      if (entry._offset < previousEnd) {
        throw const FormatException('Overlapping ZIP local entries');
      }
      previousEnd = local.endOffset;
      if (removals.contains(entry.name) || isApkSignatureEntry(entry.name)) {
        completed += entry.compressedSize;
        continue;
      }
      final replacement = pending.remove(entry.name);
      if (replacement != null) completed += entry.compressedSize;
      await writeRecord(entry, entry.name, replacement, local);
    }
    for (final replacement in pending.entries) {
      await writeRecord(null, replacement.key, replacement.value, null);
    }
    if (directories.length >= 0xffff) {
      throw const FormatException('Too many APK entries; ZIP64 is unsupported');
    }
    final cdOffset = offset;
    final directorySize = directories.fold<int>(
      0,
      (sum, record) => sum + record.length,
    );
    if (directorySize > _maxDirectory) {
      throw const FormatException(
        'APK central directory exceeds the supported 64 MiB limit',
      );
    }
    for (final central in directories) {
      checkApkCancellation(isCancelled);
      await output.write(offset, central);
      offset += central.length;
    }
    final end = Uint8List.fromList(layout.eocd);
    _put16(end, 8, directories.length);
    _put16(end, 10, directories.length);
    _put32(end, 12, offset - cdOffset);
    _put32(end, 16, cdOffset);
    _require32(offset + end.length);
    await output.write(offset, end);
    await output.truncate(offset + end.length);
    await output.flush();
    onProgress?.call(1, 'APK 重建完成');
  }
}

/// The builder owns replacement buffers for the run and does not modify them.
/// Retaining this reader avoids a second RSB/library-sized allocation in a plan.
class _ReplacementReader implements ApkReader {
  _ReplacementReader(this.bytes);
  final Uint8List bytes;
  @override
  Future<int> length() async => bytes.length;
  @override
  Future<Uint8List> read(int offset, int count) async => Uint8List.sublistView(
    bytes,
    offset,
    math.min(bytes.length, offset + count),
  );
  @override
  Future<void> close() async {}
}

bool _same(List<int> a, List<int> b) {
  if (a.length != b.length) return false;
  for (var p = 0; p < a.length; p++) {
    if (a[p] != b[p]) return false;
  }
  return true;
}

// Inflate writes directly into this buffer. Enforce the declared size before
// allocation/growth, including malicious high-ratio or incorrect-size streams.
class _BoundedOutput extends OutputMemoryStream {
  final int limit;
  _BoundedOutput(this.limit) : super(size: math.min(limit, 32768));
  void _check(int count) {
    if (length + count > limit) {
      throw StateError('Deflated APK entry exceeds its declared size');
    }
  }

  @override
  void reserve(int total) {
    if (total > limit) {
      throw StateError('Deflated APK entry exceeds its declared size');
    }
    super.reserve(total);
  }

  @override
  void writeByte(int value) {
    _check(1);
    super.writeByte(value);
  }

  @override
  void writeBytes(List<int> bytes, {int? length}) {
    _check(length ?? bytes.length);
    super.writeBytes(bytes, length: length);
  }

  @override
  void writeStream(InputStream stream) {
    _check(stream.length);
    super.writeStream(stream);
  }

  @override
  void writeBackReference(int distance, int count) {
    _check(count);
    super.writeBackReference(distance, count);
  }
}
