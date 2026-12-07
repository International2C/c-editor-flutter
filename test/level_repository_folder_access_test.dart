@TestOn('vm')
library;

import 'dart:io';

import 'package:c_editor/data/repository/level_repository_native.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:path/path.dart' as p;
import 'package:shared_preferences/shared_preferences.dart';

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();

  const tempPrefix = 'level_repository_access_';
  final tempParent = Directory.systemTemp.absolute.path;
  late Directory root;
  late LevelRepositoryNativeImpl repository;

  setUp(() async {
    root = await Directory(tempParent).createTemp(tempPrefix);
    SharedPreferences.setMockInitialValues({'folder_path': root.path});
    await File(p.join(root.path, 'level.json')).writeAsString('{}');
    repository = LevelRepositoryNativeImpl();
  });

  tearDown(() async {
    expect(p.isWithin(tempParent, root.absolute.path), isTrue);
    expect(p.basename(root.path), startsWith(tempPrefix));
    // Tests only create files, so cleanup does not need recursive deletion.
    for (final entity in await root.list().toList()) {
      await entity.delete();
    }
    await root.delete();
  });

  Future<void> expectOnlyLevelFileRemains() async {
    final names = await root
        .list()
        .map((entity) => p.basename(entity.path))
        .toList();
    expect(names, ['level.json']);
  }

  test(
    'concurrent folder access checks each own and clean their probe',
    () async {
      final results = await Future.wait(
        List.generate(30, (_) => repository.ensureFolderAccess()),
      );

      expect(results, everyElement(isTrue));
      await expectOnlyLevelFileRemains();
    },
  );

  test(
    'concurrent listings return real files without leaking probes',
    () async {
      final listings = await Future.wait(
        List.generate(30, (_) => repository.getDirectoryContents(root.path)),
      );

      for (final items in listings) {
        expect(items.map((item) => item.name), ['level.json']);
        expect(items.single.isDirectory, isFalse);
      }
      await expectOnlyLevelFileRemains();
    },
  );
}
