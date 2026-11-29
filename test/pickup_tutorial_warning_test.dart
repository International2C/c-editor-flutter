import 'dart:convert';

import 'package:c_editor/data/pvz_models.dart';
import 'package:c_editor/data/registry/issue_registry.dart';
import 'package:c_editor/data/repository/reference_repository.dart';
import 'package:c_editor/l10n/app_localizations.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

const _type = 'PickupCollectableTutorialProperties';
const _id = 'pickupCollectableTutorialMultipleWarning';

PvzLevelFile _level({required int mounted, int objects = 3}) => PvzLevelFile(
  objects: [
    PvzObject(
      aliases: ['LevelDefinition'],
      objClass: 'LevelDefinition',
      objData: {
        'Modules': [
          for (var index = 0; index < mounted; index++)
            'RTID(Tutorial$index@CurrentLevel)',
        ],
      },
    ),
    for (var index = 0; index < objects; index++)
      PvzObject(
        aliases: ['Tutorial$index'],
        objClass: _type,
        objData: {
          'DropperZombieType': 'mummy',
          'LootType': 'GoldCoin',
          'PickupAdvice': 'Before $index',
          'PostPickupAdvice': 'After $index',
          'FutureField': {'index': index},
        },
      ),
  ],
);

List<LevelIssue> _warnings(BuildContext context, PvzLevelFile level) =>
    LevelIssueRegistry.forLevel(
      context,
      level,
    ).where((issue) => issue.id == _id).toList();

Future<void> _withContext(
  WidgetTester tester,
  String language,
  void Function(BuildContext context) verify,
) async {
  await tester.pumpWidget(
    MaterialApp(
      locale: Locale(language),
      localizationsDelegates: AppLocalizations.localizationsDelegates,
      supportedLocales: AppLocalizations.supportedLocales,
      home: Builder(
        builder: (context) {
          verify(context);
          return const SizedBox();
        },
      ),
    ),
  );
  await tester.pumpAndSettle();
  expect(tester.takeException(), isNull);
}

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();
  setUpAll(ReferenceRepository.init);

  for (final language in ['zh', 'en', 'ru']) {
    testWidgets('$language warns only for at least two mounted tutorials', (
      tester,
    ) async {
      await _withContext(tester, language, (context) {
        final l10n = AppLocalizations.of(context)!;
        for (var count = 0; count <= 3; count++) {
          final level = _level(mounted: count);
          final original = jsonEncode(level.toJson());
          final warnings = _warnings(context, level);
          expect(warnings, hasLength(count > 1 ? 1 : 0));
          if (warnings.isNotEmpty) {
            expect(warnings.single.isError, isFalse);
            expect(
              warnings.single.title,
              l10n.pickupCollectableTutorialMultipleWarningTitle,
            );
            expect(
              warnings.single.message,
              l10n.pickupCollectableTutorialMultipleWarning,
            );
          }
          expect(jsonEncode(level.toJson()), original);
        }
      });
    });

    testWidgets('$language ignores missing and unrelated module references', (
      tester,
    ) async {
      await _withContext(tester, language, (context) {
        final level = _level(mounted: 1);
        (level.objects.first.objData['Modules'] as List<String>).addAll([
          'RTID(Missing@CurrentLevel)',
          'RTID(Missing@LevelModules)',
          'RTID(Unrelated@CurrentLevel)',
          'Tutorial1',
        ]);
        level.objects.add(
          PvzObject(
            aliases: ['Unrelated'],
            objClass: 'InitialPlantEntryProperties',
            objData: {},
          ),
        );
        final original = jsonEncode(level.toJson());
        expect(_warnings(context, level), isEmpty);
        expect(jsonEncode(level.toJson()), original);
      });
    });

    testWidgets(
      '$language repeated RTIDs and aliases count one properties object',
      (tester) async {
        await _withContext(tester, language, (context) {
          final level = _level(mounted: 1);
          level.objects[1].aliases!.add('SameTutorial');
          final refs = level.objects.first.objData['Modules'] as List<String>;
          refs.addAll([
            'RTID(Tutorial0@CurrentLevel)',
            'RTID(SameTutorial@CurrentLevel)',
          ]);
          final original = jsonEncode(level.toJson());
          expect(_warnings(context, level), isEmpty);
          expect(jsonEncode(level.toJson()), original);
          refs.add('RTID(Tutorial1@CurrentLevel)');
          expect(_warnings(context, level), hasLength(1));
        });
      },
    );

    testWidgets(
      '$language distinct objects with identical payloads still warn',
      (tester) async {
        await _withContext(tester, language, (context) {
          final level = _level(mounted: 2);
          // Properties identity, rather than equality/identity of objdata, is
          // what determines whether the native loader creates another module.
          level.objects[2].objData = level.objects[1].objData;
          final original = jsonEncode(level.toJson());
          expect(_warnings(context, level), hasLength(1));
          expect(jsonEncode(level.toJson()), original);
        });
      },
    );

    testWidgets('$language counts a mounted stock tutorial with a local one', (
      tester,
    ) async {
      final stock = ReferenceRepository.instance.objectForAlias(
        'ZombossIntro',
      )!;
      final previousClass = stock.objClass;
      final previousData = stock.objData;
      stock.objClass = _type;
      stock.objData = {
        'DropperZombieType': 'mummy',
        'LootType': 'GoldCoin',
        'PickupAdvice': 'Stock tutorial',
      };
      try {
        await _withContext(tester, language, (context) {
          final level = _level(mounted: 1);
          final refs = level.objects.first.objData['Modules'] as List;
          refs.add('RTID(ZombossIntro@LevelModules)');
          final original = jsonEncode(level.toJson());
          final warnings = _warnings(context, level);
          expect(warnings, hasLength(1));
          expect(warnings.single.isError, isFalse);
          expect(jsonEncode(level.toJson()), original);
          refs.add('RTID(ZombossIntro@LevelModules)');
          expect(_warnings(context, level), hasLength(1));
          refs.remove('RTID(ZombossIntro@LevelModules)');
          refs.remove('RTID(ZombossIntro@LevelModules)');
          expect(_warnings(context, level), isEmpty);
        });
      } finally {
        stock.objClass = previousClass;
        stock.objData = previousData;
      }
    });
  }
}
