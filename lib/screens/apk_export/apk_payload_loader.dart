import 'package:flutter/services.dart';

import 'apk_build.dart';

const apkPayloadAssetRoot =
    'lib/bundled_plugins/level_test_cplugin/assets/payload';

Future<ApkHookPayload> loadApkHookPayload() async {
  // Cached/test bundles can return SynchronousFuture, whose synchronous then
  // callbacks are incompatible with Future.wait's remaining counter.
  final dex = await rootBundle.load('$apkPayloadAssetRoot/hook.dex');
  final arm32 = await rootBundle.load(
    '$apkPayloadAssetRoot/armeabi-v7a/libSignatureHook.so',
  );
  final arm64 = await rootBundle.load(
    '$apkPayloadAssetRoot/arm64-v8a/libSignatureHook.so',
  );
  final certificate = await rootBundle.load(
    '$apkPayloadAssetRoot/original_certificate.der',
  );
  Uint8List view(ByteData value) =>
      value.buffer.asUint8List(value.offsetInBytes, value.lengthInBytes);
  return ApkHookPayload(
    dex: view(dex),
    arm32: view(arm32),
    arm64: view(arm64),
    originalCertificate: view(certificate),
  );
}
