import 'dart:typed_data';

import 'package:crypto/crypto.dart' as crypto;

import '../export/export_engine_base.dart';

/// Result for one DEX entry. References to a method in another DEX do not count
/// as definitions. An APK must contain exactly one [hasTarget] entry.
class ApkLibraryLoaderDexInspection {
  const ApkLibraryLoaderDexInspection({
    required this.sha256,
    required this.targetMethodCount,
    required this.isSupported,
    required this.alreadyPatched,
    this.profileName,
    this.version,
  });

  final String sha256;
  final int targetMethodCount;
  final bool isSupported;
  final bool alreadyPatched;
  final String? profileName;
  final String? version;
  bool get hasTarget => targetMethodCount != 0;
}

/// Checks classic DEX headers, digests, table bounds and method definitions.
/// This is not a general Dalvik verifier. Patch eligibility additionally requires
/// a complete original/already-patched DEX SHA256 and exact method/code metadata.
ApkLibraryLoaderDexInspection inspectApkLibraryLoaderDex(Uint8List source) =>
    _inspect(source).inspection;

/// Forces the verified loader selector to return true, which selects the APK's
/// `System.loadLibrary("Src")` branch in these exact original builds. The source
/// is never changed; even an already-patched input returns an independent copy.
Uint8List patchApkLibraryLoaderDex(Uint8List source) {
  final inspected = _inspect(source);
  final profile = inspected.profile;
  if (!inspected.inspection.isSupported || profile == null) {
    throw ApkExportException(
      'unsupportedApk',
      'Unsupported APK library-loader DEX (${inspected.inspection.sha256}; '
          '${inspected.inspection.targetMethodCount} target definitions)',
    );
  }
  final output = Uint8List.fromList(source);
  if (!inspected.inspection.alreadyPatched) {
    output.setRange(
      profile.codeOffset + 16,
      profile.codeOffset + 20,
      _replacement,
    );
    output.setRange(
      12,
      32,
      crypto.sha1.convert(Uint8List.sublistView(output, 32)).bytes,
    );
    ByteData.sublistView(
      output,
    ).setUint32(8, _adler32(output, 12), Endian.little);
    if (crypto.sha256.convert(output).toString() != profile.patchedSha256) {
      throw const ApkExportException(
        'invalidApk',
        'Unexpected patched DEX digest',
      );
    }
  }
  return output;
}

const _targetClass = 'Lcom/popcap/pvz2cthddev/SexyAppFrameworkActivity;';
const _targetName = 'NeedLoadCacheLib';
const _replacement = <int>[0x12, 0x10, 0x0f, 0x00]; // const/4 v0,1; return v0

class _Profile {
  const _Profile(
    this.version,
    this.sourceSha256,
    this.patchedSha256,
    this.length,
    this.methodIndex,
    this.codeOffset,
    this.debugOffset,
    this.originalPrefix,
  );
  final String version, sourceSha256, patchedSha256;
  final int length, methodIndex, codeOffset, debugOffset;
  final List<int> originalPrefix;
  String get name => '$version-apk-library-loader';
}

const _profiles = <_Profile>[
  _Profile(
    '4.3.0',
    'c18cefb9815c3a3052c9954aded96f3eb5130cad497e69df8560ef189e4cf987',
    'f44038d7d5377762be653d86ef8ac42265f40c94b2f4f264286c60329102a511',
    1619916,
    2561,
    0x125ae4,
    1061102,
    [0x22, 0x00, 0x4f, 0x06],
  ),
  _Profile(
    '4.3.2',
    'c28b0da939034ca1bf44eeeaa3b495736e271e9cb4aed354b52af7b88b733905',
    'bebe619fbaa6b75638578abe7fd10d0acc26b2cfef180fb30a47dec8fc435cd2',
    1597196,
    2651,
    1187188,
    1037877,
    [0x22, 0x00, 0x4d, 0x06],
  ),
];

class _Inspected {
  _Inspected(this.inspection, this.profile);
  final ApkLibraryLoaderDexInspection inspection;
  final _Profile? profile;
}

_Inspected _inspect(Uint8List source) {
  try {
    final dex = _Dex(source);
    final targets = dex.targets();
    final hash = crypto.sha256.convert(source).toString();
    _Profile? profile;
    var patched = false;
    for (final candidate in _profiles) {
      if (hash == candidate.sourceSha256 || hash == candidate.patchedSha256) {
        profile = candidate;
        patched = hash == candidate.patchedSha256;
        break;
      }
    }
    final supported =
        profile != null &&
        targets.length == 1 &&
        _matches(dex, targets.single, profile, patched);
    return _Inspected(
      ApkLibraryLoaderDexInspection(
        sha256: hash,
        targetMethodCount: targets.length,
        isSupported: supported,
        alreadyPatched: supported && patched,
        profileName: supported ? profile.name : null,
        version: supported ? profile.version : null,
      ),
      supported ? profile : null,
    );
  } on FormatException catch (error) {
    throw ApkExportException('invalidApk', 'Invalid DEX: ${error.message}');
  }
}

bool _matches(_Dex dex, _Method method, _Profile profile, bool patched) {
  final code = method.codeOffset;
  if (dex.bytes.length != profile.length ||
      method.index != profile.methodIndex ||
      method.flags != 2 ||
      code != profile.codeOffset ||
      dex.u16(code) != 8 ||
      dex.u16(code + 2) != 1 ||
      dex.u16(code + 4) != 3 ||
      dex.u16(code + 6) != 0 ||
      dex.u32(code + 8) != profile.debugOffset ||
      dex.u32(code + 12) != 70) {
    return false;
  }
  final prefix = patched ? _replacement : profile.originalPrefix;
  return List.generate(
    4,
    (i) => dex.bytes[code + 16 + i],
  ).indexed.every((entry) => entry.$2 == prefix[entry.$1]);
}

class _Method {
  _Method(this.index, this.flags, this.codeOffset);
  final int index, flags, codeOffset;
}

class _Dex {
  _Dex(this.bytes) : view = ByteData.sublistView(bytes) {
    if (bytes.length < 112 ||
        bytes[0] != 0x64 ||
        bytes[1] != 0x65 ||
        bytes[2] != 0x78 ||
        bytes[3] != 0x0a ||
        bytes[7] != 0) {
      throw const FormatException('Missing classic DEX header');
    }
    final version = String.fromCharCodes(bytes.sublist(4, 7));
    if (!{'035', '037', '038', '039', '040'}.contains(version)) {
      throw ApkExportException(
        'unsupportedApk',
        'Unsupported DEX version $version',
      );
    }
    if (u32(32) != bytes.length || u32(36) != 112 || u32(40) != 0x12345678) {
      throw const FormatException('DEX size, header or byte order');
    }
    if (u32(8) != _adler32(bytes, 12)) {
      throw const FormatException('DEX Adler32 mismatch');
    }
    final signature = crypto.sha1
        .convert(Uint8List.sublistView(bytes, 32))
        .bytes;
    if (!List.generate(
      20,
      (i) => i,
    ).every((i) => bytes[12 + i] == signature[i])) {
      throw const FormatException('DEX SHA1 mismatch');
    }
    dataOffset = u32(108);
    if (dataOffset < 112 ||
        dataOffset % 4 != 0 ||
        u32(104) != bytes.length - dataOffset) {
      throw const FormatException('DEX data section bounds');
    }
    final linkSize = u32(44), linkOffset = u32(48);
    if (linkSize == 0 ? linkOffset != 0 : !_inBounds(linkOffset, linkSize)) {
      throw const FormatException('DEX link section bounds');
    }
    final spans = <(int, int)>[];
    for (final entry in const [
      (56, 4),
      (64, 4),
      (72, 12),
      (80, 8),
      (88, 8),
      (96, 32),
    ]) {
      final count = u32(entry.$1), offset = u32(entry.$1 + 4);
      if (count == 0) {
        if (offset != 0) {
          throw const FormatException('Nonempty zero-size table');
        }
      } else {
        if (offset < 112 ||
            offset % 4 != 0 ||
            count > (dataOffset - offset) ~/ entry.$2 ||
            offset > dataOffset) {
          throw const FormatException('DEX id table bounds');
        }
        spans.add((offset, offset + count * entry.$2));
      }
    }
    spans.sort((a, b) => a.$1.compareTo(b.$1));
    for (var i = 1; i < spans.length; i++) {
      if (spans[i].$1 < spans[i - 1].$2) {
        throw const FormatException('Overlapping DEX id tables');
      }
    }
    _map();
  }

  final Uint8List bytes;
  final ByteData view;
  late final int dataOffset;
  final _strings = <int, String>{};
  int get stringCount => u32(56);
  int get typeCount => u32(64);
  int get protoCount => u32(72);
  int get methodCount => u32(88);
  bool _inBounds(int offset, int count) =>
      offset >= 0 &&
      count >= 0 &&
      offset <= bytes.length &&
      count <= bytes.length - offset;
  void _range(int offset, int count) {
    if (!_inBounds(offset, count)) {
      throw const FormatException('Truncated DEX item');
    }
  }

  void _data(int offset, [int count = 1]) {
    if (offset < dataOffset) {
      throw const FormatException('Invalid DEX data offset');
    }
    _range(offset, count);
  }

  int u16(int offset) {
    _range(offset, 2);
    return view.getUint16(offset, Endian.little);
  }

  int u32(int offset) {
    _range(offset, 4);
    return view.getUint32(offset, Endian.little);
  }

  void _map() {
    final at = u32(52);
    _data(at, 4);
    final count = u32(at);
    if (at % 4 != 0 || count > (bytes.length - at - 4) ~/ 12) {
      throw const FormatException('Invalid DEX map');
    }
    final entries = <int, (int, int)>{};
    var previousOffset = -1;
    for (var i = 0; i < count; i++) {
      final p = at + 4 + i * 12;
      final type = u16(p), size = u32(p + 4), offset = u32(p + 8);
      if (u16(p + 2) != 0 ||
          size == 0 ||
          offset >= bytes.length ||
          offset < previousOffset ||
          entries.containsKey(type)) {
        throw const FormatException('Invalid DEX map entry');
      }
      entries[type] = (size, offset);
      previousOffset = offset;
    }
    if (entries[0] != (1, 0) || entries[0x1000] != (1, at)) {
      throw const FormatException('DEX map/header mismatch');
    }
    for (var i = 1; i <= 6; i++) {
      final size = u32(48 + i * 8), offset = u32(52 + i * 8);
      if (size == 0 ? entries.containsKey(i) : entries[i] != (size, offset)) {
        throw const FormatException('DEX map/id-table mismatch');
      }
    }
  }

  (int, int) _uleb(int offset) {
    var value = 0;
    for (var i = 0; i < 5; i++) {
      _range(offset, 1);
      final b = bytes[offset++];
      if (i == 4 && b > 15) {
        throw const FormatException('DEX ULEB128 overflow');
      }
      value += (b & 127) * (1 << (i * 7));
      if (b & 128 == 0) {
        return (value, offset);
      }
    }
    throw const FormatException('Unterminated DEX ULEB128');
  }

  String _string(int index) {
    if (index >= stringCount) {
      throw const FormatException('Invalid string index');
    }
    return _strings.putIfAbsent(index, () {
      var p = u32(u32(60) + index * 4);
      _data(p);
      final header = _uleb(p);
      p = header.$2;
      final units = <int>[];
      while (true) {
        _range(p, 1);
        final a = bytes[p++];
        if (a == 0) {
          break;
        }
        if (a < 128) {
          units.add(a);
        } else if (a & 0xe0 == 0xc0) {
          _range(p, 1);
          final b = bytes[p++];
          final unit = (a & 31) * 64 + (b & 63);
          if (b & 0xc0 != 0x80 || (unit < 128 && unit != 0)) {
            throw const FormatException('Invalid modified UTF8');
          }
          units.add(unit);
        } else if (a & 0xf0 == 0xe0) {
          _range(p, 2);
          final b = bytes[p++], c = bytes[p++];
          final unit = (a & 15) * 4096 + (b & 63) * 64 + (c & 63);
          if (b & 0xc0 != 0x80 || c & 0xc0 != 0x80 || unit < 2048) {
            throw const FormatException('Invalid modified UTF8');
          }
          units.add(unit);
        } else {
          throw const FormatException('Invalid modified UTF8');
        }
        if (units.length > header.$1) {
          throw const FormatException('DEX string length');
        }
      }
      if (units.length != header.$1) {
        throw const FormatException('DEX string length');
      }
      return String.fromCharCodes(units);
    });
  }

  String _type(int index) {
    if (index >= typeCount) {
      throw const FormatException('Invalid type index');
    }
    return _string(u32(u32(68) + index * 4));
  }

  bool _targetMethod(int index, int definingClass) {
    if (index >= methodCount) {
      throw const FormatException('Invalid method index');
    }
    final p = u32(92) + index * 8;
    final owner = u16(p), proto = u16(p + 2), name = u32(p + 4);
    if (owner != definingClass || proto >= protoCount) {
      throw const FormatException('DEX method owner/prototype mismatch');
    }
    final ownerName = _type(owner), methodName = _string(name);
    final protoAt = u32(76) + proto * 12;
    final shorty = _string(u32(protoAt)), returnType = _type(u32(protoAt + 4));
    final parameters = u32(protoAt + 8);
    var parameterCount = 0;
    if (parameters != 0) {
      _data(parameters, 4);
      parameterCount = u32(parameters);
      if (parameters % 4 != 0 ||
          parameterCount > (bytes.length - parameters - 4) ~/ 2) {
        throw const FormatException('DEX parameter list bounds');
      }
      for (var i = 0; i < parameterCount; i++) {
        _type(u16(parameters + 4 + i * 2));
      }
    }
    return ownerName == _targetClass &&
        methodName == _targetName &&
        shorty == 'Z' &&
        returnType == 'Z' &&
        parameterCount == 0;
  }

  List<_Method> targets() {
    final result = <_Method>[];
    final classes = <int>{};
    for (var i = 0; i < u32(96); i++) {
      final p = u32(100) + i * 32, owner = u32(p);
      _type(owner);
      if (!classes.add(owner)) {
        throw const FormatException('Duplicate DEX class');
      }
      var at = u32(p + 24);
      if (at == 0) {
        continue;
      }
      _data(at);
      final counts = <int>[];
      for (var j = 0; j < 4; j++) {
        final v = _uleb(at);
        counts.add(v.$1);
        at = v.$2;
      }
      for (final count in counts.take(2)) {
        if (count > u32(80)) {
          throw const FormatException('DEX class field count');
        }
        var index = 0;
        for (var j = 0; j < count; j++) {
          final delta = _uleb(at);
          at = delta.$2;
          index += delta.$1;
          final flags = _uleb(at);
          at = flags.$2;
          if (index >= u32(80) ||
              (j != 0 && delta.$1 == 0) ||
              u16(u32(84) + index * 8) != owner) {
            throw const FormatException('DEX class field index');
          }
        }
      }
      final defined = <int>{};
      for (final count in counts.skip(2)) {
        if (count > methodCount) {
          throw const FormatException('DEX class method count');
        }
        var index = 0;
        for (var j = 0; j < count; j++) {
          final delta = _uleb(at);
          at = delta.$2;
          index += delta.$1;
          final flags = _uleb(at);
          at = flags.$2;
          final code = _uleb(at);
          at = code.$2;
          if (!defined.add(index) || (j != 0 && delta.$1 == 0)) {
            throw const FormatException('Duplicate DEX method definition');
          }
          final target = _targetMethod(index, owner);
          if (code.$1 != 0) {
            _data(code.$1, 16);
            if (code.$1 % 4 != 0 ||
                u16(code.$1) < u16(code.$1 + 2) ||
                u32(code.$1 + 12) > (bytes.length - code.$1 - 16) ~/ 2) {
              throw const FormatException('DEX code item bounds');
            }
          }
          if (target) {
            result.add(_Method(index, flags.$1, code.$1));
          }
        }
      }
    }
    return result;
  }
}

int _adler32(Uint8List bytes, int start) {
  var a = 1, b = 0, offset = start;
  while (offset < bytes.length) {
    final end = offset + 5552 < bytes.length ? offset + 5552 : bytes.length;
    while (offset < end) {
      a += bytes[offset++];
      b += a;
    }
    a %= 65521;
    b %= 65521;
  }
  return b * 65536 + a;
}
