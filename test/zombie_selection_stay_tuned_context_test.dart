import 'package:c_editor/data/repository/zombie_repository.dart';
import 'package:c_editor/l10n/app_localizations.dart';
import 'package:c_editor/screens/select/zombie_selection_screen.dart';
import 'package:c_editor/widgets/selection_grid_confirmation.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();

  setUpAll(() async {
    SharedPreferences.setMockInitialValues({});
    await ZombieRepository().init();
  });

  test('stay-tuned belongs to both worlds and stays last in each filter', () {
    final repo = ZombieRepository();
    final placeholder = repo.getZombieById('stay_tuned')!;
    expect(
      placeholder.tags,
      containsAll([ZombieTag.taleZCorp, ZombieTag.roman]),
    );
    expect(placeholder.tags, isNot(contains(ZombieTag.moon)));
    for (final tag in [ZombieTag.taleZCorp, ZombieTag.roman, ZombieTag.all]) {
      final results = repo.search('', tag, ZombieCategory.main);
      expect(results.last.id, 'stay_tuned');
      expect(
        results.where((zombie) => zombie.id == 'stay_tuned'),
        hasLength(1),
      );
    }
  });

  test('Viking announcement and Roman tag use the requested Chinese copy', () {
    final zh = lookupAppLocalizations(const Locale('zh'));
    expect(zh.zombieTagRoman, '罗马/维京');
    expect(zh.stayTunedRomanZombieBlockedTitle, '经典回归！');
    expect(zh.stayTunedRomanZombieBlockedMessage, '维京秘境即将于春节版本推出，敬请关注！');
    for (final locale in ['en', 'ru']) {
      final l10n = lookupAppLocalizations(Locale(locale));
      expect(l10n.stayTunedRomanZombieBlockedTitle, isNotEmpty);
      expect(l10n.stayTunedRomanZombieBlockedMessage, isNotEmpty);
    }
  });

  for (final mode in ['single', 'multi', 'duplicates']) {
    testWidgets('$mode stay-tuned dialog follows the active world filter', (
      tester,
    ) async {
      tester.view.physicalSize = const Size(1400, 900);
      tester.view.devicePixelRatio = 1;
      addTearDown(tester.view.reset);

      final zh = lookupAppLocalizations(const Locale('zh'));
      final singleSelections = <String>[];
      final multiSelections = <List<String>>[];
      final isMulti = mode != 'single';
      await tester.pumpWidget(
        MaterialApp(
          locale: const Locale('zh'),
          localizationsDelegates: AppLocalizations.localizationsDelegates,
          supportedLocales: AppLocalizations.supportedLocales,
          home: ZombieSelectionScreen(
            stateBucketId: 'stay-tuned-world-$mode',
            multiSelect: isMulti,
            allowDuplicateSelection: mode == 'duplicates',
            initialSelectedIds: const ['stay_tuned'],
            onZombieSelected: singleSelections.add,
            onMultiZombieSelected: (ids) => multiSelections.add(ids),
            onBack: () {},
          ),
        ),
      );
      await tester.pumpAndSettle();
      await tester.enterText(find.byType(TextField).first, 'stay_tuned');
      await tester.pumpAndSettle();

      Future<void> expectBlocked(String title, String message) async {
        final placeholder = find.byWidgetPredicate(
          (widget) => widget is Text && widget.data == 'stay_tuned',
          description: 'stay-tuned grid label',
        );
        expect(placeholder, findsOneWidget);
        expect(
          find.ancestor(
            of: placeholder,
            matching: find.byWidgetPredicate(
              (widget) => widget is Opacity && widget.opacity == 0.5,
            ),
          ),
          findsOneWidget,
        );
        await tester.tap(placeholder);
        await tester.pumpAndSettle();
        expect(find.text(title), findsOneWidget);
        expect(find.text(message), findsOneWidget);
        expect(singleSelections, isEmpty);
        expect(multiSelections, everyElement(isEmpty));
        await tester.tap(find.text(zh.ok));
        await tester.pumpAndSettle();
        expect(
          tester
              .widget<TextField>(find.byType(TextField).first)
              .controller!
              .text,
          'stay_tuned',
        );

        if (isMulti) {
          expect(
            tester
                .widget<SelectionGridSelectAllButton>(
                  find.byType(SelectionGridSelectAllButton),
                )
                .onPressed,
            isNull,
          );
          await tester.tap(find.byType(FloatingActionButton));
          await tester.pumpAndSettle();
          expect(multiSelections.last, isEmpty);
        }
      }

      for (final (tag, title, message) in [
        (
          ZombieTag.roman,
          zh.stayTunedRomanZombieBlockedTitle,
          zh.stayTunedRomanZombieBlockedMessage,
        ),
        (
          ZombieTag.taleZCorp,
          zh.stayTunedTaleZCorpZombieBlockedTitle,
          zh.stayTunedTaleZCorpZombieBlockedMessage,
        ),
        (
          ZombieTag.all,
          zh.stayTunedZombieBlockedTitle,
          zh.stayTunedZombieBlockedMessage,
        ),
      ]) {
        final tab = find.text(tag.localizedLabel(zh));
        await tester.ensureVisible(tab);
        await tester.tap(tab);
        await tester.pumpAndSettle();
        await expectBlocked(title, message);
      }

      await tester.tap(find.text(zh.zombieCategorySize));
      await tester.pumpAndSettle();
      await expectBlocked(
        zh.stayTunedZombieBlockedTitle,
        zh.stayTunedZombieBlockedMessage,
      );
      expect(singleSelections, isEmpty);
      expect(tester.takeException(), isNull);
    });
  }
}
