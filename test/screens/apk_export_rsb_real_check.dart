// Optional real-archive regression, independent of the Flutter test runner:
// dart test/screens/apk_export_rsb_real_check.dart original replacement output
// Inputs are only the extracted dynamic member and an already encrypted RTON.
import 'dart:convert';
import 'dart:io';
import 'dart:typed_data';

import 'package:c_editor/screens/apk_export/apk_rsb.dart';

void main(List<String> args) {
  if (args.length != 3) {
    throw ArgumentError('Expected original dynamic, replacement RTON, output');
  }
  final original = File(args[0]).readAsBytesSync();
  final replacement = File(args[1]).readAsBytesSync();
  final watch = Stopwatch()..start();
  final info = inspectApkDynamic(original);
  final output = patchApkDynamic(
    original,
    {'egypt1.rton': replacement},
    onProgress: (progress, message) => stdout.writeln(
      '${(progress * 100).round()}% $message (${watch.elapsedMilliseconds} ms)',
    ),
  );
  final after = inspectApkDynamic(output);
  if (jsonEncode(info.levelNames) != jsonEncode(after.levelNames)) {
    throw StateError('Existing level names changed');
  }
  var unchangedGroups = 0;
  final count = _u(original, 40);
  final table = _u(original, 44);
  final stride = _u(original, 48);
  for (var i = 0; i < count; i++) {
    final descriptor = table + i * stride;
    final name = String.fromCharCodes(
      original
          .sublist(descriptor, descriptor + 128)
          .takeWhile((byte) => byte != 0),
    );
    if (name == 'Packages') continue;
    final beforeAt = _u(original, descriptor + 128);
    final afterAt = _u(output, descriptor + 128);
    final length = _u(original, descriptor + 132);
    if (length != _u(output, descriptor + 132)) {
      throw StateError('$name length changed');
    }
    for (var j = 0; j < length; j++) {
      if (original[beforeAt + j] != output[afterAt + j]) {
        throw StateError('$name payload changed at byte $j');
      }
    }
    unchangedGroups++;
  }
  File(args[2]).writeAsBytesSync(output);
  stdout.writeln(
    jsonEncode({
      'version': info.version,
      'compression_flags': info.compressionFlags,
      'resource_count': info.resourceCount,
      'level_count': info.levelNames.length,
      'unchanged_other_rsgs': unchangedGroups,
      'original_size': original.length,
      'output_size': output.length,
      'elapsed_ms': watch.elapsedMilliseconds,
    }),
  );
}

int _u(Uint8List bytes, int at) =>
    ByteData.sublistView(bytes).getUint32(at, Endian.little);
