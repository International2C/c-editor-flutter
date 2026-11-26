import 'dart:convert';
import 'dart:io';

import 'package:c_editor/plugin_api/native_viewports.dart';
import 'package:c_editor/plugins/plugin_runtime.dart';
import 'package:c_editor/plugins/plugin_screen_registry.dart';
import 'package:c_editor/plugins/plugin_source_compiler.dart';
import 'package:flutter/gestures.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

const _source = '''
import 'package:flutter/material.dart';
import 'package:c_editor/plugin_api.dart';
void initialize(CPluginHost host){host.registerScreen('heading','HEADING',page);}
Widget page(BuildContext context)=>Scaffold(body:Column(children:[
 SizedBox(height:200.0),
 SizedBox(width:180.0,height:60.0,child:pluginHintHeading('Speed','Archived speed hint',14.0,Color(0xFF673AB7),true)),
 Text('TABLE'),
]));
''';

void main() {
  Future<void> close(WidgetTester tester) async {
    Tooltip.dismissAllToolTips();
    await tester.pumpAndSettle();
    await tester.pumpWidget(const SizedBox());
    await tester.pumpAndSettle();
    expect(tester.takeException(), isNull);
  }

  Future<void> mount(
    WidgetTester tester,
    String hint, {
    Brightness brightness = Brightness.light,
    double top = 200,
  }) async {
    await tester.binding.setSurfaceSize(const Size(360, 800));
    await tester.pumpWidget(
      MaterialApp(
        theme: ThemeData(brightness: brightness),
        home: Scaffold(
          body: Column(
            children: [
              SizedBox(height: top),
              SizedBox(
                width: 180,
                height: 100,
                child: pluginHintHeading(
                  'Normal Attack Damage',
                  hint,
                  14,
                  Colors.purple,
                  true,
                ),
              ),
              const SizedBox(height: 250, child: Text('TABLE CONTENT')),
            ],
          ),
        ),
      ),
    );
    await tester.pumpAndSettle();
  }

  Rect popup(WidgetTester tester, String message) => tester.getRect(
    find
        .ancestor(of: find.text(message), matching: find.byType(DecoratedBox))
        .first,
  );

  testWidgets('empty hint keeps a wrapping centered heading without a button', (
    tester,
  ) async {
    addTearDown(() => tester.binding.setSurfaceSize(null));
    await mount(tester, '');
    expect(find.byIcon(Icons.help_outline), findsNothing);
    expect(find.byType(Tooltip), findsNothing);
    final title = tester.widget<Text>(find.text('Normal Attack Damage'));
    expect(title.textAlign, TextAlign.center);
    expect(title.softWrap, isTrue);
    expect(title.style?.fontWeight, FontWeight.w600);
    expect(
      tester.getSize(find.text('Normal Attack Damage')).height,
      greaterThan(25),
    );
    expect(tester.takeException(), isNull);
    await close(tester);
  });

  testWidgets(
    'native hover opens a readable themed hint above its icon and leaves the table still',
    (tester) async {
      addTearDown(() => tester.binding.setSurfaceSize(null));
      const hint = 'The answer must preserve this archived speed feedback.';
      for (final brightness in Brightness.values) {
        await mount(tester, hint, brightness: brightness);
        final icon = find.byIcon(Icons.help_outline);
        final iconRect = tester.getRect(icon);
        final tableBefore = tester.getRect(find.text('TABLE CONTENT'));
        final mouse = await tester.createGesture(kind: PointerDeviceKind.mouse);
        await mouse.addPointer(location: Offset.zero);
        await mouse.moveTo(iconRect.center);
        await tester.pump(const Duration(milliseconds: 350));
        await tester.pumpAndSettle();
        expect(find.text(hint), findsOneWidget);
        final hintBox = popup(tester, hint);
        expect(hintBox.bottom, lessThanOrEqualTo(iconRect.top));
        expect(hintBox.top, greaterThanOrEqualTo(0));
        expect(tester.getRect(find.text('TABLE CONTENT')), tableBefore);
        final text = tester.widget<Text>(find.text(hint));
        expect(text.style?.fontSize, 14);
        final theme = Theme.of(tester.element(icon));
        expect(text.style?.color, theme.colorScheme.onInverseSurface);
        await mouse.moveTo(const Offset(350, 790));
        await tester.pump(const Duration(milliseconds: 250));
        await tester.pumpAndSettle();
        expect(find.text(hint), findsNothing);
        await mouse.removePointer();
        await close(tester);
      }
    },
  );

  testWidgets(
    'tap hint stays above a 200px header, scrolls without dismissing and closes outside',
    (tester) async {
      addTearDown(() => tester.binding.setSurfaceSize(null));
      final hint = List.generate(
        35,
        (index) => 'Reason $index: preserve the earlier hint.',
      ).join('\n\n');
      await mount(tester, hint);
      final icon = find.byIcon(Icons.help_outline);
      final iconRect = tester.getRect(icon);
      final titleBefore = tester.getRect(find.text('Normal Attack Damage'));
      final tableBefore = tester.getRect(find.text('TABLE CONTENT'));
      final tooltip = tester.widget<Tooltip>(find.byType(Tooltip));
      expect(tooltip.preferBelow, isFalse);
      expect(tooltip.triggerMode, TooltipTriggerMode.tap);
      expect(tooltip.showDuration, const Duration(seconds: 30));
      final button = find
          .ancestor(of: icon, matching: find.byType(SizedBox))
          .first;
      expect(tester.getSize(button), const Size(24, 24));
      expect(tester.widget<Icon>(icon).size, 18);
      await tester.tap(icon);
      await tester.pumpAndSettle();
      expect(find.text(hint), findsOneWidget);
      final hintBox = popup(tester, hint);
      expect(hintBox.bottom, lessThanOrEqualTo(iconRect.top));
      expect(hintBox.left, greaterThanOrEqualTo(0));
      expect(hintBox.right, lessThanOrEqualTo(360));
      expect(hintBox.top, greaterThanOrEqualTo(0));
      final scroller = find
          .ancestor(of: find.text(hint), matching: find.byType(Scrollable))
          .first;
      final scroll = tester.state<ScrollableState>(scroller);
      expect(scroll.position.maxScrollExtent, greaterThan(100));
      await tester.drag(scroller, const Offset(0, -80));
      await tester.pumpAndSettle();
      expect(find.text(hint), findsOneWidget);
      expect(scroll.position.pixels, greaterThan(0));
      await tester.pump(const Duration(seconds: 2));
      expect(find.text(hint), findsOneWidget);
      expect(tester.getRect(find.text('Normal Attack Damage')), titleBefore);
      expect(tester.getRect(find.text('TABLE CONTENT')), tableBefore);
      await tester.tapAt(const Offset(350, 750));
      await tester.pumpAndSettle();
      expect(find.text(hint), findsNothing);
      await close(tester);
    },
  );

  testWidgets(
    'a top-edge icon permits the necessary below fallback without overflow',
    (tester) async {
      addTearDown(() => tester.binding.setSurfaceSize(null));
      final hint = List.filled(
        25,
        'A long reason close to the top edge.',
      ).join('\n');
      await mount(tester, hint, top: 0);
      await tester.tap(find.byIcon(Icons.help_outline));
      await tester.pumpAndSettle();
      final box = popup(tester, hint);
      final icon = tester.getRect(find.byIcon(Icons.help_outline));
      expect(box.top, greaterThanOrEqualTo(icon.bottom));
      expect(box.bottom, lessThanOrEqualTo(800));
      expect(tester.takeException(), isNull);
      await close(tester);
    },
  );

  testWidgets(
    'an unrelated plugin compiles and uses the same native hint heading bridge',
    (tester) async {
      addTearDown(() => tester.binding.setSurfaceSize(null));
      await tester.binding.setSurfaceSize(const Size(360, 800));
      final directory = Directory.systemTemp.createTempSync(
        'plugin-hint-heading-',
      );
      final lib = Directory('${directory.path}/lib')..createSync();
      final source = File('${lib.path}/main.dart')..writeAsStringSync(_source);
      final manifest = File('${directory.path}/manifest.json')
        ..writeAsStringSync(
          jsonEncode({
            'format': 'cplugin',
            'formatVersion': 1,
            'id': 'example.inventory_hints',
            'name': 'Inventory Hints',
            'version': '1.0.0',
            'entry': {
              'library': 'package:hint_probe/main.dart',
              'function': 'initialize',
            },
          }),
        );
      final registry = PluginScreenRegistry();
      try {
        final package = compilePluginDirectory(directory.path);
        executePluginEntrypoint(
          evcBytes: package.evcBytes,
          manifest: package.manifest,
          pluginId: package.manifest.id,
          registry: registry,
        );
      } finally {
        source.deleteSync();
        lib.deleteSync();
        manifest.deleteSync();
        directory.deleteSync();
      }
      await tester.pumpWidget(
        MaterialApp(home: Builder(builder: registry.screens.single.builder)),
      );
      await tester.pumpAndSettle();
      expect(find.text('Speed'), findsOneWidget);
      await tester.tap(find.byIcon(Icons.help_outline));
      await tester.pumpAndSettle();
      expect(find.text('Archived speed hint'), findsOneWidget);
      expect(
        popup(tester, 'Archived speed hint').bottom,
        lessThanOrEqualTo(tester.getRect(find.byIcon(Icons.help_outline)).top),
      );
      expect(tester.takeException(), isNull);
      await close(tester);
    },
  );
}
