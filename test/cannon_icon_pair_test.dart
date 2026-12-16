import 'package:c_editor/data/cannon_minigame_data.dart';
import 'package:c_editor/data/pvz_models.dart';
import 'package:c_editor/data/registry/module_registry.dart';
import 'package:c_editor/data/repository/reference_repository.dart';
import 'package:c_editor/l10n/app_localizations.dart';
import 'package:c_editor/screens/editor/modules/cannon_minigame_screen.dart';
import 'package:c_editor/screens/editor/modules/pirate_cannon_tutorial_screen.dart';
import 'package:c_editor/screens/select/module_selection_screen.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

PvzLevelFile _level() => PvzLevelFile(
  objects: [
    PvzObject(
      aliases: ['LevelDefinition'],
      objClass: 'LevelDefinition',
      objData: LevelDefinitionData(
        stageModule: 'RTID(PirateStage@LevelModules)',
        modules: ['RTID(Cannon@CurrentLevel)', 'RTID(Tutorial@CurrentLevel)'],
      ).toJson(),
    ),
    PvzObject(
      aliases: ['Cannon'],
      objClass: cannonMinigameClass,
      objData: cannonMinigameDefaultData(),
    ),
    PvzObject(
      aliases: ['Tutorial'],
      objClass: pirateCannonTutorialClass,
      objData: pirateCannonTutorialDefaultData(),
    ),
  ],
);

Widget _app(String language, Widget home) => MaterialApp(
  locale: Locale(language),
  localizationsDelegates: AppLocalizations.localizationsDelegates,
  supportedLocales: AppLocalizations.supportedLocales,
  home: home,
);

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();
  setUpAll(ReferenceRepository.init);

  test('Cannons Away and its tutorial share one targeting icon', () {
    expect(ModuleRegistry.cannonMinigameIcon, Icons.track_changes);
    for (final type in [cannonMinigameClass, pirateCannonTutorialClass]) {
      expect(
        ModuleRegistry.getMetadata(type).icon,
        ModuleRegistry.cannonMinigameIcon,
      );
    }
  });

  for (final language in ['zh', 'en', 'ru']) {
    for (final hasMain in [false, true]) {
      testWidgets(
        '$language selection uses the same icon even when the tutorial is unavailable: $hasMain',
        (tester) async {
          tester.view.physicalSize = const Size(1000, 900);
          tester.view.devicePixelRatio = 1;
          addTearDown(tester.view.reset);
          final l10n = lookupAppLocalizations(Locale(language));
          await tester.pumpWidget(
            _app(
              language,
              ModuleSelectionScreen(
                existingObjClasses: {if (hasMain) cannonMinigameClass},
                stateBucketId: 'cannon-icon-$language-$hasMain',
              ),
            ),
          );
          await tester.pumpAndSettle();
          await tester.enterText(find.byType(TextField).first, 'Cannon');
          await tester.pumpAndSettle();
          for (final title in [
            l10n.moduleTitle_CannonMinigameProperties,
            l10n.moduleTitle_PirateCannonTutorialProperties,
          ]) {
            final card = find
                .ancestor(of: find.text(title), matching: find.byType(Card))
                .first;
            expect(
              find.descendant(
                of: card,
                matching: find.byIcon(ModuleRegistry.cannonMinigameIcon),
              ),
              findsOneWidget,
            );
            expect(
              find.descendant(
                of: card,
                matching: find.byIcon(Icons.school_outlined),
              ),
              findsNothing,
            );
          }
          expect(tester.takeException(), isNull);
        },
      );
    }

    for (final tutorial in [false, true]) {
      testWidgets(
        '$language ${tutorial ? 'tutorial' : 'main'} help uses the module targeting icon',
        (tester) async {
          final level = _level();
          final Widget editor = tutorial
              ? PirateCannonTutorialScreen(
                  rtid: 'RTID(Tutorial@CurrentLevel)',
                  levelFile: level,
                  onChanged: () {},
                  onBack: () {},
                )
              : CannonMinigameScreen(
                  rtid: 'RTID(Cannon@CurrentLevel)',
                  levelFile: level,
                  onChanged: () {},
                  onBack: () {},
                );
          await tester.pumpWidget(_app(language, editor));
          await tester.pumpAndSettle();
          await tester.tap(
            find.byKey(
              ValueKey(tutorial ? 'cannonTutorialHelp' : 'cannonHelp'),
            ),
          );
          await tester.pumpAndSettle();
          final dialog = tester.widget<AlertDialog>(find.byType(AlertDialog));
          final title = dialog.title! as Row;
          expect(
            (title.children.first as Icon).icon,
            ModuleRegistry.cannonMinigameIcon,
          );
          expect(tester.takeException(), isNull);
        },
      );
    }
  }
}
