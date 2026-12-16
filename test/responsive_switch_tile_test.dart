import 'dart:io';
import 'dart:ui' show Tristate;

import 'package:c_editor/data/pvz_models.dart';
import 'package:c_editor/l10n/app_localizations.dart';
import 'package:c_editor/screens/editor/events/magic_mirror_event_screen.dart';
import 'package:c_editor/screens/editor/modules/time_energy_module_screen.dart';
import 'package:c_editor/widgets/responsive_switch_tile.dart';
import 'package:flutter/material.dart';
import 'package:flutter/rendering.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';

Widget _app({
  required double width,
  required Widget child,
  double scale = 1,
  bool boldText = false,
  ThemeData? theme,
}) => MaterialApp(
  theme: theme,
  home: Scaffold(
    body: MediaQuery(
      data: MediaQueryData(
        textScaler: TextScaler.linear(scale),
        boldText: boldText,
      ),
      child: Align(
        alignment: Alignment.topCenter,
        child: SizedBox(
          width: width,
          child: SingleChildScrollView(child: child),
        ),
      ),
    ),
  ),
);

void _expectUnclippedText(
  WidgetTester tester,
  Finder finder, {
  required double scale,
}) {
  final paragraph = tester.renderObject<RenderParagraph>(finder);
  expect(paragraph.didExceedMaxLines, isFalse);
  expect(paragraph.textScaler.scale(18), closeTo(18 * scale, 0.01));
  expect(paragraph.text.style?.fontSize, 18);
  final text = paragraph.text.toPlainText();
  final lastCharacter = paragraph.getBoxesForSelection(
    TextSelection(baseOffset: text.length - 1, extentOffset: text.length),
  );
  expect(lastCharacter, isNotEmpty);
  expect(lastCharacter.last.bottom, lessThanOrEqualTo(paragraph.size.height));
}

void main() {
  final regularFont = File('C:/Windows/Fonts/segoeui.ttf');
  final boldFont = File('C:/Windows/Fonts/segoeuib.ttf');
  testWidgets(
    'accessibility bold text stacks when its actual font no longer fits',
    (tester) async {
      const family = 'SwitchFitBoundarySegoe';
      await tester.runAsync(() async {
        final loader = FontLoader(family);
        loader.addFont(
          Future.value(ByteData.sublistView(await regularFont.readAsBytes())),
        );
        loader.addFont(
          Future.value(ByteData.sublistView(await boldFont.readAsBytes())),
        );
        await loader.load();
      });
      const label = 'Enable tutorial prompts';
      Future<void> pumpTile(double width, {bool bold = false}) =>
          tester.pumpWidget(
            _app(
              width: width,
              boldText: bold,
              child: ResponsiveSwitchTile(
                tile: SwitchListTile(
                  title: const Text(
                    label,
                    style: TextStyle(
                      fontFamily: family,
                      fontSize: 18,
                      fontWeight: FontWeight.normal,
                    ),
                  ),
                  value: false,
                  onChanged: (_) {},
                ),
              ),
            ),
          );

      await pumpTile(700);
      final title = find.text(label);
      final regularWidth = tester
          .renderObject<RenderParagraph>(title)
          .getMaxIntrinsicWidth(double.infinity);
      await pumpTile(700, bold: true);
      final boldWidth = tester
          .renderObject<RenderParagraph>(title)
          .getMaxIntrinsicWidth(double.infinity);
      expect(boldWidth, greaterThan(regularWidth + 0.5));
      // Locate the actual layout threshold rather than assuming the native
      // tile and the shared layout reserve exactly the same amount of space.
      var stackedWidth = regularWidth;
      var inlineWidth = 700.0;
      while (inlineWidth - stackedWidth > 0.25) {
        final width = (stackedWidth + inlineWidth) / 2;
        await pumpTile(width);
        if (find.byType(SwitchListTile).evaluate().isNotEmpty) {
          inlineWidth = width;
        } else {
          stackedWidth = width;
        }
      }
      final boundaryWidth = inlineWidth + (boldWidth - regularWidth) / 2;

      await pumpTile(boundaryWidth);
      expect(find.byType(SwitchListTile), findsOneWidget);
      expect(
        tester.getRect(title).center.dy,
        closeTo(tester.getRect(find.byType(Switch)).center.dy, 1),
      );
      await pumpTile(boundaryWidth, bold: true);
      expect(find.byType(SwitchListTile), findsNothing);
      expect(
        tester.getTopLeft(find.byType(Switch)).dy,
        greaterThan(tester.getBottomLeft(title).dy),
      );
      expect(tester.takeException(), isNull);
    },
    skip: !regularFont.existsSync() || !boldFont.existsSync(),
  );

  testWidgets(
    'ShowTutorial shares a row at a medium width with enlarged text',
    (tester) async {
      final tile = SwitchListTile(
        key: const ValueKey('tutorial-inline'),
        title: const Text('展示教程 (ShowTutorial)'),
        value: true,
        onChanged: (_) {},
      );
      await tester.pumpWidget(
        _app(width: 734, scale: 1.5, child: ResponsiveSwitchTile(tile: tile)),
      );

      expect(tester.widget(find.byKey(tile.key!)), same(tile));
      final title = tester.getRect(find.text('展示教程 (ShowTutorial)'));
      final control = tester.getRect(find.byType(Switch));
      expect(title.right, lessThan(control.left));
      expect(title.center.dy, closeTo(control.center.dy, 1));
      expect(tester.takeException(), isNull);
    },
  );

  testWidgets(
    'short title and subtitle stay inline with one accessible toggle',
    (tester) async {
      final semantics = tester.ensureSemantics();
      try {
        var value = false;
        var enabled = true;
        final changes = <bool>[];
        late StateSetter rebuild;
        await tester.pumpWidget(
          StatefulBuilder(
            builder: (context, setState) {
              rebuild = setState;
              return _app(
                width: 240,
                child: ResponsiveSwitchTile(
                  tile: SwitchListTile(
                    key: const ValueKey('short-inline'),
                    title: const Text('On'),
                    subtitle: const Text('Toggle'),
                    value: value,
                    onChanged: enabled
                        ? (next) => setState(() {
                            changes.add(next);
                            value = next;
                          })
                        : null,
                  ),
                ),
              );
            },
          ),
        );
        expect(find.byType(SwitchListTile), findsOneWidget);
        final control = tester.getRect(find.byType(Switch));
        expect(
          control.left,
          greaterThan(tester.getRect(find.text('On')).right),
        );
        expect(
          control.top,
          lessThan(tester.getRect(find.text('Toggle')).bottom),
        );
        final node = tester.getSemantics(
          find.byKey(const ValueKey('short-inline')),
        );
        expect(tester.getSemantics(find.text('On')), same(node));
        expect(tester.getSemantics(find.byType(Switch)), same(node));

        await tester.tap(find.text('On'));
        await tester.pumpAndSettle();
        await tester.tap(find.byType(Switch));
        await tester.pumpAndSettle();
        expect(changes, [true, false]);
        rebuild(() => enabled = false);
        await tester.pumpAndSettle();
        await tester.tap(find.text('On'));
        await tester.tap(find.byType(Switch));
        await tester.pumpAndSettle();
        expect(changes, [true, false]);
        expect(
          node.getSemanticsData().flagsCollection.isEnabled,
          Tristate.isFalse,
        );
        expect(tester.takeException(), isNull);
      } finally {
        semantics.dispose();
      }
    },
  );

  testWidgets(
    'wide controls, padding and secondary icons reserve their space',
    (tester) async {
      await tester.pumpWidget(
        _app(
          width: 320,
          theme: ThemeData(
            switchTheme: const SwitchThemeData(
              padding: EdgeInsets.symmetric(horizontal: 24),
            ),
          ),
          child: ResponsiveSwitchTile(
            tile: SwitchListTile(
              title: const Text('On'),
              secondary: const Icon(Icons.settings, size: 96),
              contentPadding: const EdgeInsets.symmetric(horizontal: 32),
              value: false,
              onChanged: (_) {},
            ),
          ),
        ),
      );
      expect(find.byType(SwitchListTile), findsNothing);
      expect(
        tester.getTopLeft(find.byType(Switch)).dy,
        greaterThan(tester.getBottomLeft(find.text('On')).dy),
      );
      expect(tester.takeException(), isNull);
    },
  );

  testWidgets('custom title widgets keep the conservative compact fallback', (
    tester,
  ) async {
    await tester.pumpWidget(
      _app(
        width: 320,
        child: ResponsiveSwitchTile(
          tile: SwitchListTile(
            title: Builder(builder: (_) => const Text('On')),
            value: false,
            onChanged: (_) {},
          ),
        ),
      ),
    );
    expect(find.byType(SwitchListTile), findsNothing);
    expect(
      tester.getTopLeft(find.byType(Switch)).dy,
      greaterThan(tester.getBottomLeft(find.text('On')).dy),
    );
    expect(tester.takeException(), isNull);
  });

  for (final width in [240.0, 320.0]) {
    for (final language in ['en', 'zh']) {
      testWidgets(
        '$width wide $language descriptions retain readable width at 2x text',
        (tester) async {
          const titleKey = ValueKey('description-title');
          const subtitleKey = ValueKey('description-subtitle');
          const iconKey = ValueKey('description-icon');
          final title = language == 'en'
              ? 'Can die immediately at the end if no other zombies remain'
              : '如果没有其他僵尸存活，则允许在关卡结束时立即死亡';
          final subtitle = language == 'en'
              ? 'Keep the complete explanation readable when the text size increases.'
              : '放大系统字体后，说明文字也应完整显示，并且开关应位于文字下方。';

          await tester.pumpWidget(
            _app(
              width: width,
              scale: 2,
              child: ResponsiveSwitchTile(
                tile: SwitchListTile(
                  contentPadding: const EdgeInsets.symmetric(horizontal: 16),
                  secondary: const Icon(Icons.hourglass_bottom, key: iconKey),
                  title: Text(
                    title,
                    key: titleKey,
                    style: const TextStyle(fontSize: 18),
                  ),
                  subtitle: Text(
                    subtitle,
                    key: subtitleKey,
                    style: const TextStyle(fontSize: 18),
                  ),
                  value: false,
                  onChanged: (_) {},
                ),
              ),
            ),
          );

          final titleRect = tester.getRect(find.byKey(titleKey));
          final subtitleRect = tester.getRect(find.byKey(subtitleKey));
          final switchRect = tester.getRect(find.byType(Switch));
          expect(titleRect.width, greaterThanOrEqualTo(width - 80));
          expect(subtitleRect.width, closeTo(width - 32, 0.01));
          expect(subtitleRect.top, greaterThanOrEqualTo(titleRect.bottom));
          expect(switchRect.top, greaterThanOrEqualTo(subtitleRect.bottom));
          if (width == 240) {
            expect(titleRect.width, closeTo(subtitleRect.width, 0.01));
            expect(
              tester.getBottomLeft(find.byKey(iconKey)).dy,
              lessThan(titleRect.top),
            );
          }
          _expectUnclippedText(tester, find.byKey(titleKey), scale: 2);
          _expectUnclippedText(tester, find.byKey(subtitleKey), scale: 2);
          expect(tester.takeException(), isNull);
        },
      );
    }
  }

  testWidgets('large text also stacks the control on a wider surface', (
    tester,
  ) async {
    await tester.pumpWidget(
      _app(
        width: 700,
        scale: 2,
        child: ResponsiveSwitchTile(
          tile: SwitchListTile(
            title: const Text('A setting with an enlarged localized label'),
            value: false,
            onChanged: (_) {},
          ),
        ),
      ),
    );
    expect(
      tester.getTopLeft(find.byType(Switch)).dy,
      greaterThan(
        tester
            .getBottomLeft(
              find.text('A setting with an enlarged localized label'),
            )
            .dy,
      ),
    );
    expect(tester.takeException(), isNull);
  });

  testWidgets('wide surfaces keep the original tile and horizontal layout', (
    tester,
  ) async {
    final tile = SwitchListTile(
      key: const ValueKey('original-wide-tile'),
      title: const Text('Original setting'),
      secondary: const Icon(Icons.settings),
      value: true,
      onChanged: (_) {},
    );
    await tester.pumpWidget(
      _app(width: 700, child: ResponsiveSwitchTile(tile: tile)),
    );

    expect(tester.widget(find.byKey(tile.key!)), same(tile));
    final title = tester.getRect(find.text('Original setting'));
    final control = tester.getRect(find.byType(Switch));
    expect(title.right, lessThan(control.left));
    expect(title.center.dy, closeTo(control.center.dy, 1));
    expect(tester.takeException(), isNull);
  });

  testWidgets('label and switch taps each toggle once with merged semantics', (
    tester,
  ) async {
    final semantics = tester.ensureSemantics();
    try {
      var value = false;
      final changes = <bool>[];
      await tester.pumpWidget(
        StatefulBuilder(
          builder: (context, setState) => _app(
            width: 320,
            child: ResponsiveSwitchTile(
              tile: SwitchListTile(
                key: const ValueKey('interactive-tile'),
                title: const Text('Readable setting'),
                subtitle: const Text('Complete explanation'),
                value: value,
                onChanged: (next) => setState(() {
                  changes.add(next);
                  value = next;
                }),
              ),
            ),
          ),
        ),
      );

      await tester.tap(find.text('Readable setting'));
      await tester.pumpAndSettle();
      expect(changes, [true]);
      final node = tester.getSemantics(
        find.byKey(const ValueKey('interactive-tile')),
      );
      expect(node.mergeAllDescendantsIntoThisNode, isTrue);
      expect(tester.getSemantics(find.text('Readable setting')), same(node));
      expect(
        tester.getSemantics(find.text('Complete explanation')),
        same(node),
      );
      expect(tester.getSemantics(find.byType(Switch)), same(node));
      // Serialized semantics include the flags of the merged switch child.
      final data = node.getSemanticsData();
      expect(data.flagsCollection.isToggled, Tristate.isTrue);
      expect(data.flagsCollection.isEnabled, Tristate.isTrue);
      expect(data.label, 'Readable setting\nComplete explanation');
      expect(data.hasAction(SemanticsAction.tap), isTrue);

      await tester.tap(find.byType(Switch));
      await tester.pumpAndSettle();
      expect(changes, [true, false]);
      expect(
        node.getSemanticsData().flagsCollection.isToggled,
        Tristate.isFalse,
      );
      await tester.tap(find.text('Complete explanation'));
      await tester.pumpAndSettle();
      expect(changes, [true, false, true]);
      expect(
        node.getSemanticsData().flagsCollection.isToggled,
        Tristate.isTrue,
      );
      expect(tester.takeException(), isNull);
    } finally {
      semantics.dispose();
    }
  });

  testWidgets('disabled tiles keep their value and accessible disabled state', (
    tester,
  ) async {
    final semantics = tester.ensureSemantics();
    try {
      await tester.pumpWidget(
        _app(
          width: 240,
          child: const ResponsiveSwitchTile(
            tile: SwitchListTile(
              key: ValueKey('disabled-tile'),
              title: Text('Disabled setting'),
              subtitle: Text('Disabled explanation'),
              value: true,
              onChanged: null,
            ),
          ),
        ),
      );

      final tile = tester.widget<ListTile>(
        find.byKey(const ValueKey('disabled-tile')),
      );
      expect(tile.enabled, isFalse);
      expect(tile.onTap, isNull);
      expect(tester.widget<Switch>(find.byType(Switch)).onChanged, isNull);
      await tester.tap(find.text('Disabled setting'));
      await tester.tap(find.byType(Switch));
      await tester.pumpAndSettle();
      expect(tester.widget<Switch>(find.byType(Switch)).value, isTrue);
      final node = tester.getSemantics(
        find.byKey(const ValueKey('disabled-tile')),
      );
      expect(node.mergeAllDescendantsIntoThisNode, isTrue);
      expect(tester.getSemantics(find.text('Disabled setting')), same(node));
      expect(
        tester.getSemantics(find.text('Disabled explanation')),
        same(node),
      );
      expect(tester.getSemantics(find.byType(Switch)), same(node));
      final data = node.getSemanticsData();
      expect(data.label, 'Disabled setting\nDisabled explanation');
      expect(data.flagsCollection.isEnabled, Tristate.isFalse);
      expect(data.flagsCollection.isToggled, Tristate.isTrue);
      expect(data.hasAction(SemanticsAction.tap), isFalse);
      expect(tester.takeException(), isNull);
    } finally {
      semantics.dispose();
    }
  });

  testWidgets(
    'theme leading affinity aligns the compact control at the start',
    (tester) async {
      await tester.pumpWidget(
        _app(
          width: 320,
          theme: ThemeData(
            listTileTheme: const ListTileThemeData(
              controlAffinity: ListTileControlAffinity.leading,
            ),
          ),
          child: ResponsiveSwitchTile(
            tile: SwitchListTile(
              contentPadding: const EdgeInsets.all(16),
              title: const Text(
                'Leading control with a complete localized label',
              ),
              value: false,
              onChanged: (_) {},
            ),
          ),
        ),
      );

      final title = tester.getRect(
        find.text('Leading control with a complete localized label'),
      );
      final control = tester.getRect(find.byType(Switch));
      expect(control.left, closeTo(title.left, 0.01));
      expect(control.top, greaterThan(title.bottom));
      expect(tester.takeException(), isNull);
    },
  );

  testWidgets('compact layout retains state colors and selected styling', (
    tester,
  ) async {
    final thumbColors = WidgetStateProperty.resolveWith<Color?>(
      (states) =>
          states.contains(WidgetState.selected) ? Colors.purple : Colors.grey,
    );
    final trackColors = WidgetStateProperty.all<Color>(Colors.orange);
    final outlineColors = WidgetStateProperty.all<Color>(Colors.blue);
    await tester.pumpWidget(
      _app(
        width: 320,
        theme: ThemeData(
          platform: TargetPlatform.iOS,
          switchTheme: SwitchThemeData(thumbColor: thumbColors),
        ),
        child: ResponsiveSwitchTile(
          adaptive: true,
          tile: SwitchListTile.adaptive(
            key: const ValueKey('colored-tile'),
            title: const Text(
              'Selected setting with a complete localized label',
            ),
            value: true,
            selected: true,
            selectedTileColor: Colors.amber,
            thumbColor: thumbColors,
            trackColor: trackColors,
            trackOutlineColor: outlineColors,
            inactiveThumbColor: Colors.red,
            inactiveTrackColor: Colors.green,
            applyCupertinoTheme: true,
            onChanged: (_) {},
          ),
        ),
      ),
    );

    final control = tester.widget<Switch>(find.byType(Switch));
    expect(control.thumbColor, same(thumbColors));
    expect(control.trackColor, same(trackColors));
    expect(control.trackOutlineColor, same(outlineColors));
    expect(control.inactiveThumbColor, Colors.red);
    expect(control.inactiveTrackColor, Colors.green);
    expect(control.applyCupertinoTheme, isTrue);
    final tile = tester.widget<ListTile>(
      find.byKey(const ValueKey('colored-tile')),
    );
    expect(tile.selected, isTrue);
    expect(tile.selectedColor, Colors.purple);
    expect(tile.selectedTileColor, Colors.amber);
    final titleStyle = tester
        .renderObject<RenderParagraph>(
          find.text('Selected setting with a complete localized label'),
        )
        .text
        .style;
    expect(titleStyle?.color, Colors.purple);
    expect(tester.takeException(), isNull);
  });

  testWidgets('resizing across the breakpoint retains the controlled value', (
    tester,
  ) async {
    var width = 700.0;
    var value = false;
    var changes = 0;
    late StateSetter rebuild;
    await tester.pumpWidget(
      StatefulBuilder(
        builder: (context, setState) {
          rebuild = setState;
          return _app(
            width: width,
            child: ResponsiveSwitchTile(
              tile: SwitchListTile(
                key: const ValueKey('resizable-tile'),
                title: const Text('Preserved setting'),
                value: value,
                onChanged: (next) => setState(() {
                  changes++;
                  value = next;
                }),
              ),
            ),
          );
        },
      ),
    );
    await tester.tap(find.byType(Switch));
    await tester.pumpAndSettle();
    expect(value, isTrue);
    rebuild(() => width = 240);
    await tester.pumpAndSettle();
    expect(find.byType(SwitchListTile), findsNothing);
    expect(tester.widget<Switch>(find.byType(Switch)).value, isTrue);
    expect(changes, 1);
    rebuild(() => width = 700);
    await tester.pumpAndSettle();
    expect(find.byType(SwitchListTile), findsOneWidget);
    expect(tester.widget<Switch>(find.byType(Switch)).value, isTrue);
    expect(changes, 1);
    expect(tester.takeException(), isNull);
  });

  testWidgets('TimeEnergy custom mode description stacks above its switch', (
    tester,
  ) async {
    tester.view.physicalSize = const Size(320, 2000);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.reset);
    const rtid = 'RTID(TimeEnergy@CurrentLevel)';
    final definition = LevelDefinitionData(modules: [rtid]);
    final level = PvzLevelFile(
      objects: [
        PvzObject(
          aliases: ['LevelDefinition'],
          objClass: 'LevelDefinition',
          objData: definition.toJson(),
        ),
        PvzObject(
          aliases: ['TimeEnergy'],
          objClass: 'TimeEnergyModuleProperties',
          objData: {'TimeEnergyValueMax': 300, 'TimeEnergyTriggers': []},
        ),
      ],
    );
    final l10n = lookupAppLocalizations(const Locale('en'));
    await tester.pumpWidget(
      MaterialApp(
        locale: const Locale('en'),
        localizationsDelegates: AppLocalizations.localizationsDelegates,
        supportedLocales: AppLocalizations.supportedLocales,
        builder: (context, child) => MediaQuery(
          data: MediaQuery.of(
            context,
          ).copyWith(textScaler: const TextScaler.linear(2)),
          child: child!,
        ),
        home: TimeEnergyModuleScreen(
          rtid: rtid,
          levelFile: level,
          levelDef: definition,
          onChanged: () {},
          onBack: () {},
        ),
      ),
    );
    await tester.pumpAndSettle();

    final tile = find.byKey(const ValueKey('timeEnergyCustomSwitch'));
    final control = find.descendant(of: tile, matching: find.byType(Switch));
    final title = find.text(l10n.customLocalParams);
    final subtitle = find.text(l10n.currentModeLocal);
    expect(tester.getSize(title).width, greaterThan(180));
    expect(tester.getSize(subtitle).width, greaterThan(220));
    expect(
      tester.getTopLeft(control).dy,
      greaterThan(tester.getBottomLeft(subtitle).dy),
    );
    expect(tester.takeException(), isNull);
  });

  testWidgets('magic mirror explanation stacks above its appearance switch', (
    tester,
  ) async {
    tester.view.physicalSize = const Size(320, 2000);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.reset);
    final event = PvzObject(
      aliases: ['Mirrors'],
      objClass: 'WaveActionMagicMirrorTeleportationArrayProps',
      objData: {'MagicMirrorTeleportationArrays': []},
    );
    final l10n = lookupAppLocalizations(const Locale('en'));
    await tester.pumpWidget(
      MaterialApp(
        locale: const Locale('en'),
        localizationsDelegates: AppLocalizations.localizationsDelegates,
        supportedLocales: AppLocalizations.supportedLocales,
        builder: (context, child) => MediaQuery(
          data: MediaQuery.of(
            context,
          ).copyWith(textScaler: const TextScaler.linear(2)),
          child: child!,
        ),
        home: MagicMirrorEventScreen(
          rtid: 'RTID(Mirrors@CurrentLevel)',
          levelFile: PvzLevelFile(objects: [event]),
          onChanged: () {},
          onBack: () {},
        ),
      ),
    );
    await tester.pumpAndSettle();

    final tile = find.byKey(const ValueKey('magicMirrorUseStyles'));
    final control = find.descendant(of: tile, matching: find.byType(Switch));
    final title = find.text(l10n.magicMirrorUseStyles);
    final subtitle = find.text(l10n.magicMirrorStylesScope);
    expect(tester.getSize(title).width, greaterThanOrEqualTo(232));
    expect(tester.getSize(subtitle).width, tester.getSize(title).width);
    expect(
      tester.getTopLeft(control).dy,
      greaterThan(tester.getBottomLeft(subtitle).dy),
    );
    expect(tester.takeException(), isNull);
  });
}
