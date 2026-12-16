import 'dart:convert';

import 'package:c_editor/data/asset_loader.dart';
import 'package:c_editor/data/repository/zombie_repository.dart';
import 'package:c_editor/l10n/app_localizations.dart';
import 'package:c_editor/l10n/resource_names.dart';
import 'package:c_editor/screens/select/zombie_selection_screen.dart';
import 'package:c_editor/widgets/editor_components.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';

const _summonedNames = <String, (String, String)>{
  'zombie_pumpkin': ('南瓜傀儡僵尸', 'Pumpkin Golem Zombie'),
  'zombie_pumpkin_imp': ('南瓜傀儡小鬼僵尸', 'Pumpkin Golem Imp'),
  'zombie_pumpkin_wizard': ('巫师帽南瓜傀儡僵尸', 'Pumpkin Golem Zombie (wizard hat)'),
  'zombie_pumpkin_wizard_imp': (
    '巫师帽南瓜傀儡小鬼僵尸',
    'Pumpkin Golem Imp (wizard hat)',
  ),
  'zoybeanpod_basic': ('豆腐僵尸', 'Zomboid'),
  'zoybeanpod_armor1': ('胡萝卜帽豆腐僵尸', 'Carrothead Zomboid'),
  'zoybeanpod_armor2': ('西瓜帽豆腐僵尸', 'Melonhead Zomboid'),
  'zombie_zoybeanpodgatlingpea': ('机枪豌豆豆腐僵尸', 'Gatling Pea Zomboid'),
  'zoybeanpod_gargantuar': ('豆腐巨人僵尸 (手握甜菜)', 'Zomboid Gargantuar'),
  'zoybeanpod_gargantuar2': (
    '豆腐巨人僵尸 (手握长毛的萝卜)',
    'Zomboid Gargantuar (costumed Plant Food effect)',
  ),
  'turkeypult_basic': ('豆腐火鸡', 'Tofu Turkey'),
  'turkeypult_turkzilla': ('南瓜头豆腐火鸡', 'Turkzilla'),
  'turkeypult_turkzilla_avatar': (
    '铁皮盔甲头豆腐火鸡',
    'Turkzilla (costumed Plant Food effect)',
  ),
  'turkeypult_turkzilla_lv5': ('肥宅豆腐火鸡', 'Turkzilla (level 5 ability)'),
  'imppear_imp': ('小黄梨小鬼僵尸', 'Imp Pear Imp'),
  'radiated_small': ('辐射小鬼僵尸', 'Radioactive Imp'),
  'radiated_mid': ('辐射僵尸', 'Radioactive Zombie'),
  'radiated_large': ('辐射巨人僵尸', 'Radioactive Gargantuar'),
  'artifact_acid_small': ('酸液僵尸', 'Acid Zombie'),
  'artifact_acid_mid': ('酸液壮汉僵尸', 'Acid Bully'),
  'carnie_magician_artifact': (
    '魔术师僵尸 (魔法帽神器)',
    'Magician Zombie (Magic Hat Artifact)',
  ),
  'carnie_dove_artifact': ('僵尸鸽子 (魔法帽神器)', 'Zombie Dove (Magic Hat Artifact)'),
  'cthulhuactinia': ('克苏鲁僧侣僵尸', 'Cthulhu Monk Zombie'),
  'cthulhuactinia_imp': ('克苏鲁僧侣小鬼僵尸', 'Cthulhu Monk Imp'),
  'silverkey_gargantuar': ('信徒巨人僵尸', 'Believer Gargantuar'),
  'devils_mummy': ('干尸僵尸', 'Mummified Zombie'),
  'devils_mummy_imp': ('干尸小鬼僵尸', 'Mummified Imp'),
  'devils_alien_gargantuar': ('使徒巨人僵尸', 'Disciple Gargantuar'),
  'super_devils_alien_gargantuar': ('使徒首领巨人僵尸', 'Disciple Leader Gargantuar'),
  'solarsage_enlightened': ('开悟僵尸', 'Enlightened Zombie'),
};

const _sourceTags = {
  'FromPlants': ZombieTag.fromPlants,
  'FromArtifacts': ZombieTag.fromArtifacts,
};

// Check every original tag, including their order, against the loaded entries.
const _catalogTags = {
  ..._sourceTags,
  'Basic': ZombieTag.basic,
  'Imp': ZombieTag.imp,
  'Strong': ZombieTag.strong,
  'Gargantuar': ZombieTag.gargantuar,
  'Pet': ZombieTag.pet,
  'Chinese': ZombieTag.chinese,
  'International': ZombieTag.international,
};

const _otherTagOrder = [
  ZombieTag.all,
  ZombieTag.evildave,
  ZombieTag.custom,
  ZombieTag.pvp,
  ZombieTag.expedition,
  ZombieTag.fromPlants,
  ZombieTag.fromArtifacts,
  ZombieTag.chinese,
  ZombieTag.international,
];

Widget _localizedApp(String locale, Widget home) => MaterialApp(
  locale: Locale(locale),
  localizationsDelegates: AppLocalizations.localizationsDelegates,
  supportedLocales: AppLocalizations.supportedLocales,
  home: home,
);

// EditableText also matches find.text while searching; only count card text.
Finder _text(String value) =>
    find.byWidgetPredicate((widget) => widget is Text && widget.data == value);

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();

  late List<Map<String, dynamic>> catalog;
  late Map<String, Map<String, dynamic>> catalogById;

  List<Map<String, dynamic>> sourceEntries(String source) => catalog
      .where((zombie) => (zombie['tags'] as List).contains(source))
      .toList();

  setUpAll(() async {
    SharedPreferences.setMockInitialValues({});
    await Future.wait([
      ZombieRepository().init(),
      ResourceNames.ensureLoaded(),
    ]);
    catalog =
        (jsonDecode(await loadJsonString('assets/resources/Zombies.json'))
                as List)
            .cast<Map<String, dynamic>>();
    catalogById = {
      for (final zombie in catalog) zombie['id'] as String: zombie,
    };
  });

  test(
    'all 30 summoned zombies use their catalog name keys in every locale',
    () {
      expect(_summonedNames, hasLength(30));
      final sourceIds = [
        ...sourceEntries('FromPlants'),
        ...sourceEntries('FromArtifacts'),
      ].map((zombie) => zombie['id'] as String);
      expect(sourceIds, unorderedEquals(_summonedNames.keys));

      for (final entry in _summonedNames.entries) {
        final id = entry.key;
        final catalogEntry = catalogById[id];
        expect(catalogEntry, isNotNull, reason: id);
        final nameKey = catalogEntry!['name'] as String;
        final zombie = ZombieRepository().getZombieById(id);
        expect(zombie, isNotNull, reason: id);
        expect(zombie!.name, nameKey, reason: id);
        expect(
          ResourceNames.lookupWithLocale('zh', nameKey),
          entry.value.$1,
          reason: id,
        );
        expect(
          ResourceNames.lookupWithLocale('en', nameKey),
          entry.value.$2,
          reason: id,
        );
        final russian = ResourceNames.lookupWithLocale('ru', nameKey);
        expect(russian, isNotEmpty, reason: id);
        expect(russian, isNot(nameKey), reason: id);
        expect(russian, isNot(id), reason: id);
      }
    },
  );

  test('summon tags belong to Other and expose localized labels', () {
    for (final tag in _sourceTags.values) {
      expect(tag.category, ZombieCategory.other);
    }
    final zh = lookupAppLocalizations(const Locale('zh'));
    final en = lookupAppLocalizations(const Locale('en'));
    final ru = lookupAppLocalizations(const Locale('ru'));
    expect(ZombieTag.fromPlants.localizedLabel(zh), '来自植物');
    expect(ZombieTag.fromArtifacts.localizedLabel(zh), '来自神器');
    expect(ZombieTag.fromPlants.localizedLabel(en), 'From Plants');
    expect(ZombieTag.fromArtifacts.localizedLabel(en), 'From Artifacts');
    expect(ZombieTag.fromPlants.localizedLabel(ru), ru.zombieTagFromPlants);
    expect(
      ZombieTag.fromArtifacts.localizedLabel(ru),
      ru.zombieTagFromArtifacts,
    );
    expect(ru.zombieTagFromPlants, isNot(en.zombieTagFromPlants));
    expect(ru.zombieTagFromArtifacts, isNot(en.zombieTagFromArtifacts));
  });

  test('summon tag decoding retains existing tags and catalog order', () {
    expect(sourceEntries('FromPlants'), hasLength(25));
    expect(sourceEntries('FromArtifacts'), hasLength(5));
    for (final source in _sourceTags.keys) {
      for (final entry in sourceEntries(source)) {
        final id = entry['id'] as String;
        final tags = (entry['tags'] as List).cast<String>();
        expect(tags.every(_catalogTags.containsKey), isTrue, reason: id);
        expect(
          ZombieRepository().getZombieById(id)!.tags,
          tags.map((tag) => _catalogTags[tag]!),
          reason: id,
        );
      }
    }
    expect(
      ZombieRepository().allZombies.map((zombie) => zombie.id),
      catalog.map((zombie) => zombie['id'] as String).toSet().toList(),
    );
  });

  for (final source in _sourceTags.entries) {
    test('${source.key} search returns its catalog entries in order', () {
      final expectedIds = sourceEntries(
        source.key,
      ).map((zombie) => zombie['id'] as String).toList();
      final repo = ZombieRepository();
      expect(
        repo
            .search('', source.value, ZombieCategory.other)
            .map((zombie) => zombie.id),
        expectedIds,
      );
      expect(expectedIds, isNot(contains('mummy')));
      for (final id in expectedIds) {
        expect(
          repo
              .search(id, source.value, ZombieCategory.other)
              .map((zombie) => zombie.id),
          contains(id),
          reason: id,
        );
      }
    });
  }

  for (final locale in ['zh', 'en']) {
    testWidgets('$locale picker orders and filters both summon sources', (
      tester,
    ) async {
      tester.view.physicalSize = const Size(1800, 1000);
      tester.view.devicePixelRatio = 1;
      addTearDown(tester.view.reset);
      final selectedIds = <String>[];
      final l10n = lookupAppLocalizations(Locale(locale));
      await tester.pumpWidget(
        _localizedApp(
          locale,
          ZombieSelectionScreen(
            stateBucketId: 'summoned-zombie-localization-$locale',
            onZombieSelected: selectedIds.add,
            onBack: () {},
          ),
        ),
      );
      await tester.pumpAndSettle();
      await tester.tap(_text(l10n.zombieCategoryOther));
      await tester.pumpAndSettle();

      final tagRow = find.byKey(const ValueKey('other_tags'));
      expect(tagRow, findsOneWidget);
      final tagLabels = _otherTagOrder
          .map((tag) => tag.localizedLabel(l10n))
          .toList();
      expect(
        tester
            .widgetList<Text>(
              find.descendant(of: tagRow, matching: find.byType(Text)),
            )
            .map((text) => text.data),
        tagLabels,
      );
      for (var i = 1; i < tagLabels.length; i++) {
        expect(
          tester.getCenter(_text(tagLabels[i - 1])).dx,
          lessThan(tester.getCenter(_text(tagLabels[i])).dx),
        );
      }

      final search = find.byType(TextField);
      for (final source in _sourceTags.entries) {
        await tester.enterText(search, '');
        await tester.tap(_text(source.value.localizedLabel(l10n)));
        await tester.pumpAndSettle();
        final expectedIds = sourceEntries(
          source.key,
        ).map((zombie) => zombie['id'] as String).toSet();
        final selectedIndex = _otherTagOrder.indexOf(source.value);
        expect(
          tester.widget<AccentBarFilterTabRow>(tagRow).selectedIndex,
          selectedIndex,
        );
        for (final id in _summonedNames.keys) {
          expect(
            _text(id),
            expectedIds.contains(id) ? findsOneWidget : findsNothing,
            reason: '$locale ${source.key} $id',
          );
          if (expectedIds.contains(id)) {
            final name = ResourceNames.lookupWithLocale(
              locale,
              catalogById[id]!['name'] as String,
            );
            expect(_text(name), findsOneWidget, reason: id);
          }
        }
        expect(_text('mummy'), findsNothing);
        expect(
          _text(ResourceNames.lookupWithLocale(locale, 'zombie_mummy')),
          findsNothing,
        );

        final targetId = source.value == ZombieTag.fromPlants
            ? 'zoybeanpod_armor1'
            : 'artifact_acid_mid';
        final targetName = ResourceNames.lookupWithLocale(
          locale,
          catalogById[targetId]!['name'] as String,
        );
        await tester.enterText(search, targetName);
        await tester.pumpAndSettle();
        expect(_text(targetName), findsOneWidget);
        expect(_text(targetId), findsOneWidget);
        for (final id in expectedIds.where((id) => id != targetId)) {
          expect(_text(id), findsNothing, reason: '$locale search $id');
        }
        await tester.tap(_text(targetId));
        await tester.pumpAndSettle();
        expect(selectedIds.last, targetId);
      }
      expect(selectedIds, ['zoybeanpod_armor1', 'artifact_acid_mid']);
      expect(tester.takeException(), isNull);
    });
  }
}
