import 'dart:convert';
import 'dart:js_interop';
import 'dart:js_interop_unsafe';
import 'dart:typed_data';

import 'package:web/web.dart' as web;

import '../export/export_engine_base.dart';
import 'apk_output_name.dart';
import 'apk_web_io.dart';
import 'apk_web_storage.dart';

const _counterFile = 'output_names.json';
const _counterLockFile = 'output_names.lock';
const _maximumCounterBytes = 1024 * 1024;
const _maximumIndex = 0x7ffffffe;

/// Metadata locks are short-lived. Concurrent tabs retry briefly, including
/// while a terminated worker's exclusive OPFS handle is being released.
Future<web.FileSystemSyncAccessHandle> acquireApkMetadataLock(
  web.FileSystemFileHandle file,
) async {
  if (!file.hasProperty('createSyncAccessHandle'.toJS).toDart) {
    throw const ApkExportException('unsupportedBrowser');
  }
  final watch = Stopwatch()..start();
  while (true) {
    try {
      return await file.createSyncAccessHandle().toDart;
    } catch (error) {
      var busy = false;
      try {
        busy =
            (error as JSObject).getProperty<JSString>('name'.toJS).toDart ==
            'NoModificationAllowedError';
      } catch (_) {}
      if (!busy || watch.elapsedMilliseconds >= 3000) rethrow;
      await Future<void>.delayed(const Duration(milliseconds: 25));
    }
  }
}

class _Counter {
  final String source;
  final int nextIndex;
  const _Counter(this.source, this.nextIndex);
  Map<String, Object> toJson() => {'source': source, 'nextIndex': nextIndex};
}

Map<String, _Counter> _readCounters(Uint8List bytes) {
  if (bytes.isEmpty) return {};
  final value = jsonDecode(utf8.decode(bytes));
  if (value is! Map || value['version'] != 1 || value['counters'] is! Map) {
    throw const FormatException('Invalid output-name counters');
  }
  final counters = <String, _Counter>{};
  for (final entry in (value['counters'] as Map).entries) {
    final state = entry.value;
    if (entry.key is! String ||
        state is! Map ||
        state['source'] is! String ||
        state['nextIndex'] is! int) {
      throw const FormatException('Invalid output-name counter');
    }
    final source = state['source'] as String;
    final next = state['nextIndex'] as int;
    if (utf8.encode(source).length > 4096 ||
        next < 1 ||
        next > _maximumIndex + 1 ||
        apkTestOutputName(source).toLowerCase() != entry.key) {
      throw const FormatException('Invalid output-name counter range');
    }
    counters[entry.key as String] = _Counter(source, next);
  }
  return counters;
}

// Every index below nextIndex was emitted, or skipped because another source
// already emitted the same filename. This also handles source "1_game.apk"
// colliding with the second output of "game.apk", and long-name truncation.
int _nextUnoccupiedIndex(
  String source,
  int index,
  Map<String, _Counter> counters,
) {
  final candidate = apkTestOutputName(source, index: index).toLowerCase();
  var next = counters.containsKey(candidate) ? index + 1 : index;
  final numbered = RegExp(r'^level_test_([1-9][0-9]*)_').firstMatch(candidate);
  final number = numbered == null ? null : int.tryParse(numbered[1]!);
  if (number == null) return next;
  for (final state in counters.values) {
    if (state.nextIndex <= number ||
        apkTestOutputName(state.source, index: number).toLowerCase() !=
            candidate) {
      continue;
    }
    // For numbered outputs, a shared truncated prefix remains shared as an
    // increasing index leaves less filename budget. Skip the occupied range.
    final occupiedUntil = index > 0 && index == number
        ? state.nextIndex
        : index + 1;
    if (occupiedUntil > next) next = occupiedUntil;
  }
  return next;
}

/// Allocate only after the APK has been fully built and verified. The one
/// atomic JSON stores counters per original filename, not per large APK or
/// private signing identity. It survives screen closure, workers and refreshes.
Future<String> allocateApkTestOutputName(
  web.StorageManager storage,
  String originalName,
) async {
  final source = originalName.replaceAll('\\', '/').split('/').last;
  if (utf8.encode(source).length > 4096) {
    throw const ApkStorageAccessException(
      location: apkWebStorageLocation,
      operation: 'nameOutput',
    );
  }
  final root = await apkPrivateRoot(storage);
  final lockFile = await root
      .getFileHandle(
        _counterLockFile,
        web.FileSystemGetFileOptions(create: true),
      )
      .toDart;
  final lock = await acquireApkMetadataLock(lockFile);
  try {
    final file = await root
        .getFileHandle(_counterFile, web.FileSystemGetFileOptions(create: true))
        .toDart;
    if (!file.hasProperty('createWritable'.toJS).toDart) {
      throw const ApkExportException('unsupportedBrowser');
    }
    final snapshot = await file.getFile().toDart;
    if (snapshot.size > _maximumCounterBytes) {
      throw const ApkStorageAccessException(
        location: apkWebStorageLocation,
        operation: 'nameOutput',
      );
    }
    Map<String, _Counter> counters;
    try {
      counters = _readCounters(
        (await snapshot.arrayBuffer().toDart).toDart.asUint8List(),
      );
    } on FormatException {
      // Never reset a damaged counter and silently reuse existing names.
      throw const ApkStorageAccessException(
        location: apkWebStorageLocation,
        operation: 'nameOutput',
      );
    }
    final key = apkTestOutputName(source).toLowerCase();
    var index = counters[key]?.nextIndex ?? 0;
    while (index <= _maximumIndex) {
      final next = _nextUnoccupiedIndex(source, index, counters);
      if (next == index) break;
      index = next;
    }
    if (index > _maximumIndex) {
      throw const ApkStorageAccessException(
        location: apkWebStorageLocation,
        operation: 'nameOutput',
      );
    }
    final name = apkTestOutputName(source, index: index);
    counters[key] = _Counter(counters[key]?.source ?? source, index + 1);
    final encoded = Uint8List.fromList(
      utf8.encode(
        jsonEncode({
          'version': 1,
          'counters': {
            for (final entry in counters.entries)
              entry.key: entry.value.toJson(),
          },
        }),
      ),
    );
    if (encoded.length > _maximumCounterBytes) {
      throw const ApkStorageAccessException(
        location: apkWebStorageLocation,
        operation: 'nameOutput',
      );
    }
    final writable = await file.createWritable().toDart;
    try {
      await writable.write(encoded.toJS).toDart;
      await writable.close().toDart;
    } catch (_) {
      try {
        await writable.abort().toDart;
      } catch (_) {}
      rethrow;
    }
    return name;
  } finally {
    lock.close();
  }
}
