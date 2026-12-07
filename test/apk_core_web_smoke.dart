// Browser/worker compile check, without importing dart:io or Flutter.
// dart compile js test/apk_core_web_smoke.dart -o <temporary-output>.js -O2
import 'dart:typed_data';

import 'package:c_editor/screens/apk_export/apk_io.dart';
import 'package:c_editor/screens/apk_export/apk_signing.dart';
import 'package:c_editor/screens/apk_export/apk_zip.dart';

class _WebMemoryApk implements ApkFile {
  Uint8List bytes;
  _WebMemoryApk(this.bytes);
  @override
  Future<int> length() async => bytes.length;
  @override
  Future<Uint8List> read(int offset, int count) async =>
      Uint8List.sublistView(bytes, offset, offset + count);
  @override
  Future<void> close() async {}
  @override
  Future<void> flush() async {}
  @override
  Future<void> truncate(int length) async {
    final result = Uint8List(length);
    result.setRange(0, bytes.length < length ? bytes.length : length, bytes);
    bytes = result;
  }

  @override
  Future<void> write(int offset, Uint8List data) async {
    if (offset + data.length > bytes.length) {
      await truncate(offset + data.length);
    }
    bytes.setRange(offset, offset + data.length, data);
  }
}

Future<void> main() async {
  final empty = Uint8List(22)..setRange(0, 4, [0x50, 0x4b, 0x05, 0x06]);
  final source = _WebMemoryApk(empty);
  final apk = _WebMemoryApk(Uint8List(0));
  await (await ApkZipArchive.open(source)).rewrite(apk, {
    'web.txt': Uint8List.fromList([1, 2, 3]),
  });
  final identity = ApkSigningIdentity.generate();
  await signApkV2(apk, identity);
  final result = await (await ApkZipArchive.open(apk)).readEntry('web.txt');
  if (result.length != 3) throw StateError('Web APK round trip failed');
  // ignore: avoid_print
  print('Web ZIP/signing core passed: ${identity.certificateSha256}');
}
