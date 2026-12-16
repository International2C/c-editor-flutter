import 'package:flutter/foundation.dart';
import 'package:flutter/services.dart';
import 'package:flutter/widgets.dart';

/// Opens Android's installation UI without reading or copying APK contents.
class ApkInstallService {
  const ApkInstallService();

  static const _channel = MethodChannel('c_editor/apk_installer');

  bool get isSupported =>
      !kIsWeb && defaultTargetPlatform == TargetPlatform.android;

  Future<bool> hasInstallPermission() async =>
      await _channel.invokeMethod<bool>('getApkInstallPermission') ?? false;

  Future<void> openPermissionSettings() =>
      _channel.invokeMethod<void>('openApkInstallPermissionSettings');

  /// Completion means the system UI opened, not that the APK was installed.
  Future<void> openInstaller({
    required String path,
    required String workspaceRoot,
    required bool chooseInstaller,
    required String chooserTitle,
  }) => _channel.invokeMethod<void>('openApkInstaller', {
    'path': path,
    'workspaceRoot': workspaceRoot,
    'chooseInstaller': chooseInstaller,
    'chooserTitle': chooserTitle,
  });
}

class _ApkInstallRequest {
  const _ApkInstallRequest({
    required this.path,
    required this.workspaceRoot,
    required this.chooseInstaller,
    required this.chooserTitle,
  });

  final String path;
  final String workspaceRoot;
  final bool chooseInstaller;
  final String chooserTitle;
}

/// Keeps one explicitly confirmed request while Android's settings are open.
/// A process restart discards it; another installation always needs a new tap.
class ApkInstallCoordinator with WidgetsBindingObserver {
  ApkInstallCoordinator({
    required this.service,
    required this.onError,
    this.onStateChanged,
  }) {
    WidgetsBinding.instance.addObserver(this);
  }

  final ApkInstallService service;
  final void Function(String code) onError;
  final VoidCallback? onStateChanged;
  _ApkInstallRequest? _activeRequest;
  bool _waitingForSettings = false;
  bool _leftForSettings = false;
  bool _disposed = false;

  bool get isBusy => _activeRequest != null;

  Future<void> install({
    required String path,
    required String workspaceRoot,
    required bool chooseInstaller,
    required String chooserTitle,
  }) async {
    if (_disposed || isBusy || !service.isSupported) return;
    final request = _ApkInstallRequest(
      path: path,
      workspaceRoot: workspaceRoot,
      chooseInstaller: chooseInstaller,
      chooserTitle: chooserTitle,
    );
    _activeRequest = request;
    onStateChanged?.call();
    try {
      final allowed = await service.hasInstallPermission();
      if (!_isActive(request)) return;
      if (allowed) {
        await _openInstaller(request);
      } else {
        _waitingForSettings = true;
        _leftForSettings = false;
        await service.openPermissionSettings();
      }
    } catch (error) {
      _fail(request, error);
    }
  }

  bool _isActive(_ApkInstallRequest request) =>
      !_disposed && identical(request, _activeRequest);

  Future<void> _openInstaller(_ApkInstallRequest request) async {
    if (!_isActive(request)) return;
    // Native rechecks the file and its canonical workspace path at this point,
    // including after a settings round trip where the file may have changed.
    await service.openInstaller(
      path: request.path,
      workspaceRoot: request.workspaceRoot,
      chooseInstaller: request.chooseInstaller,
      chooserTitle: request.chooserTitle,
    );
    if (_isActive(request)) _clear();
  }

  @override
  void didChangeAppLifecycleState(AppLifecycleState state) {
    if (_disposed || !_waitingForSettings) return;
    if (state != AppLifecycleState.resumed) {
      _leftForSettings = true;
    } else if (_leftForSettings) {
      final request = _activeRequest;
      if (request == null) return;
      // Consume the return before awaiting: repeated resume events must neither
      // reopen settings nor launch another installer.
      _waitingForSettings = false;
      _leftForSettings = false;
      _continueAfterSettings(request);
    }
  }

  Future<void> _continueAfterSettings(_ApkInstallRequest request) async {
    try {
      final allowed = await service.hasInstallPermission();
      if (!_isActive(request)) return;
      if (!allowed) {
        _fail(request, PlatformException(code: 'apkInstallPermissionDenied'));
        return;
      }
      await _openInstaller(request);
    } catch (error) {
      _fail(request, error);
    }
  }

  void _fail(_ApkInstallRequest request, Object error) {
    if (!_isActive(request)) return;
    _clear();
    onError(error is PlatformException ? error.code : 'apkInstallFailed');
  }

  void _clear() {
    final wasBusy = isBusy;
    _activeRequest = null;
    _waitingForSettings = false;
    _leftForSettings = false;
    if (wasBusy && !_disposed) onStateChanged?.call();
  }

  void dispose() {
    _disposed = true;
    _clear();
    WidgetsBinding.instance.removeObserver(this);
  }
}
