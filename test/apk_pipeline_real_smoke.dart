// Integration harness: source APK, encrypted EGYPT1.rton, output directory.
// Uses the production VM/Web build pipeline. No signing key is written to disk.
import 'dart:convert';
import 'dart:io';
import 'dart:typed_data';

import 'package:c_editor/screens/apk_export/apk_build.dart';
import 'package:c_editor/screens/apk_export/apk_io.dart';
import 'package:c_editor/screens/apk_export/apk_signing.dart';

class _DiskApk implements ApkFile {
  final RandomAccessFile file;
  int largestRead = 0;
  _DiskApk(this.file);
  @override
  Future<void> close() => file.close();
  @override
  Future<void> flush() async {
    await file.flush();
  }

  @override
  Future<int> length() => file.length();
  @override
  Future<Uint8List> read(int offset, int count) async {
    if (count > largestRead) largestRead = count;
    await file.setPosition(offset);
    return file.read(count);
  }

  @override
  Future<void> write(int offset, Uint8List bytes) async {
    await file.setPosition(offset);
    await file.writeFrom(bytes);
  }

  @override
  Future<void> truncate(int length) async {
    await file.truncate(length);
  }
}

Future<void> main(List<String> args) async {
  if (args.length != 3) {
    throw ArgumentError('source APK, EGYPT1.rton, output directory required');
  }
  final directory = Directory(args[2]);
  await directory.create(recursive: true);
  final outputPath = '${directory.path}/C-Editor_4.3.0_pipeline_test.apk';
  final payloadRoot =
      '${Directory.current.path}/lib/bundled_plugins/level_test_cplugin/assets/payload';
  final payload = ApkHookPayload(
    dex: await File('$payloadRoot/hook.dex').readAsBytes(),
    arm32: await File(
      '$payloadRoot/armeabi-v7a/libSignatureHook.so',
    ).readAsBytes(),
    arm64: await File(
      '$payloadRoot/arm64-v8a/libSignatureHook.so',
    ).readAsBytes(),
    originalCertificate: await File(
      '$payloadRoot/original_certificate.der',
    ).readAsBytes(),
  );
  final source = _DiskApk(await File(args[0]).open());
  final output = _DiskApk(await File(outputPath).open(mode: FileMode.write));
  final clock = Stopwatch()..start();
  final identity = ApkSigningIdentity.generate();
  var phase = '';
  var lastPercent = -5;
  try {
    final report = await buildLevelTestApk(
      source,
      output,
      levels: {'egypt1.rton': await File(args[1]).readAsBytes()},
      payload: payload,
      identity: identity,
      onProgress: (progress, message) {
        final percent = (progress * 100).floor();
        if (phase != message || percent >= lastPercent + 5) {
          stdout.writeln('$percent% $message (${clock.elapsed.inSeconds}s)');
          phase = message;
          lastPercent = percent;
        }
      },
    );
    final details = <String, Object>{
      ...report.toJson(),
      'output': outputPath,
      'source': args[0],
      'elapsedMs': clock.elapsedMilliseconds,
      'sourceLargestRead': source.largestRead,
      'outputLargestRead': output.largestRead,
      'maxResidentBytes': ProcessInfo.maxRss,
      'privateKeyPersisted': false,
    };
    await File(
      '${directory.path}/pipeline_report.json',
    ).writeAsString('${const JsonEncoder.withIndent('  ').convert(details)}\n');
    stdout.writeln(jsonEncode(details));
  } finally {
    await source.close();
    await output.close();
  }
}
