import 'dart:typed_data';

import 'package:crypto/crypto.dart';

import '../export/export_engine_base.dart' show ApkExportException;

/// A copy of the selected APK library, never a bundled replacement game ELF.
class ApkNativeBindingPatch {
  const ApkNativeBindingPatch({
    required this.bytes,
    required this.version,
    required this.profileName,
    required this.alreadyPatched,
  });

  final Uint8List bytes;
  final String version;
  final String profileName;
  final bool alreadyPatched;
}

class _Profile {
  const _Profile(
    this.version,
    this.abi,
    this.length,
    this.originalSha,
    this.patchedSha,
    this.buildId,
    this.offset,
  );
  final String version;
  final String abi;
  final int length;
  final String originalSha;
  final String patchedSha;
  final String buildId;
  final int offset;
}

// Type-scoped S2C_ICloud_LoginResult.bui registration sites. These are not the
// first occurrences of the short instruction pattern in an arbitrary library.
const _profiles = [
  _Profile(
    '4.3.0',
    'arm64-v8a',
    101759568,
    'a16dd0b856223b5760f0844231b89b9e9fa4289541daaeb2db9b9160fc542967',
    '0ff95a6e74f8589bfed58e848e5b351d9a16c7e5deb3114a6224bdcc898b975c',
    'd1c7a18400e7a2bef4dcfff282cfcf80ed421723',
    0x230ea64,
  ),
  _Profile(
    '4.3.0',
    'armeabi-v7a',
    65597240,
    '51bc1ea3290e123e120f4b8ea45d6aafe7a0782f2d2accb582020542279a42ad',
    '333225608eb6b7585c495d8581b5afeb41411aabc84dbd3280087bc6b61c9f74',
    'ea4d73a113a8a9fde09af915e435c7cca207c1fe',
    0xfc5b08,
  ),
  _Profile(
    '4.3.2',
    'arm64-v8a',
    104534176,
    '6c33c8f241730b8fe004122be8ab5aa239b1138b609bbd8819e4e8f12a6273ec',
    'bcc0dc8b52a0cce5daa383028817d3dcec5804b8ff80304afe5f3338d928a9ae',
    'd5c3aa46f6cf1a64819fe659b0e6b145ee46c6a4',
    0x23d34d0,
  ),
  _Profile(
    '4.3.2',
    'armeabi-v7a',
    67524296,
    '0678c80fb5cc2f7d574c9bd3467f8d5e38ec5de3b1c0067bccb7593b48bafdf9',
    '1f62365aabdc790bb6fff1e2674e46bfb5300c5ee892850f915cdaf25a791bdb',
    '41ca94c62634dfb50b1e7dd14ea7b19b4addbf01',
    0x1026db8,
  ),
];

Uint8List _hex(String text) => Uint8List.fromList([
  for (var p = 0; p < text.length; p += 2)
    int.parse(text.substring(p, p + 2), radix: 16),
]);

bool _equalAt(Uint8List bytes, int offset, Uint8List expected) {
  if (offset < 0 || offset + expected.length > bytes.length) return false;
  for (var i = 0; i < expected.length; i++) {
    if (bytes[offset + i] != expected[i]) return false;
  }
  return true;
}

int _occurrences(Uint8List bytes, Uint8List needle) {
  var count = 0;
  var at = 0;
  while (at < bytes.length) {
    at = bytes.indexOf(needle.first, at);
    if (at < 0) return count;
    if (_equalAt(bytes, at, needle) && ++count > 1) return count;
    at++;
  }
  return count;
}

class _Elf {
  _Elf(this.bytes, this.abi) : view = ByteData.sublistView(bytes) {
    if (bytes.length < 52 ||
        !_equalAt(bytes, 0, _hex('7f454c46')) ||
        bytes[5] != 1 ||
        bytes[6] != 1) {
      _invalid();
    }
    final elfClass = bytes[4];
    if (elfClass != 1 && elfClass != 2) _invalid();
    is64 = elfClass == 2;
    if (bytes.length < (is64 ? 64 : 52) || u16(16) != 3 || u32(20) != 1) {
      _invalid();
    }
    final machine = u16(18);
    if ((abi == 'arm64-v8a' && (!is64 || machine != 183)) ||
        (abi == 'armeabi-v7a' && (is64 || machine != 40)) ||
        !['arm64-v8a', 'armeabi-v7a'].contains(abi)) {
      throw ApkExportException('unsupportedApk', 'Native ABI mismatch: $abi');
    }
    final phoff = is64 ? u64(32) : u32(28);
    final entsize = u16(is64 ? 54 : 42);
    final count = u16(is64 ? 56 : 44);
    if (entsize != (is64 ? 56 : 32) || count == 0 || count > 128) _invalid();
    range(phoff, entsize * count);
    for (var i = 0; i < count; i++) {
      final p = phoff + i * entsize;
      final type = u32(p);
      final offset = is64 ? u64(p + 8) : u32(p + 4);
      final address = is64 ? u64(p + 16) : u32(p + 8);
      final size = is64 ? u64(p + 32) : u32(p + 16);
      final memory = is64 ? u64(p + 40) : u32(p + 20);
      final flags = u32(p + (is64 ? 4 : 24));
      if (type != 1 && type != 4) continue;
      range(offset, size);
      if (type == 1) {
        if (size > memory) _invalid();
        loads.add((offset, address, size, flags));
      } else {
        _notes(offset, size);
      }
    }
    if (loads.isEmpty) _invalid();
  }

  final Uint8List bytes;
  final ByteData view;
  final String abi;
  late final bool is64;
  final loads = <(int, int, int, int)>[];
  String buildId = '';

  Never _invalid() =>
      throw ApkExportException('invalidApk', 'Invalid ELF: $abi');
  void range(int offset, int size) {
    if (offset < 0 ||
        size < 0 ||
        offset > bytes.length ||
        size > bytes.length - offset) {
      _invalid();
    }
  }

  int u16(int at) {
    range(at, 2);
    return view.getUint16(at, Endian.little);
  }

  int u32(int at) {
    range(at, 4);
    return view.getUint32(at, Endian.little);
  }

  int u64(int at) {
    final lo = u32(at), hi = u32(at + 4);
    if (hi > 0x1fffff) _invalid();
    return hi * 0x100000000 + lo;
  }

  void _notes(int offset, int size) {
    final end = offset + size;
    var p = offset;
    while (p < end) {
      if (end - p < 12) _invalid();
      final namesz = u32(p), descsz = u32(p + 4), type = u32(p + 8);
      final name = p + 12;
      final desc = name + ((namesz + 3) ~/ 4) * 4;
      final next = desc + ((descsz + 3) ~/ 4) * 4;
      if (next > end || next <= p) _invalid();
      if (type == 3 && namesz == 4 && _equalAt(bytes, name, _hex('474e5500'))) {
        if (descsz == 0 || descsz > 64) _invalid();
        final value = bytes
            .sublist(desc, desc + descsz)
            .map((v) => v.toRadixString(16).padLeft(2, '0'))
            .join();
        if (buildId.isNotEmpty && buildId != value) _invalid();
        buildId = value;
      }
      p = next;
    }
  }

  bool executableTarget(int offset, int length) => loads.any(
    (load) =>
        offset >= load.$1 &&
        offset + length <= load.$1 + load.$3 &&
        load.$4 & 1 != 0 &&
        load.$2 + offset - load.$1 == offset,
  );
}

/// Applies only the known, type-scoped login response field-name instruction.
/// Unknown builds fail before any mutation. Re-injection accepts exact outputs
/// of this patcher, never an arbitrary file with a matching four-byte pattern.
ApkNativeBindingPatch patchApkNativeBindingLibrary(
  Uint8List source, {
  required String abi,
}) {
  final elf = _Elf(source, abi);
  final digest = sha256.convert(source).toString();
  _Profile? selected;
  for (final p in _profiles) {
    if (p.abi == abi &&
        p.length == source.length &&
        p.buildId == elf.buildId &&
        (p.originalSha == digest || p.patchedSha == digest)) {
      selected = p;
      break;
    }
  }
  if (selected == null) {
    throw ApkExportException(
      'unsupportedApk',
      'Unsupported libSrc.so ($abi, SHA256 $digest)',
    );
  }
  final p = selected;
  final already = digest == p.patchedSha;
  final context = _hex(
    elf.is64
        ? '4aac8e520b0180522a0da072e8830039281540f9eb230039ea1302b8e00314aa'
        : '47f26250c0f26900cdf811002868436908208df8040028460321012298472968',
  );
  final replacement = _hex(elf.is64 ? '0a008052' : '40f20000');
  if (already) context.setRange(0, replacement.length, replacement);
  if (!elf.executableTarget(p.offset, context.length) ||
      !_equalAt(source, p.offset, context) ||
      _occurrences(source, context) != 1) {
    throw ApkExportException(
      'unsupportedApk',
      'Unexpected native target: ${p.version}/$abi',
    );
  }
  final output = Uint8List.fromList(source);
  output.setRange(p.offset, p.offset + replacement.length, replacement);
  if (sha256.convert(output).toString() != p.patchedSha) {
    throw ApkExportException(
      'unsupportedApk',
      'Native patch verification failed: ${p.version}/$abi',
    );
  }
  return ApkNativeBindingPatch(
    bytes: output,
    version: p.version,
    profileName: '${p.version}/$abi',
    alreadyPatched: already,
  );
}
