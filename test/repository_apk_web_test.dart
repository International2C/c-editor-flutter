@TestOn('browser')
library;

import 'dart:js_interop';
import 'dart:js_interop_unsafe';
import 'dart:typed_data';

import 'package:c_editor/data/repository/web/web_level_opfs_store.dart';
import 'package:c_editor/data/repository/web/web_picked_file.dart';
import 'package:c_editor/data/repository/level_repository.dart'
    show ApkFolderZipUnsupportedException;
import 'package:c_editor/data/repository/level_repository_web.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:web/web.dart' as web;

void main() {
  test(
    'APK picker exposes its original Blob without whole-file reads',
    () async {
      final file = web.File(
        [
          Uint8List.fromList([1, 2, 3]).toJS,
        ].toJS,
        'game.APK',
      );
      final cache = WebPickCache(name: '', entries: {'game.APK': file});
      expect(cache.blob('game.APK'), same(file));
      expect(await cache.read('game.APK'), isNull);
    },
  );

  test(
    'folder ZIP rejects only its selected APK subtree before reading file bytes',
    () async {
      final store = WebLevelOpfsStore.instance;
      final prefix = 'apk_zip_scope_${DateTime.now().microsecondsSinceEpoch}';
      final prototype = globalContext
          .getProperty<JSFunction>('File'.toJS)
          .getProperty<JSObject>('prototype'.toJS);
      final original = prototype.getProperty<JSAny?>('arrayBuffer'.toJS);
      try {
        final small = web.Blob(
          [
            Uint8List.fromList([1, 2, 3]).toJS,
          ].toJS,
        );
        await store.writeBlob('$prefix/apks/aaa.json', small);
        await store.writeBlob('$prefix/apks/sub/zzz.APK', small);
        await store.createDirectory('$prefix/empty');
        final repository = LevelRepositoryWebImpl();
        JSAny? blockedRead() =>
            throw StateError('Refusal must precede reading any file');
        prototype.setProperty('arrayBuffer'.toJS, blockedRead.toJS);
        await expectLater(
          repository.downloadFolderAsZip('web://$prefix/apks'),
          throwsA(
            isA<ApkFolderZipUnsupportedException>().having(
              (error) => error.folderPath,
              'selected folder',
              'web://$prefix/apks',
            ),
          ),
        );
        // An APK in a different sibling directory must not block this selection.
        await expectLater(
          repository.downloadFolderAsZip('web://$prefix/empty'),
          completes,
        );
      } finally {
        prototype.setProperty('arrayBuffer'.toJS, original);
        await store.deleteDirectory(prefix);
      }
    },
  );

  test(
    'OPFS file and folder transfers do not use whole-file arrayBuffer',
    () async {
      final store = WebLevelOpfsStore.instance;
      final prefix = 'apk_blob_test_${DateTime.now().microsecondsSinceEpoch}';
      final renamed = '${prefix}_renamed';
      final blob = web.Blob(
        [
          Uint8List.fromList([11, 22, 33, 44]).toJS,
        ].toJS,
      );
      final prototype = globalContext
          .getProperty<JSFunction>('File'.toJS)
          .getProperty<JSObject>('prototype'.toJS);
      final original = prototype.getProperty<JSAny?>('arrayBuffer'.toJS);
      try {
        try {
          await store.writeBlob('$prefix/sub/game.apk', blob);
          JSAny? blockedRead() =>
              throw StateError('APK transfer must not materialize file bytes');
          prototype.setProperty('arrayBuffer'.toJS, blockedRead.toJS);
          expect(
            await store.copyFileBlob(
              '$prefix/sub/game.apk',
              '$prefix/copy.apk',
            ),
            isTrue,
          );
          await store.renameFile('$prefix/copy.apk', '$prefix/moved.APK');
          await store.renameDirectory(prefix, renamed);
          expect((await store.readBlob('$renamed/moved.APK'))!.size, 4);
          expect(await store.fileExists('$prefix/sub/game.apk'), isFalse);
        } finally {
          prototype.setProperty('arrayBuffer'.toJS, original);
        }
        final result = await store.readBlob('$renamed/sub/game.apk');
        expect((await result!.arrayBuffer().toDart).toDart.asUint8List(), [
          11,
          22,
          33,
          44,
        ]);
      } finally {
        await store.deleteDirectory(prefix);
        await store.deleteDirectory(renamed);
      }
    },
  );
}
