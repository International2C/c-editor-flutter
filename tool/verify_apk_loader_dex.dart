// Opt-in real-file regression. Inputs are small DEX files supplied separately;
// no whole APK is read or any game code executed. Never overwrites an input.
import 'dart:convert';
import 'dart:io';
import 'dart:typed_data';

import 'package:crypto/crypto.dart' as crypto;
import 'package:c_editor/screens/apk_export/apk_dex_apklib.dart';

void main(List<String> arguments) {
  if (arguments.length != 3) {
    throw ArgumentError(
      'Usage: verify_apk_loader_dex.dart input430.dex input432.dex new-output-directory',
    );
  }
  final directory = Directory(arguments[2]);
  if (directory.existsSync()) {
    throw ArgumentError('Output directory must not exist');
  }
  directory.createSync(recursive: true);
  final rows = <Map<String, Object?>>[];
  for (var i = 0; i < 2; i++) {
    final source = File(arguments[i]).readAsBytesSync();
    final before = crypto.sha256.convert(source).toString();
    final info = inspectApkLibraryLoaderDex(source);
    _require(
      info.isSupported && !info.alreadyPatched && info.targetMethodCount == 1,
      'Original profile',
    );
    _require(info.version == ['4.3.0', '4.3.2'][i], 'Version');
    final output = patchApkLibraryLoaderDex(source);
    _require(!identical(source, output), 'Independent output');
    _require(
      crypto.sha256.convert(source).toString() == before,
      'Source unchanged',
    );
    final inspectedOutput = inspectApkLibraryLoaderDex(output);
    _require(
      inspectedOutput.isSupported && inspectedOutput.alreadyPatched,
      'Valid patched DEX',
    );
    final twice = patchApkLibraryLoaderDex(output);
    _require(
      !identical(twice, output) &&
          crypto.sha256.convert(twice).toString() ==
              crypto.sha256.convert(output).toString(),
      'Repeat is exact independent copy',
    );
    final instruction = [0x125af4, 1187204][i];
    final changed = <int>[];
    for (var p = 0; p < source.length; p++) {
      if (source[p] == output[p]) {
        continue;
      }
      changed.add(p);
      _require(
        (p >= 8 && p < 32) || (p >= instruction && p < instruction + 4),
        'Only header digests and method prefix changed',
      );
    }
    _require(
      changed.where((p) => p >= instruction && p < instruction + 4).length == 4,
      'Four method bytes changed',
    );
    final unknown = Uint8List.fromList(output);
    // Corruption must be rejected before any target can be changed.
    unknown[unknown.length - 1] ^= 1;
    var rejected = false;
    try {
      patchApkLibraryLoaderDex(unknown);
    } catch (_) {
      rejected = true;
    }
    _require(rejected, 'Corruption rejected');
    final path = '${directory.path}/patched_${info.version}.dex';
    File(path).createSync(exclusive: true);
    File(path).writeAsBytesSync(output, mode: FileMode.writeOnly, flush: true);
    rows.add({
      'version': info.version,
      'sourceSha256': before,
      'outputSha256': inspectedOutput.sha256,
      'bytes': output.length,
      'output': path,
      'instructionOffset': '0x${instruction.toRadixString(16)}',
      'changedByteCount': changed.length,
      'changedOffsets': changed.map((p) => '0x${p.toRadixString(16)}').toList(),
      'sourceUnchanged': true,
      'validDexDigests': true,
      'repeatIndependentCopy': true,
      'changesConfinedToMethodPrefixAndDexDigests': true,
      'corruptionRejected': true,
    });
  }
  final report = const JsonEncoder.withIndent(
    '  ',
  ).convert({'passed': true, 'profiles': rows});
  File('${directory.path}/dart_validation.json').writeAsStringSync('$report\n');
  stdout.writeln(report);
}

void _require(bool condition, String message) {
  if (!condition) {
    throw StateError(message);
  }
}
