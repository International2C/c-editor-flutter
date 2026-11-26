import 'dart:convert';
import 'dart:typed_data';

import 'package:file_picker/file_picker.dart';
import 'package:flutter/foundation.dart';
import 'package:flutter/material.dart';
import 'package:flutter_bloc/flutter_bloc.dart';

import 'package:c_editor/bundled_plugins/preview_img_cplugin/lib/src/preview/preview_export_folder_picker.dart';
import '../bloc/settings/settings_cubit.dart';
import '../data/repository/level_repository.dart';
import '../l10n/app_localizations.dart';
import '../widgets/file_rename_dialog.dart';
import 'c_plugin_host.dart';
import 'native_files_stub.dart'
    if (dart.library.io) 'native_files_io.dart'
    as platform;

const pluginTextFileSizeLimit = 8 * 1024 * 1024;

class PluginTextFileException implements Exception {
  const PluginTextFileException(this.code);
  final String code;
}

/// Workspace-relative folders, including '.' for the workspace root.
String normalizePluginExportFolder(String value) {
  final text = value.trim().replaceAll('\\', '/');
  if (text.startsWith('/') ||
      RegExp(r'[<>:"|?*\x00-\x1f]').hasMatch(text) ||
      text.split('/').contains('..')) {
    throw const PluginTextFileException('invalidPath');
  }
  final parts = text.split('/').where((part) => part.isNotEmpty && part != '.');
  for (final part in parts) {
    _fileName(part);
  }
  final folder = parts.join('/');
  return folder.isEmpty ? '.' : folder;
}

String _fileName(String value) {
  if (value.isEmpty ||
      value == '.' ||
      value == '..' ||
      value.endsWith('.') ||
      value.endsWith(' ') ||
      RegExp(r'[<>:"/\\|?*\x00-\x1f]').hasMatch(value) ||
      RegExp(
        r'^(CON|PRN|AUX|NUL|COM[1-9]|LPT[1-9])(?:\.|$)',
        caseSensitive: false,
      ).hasMatch(value)) {
    throw const PluginTextFileException('invalidPath');
  }
  return value;
}

List<String> _extensions(String value) {
  final values = value
      .split(',')
      .map((part) {
        final extension = part.trim().toLowerCase().replaceFirst(
          RegExp(r'^\.'),
          '',
        );
        if (!RegExp(r'^[a-z0-9][a-z0-9_-]{0,31}$').hasMatch(extension)) {
          throw const PluginTextFileException('invalidExtension');
        }
        return extension;
      })
      .toSet()
      .toList();
  if (values.isEmpty) throw const PluginTextFileException('invalidExtension');
  return values;
}

String _join(String root, String relative) => root.startsWith('web://')
    ? '${root.endsWith('/') ? root : '$root/'}$relative'
    : platform.joinPath(root, relative);

Map<String, String> _textResult(String name, Uint8List bytes, String path) {
  if (bytes.length > pluginTextFileSizeLimit) {
    throw const PluginTextFileException('tooLarge');
  }
  String content;
  try {
    content = utf8.decode(bytes);
  } on FormatException {
    throw const PluginTextFileException('invalidUtf8');
  }
  if (content.startsWith('\uFEFF')) content = content.substring(1);
  return {'status': 'ok', 'name': name, 'content': content, 'path': path};
}

/// The same text transfer service on desktop, mobile and web workspaces.
class PluginTextFileService {
  PluginTextFileService({
    Future<FilePickerResult?> Function(List<String>)? pick,
    Future<String?> Function()? workspace,
  }) : _pick = pick ?? _pickFile,
       _workspace = workspace ?? LevelRepository.getSavedFolderPath;

  final Future<FilePickerResult?> Function(List<String>) _pick;
  final Future<String?> Function() _workspace;
  Future<void> _exportTail = Future<void>.value();

  static Future<FilePickerResult?> _pickFile(List<String> extensions) =>
      FilePicker.pickFiles(
        type: FileType.custom,
        allowedExtensions: extensions,
        withReadStream: true,
        lockParentWindow: true,
      );

  Future<String> workspace() async {
    final path = await _workspace();
    if (path == null || path.isEmpty) {
      throw const PluginTextFileException('workspace');
    }
    return path;
  }

  Future<Map<String, String>> pickText(String extensions) async {
    final allowed = _extensions(extensions);
    final result = await _pick(allowed);
    if (result == null || result.files.isEmpty) return {'status': 'cancel'};
    final file = result.files.single;
    if (!allowed.any(
      (extension) => file.name.toLowerCase().endsWith('.$extension'),
    )) {
      throw const PluginTextFileException('invalidExtension');
    }
    if (file.size > pluginTextFileSizeLimit) {
      throw const PluginTextFileException('tooLarge');
    }
    Uint8List bytes;
    if (file.bytes != null) {
      bytes = file.bytes!;
    } else if (file.readStream != null) {
      final builder = BytesBuilder(copy: false);
      await for (final chunk in file.readStream!) {
        if (builder.length + chunk.length > pluginTextFileSizeLimit) {
          throw const PluginTextFileException('tooLarge');
        }
        builder.add(chunk);
      }
      bytes = builder.takeBytes();
    } else if (file.path != null) {
      bytes = await platform.readPickedFile(
        file.path!,
        pluginTextFileSizeLimit,
      );
    } else {
      throw const PluginTextFileException('read');
    }
    return _textResult(file.name, bytes, file.path ?? '');
  }

  Future<Map<String, String>> readText(String path) async {
    final root = await workspace();
    await platform.checkWorkspacePath(root, path);
    final bytes = root.startsWith('web://')
        ? await LevelRepository.readLibraryFileBytes(path)
        : await platform.readPickedFile(path, pluginTextFileSizeLimit);
    if (bytes == null) throw const PluginTextFileException('read');
    return _textResult(path.replaceAll('\\', '/').split('/').last, bytes, path);
  }

  Future<Map<String, String>> exportText(
    String folder,
    String name,
    String content,
  ) {
    final result = _exportTail.then((_) => _export(folder, name, content));
    _exportTail = result.then<void>(
      (_) {},
      onError: (Object _, StackTrace _) {},
    );
    return result;
  }

  Future<Map<String, String>> _export(
    String folder,
    String name,
    String content,
  ) async {
    final root = await workspace();
    final relative = normalizePluginExportFolder(folder);
    final validName = _fileName(name);
    final bytes = Uint8List.fromList(utf8.encode(content));
    if (bytes.length > pluginTextFileSizeLimit) {
      throw const PluginTextFileException('tooLarge');
    }
    final dot = validName.lastIndexOf('.');
    final base = dot > 0 ? validName.substring(0, dot) : validName;
    final extension = dot > 0 ? validName.substring(dot) : '';
    final directory = relative == '.' ? root : _join(root, relative);
    for (int index = 1; index <= 10000; index++) {
      final candidate = index == 1 ? validName : '${base}_$index$extension';
      final path = _join(directory, candidate);
      if (await platform.writeWorkspaceFile(root, path, bytes)) {
        return {'status': 'ok', 'name': candidate, 'path': path};
      }
    }
    throw const PluginTextFileException('write');
  }
}

final _defaultPluginTextFiles = PluginTextFileService();
@visibleForTesting
PluginTextFileService? pluginTextFileServiceOverride;
PluginTextFileService get _files =>
    pluginTextFileServiceOverride ?? _defaultPluginTextFiles;

Future<String> _response(Future<Map<String, String>> Function() work) async {
  try {
    return jsonEncode(await work());
  } on PluginTextFileException catch (error) {
    return jsonEncode({'status': 'error', 'code': error.code});
  } catch (_) {
    return jsonEncode({'status': 'error', 'code': 'io'});
  }
}

/// UTF-8 text selection. Results are JSON envelopes, including cancellation.
Future<String> pluginPickTextFile(String extensions) =>
    _response(() => _files.pickText(extensions));

/// Reads an opaque workspace file path received from a registered file action.
Future<String> pluginReadTextFile(String path) =>
    _response(() => _files.readText(path));

/// Writes a fresh file inside the workspace, adding a numeric collision suffix.
Future<String> pluginExportTextFile(
  String folder,
  String name,
  String content,
) => _response(() => _files.exportText(folder, name, content));

/// Exports with the editor's optional creation-time name prompt.
/// The supplied format extension is preserved when the base name is edited.
Future<String> pluginExportTextFileWithAlias(
  BuildContext context,
  String folder,
  String defaultFileName,
  String content,
) => _response(() async {
  normalizePluginExportFolder(folder);
  _fileName(defaultFileName);
  if (!context.mounted) return {'status': 'cancel'};
  bool prompt;
  try {
    prompt = context.read<SettingsCubit>().state.promptForAliasOnCreate;
  } on ProviderNotFoundException {
    prompt = false;
  }
  var name = defaultFileName;
  if (prompt) {
    final dot = name.lastIndexOf('.');
    final extension = dot > 0 ? name.substring(dot) : '';
    final base = dot > 0 ? name.substring(0, dot) : name;
    String withExtension(String value) {
      final trimmed = value.trim();
      _fileName(trimmed);
      if (extension.isNotEmpty &&
          !trimmed.toLowerCase().endsWith(extension.toLowerCase())) {
        return _fileName('$trimmed$extension');
      }
      return trimmed;
    }

    final l10n = AppLocalizations.of(context)!;
    final chosen = await showFileRenameDialog(
      context,
      initialName: base,
      validator: (value) {
        try {
          withExtension(value);
          return null;
        } on PluginTextFileException {
          return l10n.renamingFailed;
        }
      },
    );
    if (chosen == null || !context.mounted) return {'status': 'cancel'};
    name = withExtension(chosen);
  }
  return _files.exportText(folder, name, content);
});

/// Uses the editor's existing export-folder navigation and creation interface.
Future<String> pluginChooseExportFolder(
  BuildContext context,
  CPluginHost host,
  String initialFolder,
) => _response(() async {
  final root = await _files.workspace();
  final initial = normalizePluginExportFolder(initialFolder);
  if (!context.mounted) return {'status': 'cancel'};
  final folder = await Navigator.of(context).push<String>(
    MaterialPageRoute(
      builder: (folderContext) => PreviewExportFolderPicker(
        workspacePath: root,
        initialFolder: initial,
        t: (key, [fallback]) => host.localize(folderContext, key, fallback),
      ),
    ),
  );
  if (folder == null) return {'status': 'cancel'};
  final relative = normalizePluginExportFolder(folder);
  return {
    'status': 'ok',
    'folder': relative,
    'path': relative == '.' ? root : _join(root, relative),
  };
});
