import 'package:c_editor/data/pvz_models.dart';
import 'package:c_editor/data/repository/grid_item_repository.dart';
import 'package:c_editor/data/repository/plant_repository.dart';
import 'package:c_editor/data/repository/zombie_repository.dart';
import 'package:c_editor/l10n/app_localizations.dart';
import 'package:c_editor/l10n/resource_names.dart';
import 'package:c_editor/screens/editor/events/grid_item_spawn_event_screen.dart';
import 'package:c_editor/screens/editor/events/invalid_event_screen.dart';
import 'package:c_editor/screens/editor/events/modify_conveyor_event_screen.dart';
import 'package:c_editor/screens/editor/events/spawn_grave_stones_event_screen.dart';
import 'package:c_editor/theme/app_theme.dart';
import 'package:c_editor/widgets/editor_components.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';

const _missing = 'missing_grid_item';

Future<void> _pumpEditor(
  WidgetTester tester,
  ThemeData theme,
  Widget home,
) async {
  await tester.binding.setSurfaceSize(const Size(1100, 1800));
  addTearDown(() => tester.binding.setSurfaceSize(null));
  await tester.pumpWidget(
    MaterialApp(
      theme: theme,
      locale: const Locale('en'),
      localizationsDelegates: AppLocalizations.localizationsDelegates,
      supportedLocales: AppLocalizations.supportedLocales,
      home: home,
    ),
  );
  await tester.pumpAndSettle();
}

Finder _errorCards(ThemeData theme) => find.byWidgetPredicate(
  (widget) =>
      widget is Card && widget.color == theme.colorScheme.errorContainer,
);

Color? _textColor(Element element) {
  final text = element.widget as Text;
  return DefaultTextStyle.of(element).style.merge(text.style).color;
}

double _contrast(Color foreground, Color background) {
  final a = Color.alphaBlend(foreground, background).computeLuminance();
  final b = background.computeLuminance();
  return (a > b ? a + 0.05 : b + 0.05) / (a > b ? b + 0.05 : a + 0.05);
}

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();

  setUpAll(() async {
    SharedPreferences.setMockInitialValues({});
    await Future.wait([
      GridItemRepository.init(),
      PlantRepository().init(),
      ZombieRepository().init(),
      ResourceNames.ensureLoaded(),
    ]);
  });

  for (final brightness in Brightness.values) {
    final theme = brightness == Brightness.dark ? darkTheme : lightTheme;
    final scheme = theme.colorScheme;

    testWidgets('$brightness conveyor warning has readable text and icon', (
      tester,
    ) async {
      final event = PvzObject(
        aliases: ['ConveyorChange'],
        objClass: 'ModifyConveyorWaveActionProps',
        objData: ModifyConveyorWaveActionData().toJson(),
      );
      await _pumpEditor(
        tester,
        theme,
        ModifyConveyorEventScreen(
          rtid: 'RTID(ConveyorChange@CurrentLevel)',
          levelFile: PvzLevelFile(objects: [event]),
          onChanged: () {},
          onBack: () {},
          onRequestPlantSelection: (_) {},
          onRequestToolSelection: (_) {},
        ),
      );
      final warning = _errorCards(theme);
      expect(warning, findsOneWidget);
      final text = find.descendant(of: warning, matching: find.byType(Text));
      expect(text, findsOneWidget);
      expect(_textColor(tester.element(text)), scheme.onErrorContainer);
      final icon = tester.widget<Icon>(
        find.descendant(of: warning, matching: find.byIcon(editorErrorIcon)),
      );
      expect(icon.color, scheme.onErrorContainer);
      expect(
        _contrast(scheme.onErrorContainer, scheme.errorContainer),
        greaterThanOrEqualTo(4.5),
      );
      expect(tester.takeException(), isNull);
    });

    testWidgets(
      '$brightness invalid grid-item card keeps its labels readable',
      (tester) async {
        final event = PvzObject(
          aliases: ['GridSpawn'],
          objClass: 'SpawnZombiesFromGridItemSpawnerProps',
          objData: SpawnZombiesFromGridItemData(
            gridTypes: const ['RTID($_missing@CurrentLevel)'],
          ).toJson(),
        );
        await _pumpEditor(
          tester,
          theme,
          GridItemSpawnEventScreen(
            rtid: 'RTID(GridSpawn@CurrentLevel)',
            levelFile: PvzLevelFile(objects: [event]),
            onChanged: () {},
            onBack: () {},
            onRequestGridItemSelection: (_) {},
            onRequestZombieSelection: (_) {},
          ),
        );
        final card = _errorCards(theme);
        expect(card, findsOneWidget);
        final labels = find.descendant(of: card, matching: find.text(_missing));
        expect(labels, findsNWidgets(2));
        for (final element in labels.evaluate()) {
          expect(_textColor(element), scheme.onErrorContainer);
        }
        final deleteIcon = find.descendant(
          of: card,
          matching: find.byIcon(Icons.delete),
        );
        expect(
          IconTheme.of(tester.element(deleteIcon)).color,
          scheme.onErrorContainer,
        );
        expect(tester.takeException(), isNull);
      },
    );

    testWidgets(
      '$brightness invalid gravestone item keeps input and actions readable',
      (tester) async {
        final event = PvzObject(
          aliases: ['Graves'],
          objClass: 'SpawnGravestonesWaveActionProps',
          objData: <String, dynamic>{
            'GravestonePool': [
              {'Type': 'RTID($_missing@CurrentLevel)', 'Count': 1},
            ],
            'SpawnPositionsPool': <dynamic>[],
          },
        );
        await _pumpEditor(
          tester,
          theme,
          SpawnGraveStonesEventScreen(
            rtid: 'RTID(Graves@CurrentLevel)',
            levelFile: PvzLevelFile(objects: [event]),
            onChanged: () {},
            onBack: () {},
            onRequestGridItemSelection: (_) {},
          ),
        );
        final card = _errorCards(theme);
        expect(card, findsOneWidget);
        final labels = find.descendant(of: card, matching: find.text(_missing));
        expect(labels, findsNWidgets(2));
        for (final element in labels.evaluate()) {
          expect(_textColor(element), scheme.onErrorContainer);
        }
        final responsiveField = tester.widget<EditorResponsiveInputField>(
          find.descendant(
            of: card,
            matching: find.byType(EditorResponsiveInputField),
          ),
        );
        expect(
          responsiveField.externalLabelStyle?.color,
          scheme.onErrorContainer,
        );
        final field = find.descendant(
          of: card,
          matching: find.byType(TextFormField),
        );
        await tester.ensureVisible(field);
        await tester.tap(field);
        await tester.pump();
        final editable = tester.widget<EditableText>(
          find.descendant(of: field, matching: find.byType(EditableText)),
        );
        expect(editable.style.color, scheme.onErrorContainer);
        expect(editable.cursorColor, scheme.onErrorContainer);
        final input = tester.widget<TextField>(
          find.descendant(of: field, matching: find.byType(TextField)),
        );
        expect(input.decoration?.labelStyle?.color, scheme.onErrorContainer);
        expect(
          input.decoration?.floatingLabelStyle?.color,
          scheme.onErrorContainer,
        );
        expect(
          input.decoration?.focusedBorder?.borderSide.color,
          scheme.onErrorContainer,
        );
        final deleteIcon = find.descendant(
          of: card,
          matching: find.byIcon(Icons.delete_outline),
        );
        expect(
          IconTheme.of(tester.element(deleteIcon)).color,
          scheme.onErrorContainer,
        );
        expect(tester.takeException(), isNull);
      },
    );

    testWidgets('$brightness invalid-event delete action uses onError', (
      tester,
    ) async {
      await _pumpEditor(
        tester,
        theme,
        InvalidEventScreen(
          rtid: 'RTID(MissingEvent@CurrentLevel)',
          waveIndex: 2,
          onDeleteReference: (_) {},
          onBack: () {},
        ),
      );
      final button = tester.widget<FilledButton>(find.byType(FilledButton));
      expect(button.style?.backgroundColor?.resolve({}), scheme.error);
      expect(button.style?.foregroundColor?.resolve({}), scheme.onError);
      expect(
        _contrast(scheme.onError, scheme.error),
        greaterThanOrEqualTo(4.5),
      );
      expect(tester.takeException(), isNull);
    });
  }
}
