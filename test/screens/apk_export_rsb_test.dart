import 'dart:typed_data';

import 'package:archive/archive.dart';
import 'package:c_editor/screens/apk_export/apk_rsb.dart';
import 'package:flutter_test/flutter_test.dart';

void main() {
  test('inspects shared-prefix trie without decompressing Packages', () {
    final fixture = _fixture();
    final info = inspectApkDynamic(fixture.rsb);
    expect(info.version, 4);
    expect(info.compressionFlags, 0x102);
    expect(info.groupCount, 3);
    expect(info.resourceCount, 3);
    expect(info.levelNames, ['EGYPT1.RTON', 'EGYPT2.RTON']);
  });

  for (final version in [3, 4]) {
    for (final flags in [0, 2, 0x102]) {
      test(
        'v$version flags $flags replaces slots and preserves other payloads',
        () {
          final fixture = _fixture(version: version, flags: flags);
          final original = Uint8List.fromList(fixture.rsb);
          final first = Uint8List.fromList(List.generate(5001, (i) => i % 251));
          final second = Uint8List.fromList([0x10, 0, 7]);
          final progress = <double>[];
          final patched = patchApkDynamic(fixture.rsb, {
            'egypt1.rton': first,
            r'packages\levels\egypt2.rton': second,
          }, onProgress: (p, _) => progress.add(p));
          expect(fixture.rsb, orderedEquals(original));
          expect(progress.first, 0);
          expect(progress.last, 1);
          expect(inspectApkDynamic(patched).levelNames, [
            'EGYPT1.RTON',
            'EGYPT2.RTON',
          ]);
          final groupAt = _u(patched, fixture.packagesDescriptor + 128);
          final newSize = _u(patched, fixture.packagesDescriptor + 132);
          final rsg = Uint8List.sublistView(
            patched,
            groupAt,
            groupAt + newSize,
          );
          final data = _decode(rsg, flags);
          final firstMeta = fixture.metadata[0];
          final secondMeta = fixture.metadata[1];
          final keepMeta = fixture.metadata[2];
          expect(_u(rsg, 16), flags);
          expect(_u(rsg, firstMeta + 4), 0);
          expect(_u(rsg, firstMeta + 8), first.length);
          expect(_u(rsg, secondMeta + 4), 8192);
          expect(_u(rsg, secondMeta + 8), second.length);
          expect(_u(rsg, keepMeta + 4), 12288);
          expect(data.sublist(0, first.length), orderedEquals(first));
          expect(
            data.sublist(8192, 8192 + second.length),
            orderedEquals(second),
          );
          expect(
            data.sublist(12288),
            orderedEquals(fixture.plain.sublist(8192)),
          );
          expect(_u(patched, fixture.packagesDescriptor + 160), data.length);
          expect(_u(patched, fixture.pool + 128), 4096 + data.length);
          expect(_u(rsg, 40), rsg.length);
          expect(newSize % 4096, 0);
          // Every byte of the two other RSGs is retained, even after relocation.
          for (final descriptor in [128, 128 + 2 * 204]) {
            final oldAt = _u(original, descriptor + 128);
            final newAt = _u(patched, descriptor + 128);
            expect(
              patched.sublist(newAt, newAt + 4096),
              orderedEquals(original.sublist(oldAt, oldAt + 4096)),
            );
          }
          // The compiled trie itself was not regenerated.
          final expectedHeader = Uint8List.fromList(
            fixture.rsg.sublist(0, 4096),
          );
          final actualHeader = Uint8List.fromList(rsg.sublist(0, 4096));
          for (final offset in [
            28,
            32,
            40,
            firstMeta + 8,
            secondMeta + 4,
            secondMeta + 8,
            keepMeta + 4,
          ]) {
            expectedHeader.fillRange(offset, offset + 4, 0);
            actualHeader.fillRange(offset, offset + 4, 0);
          }
          expect(actualHeader, orderedEquals(expectedHeader));
        },
      );
    }
  }

  test(
    'keeps unchanged resource data and all padding around one changed slot',
    () {
      final fixture = _fixture();
      final replacement = Uint8List.fromList([0x10, 0, 88]);
      final patched = patchApkDynamic(fixture.rsb, {
        'egypt2.rton': replacement,
      });
      final at = _u(patched, fixture.packagesDescriptor + 128);
      final length = _u(patched, fixture.packagesDescriptor + 132);
      final rsg = Uint8List.sublistView(patched, at, at + length);
      final data = _decode(rsg, 0x102);
      expect(
        data.sublist(0, 4096),
        orderedEquals(fixture.plain.sublist(0, 4096)),
      );
      expect(data.sublist(8192), orderedEquals(fixture.plain.sublist(8192)));
    },
  );

  test('rejects absent, duplicate and empty slots before decompressing', () {
    final fixture = _fixture();
    expect(
      () => patchApkDynamic(fixture.rsb, {'missing.rton': Uint8List(2)}),
      throwsFormatException,
    );
    expect(
      () => patchApkDynamic(fixture.rsb, {
        'egypt1.rton': Uint8List(2),
        'EGYPT1.RTON': Uint8List(2),
      }),
      throwsFormatException,
    );
    expect(
      () => patchApkDynamic(fixture.rsb, {'egypt1.rton': Uint8List(0)}),
      throwsFormatException,
    );
    expect(identical(patchApkDynamic(fixture.rsb, {}), fixture.rsb), isTrue);
    expect(
      identical(
        patchApkDynamic(fixture.rsb, {
          'egypt1.rton': Uint8List.fromList([0x10, 0, 1]),
        }),
        fixture.rsb,
      ),
      isTrue,
    );
  });

  test('rejects corrupt frame checksum and nonzero aligned padding', () {
    final fixture = _fixture();
    final at = _u(fixture.rsb, fixture.packagesDescriptor + 128) + 4096;
    final corrupt = Uint8List.fromList(fixture.rsb);
    corrupt[at + fixture.frameLength - 1] ^= 1;
    expect(
      () => patchApkDynamic(corrupt, {'egypt1.rton': Uint8List(2)}),
      throwsA(isA<Exception>()),
    );
    final padding = Uint8List.fromList(fixture.rsb);
    padding[at + fixture.frameLength] = 1;
    expect(
      () => patchApkDynamic(padding, {'egypt1.rton': Uint8List(2)}),
      throwsFormatException,
    );
  });

  test('rejects truncated, wrapped and overlapping bundles', () {
    expect(() => inspectApkDynamic(Uint8List(4)), throwsFormatException);
    final fixture = _fixture();
    final wrapped = Uint8List.fromList(fixture.rsb)..[0] = 0;
    expect(() => inspectApkDynamic(wrapped), throwsFormatException);
    final overlap = Uint8List.fromList(fixture.rsb);
    _put(overlap, 128 + 2 * 204 + 128, 4096);
    expect(() => inspectApkDynamic(overlap), throwsFormatException);
  });
}

class _Fixture {
  final Uint8List rsb;
  final Uint8List rsg;
  final Uint8List plain;
  final List<int> metadata;
  final int frameLength;
  final int packagesDescriptor = 128 + 204;
  final int pool = 1024 + 152;
  _Fixture(this.rsb, this.rsg, this.plain, this.metadata, this.frameLength);
}

_Fixture _fixture({int version = 4, int flags = 0x102}) {
  final plain = Uint8List(12288);
  // Nonzero original padding makes accidental rebuilding visible.
  plain.fillRange(0, plain.length, 0x5a);
  plain.setRange(0, 3, [0x10, 0, 1]);
  plain.setRange(4096, 4100, [0x10, 0, 2, 3]);
  plain.setRange(8192, 8197, [1, 2, 3, 4, 5]);
  final compressed = flags == 0x102
      ? ZstdEncoder().encodeBytes(plain, checksum: true)
      : flags == 2
      ? ZLibEncoder().encodeBytes(plain)
      : plain;
  final rsg = Uint8List(4096 + _align(compressed.length));
  _put(rsg, 0, 0x72736770);
  _put(rsg, 4, version);
  _put(rsg, 16, flags);
  _put(rsg, 20, 4096);
  _put(rsg, 24, 4096);
  _put(rsg, 28, _align(compressed.length));
  _put(rsg, 32, plain.length);
  _put(rsg, 40, rsg.length);
  _put(rsg, 76, 92);
  var at = 92;
  final metadata = <int>[];
  final firstName = r'PACKAGES\LEVELS\EGYPT1.RTON';
  for (final char in firstName.codeUnits) {
    _put(rsg, at, char);
    at += 4;
  }
  at += 4;
  metadata.add(at);
  _put(rsg, at + 4, 0);
  _put(rsg, at + 8, 3);
  at += 12;
  // The first suffix branches to EGYPT2 at the common EGYPT prefix.
  final jumpWord = 92 + firstName.indexOf('1') * 4;
  _put(rsg, jumpWord, '1'.codeUnitAt(0) | (((at - 92) ~/ 4) << 8));
  for (final char in '2.RTON'.codeUnits) {
    _put(rsg, at, char);
    at += 4;
  }
  at += 4;
  metadata.add(at);
  _put(rsg, at + 4, 4096);
  _put(rsg, at + 8, 4);
  at += 12;
  for (final char in r'PACKAGES\KEEP.JSON'.codeUnits) {
    _put(rsg, at, char);
    at += 4;
  }
  at += 4;
  metadata.add(at);
  _put(rsg, at + 4, 8192);
  _put(rsg, at + 8, 5);
  at += 12;
  _put(rsg, 72, at - 92);
  rsg.setRange(4096, 4096 + compressed.length, compressed);

  final rsb = Uint8List(4096 + 4096 + rsg.length + 4096);
  _put(rsb, 0, 0x72736231);
  _put(rsb, 4, version);
  _put(rsb, 40, 3);
  _put(rsb, 44, 128);
  _put(rsb, 48, 204);
  _put(rsb, 72, 3);
  _put(rsb, 76, 1024);
  _put(rsb, 80, 152);
  final names = ['Before', 'Packages', 'After'];
  final offsets = [4096, 8192, 8192 + rsg.length];
  final lengths = [4096, rsg.length, 4096];
  for (var i = 0; i < 3; i++) {
    final descriptor = 128 + i * 204;
    rsb.setRange(descriptor, descriptor + names[i].length, names[i].codeUnits);
    _put(rsb, descriptor + 128, offsets[i]);
    _put(rsb, descriptor + 132, lengths[i]);
    _put(rsb, descriptor + 136, i);
    final pool = 1024 + i * 152;
    final name = '${names[i]}_AutoPool'.codeUnits;
    rsb.setRange(pool, pool + name.length, name);
    _put(rsb, pool + 128, i == 1 ? 4096 + plain.length : 0);
  }
  rsb.fillRange(4096, 8192, 0x77);
  rsb.setRange(8192, 8192 + rsg.length, rsg);
  rsb.fillRange(8192 + rsg.length, rsb.length, 0x33);
  return _Fixture(rsb, rsg, plain, metadata, compressed.length);
}

Uint8List _decode(Uint8List rsg, int flags) {
  final packed = Uint8List.sublistView(rsg, 4096);
  if (flags == 0x102) {
    // The lazy decoder reads exactly the declared output before RSG padding.
    return ZstdDecoder()
        .decodeLazy(InputMemoryStream(packed), verify: true)
        .readBytes(_u(rsg, 32))
        .toUint8List();
  }
  if (flags == 2) return ZLibDecoder().decodeBytes(packed, verify: true);
  return Uint8List.fromList(packed);
}

int _align(int n) => ((n + 4095) ~/ 4096) * 4096;
int _u(Uint8List b, int at) =>
    ByteData.sublistView(b).getUint32(at, Endian.little);
void _put(Uint8List b, int at, int n) =>
    ByteData.sublistView(b).setUint32(at, n, Endian.little);
