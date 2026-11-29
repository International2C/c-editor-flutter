import 'dart:convert';

import 'package:c_editor/data/repository/character_favorites.dart';
import 'package:c_editor/data/repository/plant_repository.dart';
import 'package:c_editor/data/repository/zombie_repository.dart';
import 'package:c_editor/l10n/app_localizations.dart';
import 'package:c_editor/plugin_api/native_favorites.dart';
import 'package:c_editor/widgets/app_message.dart';
import 'package:flutter/material.dart';
import 'package:flutter_localizations/flutter_localizations.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';

Widget app(Widget child) => MaterialApp(
  locale: const Locale('en'),
  supportedLocales: AppLocalizations.supportedLocales,
  localizationsDelegates: const [
    AppLocalizations.delegate,
    ...GlobalMaterialLocalizations.delegates,
  ],
  home: Scaffold(body: child),
);

Future<void> nativeUntil(WidgetTester tester, bool Function() ready) async {
  final clock = Stopwatch()..start();
  while (!ready()) {
    if (clock.elapsed > const Duration(seconds: 5))
      fail('Native favorites operation did not complete');
    await tester.runAsync(
      () => Future<void>.delayed(const Duration(milliseconds: 10)),
    );
    await tester.pump();
  }
  await tester.pump();
}

Color expectNativeBadge(WidgetTester tester) {
  final star = find.byIcon(Icons.star);
  final icon = tester.widget<Icon>(star);
  expect(icon.size, 12);
  expect(icon.color, const Color(0xFFFFC107));
  expect(icon.shadows, isNull);
  final badge = tester.widget<Container>(
    find.ancestor(of: star, matching: find.byType(Container)).first,
  );
  expect(badge.padding, const EdgeInsets.all(2));
  final decoration = badge.decoration! as BoxDecoration;
  final surface = Theme.of(tester.element(star)).colorScheme.surface;
  expect(decoration.color, surface);
  expect(decoration.shape, BoxShape.circle);
  final border = decoration.border! as Border;
  expect(border, Border.all(color: const Color(0xFFFFC107), width: 0.5));
  final position = tester.widget<Positioned>(
    find.ancestor(of: star, matching: find.byType(Positioned)).first,
  );
  expect(position.top, -2);
  expect(position.right, -2);
  final pointerGuard = tester.widget<IgnorePointer>(
    find.ancestor(of: star, matching: find.byType(IgnorePointer)).first,
  );
  expect(pointerGuard.ignoring, true);
  return surface;
}

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();
  tearDown(AppMessage.hide);

  test(
    'preferences-only initial load and overlapping writes retain all IDs',
    () async {
      SharedPreferences.setMockInitialValues({
        'test_favorites': ['saved', 'saved'],
      });
      final store = CharacterFavorites('test_favorites');
      await Future.wait([
        store.load(),
        store.toggle('first'),
        store.toggle('second'),
      ]);
      expect(store.ids, ['saved', 'first', 'second']);
      expect(
        (await SharedPreferences.getInstance()).getStringList('test_favorites'),
        store.ids,
      );
      await Future.wait([store.toggle('twice'), store.toggle('twice')]);
      expect(store.ids, ['saved', 'first', 'second']);
      expect(store.revision.value, 5);
    },
  );

  test(
    'shared API reads native favorites without initializing either catalogue',
    () async {
      SharedPreferences.setMockInitialValues({
        'favorite_plants': ['native_p'],
        'favorite_zombies': ['native_z'],
      });
      final plantLoaded = PlantRepository().isLoaded;
      final zombieLoaded = ZombieRepository().isLoaded;
      final value = jsonDecode(await pluginReadEditorFavoritesJson()) as Map;
      expect(value['status'], 'ok');
      expect(value['plants'], ['native_p']);
      expect(value['zombies'], ['native_z']);
      expect(value['revision'], isA<String>());
      expect(PlantRepository().isLoaded, plantLoaded);
      expect(ZombieRepository().isLoaded, zombieLoaded);
      await PlantRepository().toggleFavorite('plugin_p');
      expect(
        (jsonDecode(await pluginReadEditorFavoritesJson()) as Map)['plants'],
        ['native_p', 'plugin_p'],
      );
      expect(
        (await SharedPreferences.getInstance()).getStringList(
          'favorite_plants',
        ),
        ['native_p', 'plugin_p'],
      );
    },
  );

  testWidgets(
    'watcher delivers after a frame, follows both repositories and cancels on disposal',
    (tester) async {
      SharedPreferences.setMockInitialValues({});
      final updates = <Map>[];
      await tester.pumpWidget(
        app(
          pluginWatchEditorFavorites(
            const Text('CHILD'),
            (raw) => updates.add(jsonDecode(raw) as Map),
          ),
        ),
      );
      expect(updates, isEmpty);
      await tester.pumpAndSettle();
      await nativeUntil(tester, () => updates.isNotEmpty);
      expect(updates, hasLength(1));
      await tester.runAsync(() => PlantRepository().toggleFavorite('p'));
      await tester.runAsync(() => ZombieRepository().toggleFavorite('z'));
      expect(updates, hasLength(1));
      await tester.pump();
      expect(updates, hasLength(2));
      expect(updates.last['plants'], ['p']);
      expect(updates.last['zombies'], ['z']);
      await tester.pumpWidget(const SizedBox());
      await tester.runAsync(() => PlantRepository().toggleFavorite('later'));
      await tester.pump();
      expect(updates, hasLength(2));
      expect(tester.takeException(), isNull);
    },
  );

  testWidgets(
    'favorite avatars retain normal taps, show badges and share native changes in light and dark themes',
    (tester) async {
      SharedPreferences.setMockInitialValues({});
      var taps = 0;
      final avatar = GestureDetector(
        onTap: () => taps++,
        child: pluginFavoriteAvatar(
          const SizedBox(width: 80, height: 80, child: Text('PORTRAIT')),
          'plants',
          'portrait',
        ),
      );
      await tester.pumpWidget(app(avatar));
      await tester.pumpAndSettle();
      await tester.tap(find.text('PORTRAIT'));
      expect(taps, 1);
      expect(find.byIcon(Icons.star), findsNothing);
      await tester.longPress(find.text('PORTRAIT'));
      await nativeUntil(tester, () => PlantRepository().isFavorite('portrait'));
      await tester.pumpAndSettle();
      expect(taps, 1);
      expect(PlantRepository().isFavorite('portrait'), true);
      expect(find.byIcon(Icons.star), findsOneWidget);
      final lightBadgeColor = expectNativeBadge(tester);
      expect(AppMessage.controller.message, 'Added to favorites');
      await tester.runAsync(() => PlantRepository().toggleFavorite('portrait'));
      await tester.pump();
      expect(find.byIcon(Icons.star), findsNothing);
      await tester.pumpWidget(
        MaterialApp(
          theme: ThemeData.dark(),
          home: Scaffold(body: avatar),
        ),
      );
      await tester.pumpAndSettle();
      await tester.longPress(find.text('PORTRAIT'));
      await nativeUntil(tester, () => PlantRepository().isFavorite('portrait'));
      await tester.pumpAndSettle();
      expect(find.byIcon(Icons.star), findsOneWidget);
      final darkBadgeColor = expectNativeBadge(tester);
      expect(darkBadgeColor, isNot(lightBadgeColor));
      const child = Text('UNCHANGED');
      expect(
        identical(pluginFavoriteAvatar(child, 'unsupported', 'id'), child),
        true,
      );
      expect(identical(pluginFavoriteAvatar(child, 'plants', ''), child), true);
      AppMessage.hide();
      await tester.pumpWidget(const SizedBox());
      expect(tester.takeException(), isNull);
    },
  );
}
