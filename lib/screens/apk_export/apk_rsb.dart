import 'dart:typed_data';

import 'package:archive/archive.dart';

/// Metadata can be inspected without decompressing Packages.
class ApkDynamicInfo {
  final int version;
  final int groupCount;
  final int resourceCount;
  final int compressionFlags;
  final List<String> levelNames;

  const ApkDynamicInfo._({
    required this.version,
    required this.groupCount,
    required this.resourceCount,
    required this.compressionFlags,
    required this.levelNames,
  });
}

/// Reads existing PACKAGES/LEVELS/*.RTON slots in a raw RSB v3 or v4.
ApkDynamicInfo inspectApkDynamic(Uint8List rsb) {
  final bundle = _Bundle.read(rsb);
  return ApkDynamicInfo._(
    version: _u32(rsb, 4),
    groupCount: bundle.groups.length,
    resourceCount: bundle.entries.length,
    compressionFlags: bundle.flags,
    levelNames: List.unmodifiable(
      bundle.entries
          .where((entry) => entry.isLevel)
          .map((entry) => entry.path.substring(_levelPrefix.length)),
    ),
  );
}

/// Replaces existing level slots, retaining the original compiled path index.
///
/// Keys are case insensitive basenames (egypt1.rton), or full archive paths.
/// Values are already encoded/encrypted RTON bytes. No new slots are created.
/// Only Packages is recompressed; every other RSG is copied byte for byte.
/// This core has no platform APIs and works on Dart VM, JavaScript and Wasm.
Uint8List patchApkDynamic(
  Uint8List rsb,
  Map<String, Uint8List> levels, {
  void Function(double progress, String message)? onProgress,
}) {
  onProgress?.call(0, '读取 dynamic 资源索引');
  final bundle = _Bundle.read(rsb);
  final byPath = {
    for (final entry in bundle.entries.where((entry) => entry.isLevel))
      entry.path.toUpperCase(): entry,
  };
  final replacements = <_Entry, Uint8List>{};
  for (final replacement in levels.entries) {
    final path = _levelPath(replacement.key);
    final entry = byPath[path];
    if (entry == null) {
      throw FormatException('dynamic 中不存在关卡槽位：${replacement.key}');
    }
    if (replacements.containsKey(entry)) {
      throw FormatException('重复的关卡槽位：${replacement.key}');
    }
    if (replacement.value.isEmpty) {
      throw FormatException('关卡 RTON 内容为空：${replacement.key}');
    }
    replacements[entry] = replacement.value;
  }
  if (replacements.isEmpty) {
    onProgress?.call(1, '无需替换关卡');
    return rsb;
  }

  onProgress?.call(0.1, '解压 Packages 资源');
  final header = Uint8List.fromList(bundle.rsg.sublist(0, bundle.dataOffset));
  // Keep the old decoded buffer inside this helper so it can be collected
  // before the compressor and the reconstructed RSB allocate their buffers.
  final data = _replaceData(bundle, replacements, header);
  if (data == null) {
    onProgress?.call(1, '关卡内容与原资源一致');
    return rsb;
  }
  onProgress?.call(0.4, '压缩 Packages 资源');
  final Uint8List compressed;
  if (bundle.flags == 0x102) {
    compressed = ZstdEncoder(level: 3).encodeBytes(data, checksum: true);
  } else if (bundle.flags & 2 != 0) {
    compressed = ZLibEncoder().encodeBytes(data);
  } else {
    compressed = data;
  }
  final packedLength = _align(compressed.length);
  final rsgLength = header.length + packedLength;
  final delta = rsgLength - bundle.packages.length;
  _put(header, 28, packedLength);
  _put(header, 32, data.length);
  _put(header, 40, rsgLength);

  onProgress?.call(0.85, '更新 RSB 长度与偏移');
  final output = Uint8List(rsb.length + delta);
  final start = bundle.packages.offset;
  output.setRange(0, start, rsb);
  output.setRange(start, start + header.length, header);
  output.setRange(
    start + header.length,
    start + header.length + compressed.length,
    compressed,
  );
  output.setRange(
    start + rsgLength,
    output.length,
    rsb,
    start + bundle.packages.length,
  );
  for (final group in bundle.groups) {
    if (identical(group, bundle.packages)) {
      _put(output, group.descriptor + 132, rsgLength);
      output.setRange(
        group.descriptor + 140,
        group.descriptor + 196,
        header,
        16,
      );
      // The descriptor's duplicate data size is not the reserved RSG word.
      _put(output, group.descriptor + 160, data.length);
    } else if (group.offset > start) {
      _put(output, group.descriptor + 128, group.offset + delta);
    }
  }
  _put(output, bundle.autopool + 128, bundle.dataOffset + data.length);
  onProgress?.call(1, 'dynamic 关卡替换完成');
  return output;
}

const _levelPrefix = 'PACKAGES/LEVELS/';

String _levelPath(String name) {
  final path = name.replaceAll('\\', '/').toUpperCase();
  if (!path.contains('/')) return '$_levelPrefix$path';
  return path;
}

Uint8List? _replaceData(
  _Bundle bundle,
  Map<_Entry, Uint8List> replacements,
  Uint8List header,
) {
  final packed = Uint8List.sublistView(
    bundle.rsg,
    bundle.dataOffset,
    bundle.dataOffset + bundle.packedLength,
  );
  final Uint8List original;
  if (bundle.flags == 0x102) {
    final frameEnd = _zstdFrameEnd(packed);
    // Aligned RSG padding is not another Zstandard frame. Trimming trailing
    // zero bytes would also remove legitimate bytes of a frame/checksum.
    _requireZero(packed, frameEnd, packed.length, 'Zstandard 对齐填充');
    original = ZstdDecoder().decodeBytes(
      Uint8List.sublistView(packed, 0, frameEnd),
      verify: true,
      maxOutputSize: bundle.plainLength,
    );
  } else if (bundle.flags & 2 != 0) {
    original = ZLibDecoder().decodeBytes(
      packed,
      verify: true,
      maxOutputSize: bundle.plainLength,
    );
  } else {
    original = Uint8List.sublistView(packed, 0, bundle.plainLength);
  }
  if (original.length != bundle.plainLength) {
    throw const FormatException('Packages 解压长度与 RSG 头不一致');
  }
  final changed =
      replacements.keys
          .where((entry) => !_sameRange(original, entry, replacements[entry]!))
          .toList()
        ..sort((a, b) => a.offset.compareTo(b.offset));
  if (changed.isEmpty) return null;
  var size = original.length;
  for (final entry in changed) {
    size += _align(replacements[entry]!.length) - _align(entry.size);
  }
  _checkUint32(size);
  final output = Uint8List(size);
  var oldAt = 0;
  var newAt = 0;
  for (final entry in changed) {
    output.setRange(newAt, newAt + entry.offset - oldAt, original, oldAt);
    newAt += entry.offset - oldAt;
    final bytes = replacements[entry]!;
    output.setRange(newAt, newAt + bytes.length, bytes);
    newAt += _align(bytes.length);
    oldAt = entry.offset + _align(entry.size);
  }
  output.setRange(newAt, output.length, original, oldAt);
  var delta = 0;
  var nextChange = 0;
  for (final entry in bundle.entries) {
    // Physical ordering and trie ordering need not be the same.
    delta = 0;
    nextChange = 0;
    while (nextChange < changed.length &&
        changed[nextChange].offset < entry.offset) {
      final before = changed[nextChange++];
      delta += _align(replacements[before]!.length) - _align(before.size);
    }
    _put(header, entry.metadata + 4, entry.offset + delta);
    if (replacements.containsKey(entry)) {
      _put(header, entry.metadata + 8, replacements[entry]!.length);
    }
  }
  return output;
}

bool _sameRange(Uint8List data, _Entry entry, Uint8List replacement) {
  if (replacement.length != entry.size) return false;
  for (var i = 0; i < replacement.length; i++) {
    if (data[entry.offset + i] != replacement[i]) return false;
  }
  return true;
}

class _Bundle {
  final List<_Group> groups;
  final _Group packages;
  final Uint8List rsg;
  final List<_Entry> entries;
  final int flags;
  final int dataOffset;
  final int packedLength;
  final int plainLength;
  final int autopool;

  _Bundle(
    this.groups,
    this.packages,
    this.rsg,
    this.entries,
    this.flags,
    this.dataOffset,
    this.packedLength,
    this.plainLength,
    this.autopool,
  );

  static _Bundle read(Uint8List raw) {
    _range(raw, 0, 108, 'RSB 头');
    if (_u32(raw, 0) != 0x72736231) {
      throw const FormatException('仅支持原始 RSB；请提供以 1bsr 开头的 dynamic');
    }
    final version = _u32(raw, 4);
    if (version != 3 && version != 4) {
      throw FormatException('不支持 RSB 版本 $version');
    }
    final count = _u32(raw, 40);
    final table = _u32(raw, 44);
    final stride = _u32(raw, 48);
    if (count == 0 || stride < 204) {
      throw const FormatException('无效的 RSB RSG 表');
    }
    _range(raw, table, count * stride, 'RSB RSG 表');
    final groups = <_Group>[];
    for (var i = 0; i < count; i++) {
      final descriptor = table + i * stride;
      final offset = _u32(raw, descriptor + 128);
      final length = _u32(raw, descriptor + 132);
      _range(raw, offset, length, 'RSG 数据');
      if (offset % 4096 != 0 || length % 4096 != 0 || length < 4096) {
        throw const FormatException('RSG 未按 4096 字节对齐');
      }
      groups.add(_Group(_name(raw, descriptor), descriptor, offset, length));
    }
    final physical = [...groups]..sort((a, b) => a.offset.compareTo(b.offset));
    if (table + count * stride > physical.first.offset) {
      throw const FormatException('RSB RSG 表与数据重叠');
    }
    for (var i = 1; i < physical.length; i++) {
      if (physical[i - 1].offset + physical[i - 1].length >
          physical[i].offset) {
        throw const FormatException('RSB RSG 数据重叠');
      }
    }
    final matches = groups.where((g) => g.name.toUpperCase() == 'PACKAGES');
    if (matches.length != 1) {
      throw const FormatException('dynamic 必须包含唯一的 Packages RSG');
    }
    final packages = matches.single;
    final rsg = Uint8List.sublistView(
      raw,
      packages.offset,
      packages.offset + packages.length,
    );
    if (_u32(rsg, 0) != 0x72736770 ||
        (_u32(rsg, 4) != 3 && _u32(rsg, 4) != 4)) {
      throw const FormatException('无效的 Packages RSG 头');
    }
    final flags = _u32(rsg, 16);
    if (flags != 0x102 && (flags < 0 || flags > 3)) {
      throw FormatException('不支持 Packages 压缩标志 0x${flags.toRadixString(16)}');
    }
    if (_u32(rsg, 44) != 0 || _u32(rsg, 48) != 0) {
      throw const FormatException('暂不支持含图像数据的 Packages RSG');
    }
    final dataOffset = _u32(rsg, 24);
    final packedLength = _u32(rsg, 28);
    final plainLength = _u32(rsg, 32);
    _range(rsg, dataOffset, packedLength, 'Packages 压缩数据');
    if (dataOffset < 80 ||
        dataOffset % 4096 != 0 ||
        packedLength % 4096 != 0 ||
        plainLength % 4096 != 0 ||
        dataOffset + packedLength != rsg.length ||
        (flags < 2 && plainLength > packedLength)) {
      throw const FormatException('无效的 Packages 数据边界或对齐');
    }
    final entries = _readEntries(rsg, dataOffset);
    final sorted = [...entries]..sort((a, b) => a.offset.compareTo(b.offset));
    var end = 0;
    for (final entry in sorted) {
      if (entry.kind != 0 ||
          entry.offset % 4096 != 0 ||
          entry.offset < end ||
          entry.offset + _align(entry.size) > plainLength) {
        throw FormatException('无效的 Packages 文件数据：${entry.path}');
      }
      end = entry.offset + _align(entry.size);
    }
    final poolCount = _u32(raw, 72);
    final poolTable = _u32(raw, 76);
    final poolStride = _u32(raw, 80);
    if (poolStride < 136) throw const FormatException('无效的 RSB AutoPool 表');
    _range(raw, poolTable, poolCount * poolStride, 'RSB AutoPool 表');
    if (poolTable + poolCount * poolStride > physical.first.offset) {
      throw const FormatException('RSB AutoPool 表与数据重叠');
    }
    final pools = <int>[];
    for (var i = 0; i < poolCount; i++) {
      final at = poolTable + i * poolStride;
      if (_name(raw, at).toUpperCase() == 'PACKAGES_AUTOPOOL') pools.add(at);
    }
    if (pools.length != 1 ||
        _u32(raw, pools.single + 128) != dataOffset + plainLength) {
      throw const FormatException('Packages AutoPool 长度不一致');
    }
    return _Bundle(
      groups,
      packages,
      rsg,
      entries,
      flags,
      dataOffset,
      packedLength,
      plainLength,
      pools.single,
    );
  }
}

class _Group {
  final String name;
  final int descriptor;
  final int offset;
  final int length;
  _Group(this.name, this.descriptor, this.offset, this.length);
}

class _Entry {
  final String path;
  final int kind;
  final int offset;
  final int size;
  final int metadata;
  _Entry(this.path, this.kind, this.offset, this.size, this.metadata);

  bool get isLevel {
    final upper = path.toUpperCase();
    return upper.startsWith(_levelPrefix) &&
        upper.endsWith('.RTON') &&
        !upper.substring(_levelPrefix.length).contains('/');
  }
}

List<_Entry> _readEntries(Uint8List rsg, int dataOffset) {
  final start = _u32(rsg, 76);
  final length = _u32(rsg, 72);
  _range(rsg, start, length, 'Packages 路径索引');
  if (start < 80 || start + length > dataOffset || length % 4 != 0) {
    throw const FormatException('无效的 Packages 路径索引边界');
  }
  var at = 0;
  final prefixes = <String, int>{};
  final entries = <_Entry>[];
  final paths = <String>{};
  while (at < length) {
    var name = '';
    for (final prefix in prefixes.keys.toList()) {
      if (prefixes[prefix]! < at) {
        prefixes.remove(prefix);
      } else {
        name = prefix;
      }
    }
    while (true) {
      if (at + 4 > length) throw const FormatException('Packages 路径索引截断');
      final word = _u32(rsg, start + at);
      at += 4;
      final char = word & 255;
      final jump = (word >>> 8) * 4;
      if (jump != 0) {
        if (jump < at || jump >= length) {
          throw const FormatException('Packages 路径前缀跳转越界');
        }
        prefixes[name] = jump;
      }
      if (char == 0) break;
      name += String.fromCharCode(char);
    }
    if (at + 12 > length) throw const FormatException('Packages 文件索引截断');
    final metadata = start + at;
    final kind = _u32(rsg, metadata);
    final path = name.replaceAll('\\', '/');
    if (!paths.add(path.toUpperCase())) {
      throw FormatException('重复的 Packages 文件路径：$path');
    }
    entries.add(
      _Entry(
        path,
        kind,
        _u32(rsg, metadata + 4),
        _u32(rsg, metadata + 8),
        metadata,
      ),
    );
    at += 12 + (kind == 1 ? 20 : 0);
  }
  if (at != length) throw const FormatException('Packages 文件索引长度不一致');
  return entries;
}

/// Finds a complete frame from its structural lengths, including its checksum.
int _zstdFrameEnd(Uint8List bytes) {
  _range(bytes, 0, 5, 'Zstandard 帧头');
  if (_u32(bytes, 0) != 0xfd2fb528) {
    throw const FormatException('Packages 0x102 数据不是 Zstandard 帧');
  }
  final descriptor = bytes[4];
  if (descriptor & 0x18 != 0) {
    throw const FormatException('无效的 Zstandard 帧描述符');
  }
  final single = descriptor & 0x20 != 0;
  final contentFlag = descriptor >>> 6;
  final dictLength = const [0, 1, 2, 4][descriptor & 3];
  final contentLength = contentFlag == 0
      ? (single ? 1 : 0)
      : const [0, 2, 4, 8][contentFlag];
  var at = 5 + (single ? 0 : 1) + dictLength + contentLength;
  _range(bytes, 0, at, 'Zstandard 帧头');
  while (true) {
    _range(bytes, at, 3, 'Zstandard 块头');
    final block = bytes[at] | (bytes[at + 1] << 8) | (bytes[at + 2] << 16);
    final kind = (block >>> 1) & 3;
    if (kind == 3) throw const FormatException('无效的 Zstandard 块类型');
    at += 3;
    final size = kind == 1 ? 1 : block >>> 3;
    _range(bytes, at, size, 'Zstandard 块');
    at += size;
    if (block & 1 != 0) break;
  }
  if (descriptor & 4 != 0) at += 4;
  _range(bytes, 0, at, 'Zstandard 帧校验和');
  return at;
}

void _requireZero(Uint8List bytes, int start, int end, String what) {
  for (var i = start; i < end; i++) {
    if (bytes[i] != 0) throw FormatException('$what 不是全零');
  }
}

int _align(int n) => ((n + 4095) ~/ 4096) * 4096;
int _u32(Uint8List bytes, int at) =>
    ByteData.sublistView(bytes, at, at + 4).getUint32(0, Endian.little);
void _put(Uint8List bytes, int at, int value) {
  _checkUint32(value);
  ByteData.sublistView(bytes, at, at + 4).setUint32(0, value, Endian.little);
}

void _checkUint32(int value) {
  if (value < 0 || value > 0xffffffff) {
    throw const FormatException('RSB 资源大小超出 32 位格式范围');
  }
}

void _range(Uint8List bytes, int start, int length, String what) {
  if (start < 0 || length < 0 || start + length > bytes.length) {
    throw FormatException('$what 越界或文件已截断');
  }
}

String _name(Uint8List bytes, int at) {
  var end = at;
  while (end < at + 128 && bytes[end] != 0) {
    end++;
  }
  if (end == at + 128) throw const FormatException('RSB 名称缺少结束标记');
  return String.fromCharCodes(Uint8List.sublistView(bytes, at, end));
}
