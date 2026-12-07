@TestOn('vm')
library;

import 'dart:convert';
import 'dart:io';

import 'package:c_editor/screens/apk_export/apk_manifest.dart';
import 'package:flutter_test/flutter_test.dart';

import '../apk_core_smoke.dart' as zip_signing;
import '../apk_reinjection_smoke.dart' as reinjection;
import '../apk_signing_parameters_smoke.dart' as rsa_parameters;

void main() {
  const timeout = Timeout(Duration(minutes: 3));

  test(
    'streaming ZIP boundaries, APK v2 signing and identity restore',
    () async {
      // Two arguments would opt into writing an APK fixture. Empty args keep
      // this regression entirely in memory, including its ephemeral private key.
      await zip_signing.main(const []);
    },
    timeout: timeout,
  );

  test('Web Crypto RSA parameters and lambda-compatible backups', () async {
    await rsa_parameters.main();
  }, timeout: timeout);

  test(
    'repeated injection retains unrelated DEX classes and rejects conflicts',
    () async {
      // The standalone harness only reads this AXML and checked-in public payload
      // assets. It builds APKs and signing identities in memory. No external game
      // APK, analysis directory, network connection or private-key file is used.
      final bytes = base64Decode(_manifestFixture);
      final manifest = ApkManifest.parse(bytes);
      expect(manifest.applicationName, hookedTestApplication);
      expect(manifest.minSdk, 24);
      expect(manifest.extractNativeLibs, isTrue);

      final directory = await Directory.systemTemp.createTemp(
        'apk_reinjection_',
      );
      final file = File('${directory.path}/AndroidManifest.xml');
      try {
        await file.writeAsBytes(bytes);
        await reinjection.main([file.path]);
      } finally {
        if (await file.exists()) await file.delete();
        await directory.delete();
      }
    },
    timeout: timeout,
  );
}

// A 768-byte synthetic AXML with one HookApplication, API 24, and an explicit
// true extractNativeLibs at string index 12, as required by the CLI regression.
// It contains only manifest metadata and is not an installable APK.
const _manifestFixture =
    'AwAIAAADAAABABwAFAIAAA0AAAAAAAAAAAAAAFAAAAAAAAAAAAAAABQAAAAmAAAAWgAAAHQAAACCAAAA'
    'nAAAALAAAADOAAAA6AAAAPQAAABGAQAAngEAAAgAbQBhAG4AaQBmAGUAcwB0AAAABwBwAGEAYwBrAGEA'
    'ZwBlAAAAGABjAG8AbQAuAHAAbwBwAGMAYQBwAC4AcAB2AHoAMgBjAHQAaABkAC4AdABlAHMAdAAAAAsA'
    'dgBlAHIAcwBpAG8AbgBOAGEAbQBlAAAABQA0AC4AMwAuADAAAAALAHYAZQByAHMAaQBvAG4AQwBvAGQA'
    'ZQAAAAgAdQBzAGUAcwAtAHMAZABrAAAADQBtAGkAbgBTAGQAawBWAGUAcgBzAGkAbwBuAAAACwBhAHAA'
    'cABsAGkAYwBhAHQAaQBvAG4AAAAEAG4AYQBtAGUAAAAnAGMAbwBtAC4AdABhAGwAawB3AGUAYgAuAHMA'
    'ZQBjAHUAcgBpAHQAeQBwAGEAeQAuAEgAbwBvAGsAQQBwAHAAbABpAGMAYQB0AGkAbwBuAAAAKgBoAHQA'
    'dABwADoALwAvAHMAYwBoAGUAbQBhAHMALgBhAG4AZAByAG8AaQBkAC4AYwBvAG0ALwBhAHAAawAvAHIA'
    'ZQBzAC8AYQBuAGQAcgBvAGkAZAAAABEAZQB4AHQAcgBhAGMAdABOAGEAdABpAHYAZQBMAGkAYgBzAAAA'
    'AgEQAGAAAAABAAAA//////////8AAAAAFAAUAAMAAAAAAAAA/////wEAAAACAAAACAAAAwIAAAALAAAA'
    'AwAAAAQAAAAIAAADBAAAAAsAAAAFAAAA/////wgAABB2BwAAAgEQADgAAAABAAAA//////////8GAAAA'
    'FAAUAAEAAAAAAAAACwAAAAcAAAD/////CAAAEBgAAAACARAATAAAAAEAAAD//////////wgAAAAUABQA'
    'AgAAAAAAAAALAAAACQAAAAoAAAAIAAADCgAAAAsAAAAMAAAA/////wgAABL/////';
