import 'dart:convert';
import 'dart:io';

import 'package:c_editor/plugin_api/native_links.dart';
import 'package:c_editor/plugins/plugin_runtime.dart';
import 'package:c_editor/plugins/plugin_screen_registry.dart';
import 'package:c_editor/plugins/plugin_source_compiler.dart';
import 'package:dart_eval/dart_eval_bridge.dart';
import 'package:flutter/gestures.dart';
import 'package:flutter/material.dart';
import 'package:flutter/rendering.dart';
import 'package:flutter_test/flutter_test.dart';
// Exercise actual launcher dispatch without opening a browser in tests.
// ignore: depend_on_referenced_packages
import 'package:url_launcher_platform_interface/url_launcher_platform_interface.dart';

class _Launcher extends UrlLauncherPlatform {
  final calls = <(String, LaunchOptions)>[];
  @override
  get linkDelegate => null;
  @override
  Future<bool> launchUrl(String url, LaunchOptions options) async {
    calls.add((url, options));
    return true;
  }
}

List<TextSpan> linkSpans(TextSpan span) => [
  if (span.recognizer != null) span,
  for (final child in span.children ?? const <InlineSpan>[])
    if (child is TextSpan) ...linkSpans(child),
];

const paragraph =
    'Alpha Project and 范例 are linked. Alpha Project appears again. '
    'A wrapping sentence keeps normal text size on narrow screens.';
final links = jsonEncode([
  {'label': 'Alpha Project', 'url': 'https://example.com/alpha'},
  {'label': '范例', 'url': 'https://example.org/example'},
]);

void main() {
  late UrlLauncherPlatform previousLauncher;
  late _Launcher launcher;
  setUp(() {
    previousLauncher = UrlLauncherPlatform.instance;
    launcher = _Launcher();
    UrlLauncherPlatform.instance = launcher;
  });
  tearDown(() => UrlLauncherPlatform.instance = previousLauncher);

  testWidgets(
    'linked paragraph wraps with host typography and launches every literal occurrence',
    (tester) async {
      addTearDown(() => tester.binding.setSurfaceSize(null));
      await tester.binding.setSurfaceSize(const Size(240, 640));
      for (final brightness in Brightness.values) {
        await tester.pumpWidget(
          MaterialApp(
            theme: ThemeData(
              brightness: brightness,
              fontFamily: 'LinkTypography',
            ),
            builder: (context, child) => MediaQuery(
              data: MediaQuery.of(
                context,
              ).copyWith(textScaler: TextScaler.linear(1.6)),
              child: child!,
            ),
            home: Scaffold(
              body: pluginLinkedText(
                paragraph,
                links,
                15,
                Colors.grey,
                Colors.purple,
              ),
            ),
          ),
        );
        await tester.pumpAndSettle();
        final rich = find.byWidgetPredicate(
          (widget) =>
              widget is RichText && widget.text.toPlainText() == paragraph,
        );
        final render = tester.renderObject<RenderParagraph>(rich);
        expect(render.text.toPlainText(), paragraph);
        expect(render.size.width, lessThanOrEqualTo(240));
        expect(render.size.height, greaterThan(100));
        expect(render.textScaler.scale(10), 16);
        final spans = linkSpans(render.text as TextSpan);
        expect(spans.map((span) => span.text), [
          'Alpha Project',
          '范例',
          'Alpha Project',
        ]);
        for (final span in spans) {
          expect(span.style!.decoration, TextDecoration.underline);
          expect(span.style!.color, Colors.purple);
          expect(span.mouseCursor, SystemMouseCursors.click);
        }
        // Real hit testing, including a wrapped paragraph: tap its first link.
        final box = render
            .getBoxesForSelection(
              const TextSelection(baseOffset: 0, extentOffset: 1),
            )
            .single
            .toRect();
        await tester.tapAt(render.localToGlobal(box.center));
        await tester.pumpAndSettle();
        expect(launcher.calls.last.$1, 'https://example.com/alpha');
        expect(
          launcher.calls.last.$2.mode,
          PreferredLaunchMode.externalApplication,
        );
        // Other occurrences have their own native recognizers and destinations.
        (spans[1].recognizer! as TapGestureRecognizer).onTap!();
        (spans[2].recognizer! as TapGestureRecognizer).onTap!();
        await tester.pumpAndSettle();
        expect(
          launcher.calls[launcher.calls.length - 2].$1,
          'https://example.org/example',
        );
        expect(launcher.calls.last.$1, 'https://example.com/alpha');
        expect(tester.takeException(), isNull);
      }
    },
  );

  testWidgets(
    'invalid link maps stay ordinary text and replacement updates destinations',
    (tester) async {
      Future<void> mount(String json) async {
        await tester.pumpWidget(
          MaterialApp(
            home: Scaffold(
              body: pluginLinkedText(
                'Alpha Project',
                json,
                15,
                Colors.black,
                Colors.blue,
              ),
            ),
          ),
        );
        await tester.pumpAndSettle();
      }

      for (final json in [
        '{broken',
        '{}',
        '[null,3,{}]',
        '[{"label":"Alpha Project","url":"javascript:alert(1)"}]',
        '[{"label":"Alpha Project","url":"file:///example"}]',
      ]) {
        await mount(json);
        final rich = tester.widget<RichText>(
          find.byWidgetPredicate(
            (widget) =>
                widget is RichText &&
                widget.text.toPlainText() == 'Alpha Project',
          ),
        );
        expect(linkSpans(rich.text as TextSpan), isEmpty);
        expect(tester.takeException(), isNull);
      }
      await mount(links);
      await mount(
        '[{"label":"Alpha Project","url":"https://example.net/new"}]',
      );
      final rich = tester.widget<RichText>(
        find.byWidgetPredicate(
          (widget) =>
              widget is RichText &&
              widget.text.toPlainText() == 'Alpha Project',
        ),
      );
      (linkSpans(rich.text as TextSpan).single.recognizer!
              as TapGestureRecognizer)
          .onTap!();
      await tester.pumpAndSettle();
      expect(launcher.calls.single.$1, 'https://example.net/new');
      await tester.pumpWidget(const SizedBox());
      expect(tester.takeException(), isNull);
    },
  );

  testWidgets(
    'linked paragraph compiles through EVC and dispatches a native external link',
    (tester) async {
      final directory = Directory.systemTemp.createTempSync('plugin_links_');
      final lib = Directory('${directory.path}/lib')..createSync();
      final source = File('${lib.path}/main.dart')
        ..writeAsStringSync('''
import 'package:flutter/material.dart';
import 'package:c_editor/plugin_api.dart';
void initialize(CPluginHost host) {}
Widget paragraph()=>pluginLinkedText('Project reference',
  '[{"label":"Project","url":"https://example.com/project"}]',
  16.0,Color(0xFF202124),Color(0xFF673AB7));
''');
      final manifest = File('${directory.path}/manifest.json')
        ..writeAsStringSync(
          jsonEncode({
            'format': 'cplugin',
            'formatVersion': 1,
            'id': 'test.plugin_links',
            'version': '1.0.0',
            'entry': {
              'library': 'package:links_probe/main.dart',
              'function': 'initialize',
            },
          }),
        );
      late Runtime runtime;
      try {
        final package = compilePluginDirectory(directory.path);
        runtime = executePluginEntrypoint(
          evcBytes: package.evcBytes,
          manifest: package.manifest,
          pluginId: package.manifest.id,
          registry: PluginScreenRegistry(),
        );
      } finally {
        source.deleteSync();
        lib.deleteSync();
        manifest.deleteSync();
        directory.deleteSync();
      }
      final widget =
          (runtime.executeLib('package:links_probe/main.dart', 'paragraph')
                      as $Value)
                  .$value
              as Widget;
      await tester.pumpWidget(MaterialApp(home: Scaffold(body: widget)));
      await tester.pumpAndSettle();
      final rich = find.byWidgetPredicate(
        (widget) =>
            widget is RichText &&
            widget.text.toPlainText() == 'Project reference',
      );
      final render = tester.renderObject<RenderParagraph>(rich);
      final box = render
          .getBoxesForSelection(
            const TextSelection(baseOffset: 0, extentOffset: 1),
          )
          .single
          .toRect();
      await tester.tapAt(render.localToGlobal(box.center));
      await tester.pumpAndSettle();
      expect(launcher.calls.single.$1, 'https://example.com/project');
      expect(
        launcher.calls.single.$2.mode,
        PreferredLaunchMode.externalApplication,
      );
      expect(tester.takeException(), isNull);
    },
  );
}
