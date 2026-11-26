import 'dart:math' as math;

import 'package:c_editor/data/pvz_models.dart';
import 'package:c_editor/l10n/app_localizations.dart';
import 'package:c_editor/screens/editor/tabs/vase_breaker_tab.dart';
import 'package:c_editor/screens/editor/tabs/wave_timeline_tab.dart';
import 'package:c_editor/theme/app_theme.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

double _contrast(Color foreground, Color background) {
  final visible = Color.alphaBlend(foreground, background).computeLuminance();
  final base = background.computeLuminance();
  return (math.max(visible, base) + .05) / (math.min(visible, base) + .05);
}

Future<void> _pump(WidgetTester tester, ThemeData theme, Widget body) async {
  tester.view.physicalSize = const Size(1000, 1400);
  tester.view.devicePixelRatio = 1;
  addTearDown(tester.view.reset);
  await tester.pumpWidget(
    MaterialApp(
      theme: theme,
      locale: const Locale('en'),
      localizationsDelegates: AppLocalizations.localizationsDelegates,
      supportedLocales: AppLocalizations.supportedLocales,
      home: Scaffold(body: body),
    ),
  );
  await tester.pumpAndSettle();
}

VaseBreakerTab _vases(VaseBreakerPresetData data) => VaseBreakerTab(
  levelFile: PvzLevelFile(
    objects: [
      PvzObject(
        aliases: ['Vases'],
        objClass: 'VaseBreakerPresetProperties',
        objData: data.toJson(),
      ),
    ],
  ),
  onChanged: () {},
);

Finder _cardFor(Finder child) =>
    find.ancestor(of: child, matching: find.byType(Card)).first;

void _checkErrorCard(WidgetTester tester, Finder card, ThemeData theme) {
  final background = tester.widget<Card>(card).color!;
  expect(background, theme.colorScheme.errorContainer);
  for (final icon in tester.widgetList<Icon>(
    find.descendant(of: card, matching: find.byType(Icon)),
  )) {
    expect(icon.color, theme.colorScheme.onErrorContainer);
    expect(_contrast(icon.color!, background), greaterThanOrEqualTo(4.5));
  }
  for (final text in tester.widgetList<Text>(
    find.descendant(of: card, matching: find.byType(Text)),
  )) {
    expect(text.style?.color, theme.colorScheme.onErrorContainer);
    expect(
      _contrast(text.style!.color!, background),
      greaterThanOrEqualTo(4.5),
    );
  }
}

WaveTimelineTab _timeline() {
  final manager = WaveManagerData(
    waveCount: 1,
    waves: [
      ['RTID(FishSpawn@CurrentLevel)'],
    ],
  );
  final definition = LevelDefinitionData(
    stageModule: 'RTID(DeepseaTest@CurrentLevel)',
  );
  final objects = [
    PvzObject(
      aliases: ['LevelDefinition'],
      objClass: 'LevelDefinition',
      objData: definition.toJson(),
    ),
    PvzObject(
      aliases: ['DeepseaTest'],
      objClass: 'DeepseaStageProperties',
      objData: <String, dynamic>{},
    ),
    for (final alias in ['UnusedZombie', 'UsedZombie'])
      PvzObject(
        aliases: [alias],
        objClass: 'ZombieType',
        objData: {'TypeName': 'egypt'},
      ),
    for (final alias in ['UnusedFish', 'UsedFish'])
      PvzObject(
        aliases: [alias],
        objClass: 'CreatureType',
        objData: {'TypeName': 'hermitcrab', 'CreatureClass': 'CreatureFish'},
      ),
    PvzObject(
      aliases: ['FishSpawn'],
      objClass: 'SpawnZombiesFishWaveActionProps',
      objData: SpawnZombiesFishWaveActionPropsData(
        zombies: [ZombieSpawnData(type: 'RTID(UsedZombie@CurrentLevel)')],
        fishes: [FishSpawnData(type: 'RTID(UsedFish@CurrentLevel)')],
      ).toJson(),
    ),
  ];
  return WaveTimelineTab(
    levelFile: PvzLevelFile(objects: objects),
    parsed: ParsedLevelData(
      levelDef: definition,
      waveManager: manager,
      objectMap: {for (final object in objects) object.aliases!.first: object},
    ),
    onChanged: () {},
    onEditEvent: (_, _) async {},
    onAddEvent: (_) {},
    onEditWaveManagerSettings: () {},
  );
}

void main() {
  final l10n = lookupAppLocalizations(const Locale('en'));
  for (final brightness in Brightness.values) {
    final theme = brightness == Brightness.light ? lightTheme : darkTheme;

    testWidgets('Vasebreaker warnings have paired foregrounds in $brightness', (
      tester,
    ) async {
      await _pump(
        tester,
        theme,
        _vases(
          VaseBreakerPresetData(
            gridSquareBlacklist: [LocationData(x: 20, y: 1)],
          ),
        ),
      );
      _checkErrorCard(
        tester,
        _cardFor(find.text(l10n.vaseCapacityTitle)),
        theme,
      );
      _checkErrorCard(
        tester,
        _cardFor(find.text(l10n.warningObjectsOutsideArea(5, 9))),
        theme,
      );
      expect(tester.takeException(), isNull);
    });

    testWidgets(
      'Vasebreaker valid capacity keeps its normal style in $brightness',
      (tester) async {
        await _pump(
          tester,
          theme,
          _vases(
            VaseBreakerPresetData(
              vases: [
                VaseDefinition(collectableTypeName: 'plantfood', count: 25),
              ],
            ),
          ),
        );
        final card = _cardFor(find.text(l10n.vaseCapacityTitle));
        expect(tester.widget<Card>(card).color, isNull);
        final icon = tester.widget<Icon>(
          find.descendant(of: card, matching: find.byIcon(Icons.check_circle)),
        );
        expect(icon.color, Colors.green);
        expect(
          tester.widget<Text>(find.text(l10n.vaseCapacityTitle)).style?.color,
          isNull,
        );
        expect(tester.takeException(), isNull);
      },
    );

    testWidgets(
      'timeline warnings contrast with their pale pills in $brightness',
      (tester) async {
        await _pump(tester, theme, _timeline());
        for (final alias in [
          'UnusedZombie',
          'UnusedFish',
          'UsedZombie',
          'UsedFish',
        ]) {
          final text = find.text(alias);
          await tester.scrollUntilVisible(text, 250);
          final pill = find
              .ancestor(of: text, matching: find.byType(Material))
              .first;
          final background = tester.widget<Material>(pill).color!;
          final unused = alias.startsWith('Unused');
          final icon = tester.widget<Icon>(
            find.descendant(
              of: pill,
              matching: find.byIcon(
                unused ? editorWarningIcon : Icons.check_circle,
              ),
            ),
          );
          expect(
            icon.color,
            unused
                ? editorWarningBannerForeground(Brightness.light)
                : const Color(0xFF2E7D32),
          );
          expect(_contrast(icon.color!, background), greaterThanOrEqualTo(3));
          if (unused) {
            expect(
              _contrast(icon.color!, background),
              greaterThanOrEqualTo(4.5),
            );
          }
        }
        expect(tester.takeException(), isNull);
      },
    );
  }
}
