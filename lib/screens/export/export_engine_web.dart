import 'dart:async';
import 'dart:js_interop';
import 'dart:js_interop_unsafe';
import 'dart:math';

import 'package:flutter/foundation.dart';
import 'package:web/web.dart' as web;

import 'package:c_editor/data/repository/level_repository.dart';
import 'package:c_editor/plugins/plugin_constants.dart';
import 'package:c_editor/screens/apk_export/apk_payload_loader.dart';
import 'package:c_editor/screens/apk_export/apk_web_io.dart';
import 'package:c_editor/screens/apk_export/apk_web_storage.dart';
import 'package:c_editor/screens/apk_export/apk_worker_protocol.dart';

import 'export_engine_base.dart';

const _workerScript = 'apk_worker.dart.js';
const _webPrefix = 'web://';

@JS('window.showSaveFilePicker')
external JSPromise<web.FileSystemFileHandle> _showSaveFilePicker(
  JSObject options,
);

bool get supportsApkTestPlatform {
  if (defaultTargetPlatform == TargetPlatform.iOS) return false;
  final navigator = web.window.navigator;
  final ua = navigator.userAgent;
  return !RegExp(r'iPhone|iPad|iPod', caseSensitive: false).hasMatch(ua) &&
      !(ua.contains('Macintosh') && navigator.maxTouchPoints > 1);
}

ExportEngine createExportEngine() => ExportEngineWeb();

/// File/OPFS references stay off the level library and network. APK I/O and
/// all CPU-heavy work require the worker; there is no main-thread fallback.
class ExportEngineWeb extends ExportEngine {
  web.File? _source;
  String? _sourceToken;
  web.File? _output;
  String? _outputName;
  String? _outputJob;
  String? _fingerprint;
  String? _activeJob;
  web.Worker? _worker;
  Completer<ApkWorkerMessage>? _workerCompleter;
  bool _busy = false;
  bool _cancelled = false;
  bool _disposed = false;
  bool _saving = false;
  final Map<String, int> _levelSizes = {};

  // Anchor downloads expose no completion event. Retain their OPFS source and
  // URL for the document lifetime, including after this screen closes. A timer
  // or screen disposal must not delete a file during a 2 GB download.
  bool _downloadRetained = false;
  String? _downloadUrl;

  @override
  bool get isPlatformSupported => supportsApkTestPlatform;
  @override
  String? get outputPath => _outputName;
  @override
  String? get signingFingerprint => _fingerprint;

  void _startOperation() {
    if (_disposed || _busy) throw const ApkExportException('operationFailed');
    if (!isPlatformSupported) throw const ApkExportException('unsupportedApk');
    if (!web.window.isSecureContext ||
        !web.window.hasProperty('Worker'.toJS).toDart ||
        !web.window.navigator.hasProperty('storage'.toJS).toDart ||
        !web.window.navigator.storage.hasProperty('getDirectory'.toJS).toDart) {
      throw const ApkExportException('unsupportedBrowser');
    }
    _busy = true;
  }

  String _newJob() =>
      'job_${DateTime.now().microsecondsSinceEpoch}_${Random.secure().nextInt(1 << 30)}';

  @override
  Future<ExportEntry?> pickArchive() async {
    _startOperation();
    try {
      final file = await _pickFile('.apk');
      if (file == null || _disposed) return null;
      if (!file.name.toLowerCase().endsWith('.apk') || file.size == 0) {
        throw const ApkExportException('invalidApk');
      }
      _source = file;
      final token = 'apk-blob://${_newJob()}';
      _sourceToken = token;
      return ExportEntry(name: file.name, path: token, isDirectory: false);
    } on ApkExportException {
      rethrow;
    } catch (_) {
      throw const ApkExportException('operationFailed');
    } finally {
      _busy = false;
    }
  }

  @override
  Future<bool> hasEligibleArchive(String rootPath) async => _source != null;

  @override
  Future<List<ExportEntry>> listDirectory(
    String path, {
    required bool archiveStep,
  }) async {
    if (archiveStep) return const [];
    final items = await LevelRepository.getDirectoryContents(path);
    for (final item in items) {
      if (!item.isDirectory) _levelSizes[item.path] = item.size;
    }
    return [
      for (final item in items)
        if (item.isDirectory
            ? !isReservedLibraryFolderName(item.name)
            : _isLevel(item.name))
          ExportEntry(
            name: item.name,
            path: item.path,
            isDirectory: item.isDirectory,
          ),
    ];
  }

  bool _isLevel(String name) {
    final lower = name.toLowerCase();
    return lower.endsWith('.json') ||
        lower.endsWith('.rton') ||
        lower.endsWith('.hujson');
  }

  @override
  String parentDirectory(String path) {
    if (!path.startsWith(_webPrefix)) return _webPrefix;
    final index = path.lastIndexOf('/');
    return index < _webPrefix.length ? _webPrefix : path.substring(0, index);
  }

  @override
  Future<ApkStorageRequirement?> estimateStorage({
    required String archivePath,
    required List<String> levelPaths,
  }) async {
    final source = _source;
    if (source == null || archivePath != _sourceToken) return null;
    var total = 0;
    for (final path in levelPaths) {
      var size = _levelSizes[path];
      if (size == null) {
        try {
          final items = await LevelRepository.getDirectoryContents(
            parentDirectory(path),
          );
          for (final item in items) {
            if (!item.isDirectory) _levelSizes[item.path] = item.size;
          }
          size = _levelSizes[path];
        } catch (_) {
          throw ApkStorageAccessException(location: path, operation: 'read');
        }
      }
      if (size == null) {
        throw ApkStorageAccessException(location: path, operation: 'read');
      }
      total += size;
    }
    return estimateApkWebStorage(
      web.window.navigator.storage,
      sourceBytes: source.size,
      totalLevelBytes: total,
    );
  }

  @override
  Future<void> performExport({
    required String archivePath,
    required Map<String, Uint8List> rtonLevels,
    required void Function(double progress, ExportPhase phase) onProgress,
  }) async {
    _startOperation();
    final job = _newJob();
    _activeJob = job;
    var stage = 'inspectingApk';
    var operation = 'validateSource';
    ApkStorageRequirement? lastStorage;
    try {
      if (_cancelled) throw const ExportCancelledException();
      final source = _source;
      if (source == null || archivePath != _sourceToken) {
        throw const ApkExportException('invalidApk');
      }
      operation = 'checkOutputSpace';
      final storage = await estimateApkWebStorage(
        web.window.navigator.storage,
        sourceBytes: source.size,
        totalLevelBytes: rtonLevels.values.fold(
          0,
          (sum, bytes) => sum + bytes.length,
        ),
      );
      lastStorage = storage;
      requireApkWebSpace(storage);
      operation = 'loadPayload';
      final payload = await loadApkHookPayload();
      if (_cancelled || _disposed) throw const ExportCancelledException();
      final paths = <JSString>[];
      final buffers = <JSUint8Array>[];
      for (final entry in rtonLevels.entries) {
        paths.add(entry.key.toJS);
        buffers.add(entry.value.toJS);
      }
      final message = await _runWorker(
        ApkWorkerRequest(
          operation: 'build',
          jobId: job,
          source: source,
          levelPaths: paths.toJS,
          levelBuffers: buffers.toJS,
          dex: payload.dex.toJS,
          arm32: payload.arm32.toJS,
          arm64: payload.arm64.toJS,
          originalCertificate: payload.originalCertificate.toJS,
        ),
        onProgress: (value, phase) {
          stage = phase.name;
          operation = phase.name;
          onProgress(value, phase);
        },
      );
      if (_cancelled || _disposed) throw const ExportCancelledException();
      stage = 'finalizing';
      operation = 'receiveOutput';
      final result = message.output;
      final outputName = message.outputName;
      if (result == null ||
          result.size == 0 ||
          message.reportJson == null ||
          outputName == null ||
          outputName.isEmpty) {
        throw const ApkExportException('operationFailed');
      }
      operation = 'discardPreviousOutput';
      await _discardOutput();
      if (_cancelled || _disposed) throw const ExportCancelledException();
      _output = result;
      _outputJob = job;
      _outputName = outputName;
      _fingerprint = message.fingerprint;
    } on ExportCancelledException {
      await removeApkWebJob(web.window.navigator.storage, job);
      rethrow;
    } catch (error) {
      await removeApkWebJob(web.window.navigator.storage, job);
      final diagnostic =
          apkDiagnosticForError(
            error,
            stage: stage,
            operation: operation,
            location: apkWebStorageLocation,
          ).merge(
            ApkFailureDiagnostics(
              requiredBytes: lastStorage?.requiredBytes,
              previousAvailableBytes: lastStorage?.availableBytes,
              // A preflight snapshot is not a measurement at the time of failure.
            ),
          );
      throw withApkDiagnostics(error, diagnostic);
    } finally {
      _activeJob = null;
      _busy = false;
    }
  }

  Future<ApkWorkerMessage> _runWorker(
    ApkWorkerRequest request, {
    void Function(double progress, ExportPhase phase)? onProgress,
  }) async {
    final completer = Completer<ApkWorkerMessage>();
    _workerCompleter = completer;
    web.Worker? worker;
    Timer? startup;
    var stage = 'workerStartup';
    void fail(
      String code, {
      String operation = 'workerProtocol',
      String? errorType,
      String? message,
    }) {
      if (!completer.isCompleted) {
        completer.completeError(
          ApkExportException(
            code,
            null,
            ApkFailureDiagnostics(
              stage: stage,
              operation: operation,
              errorType: errorType,
              message: safeApkDiagnosticText(message),
              location: apkWebStorageLocation,
            ),
          ),
        );
      }
    }

    try {
      final url = Uri.parse(web.document.baseURI).resolve(_workerScript);
      worker = web.Worker(url.toString().toJS);
      _worker = worker;
      final runningWorker = worker;
      startup = Timer(
        const Duration(seconds: 30),
        () => fail(
          'operationFailed',
          operation: 'workerStartup',
          errorType: 'WorkerTimeout',
          message: 'APK worker did not become ready within 30 seconds',
        ),
      );
      worker.onerror = ((web.Event event) {
        String? message;
        try {
          message = (event as web.ErrorEvent).message;
        } catch (_) {}
        fail(
          'operationFailed',
          operation: 'workerExecution',
          errorType: 'WorkerError',
          message: message,
        );
      }).toJS;
      worker.onmessageerror = ((web.MessageEvent _) => fail(
        'operationFailed',
        operation: 'workerMessage',
        errorType: 'DataCloneError',
        message: 'Unable to decode the APK worker message',
      )).toJS;
      worker.onmessage = ((web.MessageEvent event) {
        if (completer.isCompleted) return;
        try {
          final message = event.data as ApkWorkerMessage;
          switch (message.kind) {
            case 'ready':
              startup?.cancel();
              if (_cancelled && request.operation == 'build') {
                completer.completeError(const ExportCancelledException());
              } else {
                runningWorker.postMessage(request);
              }
            case 'progress':
              final phase = ExportPhase.values
                  .where((p) => p.name == message.phase)
                  .firstOrNull;
              if (phase != null) {
                stage = phase.name;
                onProgress?.call(message.value ?? 0, phase);
              }
            case 'done':
              completer.complete(message);
            case 'error':
              final diagnostics = decodeApkWorkerDiagnostics(
                message.diagnosticJson,
              );
              if (message.errorCode == 'cancelled') {
                completer.completeError(const ExportCancelledException());
              } else if (message.errorCode == 'storageSpace' &&
                  message.requiredBytes != null) {
                completer.completeError(
                  ApkStorageException(
                    location: message.storageLocation ?? apkWebStorageLocation,
                    requiredBytes: message.requiredBytes!,
                    availableBytes: message.availableBytes,
                    diagnostics: diagnostics,
                  ),
                );
              } else if (message.errorCode == 'storageAccess') {
                completer.completeError(
                  ApkStorageAccessException(
                    location: message.storageLocation ?? apkWebStorageLocation,
                    operation: message.storageOperation ?? 'write',
                    diagnostics: diagnostics,
                  ),
                );
              } else {
                completer.completeError(
                  ApkExportException(
                    message.errorCode ?? 'operationFailed',
                    message.errorCode == 'missingLevelSlot'
                        ? message.detail
                        : null,
                    diagnostics,
                  ),
                );
              }
            default:
              fail('operationFailed');
          }
        } catch (_) {
          fail('operationFailed');
        }
      }).toJS;
      return await completer.future;
    } on ExportCancelledException {
      rethrow;
    } on ApkExportException {
      rethrow;
    } on ApkStorageException {
      rethrow;
    } on ApkStorageAccessException {
      rethrow;
    } catch (error) {
      throw withApkDiagnostics(
        error,
        apkWebErrorDiagnostics(error).merge(
          apkDiagnosticForError(
            error,
            stage: stage,
            operation: 'workerStartup',
            location: apkWebStorageLocation,
          ),
        ),
      );
    } finally {
      startup?.cancel();
      worker?.terminate();
      if (identical(_worker, worker)) _worker = null;
      if (identical(_workerCompleter, completer)) _workerCompleter = null;
    }
  }

  @override
  Future<void> saveResult() async {
    _startOperation();
    _saving = true;
    try {
      final file = _output;
      final name = _outputName;
      if (file == null || name == null) {
        throw const ApkExportException('operationFailed');
      }
      if (web.window.hasProperty('showSaveFilePicker'.toJS).toDart) {
        var destination = name;
        try {
          final handle = await _showSaveFilePicker(
            {
                  'suggestedName': name,
                  'types': [
                    {
                      'description': 'Android APK',
                      'accept': {
                        'application/vnd.android.package-archive': ['.apk'],
                      },
                    },
                  ],
                }.jsify()
                as JSObject,
          ).toDart;
          destination = handle.name;
          final target = await handle.createWritable().toDart;
          // Browser-native stream transfer; pipeTo closes the destination.
          await file.stream().pipeTo(target).toDart;
        } catch (error) {
          if (_isAbortError(error)) return;
          final diagnostics = apkWebErrorDiagnostics(error).merge(
            ApkFailureDiagnostics(
              stage: 'finalizing',
              operation: 'save',
              location: destination,
              requiredBytes: file.size,
            ),
          );
          if (isApkWebQuotaError(error)) {
            throw ApkExportException('storage', null, diagnostics);
          }
          throw ApkStorageAccessException(
            location: destination,
            operation: 'save',
            diagnostics: diagnostics,
          );
        }
      } else {
        _downloadUrl ??= web.URL.createObjectURL(file);
        _downloadRetained = true;
        _download(_downloadUrl!, name);
      }
    } on ApkExportException {
      rethrow;
    } on ApkStorageException {
      rethrow;
    } on ApkStorageAccessException {
      rethrow;
    } catch (_) {
      throw const ApkExportException('storage');
    } finally {
      _saving = false;
      _busy = false;
      if (_disposed) await _discardOutput();
    }
  }

  @override
  Future<void> backupSigningIdentity() async {
    _startOperation();
    try {
      final result = await _runWorker(
        ApkWorkerRequest(operation: 'backup', jobId: _newJob()),
      );
      final text = result.signingBackup;
      if (text == null || text.length > maxApkSigningBackupBytes) {
        throw const ApkExportException('invalidSigningBackup');
      }
      _fingerprint = result.fingerprint;
      final blob = web.Blob(
        [text.toJS].toJS,
        web.BlobPropertyBag(type: 'application/json'),
      );
      final url = web.URL.createObjectURL(blob);
      _download(url, 'pvz2-level-test-signing.apkkey');
      // Small in-memory Blob, independent of OPFS; keep its URL until document
      // teardown rather than race browser download startup with revocation.
    } on ApkExportException {
      rethrow;
    } on ApkStorageException {
      rethrow;
    } on ApkStorageAccessException {
      rethrow;
    } catch (_) {
      throw const ApkExportException('storage');
    } finally {
      _busy = false;
    }
  }

  @override
  Future<void> restoreSigningIdentity() async {
    _startOperation();
    try {
      final file = await _pickFile('.apkkey');
      if (file == null || _disposed) return;
      if (!file.name.toLowerCase().endsWith('.apkkey') ||
          file.size == 0 ||
          file.size > maxApkSigningBackupBytes) {
        throw const ApkExportException('invalidSigningBackup');
      }
      String text;
      try {
        text = (await file.text().toDart).toDart;
      } catch (_) {
        throw ApkStorageAccessException(location: file.name, operation: 'read');
      }
      final result = await _runWorker(
        ApkWorkerRequest(
          operation: 'restore',
          jobId: _newJob(),
          signingBackup: text,
        ),
      );
      _fingerprint = result.fingerprint;
    } on ApkExportException {
      rethrow;
    } on ApkStorageException {
      rethrow;
    } on ApkStorageAccessException {
      rethrow;
    } catch (_) {
      throw const ApkExportException('invalidSigningBackup');
    } finally {
      _busy = false;
    }
  }

  @override
  void resetExportState() => _cancelled = false;
  @override
  bool get isCancelledByUser => _cancelled;

  @override
  void cancelExport() {
    _cancelled = true;
    _worker?.terminate();
    _worker = null;
    final pending = _workerCompleter;
    _workerCompleter = null;
    if (pending != null && !pending.isCompleted) {
      pending.completeError(const ExportCancelledException());
    }
    final job = _activeJob;
    if (job != null) {
      unawaited(removeApkWebJob(web.window.navigator.storage, job));
    }
  }

  Future<void> _discardOutput() async {
    final job = _outputJob;
    if (!_downloadRetained && job != null) {
      await removeApkWebJob(web.window.navigator.storage, job);
    }
    _output = null;
    _outputName = null;
    _outputJob = null;
    _downloadUrl = null;
    _downloadRetained = false;
  }

  @override
  void dispose() {
    _disposed = true;
    cancelExport();
    _source = null;
    _sourceToken = null;
    if (!_saving) unawaited(_discardOutput());
  }
}

bool _isAbortError(Object error) {
  try {
    return (error as JSObject).getProperty<JSString>('name'.toJS).toDart ==
        'AbortError';
  } catch (_) {
    return false;
  }
}

void _download(String url, String name) {
  final anchor = web.HTMLAnchorElement()
    ..href = url
    ..download = name;
  web.document.body?.append(anchor);
  anchor.click();
  anchor.remove();
}

Future<web.File?> _pickFile(String accept) async {
  final input = web.HTMLInputElement()
    ..type = 'file'
    ..accept = accept;
  input.style.display = 'none';
  final result = Completer<web.File?>();
  void finish() {
    if (result.isCompleted) return;
    final files = input.files;
    result.complete(files == null || files.length == 0 ? null : files.item(0));
  }

  final onChange = ((web.Event _) => finish()).toJS;
  final onCancel = ((web.Event _) => finish()).toJS;
  input.addEventListener('change', onChange);
  input.addEventListener('cancel', onCancel);
  web.document.body?.append(input);
  try {
    input.click();
    return await result.future;
  } finally {
    input.removeEventListener('change', onChange);
    input.removeEventListener('cancel', onCancel);
    input.remove();
  }
}
