import 'dart:typed_data';

import 'package:c_editor/screens/apk_export/apk_io.dart';
import 'package:c_editor/screens/apk_export/apk_planned_io.dart';
import 'package:c_editor/screens/apk_export/apk_signing.dart';
import 'package:c_editor/screens/apk_export/apk_zip.dart';
import 'package:flutter_test/flutter_test.dart';

import '../apk_core_smoke.dart' show FixtureEntry, MemoryApk, zip;

class _TrackingReader implements ApkReader {
  _TrackingReader(this.bytes);
  final Uint8List bytes;
  int readBytes = 0;
  int maxRead = 0;
  bool closed = false;
  @override
  Future<int> length() async => bytes.length;
  @override
  Future<Uint8List> read(int offset, int count) async {
    readBytes += count;
    if (count > maxRead) maxRead = count;
    return Uint8List.sublistView(bytes, offset, offset + count);
  }

  @override
  Future<void> close() async => closed = true;
}

class _LargeReader implements ApkReader {
  int calls = 0;
  int maxRead = 0;
  @override
  Future<int> length() async => 3 * 1024 * 1024 * 1024 + 17;
  @override
  Future<Uint8List> read(int offset, int count) async {
    calls++;
    if (count > maxRead) maxRead = count;
    return Uint8List.fromList(List.generate(count, (i) => (offset + i) % 251));
  }

  @override
  Future<void> close() async {}
}

void main() {
  test(
    'plan preserves file writes, sparse zeroes, overlap and truncation',
    () async {
      final source = _TrackingReader(Uint8List.fromList([10, 11, 12, 13]));
      final plan = ApkPlannedFile();
      final initial = Uint8List.fromList([1, 2, 3, 4]);
      await plan.write(0, initial);
      initial[0] = 99;
      await plan.copyFrom(source, sourceOffset: 0, targetOffset: 6, count: 4);
      expect(source.readBytes, 0);
      expect(await plan.read(0, 20), [1, 2, 3, 4, 0, 0, 10, 11, 12, 13]);
      await plan.write(2, Uint8List.fromList([20, 21, 22, 23, 24]));
      expect(await plan.read(0, 20), [1, 2, 20, 21, 22, 23, 24, 11, 12, 13]);
      await plan.truncate(8);
      await plan.truncate(12);
      await plan.write(11, Uint8List.fromList([9]));
      expect(await plan.read(0, 100), [
        1,
        2,
        20,
        21,
        22,
        23,
        24,
        11,
        0,
        0,
        0,
        9,
      ]);
      expect(await plan.read(12, 10), isEmpty);
      expect(await plan.read(0, 0), isEmpty);
      await plan.truncate(0);
      expect(plan.inMemoryBytes, 0);
      expect(plan.referencedBytes, 0);
      await plan.close();
      await plan.close();
      expect(source.closed, isFalse);
      await expectLater(plan.length(), throwsStateError);
    },
  );

  test(
    'multi-gigabyte spans are lazy with precise large offsets and bounded reads',
    () async {
      final source = _LargeReader();
      final plan = ApkPlannedFile();
      final size = await source.length();
      await plan.copyFrom(
        source,
        sourceOffset: 0,
        targetOffset: 0,
        count: size,
      );
      expect(source.calls, 0);
      expect(plan.inMemoryBytes, 0);
      expect(plan.referencedBytes, size);
      const offset = 2 * 1024 * 1024 * 1024 - 5;
      const count = 1024 * 1024 + 31;
      final sample = await plan.read(offset, count);
      expect(sample.length, count);
      expect(sample.first, offset % 251);
      expect(sample.last, (offset + count - 1) % 251);
      expect(source.calls, 2);
      expect(source.maxRead, lessThanOrEqualTo(1024 * 1024));
      await plan.close();
    },
  );

  test('invalid ranges and source-reference cycles are rejected', () async {
    final plan = ApkPlannedFile();
    final source = MemoryApk(Uint8List.fromList([1, 2, 3]));
    await expectLater(plan.write(-1, Uint8List(1)), throwsFormatException);
    await expectLater(plan.read(0, -1), throwsFormatException);
    await expectLater(plan.truncate(-1), throwsFormatException);
    await expectLater(
      plan.copyFrom(source, sourceOffset: 2, targetOffset: 0, count: 2),
      throwsFormatException,
    );
    await plan.truncate(3);
    await expectLater(
      plan.copyFrom(plan, sourceOffset: 0, targetOffset: 0, count: 3),
      throwsArgumentError,
    );
    final other = ApkPlannedFile();
    await other.copyFrom(plan, sourceOffset: 0, targetOffset: 0, count: 3);
    await expectLater(
      plan.copyFrom(other, sourceOffset: 0, targetOffset: 0, count: 3),
      throwsArgumentError,
    );
    await other.close();
    await plan.close();
  });

  test(
    'streaming honors backpressure, cancellation and mutation guards',
    () async {
      final plan = ApkPlannedFile();
      final source = _LargeReader();
      await plan.copyFrom(
        source,
        sourceOffset: 17,
        targetOffset: 0,
        count: 2 * 1024 * 1024 + 3,
      );
      var cancelled = false;
      var calls = 0;
      await expectLater(
        plan.streamTo((offset, bytes) async {
          calls++;
          expect(offset, 0);
          expect(bytes.length, 1024 * 1024);
          await expectLater(plan.truncate(0), throwsStateError);
          await expectLater(plan.close(), throwsStateError);
          cancelled = true;
        }, isCancelled: () => cancelled),
        throwsA(isA<ApkBuildCancelled>()),
      );
      expect(calls, 1);
      // A cancelled stream releases its guard and can be retried from zero.
      final sizes = <int>[];
      var expectedOffset = 0;
      await plan.streamTo((offset, bytes) async {
        expect(offset, expectedOffset);
        expect(bytes.first, (17 + offset) % 251);
        sizes.add(bytes.length);
        expectedOffset += bytes.length;
        await Future<void>.value();
      });
      expect(sizes, [1024 * 1024, 1024 * 1024, 3]);
      await plan.close();
    },
  );

  test(
    'planned ZIP and APK v2 signing match the existing output byte for byte',
    () async {
      final originalPayload = Uint8List.fromList(
        List.generate(2 * 1024 * 1024 + 19, (i) => i % 251),
      );
      final original = zip([
        FixtureEntry('assets/unchanged.bin', originalPayload, descriptor: true),
        FixtureEntry(
          'assets/replace.bin',
          Uint8List.fromList([1, 2, 3]),
          compressed: true,
        ),
        FixtureEntry(
          'lib/arm64-v8a/libExample.so',
          Uint8List.fromList([7, 8, 9]),
        ),
      ]);
      final source = _TrackingReader(original);
      final archive = await ApkZipArchive.open(source);
      final replacements = {
        'assets/replace.bin': Uint8List.fromList([40, 41, 42, 43]),
        'classes2.dex': Uint8List.fromList([20, 21, 22]),
      };
      final plan = ApkPlannedFile();
      await archive.rewrite(plan, replacements);
      // ZIP metadata reads are small. Referenced original payload bytes have
      // not been read into the plan or stored in a second whole-file buffer.
      expect(source.readBytes, lessThan(128 * 1024));
      expect(plan.inMemoryBytes, lessThan(32 * 1024));
      expect(plan.referencedBytes, greaterThan(originalPayload.length));
      final memory = MemoryApk();
      await archive.rewrite(memory, replacements);
      expect(await plan.read(0, await plan.length()), memory.bytes);
      final identity = ApkSigningIdentity.generate();
      await signApkV2(plan, identity);
      await signApkV2(memory, identity);
      expect(await plan.length(), memory.bytes.length);
      final emitted = BytesBuilder(copy: false);
      var nextOffset = 0;
      var progress = 0.0;
      await plan.streamTo(
        (offset, bytes) async {
          expect(offset, nextOffset);
          expect(bytes.length, lessThanOrEqualTo(1024 * 1024));
          nextOffset += bytes.length;
          emitted.add(bytes);
        },
        onProgress: (value, phase) {
          expect(value, greaterThanOrEqualTo(progress));
          progress = value;
          expect(phase, 'writingApk');
        },
      );
      expect(progress, 1);
      expect(emitted.takeBytes(), memory.bytes);
      final finalArchive = await ApkZipArchive.open(plan);
      expect(
        await finalArchive.readEntry('assets/replace.bin'),
        replacements['assets/replace.bin'],
      );
      expect(
        await finalArchive.readEntry('assets/unchanged.bin'),
        originalPayload,
      );
      expect(
        (await readApkZipLayout(plan)).signingBlockOffset,
        lessThan((await readApkZipLayout(plan)).centralDirectoryOffset),
      );
      expect(source.closed, isFalse);
      await plan.close();
    },
    timeout: const Timeout(Duration(minutes: 2)),
  );
}
