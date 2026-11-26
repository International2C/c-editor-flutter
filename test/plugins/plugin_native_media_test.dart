import 'dart:async';
import 'dart:convert';
import 'dart:io';
import 'dart:ui' as ui;

// The platform interface is intentionally faked to test native audio lifecycle.
// ignore: depend_on_referenced_packages
import 'package:audioplayers_platform_interface/audioplayers_platform_interface.dart';
import 'package:c_editor/plugin_api/native_media.dart';
import 'package:c_editor/plugins/plugin_host_impl.dart';
import 'package:c_editor/plugins/plugin_runtime.dart';
import 'package:c_editor/plugins/plugin_screen_registry.dart';
import 'package:c_editor/plugins/plugin_source_compiler.dart';
import 'package:dart_eval/dart_eval_bridge.dart';
import 'package:flutter/material.dart';
import 'package:flutter/rendering.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:image/image.dart' as img;

const _source = '''
import 'package:flutter/material.dart';
import 'package:c_editor/plugin_api.dart';
int completions = 0;
double volume = 0.5;
void initialize(CPluginHost host) { host.registerScreen('scene', 'Scene', (context) => scene(host)); }
int completed() => completions;
double sliderValue() => volume;
Widget scene(CPluginHost owner) => pluginSceneLayer(owner, Scaffold(body: Column(children: [
  pluginSceneAnchor('origin', Container(width: 24.0, height: 24.0)),
  pluginAnimatedImage(owner, 'sequence.gif', 24.0, 24.0, true, 'idle'),
  pluginAnimatedImage(owner, 'sequence.gif', 24.0, 24.0, true, 'layout', '{"sourceCanvas":[8,8],"sourceOffset":[2,4]}'),
  pluginValueSlider('Volume', volume, (double next) { volume = next; }),
])), '{"token":"vm-scene","durationMs":300,"layers":[{"type":"text","text":"VM SCENE","width":200,"height":70}]}', () { completions = completions + 1; });
''';

Uint8List _gif() {
  final encoder = img.GifEncoder();
  for (final color in [
    img.ColorRgb8(255, 0, 0),
    img.ColorRgb8(0, 255, 0),
    img.ColorRgb8(0, 0, 255),
  ]) {
    encoder.addFrame(
      img.fill(img.Image(width: 4, height: 4), color: color),
      duration: 20,
    );
  }
  return encoder.finish()!;
}

Uint8List _paddedImage() {
  final image = img.Image(width: 8, height: 4, numChannels: 4);
  img.fillRect(
    image,
    x1: 2,
    y1: 1,
    x2: 5,
    y2: 2,
    color: img.ColorRgba8(255, 0, 0, 255),
  );
  return Uint8List.fromList(img.encodePng(image));
}

class _Audio extends AudioplayersPlatformInterface {
  final events = <String, StreamController<AudioEvent>>{};
  final bytes = <Uint8List>[];
  final volumes = <double>[];
  final disposed = <String>[];
  final resumed = <String>[];
  @override
  Future<void> create(String id) async {
    events[id] = StreamController<AudioEvent>.broadcast();
  }

  @override
  Stream<AudioEvent> getEventStream(String id) => events[id]!.stream;
  @override
  Future<void> setSourceBytes(
    String id,
    Uint8List data, {
    String? mimeType,
  }) async {
    bytes.add(data);
    events[id]!.add(
      const AudioEvent(eventType: AudioEventType.prepared, isPrepared: true),
    );
  }

  @override
  Future<void> setVolume(String id, double volume) async {
    volumes.add(volume);
  }

  @override
  Future<void> resume(String id) async {
    resumed.add(id);
  }

  @override
  Future<void> release(String id) async {}
  @override
  Future<void> stop(String id) async {}
  @override
  Future<int?> getCurrentPosition(String id) async => 0;
  @override
  Future<int?> getDuration(String id) async => 1000;
  @override
  Future<void> dispose(String id) async {
    disposed.add(id);
    await events[id]?.close();
  }

  @override
  dynamic noSuchMethod(Invocation invocation) => super.noSuchMethod(invocation);
}

class _GlobalAudio extends GlobalAudioplayersPlatformInterface {
  @override
  Future<void> init() async {}
  @override
  Stream<GlobalAudioEvent> getGlobalEventStream() => const Stream.empty();
  @override
  dynamic noSuchMethod(Invocation invocation) => super.noSuchMethod(invocation);
}

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();
  late PluginScreenRegistry registry;
  late PluginHostImpl host;
  late _Audio audio;
  dynamic unbox(dynamic value) => value is $Value ? value.$value : value;
  setUp(() {
    registry = PluginScreenRegistry();
    host = PluginHostImpl(
      pluginId: 'test.media',
      registry: registry,
      assets: MemoryCPluginAssets({
        'sequence.gif': _gif(),
        'padded.png': _paddedImage(),
        'tone.wav': Uint8List.fromList([1, 2, 3, 4]),
      }),
    );
    audio = _Audio();
    AudioplayersPlatformInterface.instance = audio;
    GlobalAudioplayersPlatformInterface.instance = _GlobalAudio();
  });

  Future<void> mount(
    WidgetTester tester,
    Map<String, dynamic> scene,
    VoidCallback completed, {
    Widget? child,
  }) async {
    await tester.pumpWidget(
      MaterialApp(
        home: pluginSceneLayer(
          host,
          child ?? const Scaffold(body: Text('UNDERLYING')),
          jsonEncode(scene),
          completed,
        ),
      ),
    );
    await tester.pump();
    await tester.pump();
  }

  Future<void> decode(WidgetTester tester) async {
    // Engine image decoding happens outside fake_async.
    await tester.runAsync(() async {
      await Future<void>.delayed(const Duration(milliseconds: 30));
    });
    await tester.pump();
  }

  testWidgets(
    'scene source pixels crop transparent margins and preserve full-frame fit',
    (tester) async {
      final capture = GlobalKey();
      final sourceRects = <List<num>?>[
        null,
        [2, 1, 4, 2],
        [2, 1, 100, 100],
        [2, 1, 0, 2],
      ];
      await tester.pumpWidget(
        RepaintBoundary(
          key: capture,
          child: MaterialApp(
            home: pluginSceneLayer(
              host,
              const Scaffold(backgroundColor: Colors.black),
              jsonEncode({
                'token': 'crop',
                'durationMs': 5000,
                'blocking': false,
                'layers': [
                  for (var i = 0; i < sourceRects.length; i++)
                    {
                      'type': 'image',
                      'path': 'padded.png',
                      'loop': true,
                      'x': .125 + i * .25,
                      'width': 80,
                      'height': 40,
                      if (sourceRects[i] != null) 'sourceRect': sourceRects[i],
                    },
                ],
              }),
              () {},
            ),
          ),
        ),
      );
      await tester.pump();
      await decode(tester);
      final boundary =
          capture.currentContext!.findRenderObject()! as RenderRepaintBoundary;
      final rendered = await tester.runAsync(
        () => boundary.toImage(pixelRatio: 1),
      );
      final bytes = await tester.runAsync(
        () => rendered!.toByteData(format: ui.ImageByteFormat.rawRgba),
      );
      Color pixel(int x, int y) {
        final offset = (y * rendered!.width + x) * 4;
        return Color.fromARGB(
          bytes!.getUint8(offset + 3),
          bytes.getUint8(offset),
          bytes.getUint8(offset + 1),
          bytes.getUint8(offset + 2),
        );
      }

      // The original has 20px horizontal and 10px vertical transparent margins.
      expect(pixel(65, 300), Colors.black);
      expect(pixel(100, 300), const Color(0xFFFF0000));
      // A 4x2 crop fills its 80x40 destination, including its former margins.
      expect(pixel(275, 295), const Color(0xFFFF0000));
      expect(pixel(325, 305), const Color(0xFFFF0000));
      // An overlarge source region clamps to the 8x4 image, retaining red at top left.
      expect(pixel(475, 295), const Color(0xFFFF0000));
      expect(pixel(535, 315), Colors.black);
      // A nonpositive dimension falls back to the unchanged full-image behavior.
      expect(pixel(665, 300), Colors.black);
      expect(pixel(700, 300), const Color(0xFFFF0000));
      rendered!.dispose();
      await tester.pumpWidget(const SizedBox());
      expect(tester.takeException(), isNull);
    },
  );

  testWidgets(
    'source canvas keeps cropped sprites at a shared scale and foot origin',
    (tester) async {
      final capture = GlobalKey();
      await tester.pumpWidget(
        RepaintBoundary(
          key: capture,
          child: MaterialApp(
            home: pluginSceneLayer(
              host,
              const Scaffold(backgroundColor: Colors.black),
              jsonEncode({
                'token': 'canvas',
                'durationMs': 5000,
                'blocking': false,
                'layers': [
                  {
                    'type': 'image',
                    'path': 'padded.png',
                    'x': .25,
                    'width': 80,
                    'height': 40,
                    'sourceRect': [2, 1, 4, 2],
                    'sourceCanvas': [8, 4],
                    'sourceOffset': [2, 2],
                  },
                  {
                    'type': 'image',
                    'path': 'padded.png',
                    'x': .75,
                    'width': 80,
                    'height': 40,
                    'sourceRect': [2, 1, 2, 1],
                    'sourceCanvas': [8, 4],
                    'sourceOffset': [3, 3],
                  },
                ],
              }),
              () {},
            ),
          ),
        ),
      );
      await tester.pump();
      await decode(tester);
      final boundary =
          capture.currentContext!.findRenderObject()! as RenderRepaintBoundary;
      final rendered = await tester.runAsync(
        () => boundary.toImage(pixelRatio: 1),
      );
      final bytes = await tester.runAsync(
        () => rendered!.toByteData(format: ui.ImageByteFormat.rawRgba),
      );
      bool red(int x, int y) =>
          bytes!.getUint8((y * rendered!.width + x) * 4) > 240;
      // Both crops end at y=320. The 4x2 and 2x1 crops retain their 2:1 size
      // ratio instead of each independently expanding to the layer bounds.
      expect(red(190, 310), isTrue);
      expect(red(210, 310), isTrue);
      expect(red(200, 295), isFalse);
      expect(red(599, 315), isTrue);
      expect(red(600, 315), isTrue);
      expect(red(585, 315), isFalse);
      expect(red(600, 305), isFalse);
      expect(red(200, 320), isFalse);
      expect(red(600, 320), isFalse);
      rendered!.dispose();
      await tester.pumpWidget(const SizedBox());
      expect(tester.takeException(), isNull);
    },
  );

  testWidgets('scene text stays centered inside its supplied rectangle', (
    tester,
  ) async {
    await mount(tester, {
      'token': 'centered-copy',
      'durationMs': 1000,
      'layers': [
        {
          'type': 'text',
          'text': 'CENTERED\nTWO LINES',
          'width': 300,
          'height': 120,
          'fontSize': 32,
          'x': .4,
          'y': .45,
        },
      ],
    }, () {});
    final layer = find.byKey(const ValueKey('plugin-scene-layer:0'));
    expect(
      tester.getCenter(find.text('CENTERED\nTWO LINES')),
      tester.getCenter(layer),
    );
    expect(
      tester.getSize(find.text('CENTERED\nTWO LINES')).height,
      lessThan(tester.getSize(layer).height),
    );
    await tester.pumpWidget(const SizedBox());
  });

  testWidgets(
    'real EVC resolves scenes, anchors, animated images and slider callback',
    (tester) async {
      final directory = Directory.systemTemp.createTempSync('plugin_media_');
      final lib = Directory('${directory.path}/lib')..createSync();
      File('${lib.path}/main.dart').writeAsStringSync(_source);
      File('${directory.path}/manifest.json').writeAsStringSync(
        jsonEncode({
          'format': 'cplugin',
          'formatVersion': 1,
          'id': 'test.media',
          'version': '1.0.0',
          'entry': {
            'library': 'package:media_probe/main.dart',
            'function': 'initialize',
          },
        }),
      );
      late Runtime runtime;
      try {
        final compiled = compilePluginDirectory(directory.path);
        runtime = executePluginEntrypoint(
          evcBytes: compiled.evcBytes,
          manifest: compiled.manifest,
          pluginId: 'test.media',
          registry: registry,
          assets: {'sequence.gif': _gif()},
        );
      } finally {
        File('${lib.path}/main.dart').deleteSync();
        lib.deleteSync();
        File('${directory.path}/manifest.json').deleteSync();
        directory.deleteSync();
      }
      await tester.pumpWidget(
        MaterialApp(home: Builder(builder: registry.screens.single.builder)),
      );
      await tester.pump();
      expect(find.text('VM SCENE'), findsOneWidget);
      expect(find.byType(Slider), findsOneWidget);
      await tester.pump(const Duration(milliseconds: 350));
      await tester.pump();
      expect(
        unbox(runtime.executeLib('package:media_probe/main.dart', 'completed')),
        1,
      );
      await tester.drag(find.byType(Slider), const Offset(80, 0));
      await tester.pump();
      expect(
        unbox(
          runtime.executeLib('package:media_probe/main.dart', 'sliderValue'),
        ),
        greaterThan(.5),
      );
      registry.clearForPlugin('test.media');
      await tester.pumpWidget(const SizedBox());
      expect(tester.takeException(), isNull);
    },
  );

  testWidgets(
    'blocking scene consumes taps, keys and back until minimum time',
    (tester) async {
      var taps = 0, keys = 0, completed = 0;
      await mount(
        tester,
        {
          'token': 'blocking',
          'durationMs': 3000,
          'layers': [
            {'type': 'text', 'text': 'PLAYING', 'width': 220, 'height': 60},
          ],
        },
        () => completed++,
        child: Scaffold(
          body: Focus(
            autofocus: true,
            onKeyEvent: (_, _) {
              keys++;
              return KeyEventResult.handled;
            },
            child: Center(
              child: TextButton(
                onPressed: () => taps++,
                child: const Text('PRESS'),
              ),
            ),
          ),
        ),
      );
      await tester.tapAt(tester.getCenter(find.text('PRESS')));
      await tester.sendKeyEvent(LogicalKeyboardKey.enter);
      await tester.binding.handlePopRoute();
      await tester.pump(const Duration(milliseconds: 2900));
      expect(completed, 0);
      expect(taps, 0);
      expect(keys, 0);
      expect(find.text('PLAYING'), findsOneWidget);
      await tester.pump(const Duration(milliseconds: 150));
      await tester.pump();
      expect(completed, 1);
      expect(find.text('PLAYING'), findsNothing);
      await tester.tap(find.text('PRESS'));
      expect(taps, 1);
      await tester.pumpWidget(const SizedBox());
    },
  );

  testWidgets(
    'image travels from measured anchor and waits full final GIF frame',
    (tester) async {
      var completed = 0;
      await mount(
        tester,
        {
          'token': 'gif',
          'durationMs': 10,
          'layers': [
            {
              'type': 'image',
              'path': 'sequence.gif',
              'fromAnchor': 'origin',
              'travelMs': 300,
              'width': 120,
              'height': 120,
              'waitForComplete': true,
            },
          ],
        },
        () => completed++,
        child: Scaffold(
          body: Align(
            alignment: Alignment.topLeft,
            child: pluginSceneAnchor(
              'origin',
              const SizedBox(width: 24, height: 24),
            ),
          ),
        ),
      );
      await decode(tester);
      final layer = find.byKey(const ValueKey('plugin-scene-layer:0'));
      final source = find.byType(Visibility);
      expect(tester.widget<Visibility>(source).visible, isFalse);
      expect(tester.getSize(source), const Size(24, 24));
      expect(tester.getSize(layer), const Size(24, 24));
      expect(tester.getTopLeft(layer), Offset.zero);
      await tester.pump(const Duration(milliseconds: 300));
      await decode(tester);
      expect(tester.getSize(layer), const Size(120, 120));
      for (var index = 0; index < 2; index++) {
        await tester.pump(const Duration(milliseconds: 200));
        await decode(tester);
      }
      expect(
        completed,
        0,
        reason:
            'the third GIF frame must still be displayed for its full 200ms',
      );
      await tester.pump(const Duration(milliseconds: 199));
      expect(completed, 0);
      await tester.pump(const Duration(milliseconds: 2));
      await tester.pump();
      expect(completed, 1);
      expect(tester.widget<Visibility>(source).visible, isTrue);
      expect(tester.getSize(source), const Size(24, 24));
      await tester.pumpWidget(const SizedBox());
    },
  );

  testWidgets('playbackRate applies to all GIF frames and does not loop', (
    tester,
  ) async {
    var completed = 0;
    await mount(tester, {
      'token': 'fast',
      'durationMs': 5,
      'layers': [
        {
          'type': 'image',
          'path': 'sequence.gif',
          'width': 40,
          'height': 40,
          'waitForComplete': true,
          'playbackRate': 2,
        },
      ],
    }, () => completed++);
    await decode(tester);
    for (var index = 0; index < 2; index++) {
      await tester.pump(const Duration(milliseconds: 100));
      await decode(tester);
    }
    expect(completed, 0);
    await tester.pump(const Duration(milliseconds: 100));
    await tester.pump();
    expect(completed, 1);
    await tester.pump(const Duration(seconds: 1));
    expect(completed, 1);
    await tester.pumpWidget(const SizedBox());
  });

  testWidgets(
    'endFrame excludes an authored suffix and holds its last full frame through fade',
    (tester) async {
      var completed = 0;
      await mount(tester, {
        'token': 'trimmed-sequence',
        'durationMs': 1,
        'fadeOutMs': 100,
        'layers': [
          {
            'type': 'image',
            'path': 'sequence.gif',
            'waitForComplete': true,
            'endFrame': 2,
          },
        ],
      }, () => completed++);
      await decode(tester);
      await tester.pump(const Duration(milliseconds: 200));
      await decode(tester);
      final last = tester.widget<RawImage>(find.byType(RawImage)).image!;
      final pixels = await tester.runAsync(
        () => last.toByteData(format: ui.ImageByteFormat.rawRgba),
      );
      expect(pixels!.getUint8(0), 0);
      expect(pixels.getUint8(1), 255);
      expect(pixels.getUint8(2), 0);
      await tester.pump(const Duration(milliseconds: 199));
      expect(completed, 0);
      expect(
        tester
            .widget<Opacity>(find.byKey(const ValueKey('plugin-scene-group')))
            .opacity,
        1,
      );
      await tester.pump(const Duration(milliseconds: 2));
      expect(completed, 0);
      expect(tester.widget<RawImage>(find.byType(RawImage)).image, same(last));
      await tester.pump(const Duration(milliseconds: 100));
      await tester.pump();
      expect(completed, 1);
      await tester.pumpWidget(const SizedBox());
    },
  );

  testWidgets(
    'late frame decoding catches up without shortening the final frame',
    (tester) async {
      var completed = 0;
      await mount(tester, {
        'token': 'late-frame',
        'durationMs': 1,
        'layers': [
          {'type': 'image', 'path': 'sequence.gif', 'waitForComplete': true},
        ],
      }, () => completed++);
      await decode(tester);
      // Stall past two 200ms frame deadlines. Frame two must catch up immediately,
      // while frame three must then remain visible for its complete 200ms.
      await tester.pump(const Duration(milliseconds: 450));
      await decode(tester);
      await tester.pump(Duration.zero);
      await decode(tester);
      await tester.pump(const Duration(milliseconds: 199));
      expect(completed, 0);
      await tester.pump(const Duration(milliseconds: 2));
      await tester.pump();
      expect(completed, 1);
      await tester.pumpWidget(const SizedBox());
    },
  );

  testWidgets(
    'audio uses plugin bytes, honors volume and waits for completion',
    (tester) async {
      var completed = 0;
      await mount(tester, {
        'token': 'sound',
        'durationMs': 100,
        'blocking': false,
        'volume': .5,
        'sounds': [
          {'path': 'tone.wav', 'volume': .4, 'waitForComplete': true},
        ],
      }, () => completed++);
      expect(audio.bytes.single, [1, 2, 3, 4]);
      expect(audio.volumes.single, closeTo(.2, .001));
      await tester.pump(const Duration(milliseconds: 200));
      expect(completed, 0);
      audio.events.values.single.add(
        const AudioEvent(eventType: AudioEventType.complete),
      );
      for (var i = 0; i < 8; i++) {
        await tester.pump();
      }
      expect(completed, 1);
      await tester.runAsync(() async {
        await Future<void>.delayed(const Duration(milliseconds: 10));
      });
      expect(audio.disposed, hasLength(1));
      await tester.pumpWidget(const SizedBox());
    },
  );

  testWidgets(
    'scene group fade waits for audio and keeps input blocked until exit',
    (tester) async {
      var completed = 0;
      await mount(tester, {
        'token': 'group-exit',
        'durationMs': 100,
        'fadeOutMs': 200,
        'layers': [
          {'type': 'text', 'text': 'TOGETHER'},
        ],
        'sounds': [
          {'path': 'tone.wav', 'waitForComplete': true},
        ],
      }, () => completed++);
      await tester.pump(const Duration(milliseconds: 400));
      expect(completed, 0);
      final group = find.byKey(const ValueKey('plugin-scene-group'));
      expect(tester.widget<Opacity>(group).opacity, 1);
      audio.events.values.single.add(
        const AudioEvent(eventType: AudioEventType.complete),
      );
      for (var i = 0; i < 8; i++) {
        await tester.pump();
      }
      await tester.pump(const Duration(milliseconds: 100));
      expect(tester.widget<Opacity>(group).opacity, closeTo(.5, .01));
      expect(completed, 0);
      final barrier = tester.widget<ModalBarrier>(
        find.descendant(of: group, matching: find.byType(ModalBarrier)),
      );
      expect(barrier.dismissible, isFalse);
      await tester.pump(const Duration(milliseconds: 100));
      await tester.pump();
      expect(completed, 1);
      expect(find.text('TOGETHER'), findsNothing);
      await tester.pumpWidget(const SizedBox());
    },
  );

  testWidgets('unload cancels audio, overlay and late completion callbacks', (
    tester,
  ) async {
    var completed = 0;
    await mount(tester, {
      'token': 'unload',
      'durationMs': 3000,
      'layers': [
        {'type': 'text', 'text': 'OWNED'},
      ],
      'sounds': [
        {'path': 'tone.wav'},
      ],
    }, () => completed++);
    expect(audio.resumed, hasLength(1));
    registry.clearForPlugin('test.media');
    for (var i = 0; i < 8; i++) {
      await tester.pump();
    }
    expect(find.text('OWNED'), findsNothing);
    await tester.runAsync(() async {
      await Future<void>.delayed(const Duration(milliseconds: 10));
    });
    expect(audio.disposed, hasLength(1));
    await tester.pump(const Duration(seconds: 4));
    expect(completed, 0);
    await tester.pumpWidget(const SizedBox());
    expect(tester.takeException(), isNull);
  });

  testWidgets('root overlay remains above another route', (tester) async {
    var completed = 0;
    late StateSetter update;
    String scene = '';
    final navKey = GlobalKey<NavigatorState>();
    await tester.pumpWidget(
      MaterialApp(
        navigatorKey: navKey,
        home: StatefulBuilder(
          builder: (context, setState) {
            update = setState;
            return pluginSceneLayer(
              host,
              const Scaffold(body: Text('BASE')),
              scene,
              () => completed++,
            );
          },
        ),
      ),
    );
    unawaited(
      navKey.currentState!.push<void>(
        MaterialPageRoute<void>(
          builder: (_) => const Scaffold(body: Text('CHILD ROUTE')),
        ),
      ),
    );
    await tester.pumpAndSettle();
    update(
      () => scene = jsonEncode({
        'token': 'above',
        'durationMs': 300,
        'layers': [
          {'type': 'text', 'text': 'ABOVE ROUTES'},
        ],
      }),
    );
    await tester.pump();
    await tester.pump();
    expect(find.text('ABOVE ROUTES'), findsOneWidget);
    expect(
      tester.getCenter(find.text('ABOVE ROUTES')),
      tester.getCenter(find.byType(Overlay).first),
    );
    await tester.pump(const Duration(milliseconds: 350));
    await tester.pump();
    expect(completed, 1);
    await tester.pumpWidget(const SizedBox());
  });

  testWidgets(
    'a stale host cannot start media after disable or registry clear',
    (tester) async {
      var completed = 0;
      registry.clearAll();
      await mount(tester, {
        'token': 'stale',
        'durationMs': 30,
        'layers': [
          {'type': 'text', 'text': 'STALE'},
        ],
        'sounds': [
          {'path': 'tone.wav'},
        ],
      }, () => completed++);
      await tester.pump(const Duration(milliseconds: 100));
      expect(find.text('STALE'), findsNothing);
      expect(audio.bytes, isEmpty);
      expect(completed, 0);
      await tester.pumpWidget(const SizedBox());
    },
  );
}
