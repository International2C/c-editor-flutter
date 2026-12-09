import 'dart:io';
import 'dart:typed_data';

import 'package:path/path.dart' as p;

import 'native_files.dart' show PluginTextFileException;

String joinPath(String root, String relative) =>
    p.joinAll([root, ...relative.split('/')]);

Future<void> checkWorkspacePath(String root, String path) async {
  final base = p.normalize(p.absolute(root));
  final target = p.normalize(p.absolute(path));
  if (!p.isWithin(base, target)) {
    throw const PluginTextFileException('invalidPath');
  }
  final canonicalBase = await Directory(base).resolveSymbolicLinks();
  String ancestor = target;
  while (!await FileSystemEntity.isDirectory(ancestor) &&
      !await FileSystemEntity.isFile(ancestor) &&
      !await FileSystemEntity.isLink(ancestor)) {
    final parent = p.dirname(ancestor);
    if (parent == ancestor) throw const PluginTextFileException('invalidPath');
    ancestor = parent;
  }
  final canonical = await File(ancestor).resolveSymbolicLinks();
  if (!p.equals(canonicalBase, canonical) &&
      !p.isWithin(canonicalBase, canonical)) {
    throw const PluginTextFileException('invalidPath');
  }
}

Future<Uint8List> readPickedFile(String path, int limit) async {
  final file = File(path);
  if (await file.length() > limit) {
    throw const PluginTextFileException('tooLarge');
  }
  final bytes = BytesBuilder(copy: false);
  await for (final chunk in file.openRead(0, limit + 1)) {
    bytes.add(chunk);
    if (bytes.length > limit) throw const PluginTextFileException('tooLarge');
  }
  return bytes.takeBytes();
}

Future<bool> writeWorkspaceFile(
  String root,
  String path,
  Uint8List bytes,
) async {
  await checkWorkspacePath(root, path);
  final file = File(path);
  if (await FileSystemEntity.type(path) != FileSystemEntityType.notFound) {
    return false;
  }
  await file.parent.create(recursive: true);
  await checkWorkspacePath(root, path);
  try {
    await file.create(exclusive: true);
  } on FileSystemException {
    if (await file.exists()) return false;
    rethrow;
  }
  try {
    await file.writeAsBytes(bytes, flush: true);
  } catch (_) {
    await file.delete();
    rethrow;
  }
  return true;
}
