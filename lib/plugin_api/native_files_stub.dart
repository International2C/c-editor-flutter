import 'dart:typed_data';

import '../data/repository/level_repository.dart';
import 'native_files.dart' show PluginTextFileException;

String joinPath(String root, String relative) => '$root/$relative';

Future<void> checkWorkspacePath(String root, String path) async {
  final prefix = root.endsWith('/') ? root : '$root/';
  if (!root.startsWith('web://') ||
      !path.startsWith(prefix) ||
      path.substring(prefix.length).split('/').contains('..') ||
      path.contains('\\')) {
    throw const PluginTextFileException('invalidPath');
  }
}

Future<Uint8List> readPickedFile(String path, int limit) async =>
    throw const PluginTextFileException('read');

Future<bool> writeWorkspaceFile(
  String root,
  String path,
  Uint8List bytes,
) async {
  await checkWorkspacePath(root, path);
  final slash = path.lastIndexOf('/');
  final folder = path.substring(0, slash + 1);
  final name = path.substring(slash + 1);
  if (await LevelRepository.fileExistsInDirectory(folder, name)) return false;
  final prefix = root.endsWith('/') ? root : '$root/';
  if (!await LevelRepository.prepareInternalCacheFromBytes(
    path.substring(prefix.length),
    bytes,
  )) {
    throw const PluginTextFileException('write');
  }
  return true;
}
