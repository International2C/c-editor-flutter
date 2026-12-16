// Standalone small pipeline checks. Synthetic DEX tables exercise class
// detection only; this fixture is not an installable game APK.
import 'dart:convert';
import 'dart:io';
import 'dart:typed_data';

import 'package:c_editor/screens/apk_export/apk_build.dart';
import 'package:c_editor/screens/apk_export/apk_io.dart';
import 'package:c_editor/screens/apk_export/apk_manifest.dart';
import 'package:c_editor/screens/apk_export/apk_signing.dart';
import 'package:c_editor/screens/apk_export/apk_zip.dart';
import 'package:crypto/crypto.dart';

import 'apk_core_smoke.dart'
    show MemoryApk, FixtureEntry, zip, check, rejects, put32, u16, u32;

// This harness checks ZIP reinjection with deliberately synthetic game code.
// Production engines never pass this explicit seam; real code is verified by
// apk_binding_real_smoke.dart against externally supplied original APKs.
Future<Map<String, Uint8List>> _syntheticGameCode(
  ApkZipArchive archive,
  ApkCancellationCheck? isCancelled,
) async => <String, Uint8List>{};

Uint8List _dex(List<String> classes) {
  final strings = classes.map(ascii.encode).toList();
  final count = classes.length;
  final typeStart = 112 + count * 4;
  final classStart = typeStart + count * 4;
  final dataStart = classStart + count * 32;
  final bytes = Uint8List(
    dataStart + strings.fold<int>(0, (sum, value) => sum + value.length + 2),
  );
  bytes.setRange(0, 8, [100, 101, 120, 10, 48, 51, 53, 0]);
  put32(bytes, 32, bytes.length);
  put32(bytes, 36, 112);
  put32(bytes, 56, count);
  put32(bytes, 60, 112);
  put32(bytes, 64, count);
  put32(bytes, 68, typeStart);
  put32(bytes, 96, count);
  put32(bytes, 100, classStart);
  var offset = dataStart;
  for (var i = 0; i < count; i++) {
    put32(bytes, 112 + i * 4, offset);
    put32(bytes, typeStart + i * 4, i);
    put32(bytes, classStart + i * 32, i);
    bytes[offset++] = strings[i].length;
    bytes.setRange(offset, offset + strings[i].length, strings[i]);
    offset += strings[i].length + 1;
  }
  return bytes;
}

Uint8List _dynamic() {
  final rsb = Uint8List(12288);
  put32(rsb, 0, 0x72736231);
  put32(rsb, 4, 4);
  put32(rsb, 40, 1);
  put32(rsb, 44, 128);
  put32(rsb, 48, 204);
  put32(rsb, 72, 1);
  put32(rsb, 76, 512);
  put32(rsb, 80, 136);
  rsb.setRange(128, 136, ascii.encode('Packages'));
  put32(rsb, 256, 4096);
  put32(rsb, 260, 8192);
  final poolName = ascii.encode('Packages_AutoPool');
  rsb.setRange(512, 512 + poolName.length, poolName);
  put32(rsb, 640, 8192);
  final rsg = Uint8List.sublistView(rsb, 4096);
  put32(rsg, 0, 0x72736770);
  put32(rsg, 4, 4);
  put32(rsg, 20, 4096);
  put32(rsg, 24, 4096);
  put32(rsg, 28, 4096);
  put32(rsg, 32, 4096);
  put32(rsg, 40, 8192);
  put32(rsg, 76, 92);
  var at = 92;
  for (final unit in r'PACKAGES\LEVELS\EGYPT1.RTON'.codeUnits) {
    put32(rsg, at, unit);
    at += 4;
  }
  at += 4;
  put32(rsg, at + 8, 3);
  at += 12;
  put32(rsg, 72, at - 92);
  rsg.setRange(4096, 4099, [0x10, 0, 1]);
  return rsb;
}

Future<void> main(List<String> args) async {
  if (args.length != 1) {
    throw ArgumentError('Path of verified HookApplication AXML required');
  }
  final root =
      '${Directory.current.path}/lib/bundled_plugins/level_test_cplugin/assets/payload';
  final payload = ApkHookPayload(
    dex: await File('$root/hook.dex').readAsBytes(),
    arm32: await File('$root/armeabi-v7a/libSignatureHook.so').readAsBytes(),
    arm64: await File('$root/arm64-v8a/libSignatureHook.so').readAsBytes(),
    originalCertificate: await File(
      '$root/original_certificate.der',
    ).readAsBytes(),
  );
  final manifest = await File(args[0]).readAsBytes();
  final originalDex = _dex(['Lsample/KeepOriginal;', 'Lsample/AlsoKeep;']);
  MemoryApk input(List<FixtureEntry> dexEntries, {Uint8List? xml}) => MemoryApk(
    zip([
      FixtureEntry('AndroidManifest.xml', xml ?? manifest),
      FixtureEntry('assets/dynamic.rsb.smf', _dynamic()),
      FixtureEntry('lib/arm64-v8a/libSrc.so', Uint8List.fromList([1, 2, 3])),
      ...dexEntries,
    ]),
  );
  final identity = ApkSigningIdentity.generate();
  final source = input([FixtureEntry('classes.dex', originalDex)]);
  final strictOutput = MemoryApk();
  await rejects(
    () => buildLevelTestApk(
      source,
      strictOutput,
      levels: {
        'egypt1.rton': Uint8List.fromList([0x10, 0, 2]),
      },
      payload: payload,
      identity: identity,
    ),
    'Production default refuses synthetic native game code',
  );
  check(strictOutput.bytes.isEmpty, 'Unsupported native code writes no APK');
  final first = MemoryApk();
  await buildLevelTestApk(
    source,
    first,
    levels: {
      'egypt1.rton': Uint8List.fromList([0x10, 0, 2]),
    },
    payload: payload,
    identity: identity,
    gameCodePatcherForTesting: _syntheticGameCode,
  );
  final firstArchive = await ApkZipArchive.open(first);
  check(
    firstArchive.contains('classes2.dex') &&
        !firstArchive.contains('classes3.dex'),
    'First injection appends one DEX',
  );
  check(
    sha256.convert(await firstArchive.readEntry('classes.dex')).toString() ==
        sha256.convert(originalDex).toString(),
    'Other classes preserved on first injection',
  );
  final second = MemoryApk();
  await buildLevelTestApk(
    first,
    second,
    levels: {
      'egypt1.rton': Uint8List.fromList([0x10, 0, 3]),
    },
    payload: payload,
    identity: identity,
    gameCodePatcherForTesting: _syntheticGameCode,
  );
  final secondArchive = await ApkZipArchive.open(second);
  check(
    secondArchive.contains('classes2.dex') &&
        !secondArchive.contains('classes3.dex'),
    'Second injection replaces existing Hook DEX without adding another',
  );
  check(
    sha256.convert(await secondArchive.readEntry('classes.dex')).toString() ==
        sha256.convert(originalDex).toString(),
    'Other classes preserved on second injection',
  );
  check(
    sha256.convert(await secondArchive.readEntry('classes2.dex')).toString() ==
        sha256.convert(payload.dex).toString(),
    'Exactly the production single-class Hook remains',
  );
  final hook = 'Lcom/talkweb/securitypay/HookApplication;';
  for (final entries in [
    [
      FixtureEntry('classes.dex', originalDex),
      FixtureEntry('classes2.dex', _dex([hook, 'Lsample/DoNotDelete;'])),
    ],
    [
      FixtureEntry('classes.dex', originalDex),
      FixtureEntry('classes2.dex', payload.dex),
      FixtureEntry('classes3.dex', payload.dex),
    ],
    [
      FixtureEntry('classes.dex', originalDex),
      FixtureEntry('classes3.dex', originalDex),
    ],
    [FixtureEntry('classes2.dex', originalDex)],
    [
      FixtureEntry('classes.dex', originalDex),
      FixtureEntry('classes0.dex', originalDex),
    ],
    [
      FixtureEntry('classes.dex', originalDex),
      FixtureEntry('classes1.dex', originalDex),
    ],
    [
      FixtureEntry('classes.dex', originalDex),
      FixtureEntry('classes02.dex', originalDex),
    ],
    [
      FixtureEntry('classes.dex', originalDex),
      FixtureEntry('classes999999999999999999999999999999.dex', originalDex),
    ],
  ]) {
    final rejected = input(entries);
    final originalHash = sha256.convert(rejected.bytes).toString();
    final target = MemoryApk();
    await rejects(
      () => buildLevelTestApk(
        rejected,
        target,
        levels: {
          'egypt1.rton': Uint8List.fromList([0x10, 0, 2]),
        },
        payload: payload,
        identity: identity,
        gameCodePatcherForTesting: _syntheticGameCode,
      ),
      'Mixed, duplicate, noncanonical or gapped DEX rejected',
    );
    check(
      target.bytes.isEmpty &&
          sha256.convert(rejected.bytes).toString() == originalHash,
      'Rejected reinjection preserves source and writes no output',
    );
  }
  // The supplied, independently validated 4.3.0 AXML has extractNativeLibs
  // at string-pool index 12. Change just its boolean data for this regression.
  final falseExtraction = Uint8List.fromList(manifest);
  var patched = false;
  for (
    var chunk = 8;
    chunk < falseExtraction.length;
    chunk += u32(falseExtraction, chunk + 4)
  ) {
    if (u16(falseExtraction, chunk) != 0x102) continue;
    final start = chunk + 16 + u16(falseExtraction, chunk + 24);
    final stride = u16(falseExtraction, chunk + 26);
    for (var i = 0; i < u16(falseExtraction, chunk + 28); i++) {
      final at = start + i * stride;
      if (u32(falseExtraction, at + 4) == 12 &&
          falseExtraction[at + 15] == 0x12) {
        put32(falseExtraction, at + 16, 0);
        patched = true;
      }
    }
  }
  check(
    patched && ApkManifest.parse(falseExtraction).extractNativeLibs == false,
    'Explicit false extraction fixture',
  );
  final falseOutput = MemoryApk();
  await rejects(
    () => buildLevelTestApk(
      input([FixtureEntry('classes.dex', originalDex)], xml: falseExtraction),
      falseOutput,
      levels: {
        'egypt1.rton': Uint8List.fromList([0x10, 0, 2]),
      },
      payload: payload,
      identity: identity,
      gameCodePatcherForTesting: _syntheticGameCode,
    ),
    'Explicit extractNativeLibs=false rejected',
  );
  check(
    falseOutput.bytes.isEmpty,
    'Unsupported native extraction writes no output',
  );
  stdout.writeln(
    'Small pipeline reinjection checks passed: unrelated classes preserved; one Hook DEX replaced; mixed/duplicate/gapped/noncanonical DEX and explicit extractNativeLibs=false rejected.',
  );
}
