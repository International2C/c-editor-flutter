import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:c_editor/data/narrative_catalog.dart';
import 'package:c_editor/data/pvz_models.dart';
import 'package:c_editor/l10n/app_localizations.dart';
import 'package:c_editor/screens/editor/basic_info_screen.dart';
import 'package:c_editor/screens/select/narrative_selection_screen.dart';
import 'package:c_editor/utils/selection_view_memory.dart';
import 'package:c_editor/widgets/asset_image.dart';

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();

  setUp(() {
    NarrativeCatalog.clearCacheForTesting();
    SelectionViewMemoryStore.clear();
  });

  testWidgets('basic info selects integer, string, and no-dialogue values', (
    tester,
  ) async {
    final levelDef = LevelDefinitionData();
    var changeCount = 0;

    await tester.pumpWidget(
      MaterialApp(
        locale: const Locale('zh'),
        supportedLocales: AppLocalizations.supportedLocales,
        localizationsDelegates: AppLocalizations.localizationsDelegates,
        home: BasicInfoScreen(
          levelFile: PvzLevelFile(objects: []),
          levelDef: levelDef,
          onBack: () {},
          onStageTap: null,
          onChanged: () => changeCount++,
        ),
      ),
    );
    await tester.pumpAndSettle();

    expect(
      find.byKey(const ValueKey('narrative-settings-section')),
      findsOneWidget,
    );
    expect(find.text('无对话'), findsNWidgets(4));
    double? previousBottom;
    for (final (field, label) in const [
      ('FirstIntroNarrative', '关卡首次开始前对话'),
      ('FirstOutroNarrative', '关卡首次胜利后对话'),
      ('ReplayIntroNarrative', '关卡再次开始前对话'),
      ('ReplayOutroNarrative', '关卡再次胜利后对话'),
    ]) {
      final card = find.byKey(ValueKey('narrative-setting-$field'));
      expect(
        find.descendant(of: card, matching: find.text('$label ($field)')),
        findsOneWidget,
      );
      final bounds = tester.getRect(card);
      if (previousBottom != null) {
        expect(bounds.top, greaterThanOrEqualTo(previousBottom));
      }
      previousBottom = bounds.bottom;
    }

    await tester.ensureVisible(
      find.byKey(const ValueKey('narrative-setting-FirstIntroNarrative')),
    );
    await tester.tap(
      find.byKey(const ValueKey('narrative-setting-FirstIntroNarrative')),
    );
    await tester.pumpAndSettle();

    for (final tag in const ['全部', '主线世界', '回忆之旅', '其他模式', '系统教学']) {
      expect(find.text(tag), findsOneWidget);
    }
    expect(find.text('铲子引导'), findsOneWidget);

    await tester.tap(find.text('铲子引导'));
    await tester.pumpAndSettle();
    expect(levelDef.firstIntroNarrative, 1000300);
    expect(levelDef.firstIntroNarrative, isA<int>());

    await tester.ensureVisible(
      find.byKey(const ValueKey('narrative-setting-FirstOutroNarrative')),
    );
    await tester.tap(
      find.byKey(const ValueKey('narrative-setting-FirstOutroNarrative')),
    );
    await tester.pumpAndSettle();

    await tester.enterText(find.byType(TextField).first, '能量豆收集引导');
    await tester.pumpAndSettle();
    expect(find.textContaining('按剧情名称（1条）'), findsOneWidget);
    await tester.tap(find.text('能量豆收集引导（未使用）'));
    await tester.pumpAndSettle();
    expect(levelDef.firstOutroNarrative, 'FRESHINTRO_COLLECT_INTRO');
    expect(levelDef.firstOutroNarrative, isA<String>());
    expect(levelDef.firstIntroNarrative, 1000300);
    expect(levelDef.replayIntroNarrative, isNull);
    expect(levelDef.replayOutroNarrative, isNull);

    await tester.ensureVisible(
      find.byKey(const ValueKey('narrative-setting-FirstIntroNarrative')),
    );
    await tester.tap(
      find.byKey(const ValueKey('narrative-setting-FirstIntroNarrative')),
    );
    await tester.pumpAndSettle();
    await tester.tap(find.byIcon(Icons.clear));
    await tester.pumpAndSettle();
    await tester.tap(find.text('无对话'));
    await tester.pumpAndSettle();
    expect(levelDef.firstIntroNarrative, isNull);
    expect(levelDef.firstOutroNarrative, 'FRESHINTRO_COLLECT_INTRO');
    expect(levelDef.replayIntroNarrative, isNull);
    expect(levelDef.replayOutroNarrative, isNull);
    expect(changeCount, 3);
    expect(tester.takeException(), isNull);
  });

  testWidgets('replay narratives select and clear independent native fields', (
    tester,
  ) async {
    const initialIntro = 4000;
    const initialOutro = 'PVZ1_S32_13_H_INTRO';
    const selectedIntro = 1000450;
    const selectedOutro = 'S34_060_KLOTSKI_HINT';
    const futurePolicy = {
      'resume': true,
      'checkpoints': [1, 3],
    };
    final original = <String, dynamic>{
      'FirstIntroNarrative': 1000300,
      'FirstOutroNarrative': 'FRESHINTRO_COLLECT_INTRO',
      'ReplayIntroNarrative': initialIntro,
      'ReplayOutroNarrative': initialOutro,
      'FutureNarrativePolicy': futurePolicy,
    };
    final definitionObject = PvzObject(
      aliases: ['LevelDefinition'],
      objClass: 'LevelDefinition',
      objData: original,
    );
    final levelFile = PvzLevelFile(objects: [definitionObject]);
    final levelDef = LevelDefinitionData.fromJson(original);
    final catalog = await NarrativeCatalog.load(const Locale('zh'));
    var changes = 0;
    await tester.pumpWidget(
      MaterialApp(
        locale: const Locale('zh'),
        supportedLocales: AppLocalizations.supportedLocales,
        localizationsDelegates: AppLocalizations.localizationsDelegates,
        home: BasicInfoScreen(
          levelFile: levelFile,
          levelDef: levelDef,
          onBack: () {},
          onStageTap: null,
          onChanged: () => changes++,
        ),
      ),
    );
    await tester.pumpAndSettle();

    void expectState({
      required Object? intro,
      required Object? outro,
      required int changeCount,
    }) {
      expect(levelDef.firstIntroNarrative, 1000300);
      expect(levelDef.firstOutroNarrative, 'FRESHINTRO_COLLECT_INTRO');
      expect(levelDef.replayIntroNarrative, intro);
      expect(levelDef.replayOutroNarrative, outro);
      for (final data in [
        levelDef.toJson(),
        Map<String, dynamic>.from(definitionObject.objData as Map),
      ]) {
        expect(data['FirstIntroNarrative'], 1000300);
        expect(data['FirstOutroNarrative'], 'FRESHINTRO_COLLECT_INTRO');
        if (intro == null) {
          expect(data, isNot(contains('ReplayIntroNarrative')));
        } else {
          expect(data['ReplayIntroNarrative'], intro);
          expect(data['ReplayIntroNarrative'], isA<int>());
        }
        if (outro == null) {
          expect(data, isNot(contains('ReplayOutroNarrative')));
        } else {
          expect(data['ReplayOutroNarrative'], outro);
          expect(data['ReplayOutroNarrative'], isA<String>());
        }
        expect(data['FutureNarrativePolicy'], futurePolicy);
      }
      expect(levelDef.extraFields, isNot(contains('ReplayIntroNarrative')));
      expect(levelDef.extraFields, isNot(contains('ReplayOutroNarrative')));
      expect(changes, changeCount);
    }

    Future<void> openSetting(String field, Object? currentValue) async {
      final card = find.byKey(ValueKey('narrative-setting-$field'));
      await tester.ensureVisible(card);
      await tester.tap(card);
      await tester.pumpAndSettle();
      expect(
        tester
            .widget<NarrativeSelectionScreen>(
              find.byType(NarrativeSelectionScreen),
            )
            .currentValue,
        currentValue,
      );
    }

    Future<void> selectNarrative(Object value) async {
      final entry = catalog.findByValue(value)!;
      await tester.enterText(find.byType(TextField).first, entry.id);
      await tester.pumpAndSettle();
      final result = find.byKey(
        ValueKey('narrative-search-title-${entry.groupId}'),
      );
      await tester.ensureVisible(result);
      await tester.tap(result);
      await tester.pumpAndSettle();
      expect(find.byType(NarrativeSelectionScreen), findsNothing);
    }

    Future<void> clearNarrative(String field, Object currentValue) async {
      await openSetting(field, currentValue);
      await tester.enterText(find.byType(TextField).first, '');
      await tester.pumpAndSettle();
      final noDialogue = find.text(catalog.strings.noDialogue);
      await tester.ensureVisible(noDialogue);
      await tester.tap(noDialogue);
      await tester.pumpAndSettle();
    }

    expectState(intro: initialIntro, outro: initialOutro, changeCount: 0);
    await openSetting('ReplayIntroNarrative', initialIntro);
    await selectNarrative(selectedIntro);
    expectState(intro: selectedIntro, outro: initialOutro, changeCount: 1);
    expect(
      find.descendant(
        of: find.byKey(
          const ValueKey('narrative-setting-ReplayIntroNarrative'),
        ),
        matching: find.text(catalog.findByValue(selectedIntro)!.title),
      ),
      findsOneWidget,
    );

    await openSetting('ReplayOutroNarrative', initialOutro);
    await selectNarrative(selectedOutro);
    expectState(intro: selectedIntro, outro: selectedOutro, changeCount: 2);
    expect(
      find.descendant(
        of: find.byKey(
          const ValueKey('narrative-setting-ReplayOutroNarrative'),
        ),
        matching: find.text(catalog.findByValue(selectedOutro)!.title),
      ),
      findsOneWidget,
    );

    await openSetting('ReplayIntroNarrative', selectedIntro);
    await tester.enterText(find.byType(TextField).first, 'cancel this search');
    await tester.pumpAndSettle();
    await tester.tap(find.byType(BackButton));
    await tester.pumpAndSettle();
    expectState(intro: selectedIntro, outro: selectedOutro, changeCount: 2);

    await clearNarrative('ReplayIntroNarrative', selectedIntro);
    expectState(intro: null, outro: selectedOutro, changeCount: 3);
    await clearNarrative('ReplayOutroNarrative', selectedOutro);
    expectState(intro: null, outro: null, changeCount: 4);
    for (final field in ['ReplayIntroNarrative', 'ReplayOutroNarrative']) {
      expect(
        find.descendant(
          of: find.byKey(ValueKey('narrative-setting-$field')),
          matching: find.text(catalog.strings.noDialogue),
        ),
        findsOneWidget,
      );
    }
    expect(tester.takeException(), isNull);
  });

  testWidgets('info button opens dialogue content without selecting it', (
    tester,
  ) async {
    final catalog = await NarrativeCatalog.load(const Locale('zh'));
    final entry = catalog.dialogues.first;

    await tester.pumpWidget(
      MaterialApp(
        locale: const Locale('zh'),
        supportedLocales: AppLocalizations.supportedLocales,
        localizationsDelegates: AppLocalizations.localizationsDelegates,
        home: Builder(
          builder: (context) => Scaffold(
            body: Center(
              child: FilledButton(
                onPressed: () => Navigator.of(context).push(
                  MaterialPageRoute<void>(
                    builder: (_) => _PickerHost(catalog: catalog),
                  ),
                ),
                child: const Text('open'),
              ),
            ),
          ),
        ),
      ),
    );
    await tester.tap(find.text('open'));
    await tester.pumpAndSettle();

    expect(find.textContaining('${entry.number} ·'), findsNothing);
    expect(find.text(entry.id), findsOneWidget);

    await tester.tap(find.byIcon(Icons.info_outline).first);
    await tester.pumpAndSettle();
    expect(find.text('剧情内容'), findsOneWidget);
    expect(find.text(entry.title), findsOneWidget);
    expect(find.textContaining('${entry.number} ·'), findsNothing);
    expect(find.text('调用值: ${entry.id}'), findsOneWidget);
    expect(find.text('那些豌豆射手被迷惑了，会挡住道路。'), findsOneWidget);
    expect(find.byKey(const ValueKey('npc-avatar-crazydave')), findsWidgets);
    expect(tester.takeException(), isNull);
  });

  testWidgets('unknown narrative rawId uses the shared unknown image', (
    tester,
  ) async {
    final levelDef = LevelDefinitionData()
      ..firstIntroNarrative = 'UNKNOWN_NARRATIVE_RAW_ID';

    await tester.pumpWidget(
      MaterialApp(
        locale: const Locale('zh'),
        supportedLocales: AppLocalizations.supportedLocales,
        localizationsDelegates: AppLocalizations.localizationsDelegates,
        home: BasicInfoScreen(
          levelFile: PvzLevelFile(objects: []),
          levelDef: levelDef,
          onBack: () {},
          onStageTap: null,
          onChanged: () {},
        ),
      ),
    );
    await tester.pumpAndSettle();

    final settingCard = find.byKey(
      const ValueKey('narrative-setting-FirstIntroNarrative'),
    );
    await tester.ensureVisible(settingCard);
    final image = tester.widget<AssetImageWidget>(
      find.descendant(of: settingCard, matching: find.byType(AssetImageWidget)),
    );
    expect(image.assetPath, 'assets/images/others/unknown.webp');
    expect(find.text('UNKNOWN_NARRATIVE_RAW_ID'), findsOneWidget);
    expect(tester.takeException(), isNull);
  });
}

class _PickerHost extends StatelessWidget {
  const _PickerHost({required this.catalog});

  final NarrativeCatalog catalog;

  @override
  Widget build(BuildContext context) {
    return NarrativeSelectionScreen(
      catalog: catalog,
      currentValue: null,
      onSelected: (_) {},
    );
  }
}
