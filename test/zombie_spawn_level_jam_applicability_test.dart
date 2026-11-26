import 'dart:convert';

import 'package:c_editor/data/level_parser.dart';
import 'package:c_editor/data/pvz_models.dart';
import 'package:c_editor/data/repository/reference_repository.dart';
import 'package:c_editor/l10n/app_localizations.dart';
import 'package:c_editor/screens/editor/events/zombie_spawn_event_screen.dart';
import 'package:c_editor/widgets/level_jam_picker.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

PvzLevelFile _level({
  required String objClass,
  required String appearance,
  required String music,
}) => PvzLevelFile(
  objects: [
    PvzObject(
      objClass: 'LevelDefinition',
      objData: LevelDefinitionData(
        stageModule: 'RTID(CustomStage@CurrentLevel)',
      ).toJson(),
    ),
    PvzObject(
      aliases: ['CustomStage'],
      objClass: objClass,
      objData: {
        'BackgroundImagePrefix': 'IMAGE_BACKGROUNDS_$appearance',
        'BackgroundResourceGroup': 'DelayLoad_Background_$appearance',
        'MusicSuffix': music,
      },
    ),
    PvzObject(
      aliases: ['Spawn'],
      objClass: 'SpawnZombiesJitteredWaveActionProps',
      objData: WaveActionData(notificationEvents: ['jam_punk']).toJson(),
    ),
  ],
);

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();
  setUpAll(ReferenceRepository.init);

  test('stock LevelJam support is restricted to the Eighties stage base', () {
    for (final (alias, supported) in [
      ('EightiesStage', true),
      ('ModernStage', false),
      ('TutorialStage', false),
    ]) {
      final level = PvzLevelFile(objects: []);
      final def = LevelDefinitionData(stageModule: 'RTID($alias@LevelModules)');
      expect(
        LevelParser.supportsLevelJamMusic(def, level),
        supported,
        reason: alias,
      );
    }
  });

  for (final (objClass, appearance, music, supported) in [
    ('EightiesStageProperties', 'MODERN', 'Modern', true),
    ('ModernStageProperties', 'EIGHTIES', 'Eighties', false),
    ('StageModuleProperties', 'EIGHTIES', 'Eighties', false),
  ]) {
    testWidgets('$objClass controls spawn music and help visibility', (
      tester,
    ) async {
      final level = _level(
        objClass: objClass,
        appearance: appearance,
        music: music,
      );
      final original = jsonEncode(level.toJson());
      await tester.pumpWidget(
        MaterialApp(
          locale: const Locale('en'),
          localizationsDelegates: AppLocalizations.localizationsDelegates,
          supportedLocales: AppLocalizations.supportedLocales,
          home: ZombieSpawnEventScreen(
            rtid: 'RTID(Spawn@CurrentLevel)',
            levelFile: level,
            onChanged: () {},
            onBack: () {},
            eventSubtitle: 'SpawnZombiesJitteredWaveActionProps',
            isGroundSpawner: false,
            onRequestZombieSelection: (_) {},
          ),
        ),
      );
      await tester.pumpAndSettle();
      expect(
        find.byType(LevelJamPickerField),
        supported ? findsOneWidget : findsNothing,
      );
      await tester.tap(find.byIcon(Icons.help_outline));
      await tester.pumpAndSettle();
      final l10n = lookupAppLocalizations(const Locale('en'));
      expect(
        find.descendant(
          of: find.byType(AlertDialog),
          matching: find.text('• ${l10n.backgroundMusicLevelJam}'),
        ),
        supported ? findsOneWidget : findsNothing,
      );
      expect(jsonEncode(level.toJson()), original);
      expect(tester.takeException(), isNull);
    });
  }
}
