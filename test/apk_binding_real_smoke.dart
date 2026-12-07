// Opt-in, read-only source verification. Supply one or more original APK paths.
// No game fixture is embedded, and no ELF, DEX or APK output is written.
import 'dart:convert';
import 'dart:io';
import 'dart:typed_data';

import 'package:c_editor/screens/apk_export/apk_dex_apklib.dart';
import 'package:c_editor/screens/apk_export/apk_native_binding_patch.dart';
import 'package:c_editor/screens/apk_export/apk_native_io.dart';
import 'package:c_editor/screens/apk_export/apk_zip.dart';
import 'package:c_editor/screens/export/export_engine_base.dart';
import 'package:crypto/crypto.dart';

void _check(bool condition, String message) {
  if (!condition) throw StateError(message);
}

Future<void> main(List<String> args) async {
  if (args.isEmpty) throw ArgumentError('Supply original APK paths');
  final results = <Map<String, Object?>>[];
  for (final path in args) {
    final before = await File(path).stat();
    final source = await ApkNativeFile.openRead(path);
    try {
      final archive = await ApkZipArchive.open(source);
      for (final abi in ['arm64-v8a', 'armeabi-v7a']) {
        final name = 'lib/$abi/libSrc.so';
        if (!archive.contains(name)) continue;
        final bytes = await archive.readEntry(
          name,
          maxBytes: 256 * 1024 * 1024,
        );
        final originalHash = sha256.convert(bytes).toString();
        final result = patchApkNativeBindingLibrary(bytes, abi: abi);
        _check(!result.alreadyPatched, 'Expected original selected library');
        _check(
          !identical(bytes, result.bytes),
          'Patcher returns independent bytes',
        );
        _check(
          sha256.convert(bytes).toString() == originalHash,
          'Input untouched',
        );
        final differences = <int>[];
        for (var p = 0; p < bytes.length; p++) {
          if (bytes[p] != result.bytes[p]) differences.add(p);
        }
        _check(
          bytes.length == result.bytes.length && differences.length == 3,
          'Only three bytes of the one verified instruction change',
        );
        _check(
          differences.last - differences.first < 4,
          'One four-byte instruction',
        );
        final second = patchApkNativeBindingLibrary(result.bytes, abi: abi);
        _check(
          second.alreadyPatched && !identical(second.bytes, result.bytes),
          'Exact previous output is accepted without aliasing',
        );
        final patchedHash = sha256.convert(result.bytes).toString();
        _check(
          sha256.convert(second.bytes).toString() == patchedHash,
          'Idempotent',
        );
        final unknown = Uint8List.fromList(bytes)..last ^= 1;
        final unknownHash = sha256.convert(unknown).toString();
        var rejected = false;
        try {
          patchApkNativeBindingLibrary(unknown, abi: abi);
        } on ApkExportException catch (error) {
          rejected = error.code == 'unsupportedApk';
        }
        _check(
          rejected && sha256.convert(unknown).toString() == unknownHash,
          'Unknown hash is rejected without input mutation',
        );
        results.add({
          'apk': File(path).uri.pathSegments.last,
          'entry': name,
          'profile': result.profileName,
          'sourceSha256': originalHash,
          'patchedSha256': patchedHash,
          'bytes': bytes.length,
          'changedBytes': differences.length,
          'diffOffsets': differences,
          'repeatedPatchAccepted': true,
          'unknownHashRejected': true,
          'inputUnchanged': true,
        });
      }
      final dex = await archive.readEntry(
        'classes.dex',
        maxBytes: 32 * 1024 * 1024,
      );
      final info = inspectApkLibraryLoaderDex(dex);
      _check(
        info.isSupported && info.hasTarget && !info.alreadyPatched,
        'Known original loader DEX',
      );
      final inputSha = sha256.convert(dex).toString();
      final patched = patchApkLibraryLoaderDex(dex);
      final second = patchApkLibraryLoaderDex(patched);
      _check(sha256.convert(dex).toString() == inputSha, 'DEX input unchanged');
      _check(
        inspectApkLibraryLoaderDex(patched).alreadyPatched,
        'Patched DEX recognized',
      );
      _check(
        sha256.convert(patched).toString() == sha256.convert(second).toString(),
        'DEX reinjection idempotent',
      );
      results.add({
        'apk': File(path).uri.pathSegments.last,
        'entry': 'classes.dex',
        'version': info.version,
        'sourceSha256': inputSha,
        'patchedSha256': sha256.convert(patched).toString(),
        'bytes': dex.length,
        'inputUnchanged': true,
        'repeatedPatchAccepted': true,
      });
    } finally {
      await source.close();
    }
    final after = await File(path).stat();
    _check(
      before.size == after.size && before.modified == after.modified,
      'Source APK metadata unchanged',
    );
  }
  stdout.writeln(
    const JsonEncoder.withIndent('  ').convert({
      'mode':
          'Pure Dart; bounded ZIP reads; no game execution or output binaries',
      'passed': results.length,
      'results': results,
    }),
  );
}
