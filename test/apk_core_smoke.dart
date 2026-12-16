// Standalone pure-Dart checks: dart run test/apk_core_smoke.dart [AXML OUTPUT].
// Optional arguments emit a synthetic, multi-chunk APK for SDK apksigner verify.
import 'dart:convert';
import 'dart:io';
import 'dart:math';
import 'dart:typed_data';

import 'package:archive/archive.dart';
import 'package:crypto/crypto.dart';

import 'package:c_editor/screens/apk_export/apk_io.dart';
import 'package:c_editor/screens/apk_export/apk_signing.dart';
import 'package:c_editor/screens/apk_export/apk_zip.dart';

class MemoryApk implements ApkFile {
  Uint8List bytes;
  int maxRead = 0;
  MemoryApk([Uint8List? initial]) : bytes = initial ?? Uint8List(0);
  @override
  Future<void> close() async {}
  @override
  Future<void> flush() async {}
  @override
  Future<int> length() async => bytes.length;
  @override
  Future<Uint8List> read(int offset, int count) async {
    maxRead = max(maxRead, count);
    return Uint8List.fromList(
      bytes.sublist(offset, min(offset + count, bytes.length)),
    );
  }

  @override
  Future<void> truncate(int length) async {
    final resized = Uint8List(length);
    resized.setRange(0, min(length, bytes.length), bytes);
    bytes = resized;
  }

  @override
  Future<void> write(int offset, Uint8List data) async {
    if (offset + data.length > bytes.length) {
      await truncate(offset + data.length);
    }
    bytes.setRange(offset, offset + data.length, data);
  }
}

int u16(Uint8List bytes, int p) =>
    ByteData.sublistView(bytes).getUint16(p, Endian.little);
int u32(Uint8List bytes, int p) =>
    ByteData.sublistView(bytes).getUint32(p, Endian.little);
void put16(Uint8List bytes, int p, int value) =>
    ByteData.sublistView(bytes).setUint16(p, value, Endian.little);
void put32(Uint8List bytes, int p, int value) =>
    ByteData.sublistView(bytes).setUint32(p, value, Endian.little);
Uint8List concat(List<List<int>> parts) {
  final builder = BytesBuilder(copy: false);
  for (final part in parts) {
    builder.add(part);
  }
  return builder.takeBytes();
}

class FixtureEntry {
  final String name;
  final Uint8List data;
  final bool compressed;
  final bool descriptor;
  final bool signedDescriptor;
  FixtureEntry(
    this.name,
    this.data, {
    this.compressed = false,
    this.descriptor = false,
    this.signedDescriptor = true,
  });
}

Uint8List zip(List<FixtureEntry> entries) {
  final records = <Uint8List>[];
  final directory = <Uint8List>[];
  var offset = 0;
  for (final entry in entries) {
    final name = utf8.encode(entry.name);
    final payload = entry.compressed
        ? Deflate(entry.data).getBytes()
        : entry.data;
    final crc = getCrc32(entry.data);
    final flags = 0x800 | (entry.descriptor ? 8 : 0);
    final local = Uint8List(30 + name.length);
    put32(local, 0, 0x04034b50);
    put16(local, 4, 20);
    put16(local, 6, flags);
    put16(local, 8, entry.compressed ? 8 : 0);
    if (!entry.descriptor) {
      put32(local, 14, crc);
      put32(local, 18, payload.length);
      put32(local, 22, entry.data.length);
    }
    put16(local, 26, name.length);
    local.setRange(30, local.length, name);
    final central = Uint8List(46 + name.length);
    put32(central, 0, 0x02014b50);
    put16(central, 4, 20);
    put16(central, 6, 20);
    put16(central, 8, flags);
    put16(central, 10, entry.compressed ? 8 : 0);
    put32(central, 16, crc);
    put32(central, 20, payload.length);
    put32(central, 24, entry.data.length);
    put16(central, 28, name.length);
    put32(central, 42, offset);
    central.setRange(46, central.length, name);
    records.add(local);
    records.add(payload);
    directory.add(central);
    offset += local.length + payload.length;
    if (entry.descriptor) {
      final descriptor = Uint8List(entry.signedDescriptor ? 16 : 12);
      final p = entry.signedDescriptor ? 4 : 0;
      if (entry.signedDescriptor) put32(descriptor, 0, 0x08074b50);
      put32(descriptor, p, crc);
      put32(descriptor, p + 4, payload.length);
      put32(descriptor, p + 8, entry.data.length);
      records.add(descriptor);
      offset += descriptor.length;
    }
  }
  final cd = concat(directory);
  final eocd = Uint8List(22);
  put32(eocd, 0, 0x06054b50);
  put16(eocd, 8, entries.length);
  put16(eocd, 10, entries.length);
  put32(eocd, 12, cd.length);
  put32(eocd, 16, offset);
  return concat([...records, cd, eocd]);
}

void check(bool condition, String message) {
  if (!condition) throw StateError(message);
}

Future<void> rejects(Future<Object?> Function() action, String message) async {
  try {
    await action();
  } catch (_) {
    return;
  }
  throw StateError('Expected rejection: $message');
}

Map<String, Uint8List> rawPayloads(
  MemoryApk file,
  ApkZipLayout layout, {
  bool checkAlignment = false,
}) {
  final payloads = <String, Uint8List>{};
  var p = layout.centralDirectoryOffset;
  for (var index = 0; index < layout.entryCount; index++) {
    final length = u16(file.bytes, p + 28);
    final name = utf8.decode(file.bytes.sublist(p + 46, p + 46 + length));
    final local = u32(file.bytes, p + 42);
    final data =
        local + 30 + u16(file.bytes, local + 26) + u16(file.bytes, local + 28);
    if (checkAlignment) {
      check(u16(file.bytes, local + 6) & 8 == 0, 'Descriptor flag cleared');
      if (u16(file.bytes, local + 8) == 0) {
        final alignment = name.startsWith('lib/') && name.endsWith('.so')
            ? 16384
            : 4;
        check(data % alignment == 0, 'Stored entry aligned: $name');
      }
    }
    payloads[name] = Uint8List.sublistView(
      file.bytes,
      data,
      data + u32(file.bytes, p + 20),
    );
    p += 46 + length + u16(file.bytes, p + 30) + u16(file.bytes, p + 32);
  }
  return payloads;
}

Future<void> main(List<String> args) async {
  final payload = Uint8List.fromList(List.generate(2200000, (i) => i % 251));
  final compressed = Uint8List.fromList(
    utf8.encode(List.filled(1000, 'deflate test 演示').join()),
  );
  final source = MemoryApk(
    zip([
      FixtureEntry('unchanged.bin', payload, descriptor: true),
      FixtureEntry(
        'compressed.txt',
        compressed,
        compressed: true,
        descriptor: true,
        signedDescriptor: false,
      ),
      FixtureEntry('META-INF/OLD.RSA', Uint8List.fromList([1, 2, 3])),
      FixtureEntry('remove.dex', Uint8List.fromList([1])),
    ]),
  );
  final archive = await ApkZipArchive.open(source);
  check(archive.entries.length == 4, 'Directory read');
  check(
    sha256.convert(await archive.readEntry('compressed.txt')).toString() ==
        sha256.convert(compressed).toString(),
    'Raw deflate read and unsigned descriptor',
  );
  await rejects(
    () => archive.readEntry('unchanged.bin', maxBytes: 10),
    'Entry read bounded',
  );
  final before = rawPayloads(source, archive.layout);
  final target = MemoryApk();
  await archive.rewrite(
    target,
    {
      'added.dex': Uint8List.fromList([4, 5, 6]),
    },
    removals: {'remove.dex'},
  );
  final rewritten = await ApkZipArchive.open(target);
  check(rewritten.entries.length == 3, 'Signature and specified removal');
  final after = rawPayloads(target, rewritten.layout, checkAlignment: true);
  check(
    sha256.convert(before['unchanged.bin']!).toString() ==
        sha256.convert(after['unchanged.bin']!).toString(),
    'Stored payload preserved',
  );
  check(
    sha256.convert(before['compressed.txt']!).toString() ==
        sha256.convert(after['compressed.txt']!).toString(),
    'Compressed payload preserved',
  );
  check(source.maxRead <= 1024 * 1024, 'Source copy reads bounded to 1 MiB');
  var cancel = false;
  await rejects(
    () => archive.rewrite(
      MemoryApk(),
      {},
      onProgress: (_, _) => cancel = true,
      isCancelled: () => cancel,
    ),
    'Streaming cancellation',
  );
  await rejects(
    () => ApkZipArchive.open(
      MemoryApk(
        zip([FixtureEntry('x', Uint8List(0)), FixtureEntry('x', Uint8List(0))]),
      ),
    ),
    'Duplicate names',
  );
  final encrypted = Uint8List.fromList(source.bytes);
  put16(encrypted, archive.layout.centralDirectoryOffset + 8, 0x809);
  await rejects(
    () => ApkZipArchive.open(MemoryApk(encrypted)),
    'Encrypted entry',
  );
  final zip64 = Uint8List.fromList(source.bytes);
  put32(zip64, archive.layout.centralDirectoryOffset + 24, 0xffffffff);
  await rejects(() => ApkZipArchive.open(MemoryApk(zip64)), 'ZIP64 sentinel');
  final descriptorMismatch = Uint8List.fromList(source.bytes);
  descriptorMismatch[30 +
          utf8.encode('unchanged.bin').length +
          payload.length +
          4] ^=
      1;
  final broken = await ApkZipArchive.open(MemoryApk(descriptorMismatch));
  await rejects(() => broken.rewrite(MemoryApk(), {}), 'Mismatched descriptor');
  final falseSize = MemoryApk(
    zip([FixtureEntry('bomb', compressed, compressed: true)]),
  );
  final falseLayout = await readApkZipLayout(falseSize);
  put32(falseSize.bytes, 22, 1);
  put32(falseSize.bytes, falseLayout.centralDirectoryOffset + 24, 1);
  final falseArchive = await ApkZipArchive.open(falseSize);
  await rejects(
    () => falseArchive.readEntry('bomb'),
    'Deflate expansion bounded even with false metadata',
  );

  final identity = ApkSigningIdentity.generate();
  final restored = ApkSigningIdentity.fromJson(
    jsonDecode(jsonEncode(identity.toJson())) as Map<String, dynamic>,
  );
  check(
    restored.certificateSha256 == identity.certificateSha256,
    'Identity private JSON round trip',
  );
  final other = ApkSigningIdentity.generate();
  final wrongCert = Map<String, dynamic>.from(identity.toJson())
    ..['certificateDer'] = base64Encode(other.certificateDer);
  await rejects(
    () async => ApkSigningIdentity.fromJson(wrongCert),
    'Certificate/key mismatch',
  );
  for (final field in ['n', 'e', 'd', 'p', 'q']) {
    final corrupt = Map<String, dynamic>.from(identity.toJson())..[field] = '1';
    await rejects(
      () async => ApkSigningIdentity.fromJson(corrupt),
      'Corrupted RSA $field',
    );
  }
  final damagedCert = identity.certificateDer;
  damagedCert[damagedCert.length - 1] ^= 1;
  final corruptSignature = Map<String, dynamic>.from(identity.toJson())
    ..['certificateDer'] = base64Encode(damagedCert);
  await rejects(
    () async => ApkSigningIdentity.fromJson(corruptSignature),
    'Certificate self-signature corrupted',
  );
  final beforeCancellation = sha256.convert(target.bytes).toString();
  var stopSigning = false;
  await rejects(
    () => signApkV2(
      target,
      restored,
      isCancelled: () => stopSigning,
      onProgress: (_, _) => stopSigning = true,
    ),
    'Signing cancellation',
  );
  check(
    sha256.convert(target.bytes).toString() == beforeCancellation,
    'Cancelled hashing leaves temporary output unchanged',
  );
  await signApkV2(target, restored);
  final signed = await readApkZipLayout(target);
  check(
    signed.signingBlockOffset < signed.centralDirectoryOffset,
    'APK signing block inserted',
  );
  check(
    (await (await ApkZipArchive.open(target)).readEntry('added.dex')).length ==
        3,
    'Signed ZIP remains readable',
  );
  final firstSigned = Uint8List.fromList(target.bytes);
  await signApkV2(target, restored);
  check(
    sha256.convert(target.bytes).toString() ==
        sha256.convert(firstSigned).toString(),
    'Re-signing replaces the old block deterministically',
  );
  final stripped = MemoryApk();
  await (await ApkZipArchive.open(target)).rewrite(stripped, {});
  final strippedLayout = await readApkZipLayout(stripped);
  check(
    strippedLayout.signingBlockOffset == strippedLayout.centralDirectoryOffset,
    'Rebuilding strips old signing block',
  );
  if (args.length == 2) {
    final manifest = await File(args[0]).readAsBytes();
    final synthetic = MemoryApk(
      zip([
        FixtureEntry('AndroidManifest.xml', manifest),
        FixtureEntry(
          'classes.dex',
          Uint8List.fromList([0x64, 0x65, 0x78, 0x0a]),
        ),
        FixtureEntry('assets/multichunk.bin', payload),
        for (var i = 0; i < 6000; i++)
          FixtureEntry(
            'assets/$i/${List.filled(180, 'x').join()}',
            Uint8List(0),
          ),
      ]),
    );
    final output = MemoryApk();
    await (await ApkZipArchive.open(synthetic)).rewrite(output, {});
    check(
      (await readApkZipLayout(output)).centralDirectorySize > 1024 * 1024,
      'Fixture directory spans multiple hash chunks',
    );
    await signApkV2(output, restored);
    await File(args[1]).writeAsBytes(output.bytes, flush: true);
    stdout.writeln('Wrote apksigner verification fixture: ${args[1]}');
  }
  stdout.writeln(
    'APK ZIP and v2 signing core smoke checks passed. Certificate SHA-256: ${identity.certificateSha256}',
  );
}
