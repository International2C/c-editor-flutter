import 'dart:convert';

import 'package:c_editor/l10n/app_localizations.dart';
import 'package:c_editor/plugins/plugin_description_text.dart';
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';

void main() {
  for (final locale in ['zh', 'en', 'ru']) {
    for (final brightness in Brightness.values) {
      testWidgets('bundled $locale notice stays blue in $brightness', (
        tester,
      ) async {
        tester.view.physicalSize = const Size(360, 800);
        tester.view.devicePixelRatio = 1;
        addTearDown(tester.view.reset);
        final bundle =
            jsonDecode(
                  (await tester.runAsync(
                    () => rootBundle.loadString(
                      'lib/bundled_plugins/level_test_cplugin/assets/l10n/$locale.arb',
                    ),
                  ))!,
                )
                as Map<String, dynamic>;
        final description = bundle['pluginDescription'] as String;
        final notice = lookupAppLocalizations(
          Locale(locale),
        ).levelTestPackageUnavailable;
        expect(description, startsWith('[blue]$notice[/blue]\n\n'));
        await tester.pumpWidget(
          MaterialApp(
            theme: ThemeData(brightness: brightness),
            builder: (context, child) => MediaQuery(
              data: MediaQuery.of(
                context,
              ).copyWith(textScaler: const TextScaler.linear(1.8)),
              child: child!,
            ),
            home: Scaffold(
              body: SingleChildScrollView(
                padding: const EdgeInsets.all(20),
                child: PluginDescriptionText(description),
              ),
            ),
          ),
        );
        await tester.pumpAndSettle();
        final text = tester.widget<Text>(
          find.descendant(
            of: find.byType(PluginDescriptionText),
            matching: find.byType(Text),
          ),
        );
        final span = text.textSpan! as TextSpan;
        final first = span.children!.first as TextSpan;
        expect(first.text, notice);
        expect(
          first.style!.color,
          brightness == Brightness.dark
              ? Colors.blue.shade300
              : Colors.blue.shade700,
        );
        expect(first.recognizer, isNull);
        expect(span.toPlainText(), isNot(contains('[blue]')));
        expect(span.toPlainText(), isNot(contains('[/blue]')));
        expect(span.toPlainText(), contains('Archiver2c/pvz2c-dynamic'));
        expect(tester.takeException(), isNull);
      });
    }
  }

  testWidgets('ordinary and incomplete markup descriptions remain literal', (
    tester,
  ) async {
    const description = 'Other plugin: <b>plain</b> [blue]unfinished';
    await tester.pumpWidget(
      const MaterialApp(
        home: Scaffold(body: PluginDescriptionText(description, maxLines: 2)),
      ),
    );
    final text = tester.widget<Text>(find.text(description));
    expect(text.textSpan, isNull);
    expect(text.maxLines, 2);
  });

  testWidgets(
    'compact summaries keep the notice first and inherit line limit',
    (tester) async {
      await tester.pumpWidget(
        const MaterialApp(
          home: Scaffold(
            body: SizedBox(
              width: 200,
              child: PluginDescriptionText(
                '[blue]Notice for this plugin.[/blue]\n\nOriginal description.',
                maxLines: 2,
                overflow: TextOverflow.ellipsis,
              ),
            ),
          ),
        ),
      );
      final text = tester.widget<Text>(find.byType(Text));
      expect(
        text.textSpan!.toPlainText(),
        startsWith('Notice for this plugin.'),
      );
      expect(text.maxLines, 2);
      expect(text.overflow, TextOverflow.ellipsis);
      expect(tester.takeException(), isNull);
    },
  );
}
