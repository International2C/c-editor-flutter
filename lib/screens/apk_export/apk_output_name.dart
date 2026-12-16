import 'dart:convert';

/// Keep the source name recognizable, with the test marker visible first.
String apkTestOutputName(String originalName, {int index = 0}) {
  if (index < 0) throw ArgumentError.value(index, 'index');
  var stem = originalName.replaceAll('\\', '/').split('/').last;
  if (stem.toLowerCase().endsWith('.apk')) {
    stem = stem.substring(0, stem.length - 4);
  }
  stem = stem
      .replaceAll(RegExp(r'[<>:"/\\|?*\x00-\x1f]'), '_')
      .replaceFirst(RegExp(r'[. ]+$'), '');
  if (stem.isEmpty) stem = 'game';
  final prefix = index == 0 ? 'level_test_' : 'level_test_${index}_';
  // Leave room for the native writer's .partial suffix within 255 UTF-8 bytes.
  // Preserve whole characters if an unusually long source name needs trimming.
  final budget = 255 - '.partial'.length - utf8.encode(prefix).length - 4;
  final kept = StringBuffer();
  var bytes = 0;
  for (final rune in stem.runes) {
    final text = String.fromCharCode(rune);
    final length = utf8.encode(text).length;
    if (bytes + length > budget) break;
    kept.write(text);
    bytes += length;
  }
  return '$prefix$kept.apk';
}

String nextApkTestOutputName(String originalName, Iterable<String> names) {
  final occupied = <String>{};
  for (final name in names) {
    final leaf = name.replaceAll('\\', '/').split('/').last.toLowerCase();
    occupied.add(leaf);
    if (leaf.endsWith('.apk.partial')) {
      occupied.add(leaf.substring(0, leaf.length - '.partial'.length));
    }
  }
  var index = 0;
  while (true) {
    final candidate = apkTestOutputName(originalName, index: index++);
    if (!occupied.contains(candidate.toLowerCase())) return candidate;
  }
}
