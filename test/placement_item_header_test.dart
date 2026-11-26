import 'package:c_editor/l10n/app_localizations.dart';
import 'package:c_editor/widgets/placement_item_header.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

void main() {
  for (final language in ['zh', 'en', 'ru']) {
    for (final width in [296.0, 1000.0]) {
      for (final scale in [1.0, 2.0]) {
        testWidgets(
          '$language header keeps names and touch targets usable at $width scale $scale',
          (tester) async {
            tester.view.physicalSize = Size(width, 1200);
            tester.view.devicePixelRatio = 1;
            addTearDown(tester.view.reset);
            final title = switch (language) {
              'zh' => '巫师坩埚',
              'ru' => 'Котёл волшебника',
              _ => 'Wizard Cauldron',
            };
            var copies = 0;
            var deletions = 0;
            await tester.pumpWidget(
              MaterialApp(
                locale: Locale(language),
                localizationsDelegates: AppLocalizations.localizationsDelegates,
                supportedLocales: AppLocalizations.supportedLocales,
                builder: (context, child) => MediaQuery(
                  data: MediaQuery.of(
                    context,
                  ).copyWith(textScaler: TextScaler.linear(scale)),
                  child: child!,
                ),
                home: Scaffold(
                  body: SingleChildScrollView(
                    child: Padding(
                      padding: const EdgeInsets.all(16),
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.stretch,
                        children: [
                          PlacementItemHeader(
                            icon: const Icon(Icons.science),
                            title: title,
                            subtitle: 'wizard_crucible',
                            onCopy: () => copies++,
                            onDelete: () => deletions++,
                            deleteKey: const ValueKey('deleteHeaderItem'),
                          ),
                          const SizedBox(height: 16),
                          const TextField(key: ValueKey('firstItemParameter')),
                        ],
                      ),
                    ),
                  ),
                ),
              ),
            );
            await tester.pumpAndSettle();
            final name = tester.getRect(find.text(title));
            final code = tester.getRect(find.text('wizard_crucible'));
            final copy = find.byKey(const ValueKey('placementCopy'));
            final remove = find.byKey(const ValueKey('deleteHeaderItem'));
            final copyRect = tester.getRect(copy);
            final removeRect = tester.getRect(remove);
            final parameter = tester.getRect(
              find.byKey(const ValueKey('firstItemParameter')),
            );
            final identityWidth = tester
                .getSize(
                  find
                      .ancestor(
                        of: find.text(title),
                        matching: find.byType(Column),
                      )
                      .first,
                )
                .width;
            expect(identityWidth, greaterThan(width == 296 ? 170 : 240));
            expect(name.width, lessThanOrEqualTo(identityWidth));
            expect(code.width, lessThanOrEqualTo(identityWidth));
            expect(copyRect.size, const Size(48, 48));
            expect(removeRect.size, const Size(48, 48));
            expect(removeRect.left - copyRect.right, greaterThanOrEqualTo(12));
            expect(copyRect.bottom, lessThan(parameter.top));
            expect(removeRect.bottom, lessThan(parameter.top));
            expect(copyRect.overlaps(name), isFalse);
            expect(removeRect.overlaps(code), isFalse);
            await tester.tap(copy);
            await tester.tap(remove);
            expect(copies, 1);
            expect(deletions, 1);
            expect(tester.takeException(), isNull);
          },
        );
      }
    }
  }
}
