import 'dart:convert';
import 'dart:ui' as ui;

import 'package:c_editor/data/pvz_models.dart';
import 'package:c_editor/l10n/app_localizations.dart';
import 'package:c_editor/l10n/resource_names.dart';
import 'package:c_editor/screens/editor/events/magic_mirror_event_screen.dart';
import 'package:c_editor/widgets/asset_image.dart';
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';

const _plainClass = 'WaveActionMagicMirrorTeleportationArrayProps';
const _styledClass = 'WaveActionMagicMirrorTeleportationArrayProps2';
const _alias = 'MirrorEvent';
const _styleSwitch = ValueKey('magicMirrorUseStyles');

// Pairs from Wave1MagicMirror and Wave3MagicMirror in the original
// PVZ1_S12_13_H.json, combined to exercise editing multiple pairs in one event.
List<Map<String, dynamic>> _originalPairs() => [
  {
    'Mirror1GridX': 7,
    'Mirror1GridY': 0,
    'Mirror2GridX': 2,
    'Mirror2GridY': 4,
    'TypeIndex': 1,
    'BlingInterval': 10,
    'MirrorExistDuration': 999,
  },
  {
    'Mirror1GridX': 7,
    'Mirror1GridY': 4,
    'Mirror2GridX': 2,
    'Mirror2GridY': 0,
    'TypeIndex': 2,
    'BlingInterval': 10,
    'MirrorExistDuration': 999,
  },
];

PvzObject _event({String objClass = _styledClass, Object? data}) => PvzObject(
  aliases: [_alias],
  objClass: objClass,
  objData: data ?? {'MagicMirrorTeleportationArrays': _originalPairs()},
);

List<dynamic> _pairs(PvzObject event) =>
    (event.objData as Map)['MagicMirrorTeleportationArrays'] as List;

Finder _switchIn(Finder tile) =>
    find.descendant(of: tile, matching: find.byType(Switch));

Widget _app(
  PvzLevelFile level, {
  VoidCallback? onChanged,
  String locale = 'en',
  double scale = 1,
}) => MaterialApp(
  locale: Locale(locale),
  supportedLocales: AppLocalizations.supportedLocales,
  localizationsDelegates: AppLocalizations.localizationsDelegates,
  builder: (context, child) => MediaQuery(
    data: MediaQuery.of(context).copyWith(textScaler: TextScaler.linear(scale)),
    child: child!,
  ),
  home: MagicMirrorEventScreen(
    rtid: 'RTID($_alias@CurrentLevel)',
    levelFile: level,
    onChanged: onChanged ?? () {},
    onBack: () {},
  ),
);

Finder _duration(int group) =>
    find.byKey(ValueKey('magicMirrorDuration$group'));
Finder _style(int group) => find.byKey(ValueKey('magicMirrorStyle$group'));

String _durationText(WidgetTester tester, int group) => tester
    .widget<EditableText>(
      find.descendant(
        of: _duration(group),
        matching: find.byType(EditableText),
      ),
    )
    .controller
    .text;

Future<void> _tap(WidgetTester tester, Finder finder) async {
  await tester.ensureVisible(finder);
  await tester.pumpAndSettle();
  await tester.tap(finder);
  await tester.pumpAndSettle();
}

Future<void> _selectStyle(WidgetTester tester, int group, int style) async {
  await _tap(tester, _style(group));
  await tester.tap(
    find
        .text(
          ResourceNames.lookupWithLocale('en', 'griditem_magic_mirror$style'),
        )
        .last,
  );
  await tester.pumpAndSettle();
}

Future<void> _enterDuration(
  WidgetTester tester,
  int group,
  String value,
) async {
  await tester.ensureVisible(_duration(group));
  await tester.enterText(_duration(group), value);
  await tester.pumpAndSettle();
}

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();

  setUpAll(() async {
    SharedPreferences.setMockInitialValues({});
    await ResourceNames.ensureLoaded();
  });

  for (final width in [360.0, 1400.0]) {
    testWidgets(
      'mirror appearance field and popup have aligned bounds at ${width}px',
      (tester) async {
        tester.view.physicalSize = Size(width, 1000);
        tester.view.devicePixelRatio = 1;
        addTearDown(tester.view.resetPhysicalSize);
        addTearDown(tester.view.resetDevicePixelRatio);
        await tester.pumpWidget(
          _app(PvzLevelFile(objects: [_event()]), locale: 'zh', scale: 1.2),
        );
        await tester.pumpAndSettle();
        await tester.ensureVisible(_style(0));
        await tester.pumpAndSettle();

        final field = find.byKey(const ValueKey('magicMirrorAppearanceField'));
        final decorator = find.descendant(
          of: _style(0),
          matching: find.byType(InputDecorator),
        );
        expect(decorator, findsOneWidget);
        final fieldBounds = tester.getRect(field);
        final decoratorBounds = tester.getRect(decorator);
        expect(decoratorBounds.left, closeTo(fieldBounds.left, 0.5));
        expect(decoratorBounds.width, closeTo(fieldBounds.width, 0.5));
        expect(
          tester.getSize(_style(0)).width,
          closeTo(fieldBounds.width, 0.5),
        );
        final durationDecorator = find.descendant(
          of: _duration(0),
          matching: find.byType(InputDecorator),
        );
        expect(durationDecorator, findsOneWidget);
        final durationBounds = tester.getRect(durationDecorator);
        expect(decoratorBounds.left, closeTo(durationBounds.left, 0.5));
        expect(decoratorBounds.right, closeTo(durationBounds.right, 0.5));
        expect(decoratorBounds.width, closeTo(durationBounds.width, 0.5));

        await _tap(tester, _style(0));
        final menu = find.byType(ListView);
        expect(menu, findsOneWidget);
        final menuBounds = tester.getRect(menu);
        expect(menuBounds.left, closeTo(decoratorBounds.left, 0.5));
        expect(menuBounds.width, closeTo(decoratorBounds.width, 0.5));
        final menuMaterial = find
            .ancestor(of: menu, matching: find.byType(Material))
            .first;
        expect(
          tester.getRect(menuMaterial).width,
          closeTo(fieldBounds.width, 0.5),
        );
        await tester.tap(
          find
              .text(
                ResourceNames.lookupWithLocale('zh', 'griditem_magic_mirror3'),
              )
              .last,
        );
        await tester.pumpAndSettle();
        expect(tester.state<FormFieldState<int>>(_style(0)).value, 3);
        expect(tester.takeException(), isNull);
      },
    );

    testWidgets(
      'all mirror appearances keep their full artwork and proportions at ${width}px',
      (tester) async {
        tester.view.physicalSize = Size(width, 1000);
        tester.view.devicePixelRatio = 1;
        addTearDown(tester.view.resetPhysicalSize);
        addTearDown(tester.view.resetDevicePixelRatio);

        for (final appearance in <int?>[null, 1, 2, 3]) {
          final assetPath = appearance == null
              ? 'assets/images/griditems/magic_mirror.webp'
              : 'assets/images/griditems/magic_mirror$appearance.webp';
          final sourceSize = await tester.runAsync(() async {
            final bytes = await rootBundle.load(assetPath);
            final codec = await ui.instantiateImageCodec(
              bytes.buffer.asUint8List(
                bytes.offsetInBytes,
                bytes.lengthInBytes,
              ),
            );
            final frame = await codec.getNextFrame();
            final size = Size(
              frame.image.width.toDouble(),
              frame.image.height.toDouble(),
            );
            frame.image.dispose();
            codec.dispose();
            return size;
          });
          expect(sourceSize!.height, greaterThan(sourceSize.width));
          final pair = <String, dynamic>{
            ..._originalPairs().first,
            'Mirror1GridX': 3,
            'Mirror1GridY': 2,
            'Mirror2GridX': 4,
            'Mirror2GridY': 2,
          };
          if (appearance == null) {
            pair.remove('TypeIndex');
          } else {
            pair['TypeIndex'] = appearance;
          }
          final event = _event(
            objClass: appearance == null ? _plainClass : _styledClass,
            data: {
              'MagicMirrorTeleportationArrays': [pair],
            },
          );
          await tester.pumpWidget(const SizedBox());
          await tester.pumpWidget(_app(PvzLevelFile(objects: [event])));
          await tester.pumpAndSettle();

          for (final column in [3, 4]) {
            final cell = find.byKey(ValueKey('magicMirrorCell2:$column'));
            await tester.ensureVisible(cell);
            await tester.pumpAndSettle();
            final imageFinder = find.descendant(
              of: cell,
              matching: find.byType(AssetImageWidget),
            );
            expect(imageFinder, findsOneWidget);
            final image = tester.widget<AssetImageWidget>(imageFinder);
            expect(image.assetPath, assetPath);
            final imageBounds = tester.getRect(imageFinder);
            final cellBounds = tester.getRect(cell);
            final fitted = applyBoxFit(image.fit, sourceSize, imageBounds.size);
            expect(fitted.source, sourceSize, reason: assetPath);
            expect(
              fitted.destination.width / fitted.destination.height,
              closeTo(sourceSize.width / sourceSize.height, 0.0001),
              reason: assetPath,
            );
            expect(
              fitted.destination.width,
              lessThanOrEqualTo(imageBounds.width),
            );
            expect(
              fitted.destination.height,
              lessThanOrEqualTo(imageBounds.height),
            );
            expect(imageBounds.left, greaterThanOrEqualTo(cellBounds.left));
            expect(imageBounds.top, greaterThanOrEqualTo(cellBounds.top));
            expect(imageBounds.right, lessThanOrEqualTo(cellBounds.right));
            expect(imageBounds.bottom, lessThanOrEqualTo(cellBounds.bottom));
          }
          expect(tester.takeException(), isNull);
        }
      },
    );
  }

  testWidgets('mirror help explains appearance under its own section title', (
    tester,
  ) async {
    final l10n = lookupAppLocalizations(const Locale('zh'));
    await tester.pumpWidget(
      _app(PvzLevelFile(objects: [_event()]), locale: 'zh'),
    );
    await tester.pumpAndSettle();
    await _tap(tester, find.byIcon(Icons.help_outline));
    final dialog = find.byType(AlertDialog);
    expect(dialog, findsOneWidget);
    expect(
      find.descendant(
        of: dialog,
        matching: find.text('• ${l10n.eventHelpMagicMirrorAppearanceTitle}'),
      ),
      findsOneWidget,
    );
    expect(
      find.descendant(of: dialog, matching: find.text('• ${l10n.typeIndex}')),
      findsNothing,
    );
    expect(
      find.descendant(
        of: dialog,
        matching: find.text(l10n.eventHelpMagicMirrorType),
      ),
      findsOneWidget,
    );
    expect(tester.takeException(), isNull);
  });

  for (final locale in ['zh', 'en']) {
    testWidgets(
      '$locale precise mirror names can be selected on a narrow screen',
      (tester) async {
        tester.view.physicalSize = const Size(360, 900);
        tester.view.devicePixelRatio = 1;
        addTearDown(tester.view.resetPhysicalSize);
        addTearDown(tester.view.resetDevicePixelRatio);
        final event = _event();
        await tester.pumpWidget(
          _app(PvzLevelFile(objects: [event]), locale: locale, scale: 1.2),
        );
        await tester.pumpAndSettle();

        await _tap(tester, _style(0));
        for (final style in [1, 2, 3]) {
          expect(
            find.text(
              ResourceNames.lookupWithLocale(
                locale,
                'griditem_magic_mirror$style',
              ),
            ),
            findsWidgets,
          );
        }
        final name = ResourceNames.lookupWithLocale(
          locale,
          'griditem_magic_mirror3',
        );
        await tester.tap(find.text(name).last);
        await tester.pumpAndSettle();

        expect(tester.state<FormFieldState<int>>(_style(0)).value, 3);
        expect(_pairs(event).first['TypeIndex'], 3);
        final selectedName = find.descendant(
          of: _style(0),
          matching: find.text(name),
        );
        expect(selectedName, findsOneWidget);
        final fieldBounds = tester.getRect(_style(0));
        final textBounds = tester.getRect(selectedName);
        expect(textBounds.top, greaterThanOrEqualTo(fieldBounds.top));
        expect(textBounds.bottom, lessThanOrEqualTo(fieldBounds.bottom));
        expect(tester.takeException(), isNull);
      },
    );
  }

  testWidgets(
    'new mirror styles and decimal durations survive saving and reopening',
    (tester) async {
      final level = PvzLevelFile(objects: []);
      var changes = 0;
      await tester.pumpWidget(_app(level, onChanged: () => changes++));
      await tester.pumpAndSettle();

      final event = level.objects.single;
      expect(event.objClass, _plainClass);
      expect(_pairs(event), hasLength(1));
      expect(
        tester.widget<Switch>(_switchIn(find.byKey(_styleSwitch))).value,
        isFalse,
      );
      expect(_style(0), findsNothing);
      expect(changes, 1);

      await _tap(tester, find.byKey(_styleSwitch));
      await _selectStyle(tester, 0, 3);
      await _enterDuration(tester, 0, '5.5');
      await _tap(tester, find.widgetWithText(OutlinedButton, 'Add'));
      await _selectStyle(tester, 1, 2);
      await _enterDuration(tester, 1, '8.25');

      expect(event.objClass, _styledClass);
      expect(_pairs(event).map((pair) => pair['TypeIndex']), [3, 2]);
      expect(_pairs(event).map((pair) => pair['MirrorExistDuration']), [
        5.5,
        8.25,
      ]);
      final saved = jsonEncode(level.toJson());
      final reopened = PvzLevelFile.fromJson(
        jsonDecode(saved) as Map<String, dynamic>,
      );
      await tester.pumpWidget(const SizedBox());
      await tester.pumpWidget(_app(reopened));
      await tester.pumpAndSettle();

      expect(
        tester.widget<Switch>(_switchIn(find.byKey(_styleSwitch))).value,
        isTrue,
      );
      expect(tester.state<FormFieldState<int>>(_style(0)).value, 3);
      expect(_durationText(tester, 0), '5.5');
      await _tap(tester, find.widgetWithText(FilterChip, 'Group 2'));
      expect(tester.state<FormFieldState<int>>(_style(1)).value, 2);
      expect(_durationText(tester, 1), '8.25');
      await _tap(tester, find.widgetWithText(FilterChip, 'Group 1'));
      expect(_durationText(tester, 0), '5.5');
      expect(jsonEncode(reopened.toJson()), saved);
      expect(tester.takeException(), isNull);
    },
  );

  testWidgets(
    'editing original pairs preserves game fields and off-lawn coordinates',
    (tester) async {
      final pairs = _originalPairs();
      pairs.first.addAll({
        'Mirror1GridX': -2,
        'Mirror1GridY': 7,
        'MirrorExistDuration': 5.5,
        '#comment': 'keep this pair',
        'FuturePairField': {'enabled': true},
      });
      final event = _event(
        data: {
          'MagicMirrorTeleportationArrays': pairs,
          '#comment': 'keep this event',
          'FutureEventField': [1, 2],
        },
      );
      final before = jsonEncode(event.toJson());
      var changes = 0;
      await tester.pumpWidget(
        _app(PvzLevelFile(objects: [event]), onChanged: () => changes++),
      );
      await tester.pumpAndSettle();

      expect(_durationText(tester, 0), '5.5');
      expect(jsonEncode(event.toJson()), before);
      expect(changes, 0);
      await _enterDuration(tester, 0, '6.75');
      await _selectStyle(tester, 0, 3);

      expect(_pairs(event).first, {
        ...pairs.first,
        'MirrorExistDuration': 6.75,
        'TypeIndex': 3,
      });
      expect(_pairs(event).last, pairs.last);
      expect((event.objData as Map)['#comment'], 'keep this event');
      expect((event.objData as Map)['FutureEventField'], [1, 2]);
      expect(changes, 2);

      await _tap(tester, find.text('Mirror 2'));
      await _tap(tester, find.byKey(const ValueKey('magicMirrorCell2:4')));
      expect(_pairs(event).first, {
        ...pairs.first,
        'Mirror2GridX': 4,
        'Mirror2GridY': 2,
        'MirrorExistDuration': 6.75,
        'TypeIndex': 3,
      });
      expect(_pairs(event).last, pairs.last);
      expect(changes, 3);
      expect(tester.takeException(), isNull);
    },
  );

  testWidgets(
    'removing the selected group shows the next pair without stale input values',
    (tester) async {
      final pairs = _originalPairs();
      pairs.first['MirrorExistDuration'] = 5.5;
      pairs.last['MirrorExistDuration'] = 8.25;
      final event = _event(data: {'MagicMirrorTeleportationArrays': pairs});
      await tester.pumpWidget(_app(PvzLevelFile(objects: [event])));
      await tester.pumpAndSettle();
      expect(_durationText(tester, 0), '5.5');

      await _tap(
        tester,
        find.descendant(
          of: find.widgetWithText(FilterChip, 'Group 1'),
          matching: find.byIcon(Icons.close),
        ),
      );

      expect(_pairs(event), [pairs.last]);
      expect(_durationText(tester, 0), '8.25');
      expect(tester.state<FormFieldState<int>>(_style(0)).value, 2);
      expect(tester.takeException(), isNull);
    },
  );

  testWidgets(
    'disabling styles changes the entire event to the plain game class',
    (tester) async {
      final event = _event();
      await tester.pumpWidget(_app(PvzLevelFile(objects: [event])));
      await tester.pumpAndSettle();

      await _tap(tester, find.byKey(_styleSwitch));

      expect(event.objClass, _plainClass);
      expect(_pairs(event), hasLength(2));
      for (final pair in _pairs(event)) {
        expect(pair.containsKey('TypeIndex'), isFalse);
        expect(pair['BlingInterval'], 10);
        expect(pair['MirrorExistDuration'], 999);
      }
      expect(_style(0), findsNothing);
      final saved = jsonEncode(event.toJson());
      await tester.pumpWidget(const SizedBox());
      await tester.pumpWidget(_app(PvzLevelFile(objects: [event])));
      await tester.pumpAndSettle();
      expect(
        tester.widget<Switch>(_switchIn(find.byKey(_styleSwitch))).value,
        isFalse,
      );
      expect(jsonEncode(event.toJson()), saved);
      expect(tester.takeException(), isNull);
    },
  );

  testWidgets(
    'styled events without TypeIndex show game default style one without rewriting',
    (tester) async {
      final pairs = _originalPairs()..first.remove('TypeIndex');
      final event = _event(data: {'MagicMirrorTeleportationArrays': pairs});
      final before = jsonEncode(event.toJson());
      var changes = 0;
      await tester.pumpWidget(
        _app(PvzLevelFile(objects: [event]), onChanged: () => changes++),
      );
      await tester.pumpAndSettle();

      expect(
        tester.widget<Switch>(_switchIn(find.byKey(_styleSwitch))).value,
        isTrue,
      );
      expect(tester.state<FormFieldState<int>>(_style(0)).value, 1);
      expect(jsonEncode(event.toJson()), before);
      expect(changes, 0);
      expect(tester.takeException(), isNull);
    },
  );

  for (final oldClass in [_plainClass, 'MagicMirrorWaveActionProps']) {
    testWidgets(
      'repairs styled data saved under $oldClass without changing its payload',
      (tester) async {
        final event = _event(objClass: oldClass);
        final before = jsonEncode(event.objData);
        var changes = 0;
        await tester.pumpWidget(
          _app(PvzLevelFile(objects: [event]), onChanged: () => changes++),
        );
        await tester.pumpAndSettle();

        expect(event.objClass, _styledClass);
        expect(
          tester.widget<Switch>(_switchIn(find.byKey(_styleSwitch))).value,
          isTrue,
        );
        expect(jsonEncode(event.objData), before);
        expect(changes, 1);
        expect(tester.takeException(), isNull);
      },
    );
  }

  testWidgets('legacy plain alias migrates to the plain game class', (
    tester,
  ) async {
    final pairs = _originalPairs();
    for (final pair in pairs) {
      pair.remove('TypeIndex');
    }
    final event = _event(
      objClass: 'MagicMirrorWaveActionProps',
      data: {'MagicMirrorTeleportationArrays': pairs},
    );
    final before = jsonEncode(event.objData);
    var changes = 0;
    await tester.pumpWidget(
      _app(PvzLevelFile(objects: [event]), onChanged: () => changes++),
    );
    await tester.pumpAndSettle();

    expect(event.objClass, _plainClass);
    expect(
      tester.widget<Switch>(_switchIn(find.byKey(_styleSwitch))).value,
      isFalse,
    );
    expect(jsonEncode(event.objData), before);
    expect(changes, 1);
    expect(tester.takeException(), isNull);
  });

  testWidgets(
    'an imported empty array stays empty until the user adds a group',
    (tester) async {
      final event = _event(
        objClass: _plainClass,
        data: {'MagicMirrorTeleportationArrays': [], 'FutureField': true},
      );
      final before = jsonEncode(event.toJson());
      var changes = 0;
      await tester.pumpWidget(
        _app(PvzLevelFile(objects: [event]), onChanged: () => changes++),
      );
      await tester.pumpAndSettle();

      expect(jsonEncode(event.toJson()), before);
      expect(_duration(0), findsNothing);
      expect(changes, 0);
      await _tap(tester, find.widgetWithText(OutlinedButton, 'Add'));
      expect(_pairs(event), hasLength(1));
      expect((event.objData as Map)['FutureField'], isTrue);
      expect(changes, 1);
      expect(tester.takeException(), isNull);
    },
  );

  for (final invalidData in <Object>[
    {'MagicMirrorTeleportationArrays': 'not a list'},
    {
      'MagicMirrorTeleportationArrays': [
        {..._originalPairs().first, 'MirrorExistDuration': 'not a number'},
      ],
    },
  ]) {
    testWidgets(
      'malformed imported data is preserved and cannot be overwritten by editing ${invalidData.toString()}',
      (tester) async {
        final event = _event(data: invalidData);
        final before = jsonEncode(event.toJson());
        var changes = 0;
        await tester.pumpWidget(
          _app(PvzLevelFile(objects: [event]), onChanged: () => changes++),
        );
        await tester.pumpAndSettle();

        expect(
          find.text(
            lookupAppLocalizations(const Locale('en')).magicMirrorInvalidData,
          ),
          findsOneWidget,
        );
        expect(find.byKey(_styleSwitch), findsNothing);
        expect(find.widgetWithText(OutlinedButton, 'Add'), findsNothing);
        expect(find.byType(TextFormField), findsNothing);
        expect(jsonEncode(event.toJson()), before);
        expect(changes, 0);
        expect(tester.takeException(), isNull);
      },
    );
  }
}
