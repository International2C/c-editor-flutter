import 'package:c_editor/screens/apk_export/apk_storage.dart';
import 'package:c_editor/screens/apk_export/apk_storage_parse.dart';
import 'package:flutter_test/flutter_test.dart';

void main() {
  test('df reads user-available KiB, preserving counters above 4 GiB', () {
    final space = parseApkDfSpace(
      'Filesystem 1024-blocks Used Available Capacity Mounted on\n/dev/fuse 99999999 12345 8589934592 20% /storage/emulated\n',
    );
    expect(space, isNotNull);
    expect(space!.location, '/storage/emulated');
    expect(space.availableBytes, 8589934592 * 1024);
    expect(space.availableBytes, greaterThan(0xffffffff));
  });

  test(
    'df recognizes genuine zero but leaves malformed/failed probes unknown',
    () {
      expect(
        parseApkDfSpace(
          '/dev/disk1 100 100 0 100% /Volumes/Data',
        )!.availableBytes,
        0,
      );
      for (final output in [
        '',
        'df: permission denied',
        'Filesystem 1K-blocks Used Available Use% Mounted on',
        '/dev/x 100 101 -1 101% /',
        '/dev/x 100 1 nope 1% /',
        '/dev/x 100 1 999999999999999999999999 1% /',
      ]) {
        expect(parseApkDfSpace(output), isNull);
      }
    },
  );

  test('df handles wrapped devices, Unicode and escaped mount names', () {
    final wrapped = parseApkDfSpace(
      'Filesystem 1024-blocks Used Available Capacity Mounted on\n/dev/mapper/a-very-long-name\n 10000 100 9900 1% /Volumes/关卡 Disk\n',
    );
    expect(wrapped!.availableBytes, 9900 * 1024);
    expect(wrapped.location, '/Volumes/关卡 Disk');
    expect(
      parseApkDfSpace(r'/dev/x 100 1 99 1% /Volumes/Photo\040Disk')!.location,
      '/Volumes/Photo Disk',
    );
  });

  test(
    'mountinfo selects real longest containing mount, not a path prefix',
    () {
      const mounts =
          '10 1 0:1 / / rw - rootfs rootfs rw\n'
          '11 1 0:2 / /storage rw - tmpfs tmpfs rw\n'
          '12 11 0:3 / /storage/emulated rw - fuse /dev/fuse rw\n'
          '13 11 0:4 / /storage/emulated2 rw - fuse /dev/fuse rw\n'
          '14 1 0:5 / /Volumes/Photo\\040Disk rw - apfs /dev/disk1 rw\n';
      expect(
        parseApkMountLocation(mounts, '/storage/emulated/0/关卡/output.apk'),
        '/storage/emulated',
      );
      expect(
        parseApkMountLocation(mounts, '/storage/emulated22/output.apk'),
        '/storage',
      );
      expect(
        parseApkMountLocation(mounts, '/Volumes/Photo Disk/levels'),
        '/Volumes/Photo Disk',
      );
      expect(parseApkMountLocation(mounts, '/elsewhere'), '/');
      expect(parseApkMountLocation('bad mount table', '/data'), isNull);
      expect(parseApkMountLocation(mounts, 'relative/path'), isNull);
    },
  );

  test('output estimate counts one output plus levels and headroom', () {
    expect(estimateApkOutputBytes(0, 0), apkStorageHeadroomBytes);
    expect(
      estimateApkOutputBytes(2014621709, 16 * 1024 * 1024),
      2014621709 + 80 * 1024 * 1024,
    );
    expect(
      estimateApkOutputBytes(5 * 1024 * 1024 * 1024, 1),
      5 * 1024 * 1024 * 1024 + 1 + apkStorageHeadroomBytes,
    );
    expect(() => estimateApkOutputBytes(-1, 0), throwsArgumentError);
    expect(() => estimateApkOutputBytes(0, -1), throwsArgumentError);
    const enough = ApkStorageRequirement(
      location: 'D:\\',
      requiredBytes: 100,
      availableBytes: 100,
    );
    const short = ApkStorageRequirement(
      location: 'D:\\',
      requiredBytes: 100,
      availableBytes: 99,
    );
    const unknown = ApkStorageRequirement(
      location: 'D:\\',
      requiredBytes: 100,
      availableBytes: null,
    );
    expect(enough.hasEnoughSpace, isTrue);
    expect(short.hasEnoughSpace, isFalse);
    expect(unknown.hasEnoughSpace, isTrue);
  });

  test(
    'no-space classification preserves unknown and access denied as other errors',
    () {
      for (final code in [28, 69, 122]) {
        expect(isApkNoSpaceError(code), isTrue);
      }
      for (final code in [null, 0, 5, 13, 32, 39, 112, 1295, 1816]) {
        expect(isApkNoSpaceError(code), isFalse);
      }
      for (final code in [39, 112, 1295]) {
        expect(isApkNoSpaceError(code, isWindows: true), isTrue);
      }
      for (final code in [null, 0, 5, 13, 28, 32, 69, 122, 1816]) {
        expect(isApkNoSpaceError(code, isWindows: true), isFalse);
      }
    },
  );
}
