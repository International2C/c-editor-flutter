import 'dart:convert';

import 'package:c_editor/data/pvz_models.dart';
import 'package:c_editor/l10n/app_localizations.dart';
import 'package:c_editor/l10n/resource_names.dart';
import 'package:c_editor/screens/level_overview/overview_info_chip.dart';
import 'package:c_editor/screens/level_overview/overview_info_palette.dart';
import 'package:c_editor/screens/level_overview/wave_generator_overview_card.dart';
import 'package:c_editor/theme/app_theme.dart';
import 'package:flutter/material.dart';
import 'package:flutter/rendering.dart';
import 'package:flutter_test/flutter_test.dart';

const _cardKey = ValueKey('generator-overview-under-test');
const _firstPoolType = 'overview_global_pool_probe_a';
const _secondPoolType = 'overview_global_pool_probe_b';

Map<String, dynamic> _configuredData() => {
  // Imported counts and ground-mode column bounds must not be normalized by a
  // read-only overview. The displayed wave count comes from the actual list.
  'WaveCount': 99,
  'FlagWaveInterval': 7,
  'WaveSpendingPoints': 125,
  'WaveSpendingPointIncrement': 175,
  'IsRiseFromGroundMode': true,
  'IgnoreFlagCarriers': true,
  'SpawnColStart': 1,
  'SpawnColEnd': 8,
  'AddToZombiePool': [
    {'Type': 'RTID($_firstPoolType@ZombieTypes)', 'Cost': 45, 'Weight': 3},
    {'Type': 'RTID($_secondPoolType@ZombieTypes)', 'Cost': 0, 'Weight': 0},
  ],
  'Waves': [
    {
      'DisableRandomSpawns': true,
      'WaveSpawnTime': 2.75,
      'WaitUntilAllZombiesDie': true,
      'SpawnPlantFoodCount': 6,
      'ColNumPlantIsDragged': 4,
      'AddToZombiePool': [
        {'Type': 'PER_WAVE_POOL_SENTINEL'},
      ],
      'Zombies': [
        {
          'Type': 'PER_WAVE_FIXED_SENTINEL',
          'Row': '4',
          'Level': 9,
          'TargetValidTime': 11,
          'Rise_GridX': '6',
          'Rise_GridY': '3',
        },
      ],
    },
    {
      'DisableRandomSpawns': false,
      'WavePointStart': 9876,
      'WavePointIncrement': 21,
      'WavePointOverride': true,
      'Zombies': [],
    },
  ],
  'FutureGeneratorPolicy': {'preserve': true},
};

PvzLevelFile _level({Map<String, dynamic>? data}) => PvzLevelFile(
  objects: [
    PvzObject(
      aliases: ['LevelDefinition'],
      objClass: 'LevelDefinition',
      objData: LevelDefinitionData(
        stageModule: 'RTID(EgyptStage@LevelModules)',
        modules: [if (data != null) 'RTID(Generator@CurrentLevel)'],
      ).toJson(),
    ),
    if (data != null)
      PvzObject(
        aliases: ['Generator'],
        objClass: 'WaveGeneratorProperties',
        objData: data,
      ),
  ],
);

Future<void> _pumpCard(
  WidgetTester tester,
  PvzLevelFile level, {
  String language = 'en',
  Brightness brightness = Brightness.light,
  double textScale = 1,
}) async {
  await tester.pumpWidget(
    MaterialApp(
      locale: Locale(language),
      localizationsDelegates: AppLocalizations.localizationsDelegates,
      supportedLocales: AppLocalizations.supportedLocales,
      theme: brightness == Brightness.dark ? darkTheme : lightTheme,
      builder: (context, child) => MediaQuery(
        data: MediaQuery.of(
          context,
        ).copyWith(textScaler: TextScaler.linear(textScale)),
        child: child!,
      ),
      home: Scaffold(
        body: SingleChildScrollView(
          child: WaveGeneratorOverviewCard(key: _cardKey, levelFile: level),
        ),
      ),
    ),
  );
  await tester.pumpAndSettle();
}

Finder _chip(String label) => find.byWidgetPredicate(
  (widget) => widget is OverviewInfoChip && widget.label == label,
);

void _expectChipFits(WidgetTester tester, String label) {
  final card = tester.getRect(find.byKey(_cardKey));
  final chip = tester.getRect(_chip(label));
  expect(chip.left, greaterThanOrEqualTo(card.left - 0.5));
  expect(chip.right, lessThanOrEqualTo(card.right + 0.5));
  expect(chip.top, greaterThanOrEqualTo(card.top - 0.5));
  expect(chip.bottom, lessThanOrEqualTo(card.bottom + 0.5));
  final paragraph = tester.renderObject<RenderParagraph>(find.text(label));
  expect(paragraph.didExceedMaxLines, isFalse);
  // Selecting a whole paragraph also selects invisible spaces at soft line
  // breaks, whose advance can extend past the painted line. Select every
  // non-whitespace run instead; a long run can still return several line boxes.
  final visibleRuns = RegExp(r'\S+', unicode: true).allMatches(label).toList();
  expect(visibleRuns, isNotEmpty);
  for (final run in visibleRuns) {
    final reason = 'Label: $label; visible run: ${run.group(0)}';
    final boxes = paragraph.getBoxesForSelection(
      TextSelection(baseOffset: run.start, extentOffset: run.end),
    );
    expect(boxes, isNotEmpty, reason: reason);
    // Glyph boxes and paragraph dimensions can round at different subpixels.
    // Keep the existing half-pixel tolerance for every visible line box.
    for (final box in boxes) {
      expect(box.left, greaterThanOrEqualTo(-0.5), reason: reason);
      expect(
        box.right,
        lessThanOrEqualTo(paragraph.size.width + 0.5),
        reason: reason,
      );
      expect(box.top, greaterThanOrEqualTo(-0.5), reason: reason);
      expect(
        box.bottom,
        lessThanOrEqualTo(paragraph.size.height + 0.5),
        reason: reason,
      );
    }
  }
}

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();
  setUpAll(ResourceNames.ensureLoaded);

  for (final language in ['zh', 'en', 'ru']) {
    for (final brightness in Brightness.values) {
      testWidgets(
        '$language $brightness: global settings fit 320px at 2x without wave details',
        (tester) async {
          tester.view.devicePixelRatio = 1;
          tester.view.physicalSize = const Size(320, 900);
          addTearDown(tester.view.reset);
          final level = _level(data: _configuredData());
          final original = jsonEncode(level.toJson());
          final l10n = lookupAppLocalizations(Locale(language));
          await _pumpCard(
            tester,
            level,
            language: language,
            brightness: brightness,
            textScale: 2,
          );

          for (final heading in [
            l10n.moduleTitle_WaveGeneratorProperties,
            l10n.waveGeneratorModuleGlobalParams,
            l10n.waveGeneratorModuleHelpSpending,
            l10n.waveGeneratorInitialPool,
          ]) {
            expect(find.text(heading), findsOneWidget);
          }
          final facts = {
            l10n.waveGeneratorWaveCountSummary(2): OverviewInfoTone.quantity,
            '${l10n.flagWaveInterval}: 7': OverviewInfoTone.reward,
            '${l10n.waveGeneratorRiseFromGround}: ${l10n.pluginEnabled}':
                OverviewInfoTone.position,
            '${l10n.waveGeneratorIgnoreFlagCarriers}: ${l10n.pluginEnabled}':
                OverviewInfoTone.slowdown,
            '${l10n.waveGeneratorSpawnColStart}: 1': OverviewInfoTone.position,
            '${l10n.waveGeneratorSpawnColEnd}: 8': OverviewInfoTone.position,
            '${l10n.waveGeneratorSpendingPoints}: 125': OverviewInfoTone.score,
            '${l10n.waveGeneratorSpendingPointIncrement}: 175':
                OverviewInfoTone.speed,
          };
          for (final fact in facts.entries) {
            expect(_chip(fact.key), findsOneWidget);
            final chip = tester.widget<OverviewInfoChip>(_chip(fact.key));
            expect(
              chip.color,
              overviewInfoColor(tester.element(_chip(fact.key)), fact.value),
            );
            _expectChipFits(tester, fact.key);
          }
          final poolLabels = [
            '$_firstPoolType\n${l10n.zombiePointCost(45)}\n${l10n.weight}: 3',
            '$_secondPoolType\n${l10n.zombiePointCost(0)}\n${l10n.weight}: 0',
          ];
          for (final (index, label) in poolLabels.indexed) {
            expect(_chip(label), findsOneWidget);
            expect(
              tester.widget<OverviewInfoChip>(_chip(label)).color,
              overviewConfigurationColor(tester.element(_chip(label)), index),
            );
            _expectChipFits(tester, label);
          }
          expect(find.byType(OverviewInfoChip), findsNWidgets(10));
          expect(
            find.text(l10n.waveGeneratorWaveCountSummary(99)),
            findsNothing,
          );

          // These sentinels belong only to individual waves. Their contents
          // remain available in the level-content preview and export payload.
          for (final detail in [
            'PER_WAVE_FIXED_SENTINEL',
            'PER_WAVE_POOL_SENTINEL',
            l10n.waveGeneratorDelaySummary('2.75'),
            l10n.waveGeneratorWaitStatus,
            l10n.waveGeneratorWaveSettingsPlantFoodSummary(6),
            l10n.waveGeneratorWaveSettingsBlackHoleSummary(4),
            l10n.waveGeneratorRandomSummaryDisabled,
            l10n.waveGeneratorCurrentPool,
            l10n.waveGeneratorPositionSummary(
              l10n.waveGeneratorColumnOption(7, '6'),
              l10n.waveGeneratorRowOption(4, '3'),
            ),
          ]) {
            expect(find.textContaining(detail), findsNothing, reason: detail);
          }
          await tester.ensureVisible(_chip(poolLabels.last));
          await tester.pumpAndSettle();
          expect(_chip(poolLabels.last).hitTestable(), findsOneWidget);
          expect(jsonEncode(level.toJson()), original);
          expect(tester.takeException(), isNull);
        },
      );
    }
  }

  testWidgets('disabled globals and an empty initial pool are explicit', (
    tester,
  ) async {
    final level = _level(
      data: {
        'FlagWaveInterval': 0,
        'WaveSpendingPoints': 0,
        'WaveSpendingPointIncrement': 0,
        'IsRiseFromGroundMode': false,
        'IgnoreFlagCarriers': false,
        'Waves': [],
      },
    );
    final original = jsonEncode(level.toJson());
    final l10n = lookupAppLocalizations(const Locale('en'));
    await _pumpCard(tester, level);

    for (final label in [
      l10n.waveGeneratorWaveCountSummary(0),
      '${l10n.flagWaveInterval}: 0',
      '${l10n.waveGeneratorSpendingPoints}: 0',
      '${l10n.waveGeneratorSpendingPointIncrement}: 0',
      '${l10n.waveGeneratorRiseFromGround}: ${l10n.pluginDisabled}',
      '${l10n.waveGeneratorIgnoreFlagCarriers}: ${l10n.pluginDisabled}',
      l10n.waveGeneratorEmptyPool,
    ]) {
      expect(_chip(label), findsOneWidget);
    }
    expect(find.textContaining(l10n.waveGeneratorSpawnColStart), findsNothing);
    expect(find.textContaining(l10n.waveGeneratorSpawnColEnd), findsNothing);
    expect(jsonEncode(level.toJson()), original);
    expect(tester.takeException(), isNull);
  });

  for (final malformed in [false, true]) {
    testWidgets(
      '${malformed ? 'malformed' : 'absent'} generator leaves no overview content',
      (tester) async {
        final level = _level(
          data: malformed ? {'Waves': 'invalid waves'} : null,
        );
        final original = jsonEncode(level.toJson());
        final l10n = lookupAppLocalizations(const Locale('en'));
        await _pumpCard(tester, level);

        expect(find.byType(OverviewInfoChip), findsNothing);
        expect(
          find.text(l10n.moduleTitle_WaveGeneratorProperties),
          findsNothing,
        );
        expect(tester.getSize(find.byKey(_cardKey)).height, 0);
        expect(jsonEncode(level.toJson()), original);
        expect(tester.takeException(), isNull);
      },
    );
  }
}
