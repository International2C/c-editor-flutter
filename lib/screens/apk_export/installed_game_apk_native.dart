import 'package:flutter/services.dart';
import 'package:path/path.dart' as p;

import '../export/export_engine_base.dart';

const _gamePackagePrefix = 'com.popcap.pvz2cthd';
const _installedGameChannel = MethodChannel('c_editor/installed_game_apk');

/// An installed APK path obtained only from Android's package manager.
class InstalledGameApkSource {
  const InstalledGameApkSource(this.app, this.path);

  final InstalledGameApk app;
  final String path;

  String get displayName {
    final version = app.versionName.isEmpty
        ? app.versionCode.toString()
        : app.versionName;
    final label = app.label.replaceAll(RegExp(r'[<>:"/\\|?*\x00-\x1f]'), '_');
    final safeVersion = version.replaceAll(
      RegExp(r'[<>:"/\\|?*\x00-\x1f]'),
      '_',
    );
    return '${label}_$safeVersion(${app.packageName}).apk';
  }
}

/// This channel reads package metadata and opens the public base APK read-only.
/// The caller gates it to Android; no file path is accepted as channel input.
class InstalledGameApkNative {
  const InstalledGameApkNative();

  Future<List<InstalledGameApk>> list() async {
    try {
      final rows = await _installedGameChannel.invokeListMethod<Object?>(
        'listInstalledGameApks',
      );
      if (rows == null) throw const FormatException('Missing package list');
      final apps = <String, InstalledGameApk>{};
      for (final row in rows) {
        final app = _parseApp(row);
        apps[app.packageName] = app;
      }
      final result = apps.values.toList();
      result.sort((a, b) {
        final labelOrder = a.label.toLowerCase().compareTo(
          b.label.toLowerCase(),
        );
        return labelOrder == 0
            ? a.packageName.compareTo(b.packageName)
            : labelOrder;
      });
      return result;
    } catch (_) {
      throw const ApkExportException('installedAppsUnavailable');
    }
  }

  Future<InstalledGameApkSource> select(String packageName) async {
    if (!_isGamePackage(packageName)) {
      throw const ApkExportException('installedAppUnavailable');
    }
    try {
      final value = await _installedGameChannel
          .invokeMapMethod<String, Object?>('selectInstalledGameApk', {
            'packageName': packageName,
          });
      final app = _parseApp(value);
      if (app.packageName != packageName) {
        throw const ApkExportException('installedAppUnavailable');
      }
      if (app.isSplit) throw const ApkExportException('installedAppSplit');
      final path = value?['sourcePath'];
      if (path is! String || !p.isAbsolute(path)) {
        throw const ApkExportException('installedAppUnreadable');
      }
      return InstalledGameApkSource(app, path);
    } on ApkExportException {
      rethrow;
    } on PlatformException catch (error) {
      const publicCodes = {
        'installedAppUnavailable',
        'installedAppUnreadable',
        'installedAppSplit',
      };
      throw ApkExportException(
        publicCodes.contains(error.code)
            ? error.code
            : 'installedAppsUnavailable',
      );
    } catch (_) {
      throw const ApkExportException('installedAppsUnavailable');
    }
  }
}

bool _isGamePackage(String name) =>
    name.startsWith(_gamePackagePrefix) &&
    RegExp(r'^[a-zA-Z0-9_]+(?:\.[a-zA-Z0-9_]+)+$').hasMatch(name);

InstalledGameApk _parseApp(Object? value) {
  if (value is! Map) throw const FormatException('Invalid package metadata');
  final packageName = value['packageName'];
  final label = value['label'];
  final versionName = value['versionName'];
  final versionCode = value['versionCode'];
  final isSplit = value['isSplit'];
  if (packageName is! String ||
      !_isGamePackage(packageName) ||
      label is! String ||
      label.isEmpty ||
      versionName is! String ||
      versionCode is! int ||
      versionCode < 0 ||
      isSplit is! bool) {
    throw const FormatException('Invalid package metadata');
  }
  return InstalledGameApk(
    label: label,
    packageName: packageName,
    versionName: versionName,
    versionCode: versionCode,
    isSplit: isSplit,
    iconPng: _parseIcon(value['iconPng']),
  );
}

/// Icons are optional metadata. An unavailable or malformed icon must not
/// prevent selecting an otherwise readable installed game.
Uint8List? _parseIcon(Object? value) {
  if (value is! Uint8List || value.length < 8 || value.length > 256 * 1024) {
    return null;
  }
  const signature = [137, 80, 78, 71, 13, 10, 26, 10];
  for (var i = 0; i < signature.length; i++) {
    if (value[i] != signature[i]) return null;
  }
  return value;
}
