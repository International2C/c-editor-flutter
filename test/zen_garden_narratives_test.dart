import 'package:c_editor/data/narrative_catalog.dart';
import 'package:c_editor/l10n/app_localizations.dart';
import 'package:c_editor/screens/select/narrative_preview_screen.dart';
import 'package:c_editor/screens/select/narrative_selection_screen.dart';
import 'package:c_editor/utils/selection_view_memory.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

const _tutorialIds = <String>[
  'TUTORIAL_ZENGARDEN_SHOP',
  'TUTORIAL_ZENGARDEN_PLANT_STEP1',
  'TUTORIAL_ZENGARDEN_PLANT_STEP2',
  'TUTORIAL_ZENGARDEN_PLANT_STEP3',
  'TUTORIAL_ZENGARDEN_PLANT_STEP4',
  'TUTORIAL_ZENGARDEN_ORDER_STEP1',
  'TUTORIAL_ZENGARDEN_ORDER_STEP2',
  'TUTORIAL_ZENGARDEN_ORDER_STEP3',
];

const _internationalNumbers = <String, String>{
  'ZEN_GARDEN_MARIGOLD_TUTORIAL_WELCOME': '4.4.4',
  'ZEN_GARDEN_MARIGOLD_TUTORIAL_SPEED_UP': '4.4.3',
  'ZEN_GARDEN_INTRO_TUTORIAL_SPEED_UP': '4.4.1',
  'ZEN_GARDEN_INTRO_TUTORIAL_WELCOME': '4.4.2',
};

const _chineseSpeech = <String, String>{
  'NARRATIVE_TUTORIAL_ZENGARDEN_SHOP_1': '欢迎来到禅境花园！这里的植物都等着你来照顾呢。',
  'NARRATIVE_TUTORIAL_ZENGARDEN_SHOP_2': '先去右边的花园商店看看吧，那里能买到照料植物需要的道具！',
  'NARRATIVE_TUTORIAL_ZENGARDEN_PLANT_STEP1_1':
      '这株植物口渴了，看到它头上的气泡了吗？点一下气泡就能给它浇水。',
  'NARRATIVE_TUTORIAL_ZENGARDEN_PLANT_STEP2_1': '照顾植物会掉出金币，点一下金币就能把它收进口袋。',
  'NARRATIVE_TUTORIAL_ZENGARDEN_PLANT_STEP3_1':
      '浇完水，还要给植物补充营养。看到肥料气泡时，点一下就能施肥，让它继续长大！',
  'NARRATIVE_TUTORIAL_ZENGARDEN_PLANT_STEP4_1':
      '看，我们的花园伙伴来了！它会自己走过去，帮你收集植物掉落的金币。',
  'NARRATIVE_TUTORIAL_ZENGARDEN_PLANT_STEP4_2': '这次不用点击金币，等它把金币捡起来吧！',
  'NARRATIVE_TUTORIAL_ZENGARDEN_ORDER_STEP1_1': '照顾好植物，还能完成花园订单。点击右边的订单按钮看看吧！',
  'NARRATIVE_TUTORIAL_ZENGARDEN_ORDER_STEP2_1': '看，订单奖励已经收好了！现在点击关闭按钮，先回花园吧。',
  'NARRATIVE_TUTORIAL_ZENGARDEN_ORDER_STEP3_1': '以后记得来看看花园订单，照顾植物的同时还能领取更多奖励！',
};

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();

  setUp(() {
    NarrativeCatalog.clearCacheForTesting();
    SelectionViewMemoryStore.clear();
  });

  test(
    'Zen Garden tutorials keep their invocation values and game line keys',
    () async {
      for (final (language, speaker, playful, internationalMarker) in [
        ('zh', '疯狂戴夫', '顽皮', '（国际版）'),
        ('en', 'Crazy Dave', 'playful', ' (International)'),
        ('ru', 'Безумный Дейв', 'игриво', ' (Международная версия)'),
      ]) {
        final catalog = await NarrativeCatalog.load(Locale(language));
        final garden = catalog.entriesForSection(NarrativeSectionId.zenGarden);
        expect(garden.map((entry) => entry.groupId), [
          ..._tutorialIds,
          ..._internationalNumbers.keys,
        ], reason: language);

        for (var index = 0; index < _tutorialIds.length; index++) {
          final id = _tutorialIds[index];
          final entry = garden[index];
          expect(entry.id, id);
          expect(entry.value, id);
          expect(entry.value, isA<String>());
          expect(entry.number, '4.4.${index + 5}');
          expect(entry.category, NarrativeCategory.otherModes);
          expect(catalog.displayCategory(entry), NarrativeCategory.otherModes);
          expect(
            entry.iconAsset,
            'assets/images/round_icons/Mode_ZenGarden.webp',
          );
          final isWatering = id == 'TUTORIAL_ZENGARDEN_PLANT_STEP1';
          final npc = isWatering ? 'zengardencrazydaveright' : 'crazydave';
          expect(entry.characters, [npc]);
          expect(entry.selectable, isTrue);
          expect(entry.title, isNot(contains(internationalMarker)));

          final speechCount =
              id == 'TUTORIAL_ZENGARDEN_SHOP' ||
                  id == 'TUTORIAL_ZENGARDEN_PLANT_STEP4'
              ? 2
              : 1;
          expect(entry.lines.map((line) => line.kind), [
            NarrativeLineKind.stage,
            for (var line = 0; line < speechCount; line++)
              NarrativeLineKind.speech,
            NarrativeLineKind.stage,
          ]);
          expect(entry.lines.map((line) => line.key), [
            'NARRATIVE_${id}_1',
            for (var line = 1; line <= speechCount; line++)
              'NARRATIVE_${id}_$line',
            'NARRATIVE_${id}_${isWatering ? 1 : speechCount + 1}',
          ]);
          expect(entry.lines.first.text, isNotEmpty);
          expect(entry.lines.last.text, isNotEmpty);
          final speech = entry.lines
              .where((line) => line.kind == NarrativeLineKind.speech)
              .toList();
          final hasPlayfulOpening = const {
            'TUTORIAL_ZENGARDEN_SHOP',
            'TUTORIAL_ZENGARDEN_PLANT_STEP4',
            'TUTORIAL_ZENGARDEN_ORDER_STEP2',
          }.contains(id);
          for (var line = 0; line < speech.length; line++) {
            expect(speech[line].npc, npc);
            expect(speech[line].speaker, speaker);
            expect(speech[line].text, isNotEmpty);
            expect(
              speech[line].emotion,
              hasPlayfulOpening && line == 0 ? playful : isNull,
            );
          }
          if (isWatering) {
            expect(entry.lines.map((line) => line.npc), [null, npc, null]);
            expect(entry.lines.every((line) => line.emotion == null), isTrue);
          }

          // The field stores the group invocation, never a NARRATIVE_ line key.
          expect(catalog.findByValue(id), same(entry));
          for (final line in entry.lines) {
            expect(catalog.findByValue(line.key), isNull);
          }
        }

        for (final original in _internationalNumbers.entries) {
          final entry = catalog.findByValue(original.key)!;
          expect(entry.groupId, original.key);
          expect(entry.id, original.key);
          expect(entry.value, original.key);
          expect(entry.number, original.value);
          expect(entry.title, endsWith(internationalMarker));
        }
        final lines = garden
            .take(_tutorialIds.length)
            .expand((entry) => entry.lines)
            .toList();
        expect(lines, hasLength(26));
        expect(lines.map((line) => line.key).toSet(), hasLength(17));
        expect(lines.first.key, 'NARRATIVE_TUTORIAL_ZENGARDEN_SHOP_1');
        expect(lines.last.key, 'NARRATIVE_TUTORIAL_ZENGARDEN_ORDER_STEP3_2');
      }
    },
  );

  test(
    'Chinese Zen Garden speech preserves the supplied wording verbatim',
    () async {
      final catalog = await NarrativeCatalog.load(const Locale('zh'));
      expect(
        catalog.findByValue('TUTORIAL_ZENGARDEN_PLANT_STEP1')!.title,
        '禅境花园 - 浇水教学',
      );
      expect(
        catalog.findByValue('TUTORIAL_ZENGARDEN_PLANT_STEP2')!.title,
        '禅境花园 - 金币收集教学',
      );
      final speech = <String, String>{};
      for (final id in _tutorialIds) {
        final entry = catalog.findByValue(id)!;
        expect(entry.lines.first.text, '（疯狂戴夫登场。）');
        expect(entry.lines.last.text, '（疯狂戴夫离场。）');
        for (final line in entry.lines.where(
          (line) => line.kind == NarrativeLineKind.speech,
        )) {
          speech[line.key] = line.text;
        }
      }
      expect(speech, _chineseSpeech);
    },
  );

  test(
    'Zen Garden ID, speech, and Dave searches preserve tutorial order',
    () async {
      for (final (language, speaker) in [
        ('zh', '疯狂戴夫'),
        ('en', 'Crazy Dave'),
        ('ru', 'Безумный Дейв'),
      ]) {
        final catalog = await NarrativeCatalog.load(Locale(language));
        for (final category in [
          NarrativeCategory.all,
          NarrativeCategory.otherModes,
        ]) {
          expect(
            searchNarratives(
              catalog,
              category,
              'TUTORIAL_ZENGARDEN_',
            ).byTitle.map((entry) => entry.groupId),
            _tutorialIds,
            reason: '$language/$category',
          );
          for (final query in ['crazydave', speaker]) {
            expect(
              searchNarratives(catalog, category, query).bySpeaker
                  .map((entry) => entry.groupId)
                  .where(_tutorialIds.contains),
              _tutorialIds,
              reason: '$language/$category/$query',
            );
          }
          for (final id in _tutorialIds) {
            expect(
              searchNarratives(
                catalog,
                category,
                id,
              ).byTitle.map((entry) => entry.value),
              [id],
            );
            final speech = catalog
                .findByValue(id)!
                .lines
                .where((line) => line.kind == NarrativeLineKind.speech);
            for (final line in speech) {
              expect(
                searchNarratives(
                  catalog,
                  category,
                  line.text,
                ).byContent.map((entry) => entry.value),
                contains(id),
                reason: '$language/${line.key}',
              );
            }
          }
        }
      }

      final zh = await NarrativeCatalog.load(const Locale('zh'));
      expect(
        searchNarratives(
          zh,
          NarrativeCategory.otherModes,
          '花园',
        ).byContent.map((entry) => entry.groupId).where(_tutorialIds.contains),
        [
          'TUTORIAL_ZENGARDEN_SHOP',
          'TUTORIAL_ZENGARDEN_PLANT_STEP4',
          'TUTORIAL_ZENGARDEN_ORDER_STEP1',
          'TUTORIAL_ZENGARDEN_ORDER_STEP2',
          'TUTORIAL_ZENGARDEN_ORDER_STEP3',
        ],
      );
    },
  );

  testWidgets('Zen Garden preview selects the group value from the picker', (
    tester,
  ) async {
    final catalog = await NarrativeCatalog.load(const Locale('zh'));
    final entry = catalog.findByValue('TUTORIAL_ZENGARDEN_PLANT_STEP1')!;
    final selections = <Object?>[];
    await tester.pumpWidget(
      MaterialApp(
        locale: const Locale('zh'),
        supportedLocales: AppLocalizations.supportedLocales,
        localizationsDelegates: AppLocalizations.localizationsDelegates,
        home: NarrativeSelectionScreen(
          catalog: catalog,
          currentValue: null,
          stateBucketId: 'zen-garden-preview-selection',
          onSelected: selections.add,
        ),
      ),
    );
    await tester.pumpAndSettle();
    await tester.enterText(find.byType(TextField), entry.id);
    await tester.pumpAndSettle();

    final card = find.ancestor(
      of: find.byWidgetPredicate(
        (widget) => widget is Text && widget.data == entry.title,
      ),
      matching: find.byType(Card),
    );
    expect(card, findsOneWidget);
    expect(
      find.byWidgetPredicate(
        (widget) => widget is Text && widget.data == entry.number,
      ),
      findsNothing,
    );
    await tester.tap(
      find.descendant(of: card, matching: find.byIcon(Icons.info_outline)),
    );
    await tester.pumpAndSettle();

    expect(find.byType(NarrativePreviewScreen), findsOneWidget);
    expect(selections, isEmpty);
    expect(find.byType(NarrativeLineView), findsNWidgets(3));
    for (final line in entry.lines.where(
      (line) => line.kind == NarrativeLineKind.speech,
    )) {
      expect(
        find.byWidgetPredicate(
          (widget) => widget is Text && widget.data == line.text,
        ),
        findsOneWidget,
      );
    }
    expect(
      find.byWidgetPredicate(
        (widget) => widget is Text && widget.data == entry.number,
      ),
      findsNothing,
    );
    await tester.tap(
      find.widgetWithText(FloatingActionButton, catalog.strings.selectDialogue),
    );
    await tester.pumpAndSettle();

    expect(selections, ['TUTORIAL_ZENGARDEN_PLANT_STEP1']);
    expect(find.byType(NarrativePreviewScreen), findsNothing);
    expect(tester.takeException(), isNull);
  });
}
