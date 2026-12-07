import 'dart:typed_data';

/// Bounded, random-access reads. Implementations never load a whole APK.
abstract interface class ApkReader {
  Future<int> length();
  Future<Uint8List> read(int offset, int count);
  Future<void> close();
}

/// A temporary output that can be read back for APK v2 signing.
abstract interface class ApkFile implements ApkReader {
  Future<void> write(int offset, Uint8List bytes);
  Future<void> truncate(int length);
  Future<void> flush();
}

typedef ApkProgress = void Function(double progress, String phase);
typedef ApkCancellationCheck = bool Function();

class ApkBuildCancelled implements Exception {
  const ApkBuildCancelled();
}

void checkApkCancellation(ApkCancellationCheck? isCancelled) {
  if (isCancelled?.call() ?? false) throw const ApkBuildCancelled();
}

Future<Uint8List> readApkExact(ApkReader source, int offset, int count) async {
  if (offset < 0 || count < 0) throw const FormatException('Invalid APK range');
  final data = await source.read(offset, count);
  if (data.length != count) throw const FormatException('Truncated APK');
  return data;
}
