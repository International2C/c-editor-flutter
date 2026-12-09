import 'package:path/path.dart' as p;

import 'apk_storage.dart' show ApkStorageSpace;

String _unescapeMountPath(String value) => value.replaceAllMapped(
  RegExp(r'\\([0-7]{3})'),
  (match) => String.fromCharCode(int.parse(match[1]!, radix: 8)),
);

/// Parse POSIX `df -Pk <path>` output, using Available (not Free/total/used).
/// A failed/unrecognized probe is unknown; it is never reported as zero space.
ApkStorageSpace? parseApkDfSpace(String output) {
  final row = RegExp(r'^(.+?)\s+(\d+)\s+(\d+)\s+(\d+)\s+\d+%\s+(.+)$');
  String? pending;
  for (final raw in output.split('\n')) {
    final line = raw.trim();
    if (line.isEmpty || line.startsWith('Filesystem')) continue;
    final match =
        row.firstMatch(line) ??
        (pending == null ? null : row.firstMatch('$pending $line'));
    if (match == null) {
      pending = line;
      continue;
    }
    final available = BigInt.tryParse(match[4]!);
    final location = _unescapeMountPath(match[5]!);
    if (available == null ||
        !location.startsWith('/') ||
        location.contains('\x00')) {
      return null;
    }
    final bytes = available * BigInt.from(1024);
    if (bytes > BigInt.parse('7fffffffffffffff', radix: 16)) return null;
    return ApkStorageSpace(
      location: p.posix.normalize(location),
      availableBytes: bytes.toInt(),
    );
  }
  return null;
}

/// Select the longest actual mount point containing [path]. Linux/Android
/// mountinfo escapes spaces, tabs, newlines and backslashes as octal sequences.
/// Null leaves callers free to label a successful StatFs probe by its real path.
String? parseApkMountLocation(String mountInfo, String path) {
  final target = p.posix.normalize(path);
  if (!target.startsWith('/')) return null;
  String? result;
  for (final line in mountInfo.split('\n')) {
    if (!line.contains(' - ')) continue;
    final fields = line.split(' - ').first.split(' ');
    if (fields.length < 6) continue;
    final mount = p.posix.normalize(_unescapeMountPath(fields[4]));
    if (!mount.startsWith('/') || mount.contains('\x00')) continue;
    if ((target == mount || mount == '/' || target.startsWith('$mount/')) &&
        (result == null || mount.length > result.length)) {
      result = mount;
    }
  }
  return result;
}
