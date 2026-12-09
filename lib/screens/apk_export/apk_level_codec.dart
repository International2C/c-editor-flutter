import 'dart:convert';
import 'dart:typed_data';

import '../../utils/3rdParty/pyvz2/pyvz2_rton_codec.dart';
import '../../utils/hujson_codec.dart';
import '../../utils/pvz2c_crypto.dart';

/// The APK test must retain source fields that the editor model does not know,
/// including numeric object ids and root metadata. Only the container changes.
/// Runs in compute on native; all inputs are small individual level files.
Uint8List encodeApkTestLevel(
  (String, Uint8List) request, {
  RijndaelC? rijndael,
}) {
  final (name, bytes) = request;
  final lower = name.toLowerCase();
  const codec = Pyvz2RtonCodec();
  Map<String, dynamic> level;
  if (lower.endsWith('.rton')) {
    final encrypted = bytes.length >= 2 && bytes[0] == 0x10 && bytes[1] == 0;
    level = codec.decodeMap(bytes, decrypt: encrypted, rijndael: rijndael);
  } else if (lower.endsWith('.json') || lower.endsWith('.hujson')) {
    final raw = lower.endsWith('.hujson') ? HuJsonCodec.decode(bytes) : bytes;
    final value = jsonDecode(utf8.decode(raw));
    if (value is! Map<String, dynamic>) {
      throw const FormatException('Level root must be an object');
    }
    level = value;
  } else {
    throw const FormatException('Unsupported test level format');
  }
  if (level['objects'] is! List || (level['objects'] as List).isEmpty) {
    throw const FormatException('Level has no objects');
  }
  return codec.encodeMap(level, encrypt: true, rijndael: rijndael);
}
