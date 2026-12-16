import 'dart:convert';

import 'package:c_editor/data/pvz_models.dart';
import 'package:c_editor/data/repository/plant_repository.dart';
import 'package:c_editor/data/repository/zombie_repository.dart';
import 'package:c_editor/l10n/app_localizations.dart';
import 'package:c_editor/l10n/resource_names.dart';
import 'package:c_editor/screens/level_overview/level_overview_widgets.dart';
import 'package:c_editor/widgets/asset_image.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';

const _unknownIcon = 'assets/images/others/unknown.webp';

List<String> _references(String alias, String source) => [
  alias,
  'RTID($alias@$source)',
  'RTID($alias@CurrentLevel)',
  'RTID($alias@LevelModules)',
];

PvzLevelFile _level(List<String> references) => PvzLevelFile(
  objects: [
    PvzObject(
      objClass: 'LevelDefinition',
      objData: {'ReferenceExamples': references},
    ),
  ],
);

Widget _app(String locale, PvzLevelFile level, List<String> references) =>
    MaterialApp(
      locale: Locale(locale),
      localizationsDelegates: AppLocalizations.localizationsDelegates,
      supportedLocales: AppLocalizations.supportedLocales,
      home: Scaffold(
        body: Row(
          children: [
            for (final reference in references)
              UniversalIcon(
                key: ValueKey(reference),
                id: reference,
                levelFile: level,
              ),
          ],
        ),
      ),
    );

void _expectResource(
  WidgetTester tester, {
  required String reference,
  required String asset,
  required String tooltip,
}) {
  final resource = find.byKey(ValueKey(reference));
  final image = find.descendant(
    of: resource,
    matching: find.byType(AssetImageWidget),
  );
  final hint = find.descendant(of: resource, matching: find.byType(Tooltip));
  expect(image, findsOneWidget, reason: reference);
  expect(tester.widget<AssetImageWidget>(image).assetPath, asset);
  expect(tester.widget<Tooltip>(hint).message, tooltip);
}

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();

  setUpAll(() async {
    SharedPreferences.setMockInitialValues({});
    await Future.wait([
      PlantRepository().init(),
      ZombieRepository().init(),
      ResourceNames.ensureLoaded(),
    ]);
  });

  for (final locale in ['zh', 'en', 'ru']) {
    testWidgets('zombie RTIDs preserve the catalogue icon and name ($locale)', (
      tester,
    ) async {
      const id = 'kongfu_basic';
      final info = ZombieRepository().getZombieById(id)!;
      final tooltip = ResourceNames.lookupWithLocale(locale, info.name);
      expect(info.iconAssetPath, isNot(_unknownIcon));
      expect(tooltip, isNot(info.name));
      final references = _references(id, 'ZombieTypes');
      final level = _level(references);
      final before = jsonEncode(level.toJson());

      await tester.pumpWidget(_app(locale, level, references));
      await tester.pumpAndSettle();

      for (final reference in references) {
        _expectResource(
          tester,
          reference: reference,
          asset: info.iconAssetPath!,
          tooltip: tooltip,
        );
      }
      expect(jsonEncode(level.toJson()), before);
      expect(tester.takeException(), isNull);
    });

    testWidgets('plant RTIDs preserve the catalogue icon and name ($locale)', (
      tester,
    ) async {
      const id = 'sunflower';
      final info = PlantRepository().getPlantInfoById(id)!;
      final tooltip = ResourceNames.lookupWithLocale(locale, info.name);
      expect(info.iconAssetPath, isNot(_unknownIcon));
      expect(tooltip, isNot(info.name));
      final references = _references(id, 'PlantTypes');
      final level = _level(references);
      final before = jsonEncode(level.toJson());

      await tester.pumpWidget(_app(locale, level, references));
      await tester.pumpAndSettle();

      for (final reference in references) {
        _expectResource(
          tester,
          reference: reference,
          asset: info.iconAssetPath!,
          tooltip: tooltip,
        );
      }
      expect(jsonEncode(level.toJson()), before);
      expect(tester.takeException(), isNull);
    });

    testWidgets('unknown RTIDs retain the question-mark fallback ($locale)', (
      tester,
    ) async {
      const id = 'unlisted_future_resource';
      final references = _references(id, 'ZombieTypes');
      final level = _level(references);
      final before = jsonEncode(level.toJson());

      await tester.pumpWidget(_app(locale, level, references));
      await tester.pumpAndSettle();

      for (final reference in references) {
        _expectResource(
          tester,
          reference: reference,
          asset: _unknownIcon,
          tooltip: id,
        );
      }
      expect(jsonEncode(level.toJson()), before);
      expect(tester.takeException(), isNull);
    });
  }
}
