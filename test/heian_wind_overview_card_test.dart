import 'dart:convert';

import 'package:c_editor/data/pvz_models.dart';
import 'package:c_editor/l10n/app_localizations.dart';
import 'package:c_editor/screens/level_overview/heian_wind_overview_card.dart';
import 'package:c_editor/screens/level_overview/overview_info_row.dart';
import 'package:flutter/material.dart';
import 'package:flutter/rendering.dart';
import 'package:flutter_test/flutter_test.dart';

PvzLevelFile _level(List<dynamic> appearances) => PvzLevelFile(
  objects: [
    PvzObject(
      aliases: ['Wind'],
      objClass: 'HeianWindModuleProperties',
      objData: {
        'WaveWindInfos': appearances,
        'FutureModuleField': {'preserve': true},
      },
    ),
  ],
);

Future<void> _pumpCard(
  WidgetTester tester,
  PvzLevelFile level, {
  Brightness brightness = Brightness.light,
  String language = 'ru',
}) => tester.pumpWidget(
  MaterialApp(
    locale: Locale(language),
    localizationsDelegates: AppLocalizations.localizationsDelegates,
    supportedLocales: AppLocalizations.supportedLocales,
    theme: ThemeData(brightness: brightness),
    builder: (context, child) => MediaQuery(
      data: MediaQuery.of(context).copyWith(textScaler: TextScaler.linear(2)),
      child: child!,
    ),
    home: Scaffold(
      body: SingleChildScrollView(
        child: HeianWindOverviewCard(levelFile: level),
      ),
    ),
  ),
);

void _expectNormalRow(WidgetTester tester, String label) {
  final finder = find.text(label);
  final text = tester.widget<Text>(finder);
  final context = tester.element(finder);
  final style = DefaultTextStyle.of(context).style.merge(text.style);
  expect(style.fontSize, 14);
  expect(style.fontWeight ?? FontWeight.normal, FontWeight.normal);
  expect(
    style.color,
    Theme.of(context).colorScheme.onSurface.withValues(alpha: 0.8),
  );
  final paragraph = tester.renderObject<RenderParagraph>(finder);
  expect(paragraph.didExceedMaxLines, isFalse);
  final visibleRuns = RegExp(r'\S+', unicode: true).allMatches(label).toList();
  expect(visibleRuns, isNotEmpty);
  // Soft-line-break whitespace can extend outside the painted line, so check
  // every visible run while retaining the existing subpixel glyph tolerance.
  for (final run in visibleRuns) {
    final reason = 'Label: $label; visible run: ${run.group(0)}';
    final boxes = paragraph.getBoxesForSelection(
      TextSelection(baseOffset: run.start, extentOffset: run.end),
    );
    expect(boxes, isNotEmpty, reason: reason);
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
  for (final language in ['zh', 'en', 'ru']) {
    for (final brightness in Brightness.values) {
      testWidgets(
        '$language wind appearances remain readable and read-only in $brightness',
        (tester) async {
          tester.view.devicePixelRatio = 1;
          tester.view.physicalSize = const Size(320, 900);
          addTearDown(tester.view.reset);
          final rows = [0, 1, 2, 3, 4, -1, 0, 4];
          final level = _level([
            {
              'WaveNumber': 0,
              'WindDelay': 7,
              'WindInfos': [
                for (final row in rows)
                  {'Row': row, 'Distance': 500, 'FutureWindField': 'keep'},
              ],
            },
            {
              'WaveNumber': 9,
              'WindInfos': [
                {'Row': 4},
              ],
            },
          ]);
          final before = jsonEncode(level.toJson());
          await _pumpCard(
            tester,
            level,
            brightness: brightness,
            language: language,
          );
          await tester.pumpAndSettle();
          final l10n = AppLocalizations.of(
            tester.element(find.byType(HeianWindOverviewCard)),
          )!;
          final firstLabel =
              '${l10n.customZombieWaveItem(1)}: '
              '${rows.map((row) => row == -1 ? l10n.all : l10n.rowN(row + 1)).join(', ')}';
          final secondLabel =
              '${l10n.customZombieWaveItem(10)}: ${l10n.rowN(5)}';
          expect(find.text(l10n.heianWind), findsOneWidget);
          expect(find.text(firstLabel), findsOneWidget);
          expect(find.text(secondLabel), findsOneWidget);
          expect(find.byType(OverviewInfoRow), findsNWidgets(2));
          final first = tester.getRect(
            find.byKey(const ValueKey('overviewHeianWindWave-0')),
          );
          final second = tester.getRect(
            find.byKey(const ValueKey('overviewHeianWindWave-1')),
          );
          expect(first.bottom, lessThanOrEqualTo(second.top));
          expect(first.left, closeTo(second.left, 0.5));
          expect(first.left, greaterThanOrEqualTo(0));
          expect(first.right, lessThanOrEqualTo(320));
          for (final label in [firstLabel, secondLabel]) {
            final row = find.byWidgetPredicate(
              (widget) => widget is OverviewInfoRow && widget.label == label,
            );
            expect(tester.widget<OverviewInfoRow>(row).icon, Icons.air);
            _expectNormalRow(tester, label);
          }
          expect(jsonEncode(level.toJson()), before);
          expect(tester.takeException(), isNull);
        },
      );
    }
  }

  testWidgets('absent and empty wind configurations produce no overview card', (
    tester,
  ) async {
    for (final level in [PvzLevelFile(objects: []), _level([])]) {
      await _pumpCard(tester, level);
      await tester.pumpAndSettle();
      expect(find.byType(OverviewInfoRow), findsNothing);
      expect(find.byIcon(Icons.air), findsNothing);
      expect(tester.takeException(), isNull);
    }
  });
}
