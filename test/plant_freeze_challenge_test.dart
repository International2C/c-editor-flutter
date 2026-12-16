import 'dart:convert';

import 'package:c_editor/data/pvz_models.dart';
import 'package:c_editor/data/registry/object_order_registry.dart';
import 'package:c_editor/data/repository/challenge_repository.dart';
import 'package:c_editor/l10n/app_localizations.dart';
import 'package:c_editor/l10n/resource_names.dart';
import 'package:c_editor/screens/editor/modules/star_challenge_screen.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

const _objClass = 'StarChallengePlantFreezeProps';
const _alias = 'NoPlantsFreeze';
const _moduleAlias = 'Challenges';

const _titles = {
  'zh': '限制植物结冰挑战',
  'en': 'Plant Freeze Limit Challenge',
  'ru': 'Лимит замороженных растений',
};

Widget _app(
  PvzLevelFile level, {
  String locale = 'en',
  VoidCallback? onChanged,
}) => MaterialApp(
  locale: Locale(locale),
  localizationsDelegates: AppLocalizations.localizationsDelegates,
  supportedLocales: AppLocalizations.supportedLocales,
  home: StarChallengeModuleScreen(
    rtid: 'RTID($_moduleAlias@CurrentLevel)',
    levelFile: level,
    onChanged: onChanged ?? () {},
    onBack: () {},
  ),
);

PvzObject _module({bool hasChallenge = false}) => PvzObject.fromJson(
  jsonDecode(
        jsonEncode({
          'aliases': [_moduleAlias],
          'objclass': 'StarChallengeModuleProperties',
          'objdata': {
            'ChallengesAlwaysAvailable': true,
            'Challenges': [
              [if (hasChallenge) 'RTID($_alias@CurrentLevel)'],
            ],
          },
        }),
      )
      as Map<String, dynamic>,
);

Future<void> _openEditor(WidgetTester tester, AppLocalizations l10n) async {
  await tester.tap(find.byTooltip(l10n.tooltipEdit));
  await tester.pumpAndSettle();
  expect(find.byType(AlertDialog), findsOneWidget);
  expect(find.byType(TextFormField), findsOneWidget);
}

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();

  setUpAll(ResourceNames.ensureLoaded);

  test(
    'freeze challenge is ordered, defaults to Count 2 and serializes its alias',
    () {
      final info = ChallengeRepository.getInfo(_objClass)!;
      final challenges = ChallengeRepository.allChallenges;
      final index = challenges.indexOf(info);
      expect(
        challenges[index - 1].objClass,
        'StarChallengeUnfreezePlantsProps',
      );
      expect(challenges[index + 1].objClass, 'StarChallengeBlowZombieProps');
      expect(
        ObjectOrderRegistry.getPriority(_objClass),
        ObjectOrderRegistry.getPriority('StarChallengeUnfreezePlantsProps') + 1,
      );
      expect(
        ObjectOrderRegistry.getPriority('StarChallengeBlowZombieProps'),
        ObjectOrderRegistry.getPriority(_objClass) + 1,
      );
      expect(info.defaultAlias, _alias);
      expect(info.initialDataFactory!(), {'Count': 2});

      final data = info.initialDataFactory!() as Map<String, dynamic>;
      data['Count'] = 7;
      expect(info.initialDataFactory!(), {'Count': 2});
      final object = PvzObject(
        aliases: [info.defaultAlias],
        objClass: info.objClass,
        objData: info.initialDataFactory!(),
      );
      expect(jsonDecode(jsonEncode(object.toJson())), {
        'aliases': [_alias],
        'objclass': _objClass,
        'objdata': {'Count': 2},
      });
    },
  );

  for (final locale in ['zh', 'en', 'ru']) {
    testWidgets(
      'adds and edits a localized plant freeze challenge in $locale',
      (tester) async {
        final l10n = lookupAppLocalizations(Locale(locale));
        final titleKey = 'starChallenge_${_objClass}_title';
        final descriptionKey = 'starChallenge_${_objClass}_desc';
        final fieldKey = '${_objClass}_Count';
        final title = ResourceNames.lookupWithLocale(locale, titleKey);
        final description = ResourceNames.lookupWithLocale(
          locale,
          descriptionKey,
        );
        final label = ResourceNames.lookupWithLocale(locale, fieldKey);
        expect(title, _titles[locale]);
        expect(description, isNotEmpty);
        expect(description, isNot(descriptionKey));
        expect(label, isNotEmpty);
        expect(label, isNot(fieldKey));

        final module = _module();
        final level = PvzLevelFile(objects: [module]);
        var changes = 0;
        await tester.pumpWidget(
          _app(level, locale: locale, onChanged: () => changes++),
        );
        await tester.pumpAndSettle();
        await tester.tap(find.text(l10n.addChallenge));
        await tester.pumpAndSettle();
        await tester.enterText(find.byType(TextField), _alias);
        await tester.pumpAndSettle();
        expect(find.text(title), findsOneWidget);
        expect(find.text(description), findsOneWidget);
        await tester.tap(find.text(title));
        await tester.pumpAndSettle();
        expect(
          find.byWidgetPredicate(
            (widget) =>
                widget is TextField && widget.controller?.text == _alias,
          ),
          findsOneWidget,
        );
        await tester.tap(find.widgetWithText(FilledButton, l10n.add));
        await tester.pumpAndSettle();

        final challenge = level.objects.singleWhere(
          (o) => o.objClass == _objClass,
        );
        expect(challenge.aliases, [_alias]);
        expect(challenge.objData, {'Count': 2});
        expect(
          StarChallengeModuleData.fromJson(module.objData).challenges.single,
          ['RTID($_alias@CurrentLevel)'],
        );
        await _openEditor(tester, l10n);
        expect(
          find.descendant(
            of: find.byType(AlertDialog),
            matching: find.text(title),
          ),
          findsOneWidget,
        );
        expect(find.text(description), findsOneWidget);
        expect(find.text(label), findsOneWidget);
        final beforeEdit = changes;
        await tester.enterText(find.byType(TextFormField), '5');
        await tester.pumpAndSettle();
        expect(challenge.objData, {'Count': 5});
        expect(changes, greaterThan(beforeEdit));
        await tester.tap(find.widgetWithText(FilledButton, l10n.save));
        await tester.pumpAndSettle();
        expect(tester.takeException(), isNull);
      },
    );
  }

  testWidgets(
    'imported freeze Count edits preserve extra data through save/reopen',
    (tester) async {
      const source = {
        'Count': 2,
        'FutureChallengeData': {
          'enabled': true,
          'values': [3, 'unchanged'],
        },
      };
      final level = PvzLevelFile.fromJson(
        jsonDecode(
              jsonEncode({
                'version': 1,
                'objects': [
                  _module(hasChallenge: true).toJson(),
                  {
                    'aliases': [_alias],
                    'objclass': _objClass,
                    'objdata': source,
                  },
                ],
              }),
            )
            as Map<String, dynamic>,
      );
      final challenge = level.objects.last;
      final l10n = lookupAppLocalizations(const Locale('en'));
      var changes = 0;
      await tester.pumpWidget(_app(level, onChanged: () => changes++));
      await tester.pumpAndSettle();
      await _openEditor(tester, l10n);
      expect(changes, 0);
      expect(challenge.objData, source);
      expect(challenge.objData, isA<Map<String, dynamic>>());
      await tester.enterText(find.byType(TextFormField), '9');
      await tester.pumpAndSettle();
      expect(changes, greaterThan(0));
      expect(challenge.objData, {...source, 'Count': 9});
      await tester.tap(find.widgetWithText(FilledButton, l10n.save));
      await tester.pumpAndSettle();

      final reopened = PvzLevelFile.fromJson(
        jsonDecode(jsonEncode(level.toJson())) as Map<String, dynamic>,
      );
      expect(reopened.objects.last.toJson(), {
        'aliases': [_alias],
        'objclass': _objClass,
        'objdata': {...source, 'Count': 9},
      });
      await tester.pumpWidget(const SizedBox.shrink());
      await tester.pumpWidget(_app(reopened));
      await tester.pumpAndSettle();
      await _openEditor(tester, l10n);
      final input = find.descendant(
        of: find.byType(TextFormField),
        matching: find.byType(EditableText),
      );
      expect(tester.widget<EditableText>(input).controller.text, '9');
      expect(reopened.objects.last.objData, {...source, 'Count': 9});
      expect(tester.takeException(), isNull);
    },
  );
}
