import 'dart:async';
import 'dart:convert';
import 'dart:io';

import 'package:c_editor/plugin_api/native_viewports.dart';
import 'package:c_editor/plugins/plugin_runtime.dart';
import 'package:c_editor/plugins/plugin_screen_registry.dart';
import 'package:c_editor/plugins/plugin_source_compiler.dart';
import 'package:c_editor/widgets/app_message.dart';
import 'package:dart_eval/dart_eval_bridge.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

const _library = 'package:settings_exit_probe/main.dart';
const _source = '''
import 'dart:async';
import 'package:flutter/material.dart';
import 'package:c_editor/plugin_api.dart';
int started=0;
int completed=0;
void initialize(CPluginHost host) {}
int saveStarted()=>started;
int saveCompleted()=>completed;
Widget page()=>SettingsProbe();
class SettingsProbe extends StatefulWidget {
 @override
 State<SettingsProbe> createState()=>SettingsProbeState();
}
class SettingsProbeState extends State<SettingsProbe> {
 int builds=0;
 late BuildContext pageContext;
 Future<void> save() async {
  started++;
  await Future.delayed(Duration(milliseconds:40));
  completed++;
  setState((){builds++;});
  pluginShowNotice(pageContext,'AUTOSAVED');
 }
 Future<void> discard() async {}
 @override
 Widget build(BuildContext context){pageContext=context;return pluginSettingsExitGuard(
  Scaffold(body:Column(children:[
   Text('SETTINGS'),
   Text('BUILDS:'+builds.toString()),
   TextButton(onPressed:(){Navigator.of(context).maybePop();},child:Text('BACK')),
  ])),
  true,true,'UNSAVED','MESSAGE','SAVE','DISCARD','CANCEL',save,discard);}
}
''';

class _Pops extends NavigatorObserver {
  int count = 0;
  @override
  void didPop(Route<dynamic> route, Route<dynamic>? previousRoute) {
    count++;
    super.didPop(route, previousRoute);
  }
}

void main() {
  late GlobalKey<NavigatorState> navigator;
  late _Pops observer;

  Future<void> mount(
    WidgetTester tester,
    Widget Function(BuildContext) guarded,
  ) async {
    navigator = GlobalKey<NavigatorState>();
    observer = _Pops();
    await tester.pumpWidget(
      MaterialApp(
        navigatorKey: navigator,
        navigatorObservers: [observer],
        builder: (context, child) => AppMessageMessenger(child: child!),
        home: const Scaffold(body: Text('ROOT')),
      ),
    );
    navigator.currentState!.push<void>(MaterialPageRoute(builder: guarded));
    await tester.pumpAndSettle();
  }

  Widget settings(
    Future<void> Function() save, {
    bool dirty = true,
    bool autosave = true,
    bool busy = false,
    Future<void> Function()? discard,
    Widget? child,
  }) => pluginSettingsExitGuard(
    child ?? const Scaffold(body: Text('SETTINGS')),
    dirty,
    autosave,
    'UNSAVED',
    'MESSAGE',
    'SAVE',
    'DISCARD',
    'CANCEL',
    save,
    discard ?? () async {},
    busy,
  );

  Widget eitherGuard(bool settingsPage, Future<void> Function() leave) =>
      settingsPage
      ? settings(leave)
      : pluginExitGuard(
          const Scaffold(body: Text('SETTINGS')),
          false,
          '',
          '',
          'CANCEL',
          'LEAVE',
          leave,
        );

  testWidgets(
    'autosave awaits one save despite repeated backs and stale dirty',
    (tester) async {
      final complete = Completer<void>();
      int saves = 0;
      await mount(
        tester,
        (_) => settings(() {
          saves++;
          return complete.future;
        }),
      );
      for (int i = 0; i < 4; i++) {
        await navigator.currentState!.maybePop();
      }
      await tester.pump();
      await tester.pump();
      expect(saves, 1);
      expect(find.text('SETTINGS'), findsOneWidget);
      expect(find.byType(AlertDialog), findsNothing);
      expect(observer.count, 0);
      final inputBarrier = find
          .ancestor(
            of: find.text('SETTINGS'),
            matching: find.byType(AbsorbPointer),
          )
          .first;
      expect(tester.widget<AbsorbPointer>(inputBarrier).absorbing, true);
      complete.complete();
      await tester.pumpAndSettle();
      expect(saves, 1);
      expect(observer.count, 1);
      expect(find.text('ROOT'), findsOneWidget);
      expect(find.text('SETTINGS'), findsNothing);
      expect(tester.takeException(), isNull);
    },
  );

  testWidgets('clean settings leave without invoking save', (tester) async {
    int saves = 0;
    await mount(
      tester,
      (_) => settings(() async {
        saves++;
      }, dirty: false),
    );
    await navigator.currentState!.maybePop();
    await tester.pumpAndSettle();
    expect(saves, 0);
    expect(observer.count, 1);
    expect(find.text('ROOT'), findsOneWidget);
  });

  testWidgets(
    'external busy state blocks editing and back until work finishes',
    (tester) async {
      bool busy = true;
      int saves = 0;
      late StateSetter changeBusy;
      await mount(
        tester,
        (_) => StatefulBuilder(
          builder: (context, update) {
            changeBusy = update;
            return settings(() async {
              saves++;
            }, busy: busy);
          },
        ),
      );
      await navigator.currentState!.maybePop();
      await navigator.currentState!.maybePop();
      await tester.pump();
      expect(saves, 0);
      expect(observer.count, 0);
      final inputBarrier = find
          .ancestor(
            of: find.text('SETTINGS'),
            matching: find.byType(AbsorbPointer),
          )
          .first;
      expect(tester.widget<AbsorbPointer>(inputBarrier).absorbing, true);
      changeBusy(() => busy = false);
      await tester.pump();
      expect(tester.widget<AbsorbPointer>(inputBarrier).absorbing, false);
      expect(saves, 0);
      expect(observer.count, 0);
      expect(find.text('SETTINGS'), findsOneWidget);
      await navigator.currentState!.maybePop();
      await tester.pumpAndSettle();
      expect(saves, 1);
      expect(observer.count, 1);
      expect(find.text('ROOT'), findsOneWidget);
    },
  );

  testWidgets('cancel keeps settings and discard waits before leaving', (
    tester,
  ) async {
    int saves = 0;
    int discards = 0;
    final complete = Completer<void>();
    await mount(
      tester,
      (_) => settings(
        () async {
          saves++;
        },
        autosave: false,
        discard: () {
          discards++;
          return complete.future;
        },
      ),
    );
    await navigator.currentState!.maybePop();
    await tester.pumpAndSettle();
    await tester.tap(find.text('CANCEL'));
    await tester.pumpAndSettle();
    expect(find.text('SETTINGS'), findsOneWidget);
    expect(
      tester
          .widget<AbsorbPointer>(
            find
                .ancestor(
                  of: find.text('SETTINGS'),
                  matching: find.byType(AbsorbPointer),
                )
                .first,
          )
          .absorbing,
      false,
    );
    expect(saves, 0);
    expect(discards, 0);
    await navigator.currentState!.maybePop();
    await tester.pumpAndSettle();
    await tester.tap(find.text('DISCARD'));
    await tester.pumpAndSettle();
    expect(discards, 1);
    expect(find.text('SETTINGS'), findsOneWidget);
    complete.complete();
    await tester.pumpAndSettle();
    expect(find.text('SETTINGS'), findsNothing);
    expect(saves, 0);
  });

  testWidgets('failed save retains route and permits one later retry', (
    tester,
  ) async {
    AppMessage.hide();
    addTearDown(AppMessage.hide);
    int notices = 0;
    void noticeChanged() {
      if (AppMessage.controller.message != null) notices++;
    }

    AppMessage.controller.addListener(noticeChanged);
    addTearDown(() => AppMessage.controller.removeListener(noticeChanged));
    int saves = 0;
    final errors = <Object>[];
    await mount(
      tester,
      (_) => settings(() async {
        saves++;
        if (saves == 1) throw StateError('SAVE FAILED');
      }),
    );
    runZonedGuarded(
      () {
        unawaited(navigator.currentState!.maybePop());
      },
      (error, stack) {
        errors.add(error);
      },
    );
    await tester.pumpAndSettle();
    expect(saves, 1);
    expect(observer.count, 0);
    expect(find.text('SETTINGS'), findsOneWidget);
    expect(
      tester
          .widget<AbsorbPointer>(
            find
                .ancestor(
                  of: find.text('SETTINGS'),
                  matching: find.byType(AbsorbPointer),
                )
                .first,
          )
          .absorbing,
      false,
    );
    expect(errors, isEmpty);
    expect(AppMessage.controller.message, isNotEmpty);
    expect(notices, 1);
    await navigator.currentState!.maybePop();
    await tester.pumpAndSettle();
    expect(saves, 2);
    expect(observer.count, 1);
    expect(find.text('ROOT'), findsOneWidget);
    expect(notices, 1);
    expect(tester.takeException(), isNull);
  });

  testWidgets(
    'completed save leaves an independently opened child route alone',
    (tester) async {
      for (final settingsPage in [true, false]) {
        final complete = Completer<void>();
        int saves = 0;
        await mount(
          tester,
          (_) => eitherGuard(settingsPage, () {
            saves++;
            return complete.future;
          }),
        );
        await navigator.currentState!.maybePop();
        await tester.pump();
        navigator.currentState!.push<void>(
          MaterialPageRoute(
            builder: (_) => const Scaffold(body: Text('CHILD')),
          ),
        );
        await tester.pumpAndSettle();
        complete.complete();
        await tester.pumpAndSettle();
        expect(find.text('CHILD'), findsOneWidget);
        expect(saves, 1);
        expect(observer.count, 0);
        await navigator.currentState!.maybePop();
        await tester.pumpAndSettle();
        expect(find.text('SETTINGS'), findsOneWidget);
        await navigator.currentState!.maybePop();
        await tester.pumpAndSettle();
        expect(saves, 1);
        expect(observer.count, 2);
        expect(find.text('ROOT'), findsOneWidget);
      }
    },
  );

  testWidgets('deferred settings pop cannot remove its parent route', (
    tester,
  ) async {
    for (final settingsPage in [true, false]) {
      await mount(tester, (_) => const Scaffold(body: Text('PARENT')));
      int saves = 0;
      navigator.currentState!.push<void>(
        MaterialPageRoute(
          builder: (_) => eitherGuard(settingsPage, () async {
            saves++;
            WidgetsBinding.instance.addPostFrameCallback((_) {
              navigator.currentState!.pop();
            });
          }),
        ),
      );
      await tester.pumpAndSettle();
      await navigator.currentState!.maybePop();
      await tester.pumpAndSettle();
      expect(saves, 1);
      expect(observer.count, 1);
      expect(find.text('PARENT'), findsOneWidget);
      expect(find.text('SETTINGS'), findsNothing);
      expect(tester.takeException(), isNull);
    }
  });

  testWidgets(
    'new edits after a covered successful save restore exit protection',
    (tester) async {
      bool dirty = true;
      int saves = 0;
      final complete = Completer<void>();
      late StateSetter publish;
      await mount(
        tester,
        (_) => StatefulBuilder(
          builder: (context, update) {
            publish = update;
            return settings(() async {
              saves++;
              if (saves == 1) await complete.future;
              publish(() => dirty = false);
            }, dirty: dirty);
          },
        ),
      );
      await navigator.currentState!.maybePop();
      await tester.pump();
      navigator.currentState!.push<void>(
        MaterialPageRoute(builder: (_) => const Scaffold(body: Text('CHILD'))),
      );
      await tester.pumpAndSettle();
      complete.complete();
      await tester.pumpAndSettle();
      expect(find.text('CHILD'), findsOneWidget);
      expect(saves, 1);
      expect(observer.count, 0);
      await navigator.currentState!.maybePop();
      await tester.pumpAndSettle();
      expect(find.text('SETTINGS'), findsOneWidget);
      publish(() => dirty = true);
      await tester.pump();
      await navigator.currentState!.maybePop();
      await tester.pumpAndSettle();
      expect(saves, 2);
      expect(observer.count, 2);
      expect(find.text('ROOT'), findsOneWidget);
      expect(find.text('SETTINGS'), findsNothing);
      expect(tester.takeException(), isNull);
    },
  );

  testWidgets('fast manual save exit reads the pending clean rebuild', (
    tester,
  ) async {
    for (final autosave in [true, false]) {
      bool dirty = true;
      int manualSaves = 0;
      int extraSaves = 0;
      late StateSetter publish;
      await mount(
        tester,
        (_) => StatefulBuilder(
          builder: (context, update) {
            publish = update;
            return settings(
              () async {
                extraSaves++;
              },
              dirty: dirty,
              autosave: autosave,
              child: Scaffold(
                body: TextButton(
                  onPressed: () async {
                    manualSaves++;
                    await Future<void>.value();
                    publish(() => dirty = false);
                    unawaited(Navigator.of(context).maybePop());
                  },
                  child: const Text('APPLY'),
                ),
              ),
            );
          },
        ),
      );
      await tester.tap(find.text('APPLY'));
      await tester.pumpAndSettle();
      expect(manualSaves, 1);
      expect(extraSaves, 0);
      expect(find.byType(AlertDialog), findsNothing);
      expect(observer.count, 1);
      expect(find.text('ROOT'), findsOneWidget);
      expect(tester.takeException(), isNull);
    }
  });

  testWidgets('generic exit work is not repeated by rapid back attempts', (
    tester,
  ) async {
    final complete = Completer<void>();
    int leaves = 0;
    await mount(
      tester,
      (_) => pluginExitGuard(
        const Scaffold(body: Text('GUARDED')),
        false,
        '',
        '',
        'CANCEL',
        'LEAVE',
        () {
          leaves++;
          return complete.future;
        },
      ),
    );
    await navigator.currentState!.maybePop();
    await navigator.currentState!.maybePop();
    expect(leaves, 1);
    expect(observer.count, 0);
    complete.complete();
    await tester.pumpAndSettle();
    expect(leaves, 1);
    expect(observer.count, 1);
    expect(find.text('ROOT'), findsOneWidget);
  });

  testWidgets(
    'back queued during external save leaves once after clean success',
    (tester) async {
      bool busy = true;
      bool dirty = true;
      int saves = 0;
      late StateSetter publish;
      await mount(
        tester,
        (_) => StatefulBuilder(
          builder: (context, update) {
            publish = update;
            return settings(
              () async {
                saves++;
              },
              busy: busy,
              dirty: dirty,
            );
          },
        ),
      );
      await navigator.currentState!.maybePop();
      await navigator.currentState!.maybePop();
      publish(() => dirty = false);
      await tester.pumpAndSettle();
      expect(find.text('SETTINGS'), findsOneWidget);
      expect(observer.count, 0);
      publish(() => busy = false);
      await tester.pumpAndSettle();
      expect(saves, 0);
      expect(observer.count, 1);
      expect(find.text('ROOT'), findsOneWidget);
      expect(find.text('SETTINGS'), findsNothing);
      expect(tester.takeException(), isNull);
    },
  );

  testWidgets(
    'queued clean exit cannot pop a subsequently opened child route',
    (tester) async {
      bool busy = true;
      bool dirty = true;
      int saves = 0;
      late StateSetter publish;
      await mount(
        tester,
        (_) => StatefulBuilder(
          builder: (context, update) {
            publish = update;
            return settings(
              () async {
                saves++;
              },
              busy: busy,
              dirty: dirty,
            );
          },
        ),
      );
      await navigator.currentState!.maybePop();
      navigator.currentState!.push<void>(
        MaterialPageRoute(builder: (_) => const Scaffold(body: Text('CHILD'))),
      );
      await tester.pumpAndSettle();
      publish(() {
        busy = false;
        dirty = false;
      });
      await tester.pumpAndSettle();
      expect(find.text('CHILD'), findsOneWidget);
      expect(saves, 0);
      expect(observer.count, 0);
      await navigator.currentState!.maybePop();
      await tester.pumpAndSettle();
      expect(find.text('SETTINGS'), findsOneWidget);
      await navigator.currentState!.maybePop();
      await tester.pumpAndSettle();
      expect(saves, 0);
      expect(observer.count, 2);
      expect(find.text('ROOT'), findsOneWidget);
      expect(tester.takeException(), isNull);
    },
  );

  testWidgets('parent and child guards handle only their own route', (
    tester,
  ) async {
    int parentSaves = 0;
    int childLeaves = 0;
    final completeChild = Completer<void>();
    await mount(
      tester,
      (_) => settings(() async {
        parentSaves++;
      }),
    );
    navigator.currentState!.push<void>(
      MaterialPageRoute(
        builder: (_) => pluginExitGuard(
          const Scaffold(body: Text('CHILD')),
          false,
          '',
          '',
          'CANCEL',
          'LEAVE',
          () {
            childLeaves++;
            return completeChild.future;
          },
        ),
      ),
    );
    await tester.pumpAndSettle();
    await navigator.currentState!.maybePop();
    await navigator.currentState!.maybePop();
    expect(childLeaves, 1);
    expect(parentSaves, 0);
    completeChild.complete();
    await tester.pumpAndSettle();
    expect(find.text('SETTINGS'), findsOneWidget);
    expect(parentSaves, 0);
    await navigator.currentState!.maybePop();
    await tester.pumpAndSettle();
    expect(parentSaves, 1);
    expect(childLeaves, 1);
    expect(observer.count, 2);
    expect(find.text('ROOT'), findsOneWidget);
  });

  testWidgets('EVC autosave rebuilds a stale dirty widget and leaves once', (
    tester,
  ) async {
    addTearDown(AppMessage.hide);
    final directory = Directory.systemTemp.createTempSync('settings_exit_');
    final lib = Directory('${directory.path}/lib')..createSync();
    final source = File('${lib.path}/main.dart')..writeAsStringSync(_source);
    final manifest = File('${directory.path}/manifest.json')
      ..writeAsStringSync(
        jsonEncode({
          'format': 'cplugin',
          'formatVersion': 1,
          'id': 'test.settings_exit',
          'version': '1.0.0',
          'entry': {'library': _library, 'function': 'initialize'},
        }),
      );
    late final Runtime runtime;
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
    int count(String fn) {
      final value = runtime.executeLib(_library, fn);
      return (value is $Value ? value.$value : value) as int;
    }

    final value = runtime.executeLib(_library, 'page');
    final page = (value as $Value).$value as Widget;
    await mount(tester, (_) => page);
    await tester.tap(find.text('BACK'));
    await tester.pump(const Duration(milliseconds: 10));
    await navigator.currentState!.maybePop();
    expect(count('saveStarted'), 1);
    expect(count('saveCompleted'), 0);
    expect(find.text('SETTINGS'), findsOneWidget);
    await tester.pumpAndSettle();
    expect(count('saveStarted'), 1);
    expect(count('saveCompleted'), 1);
    expect(observer.count, 1);
    expect(find.text('SETTINGS'), findsNothing);
    expect(find.text('ROOT'), findsOneWidget);
    expect(AppMessage.controller.message, 'AUTOSAVED');
    AppMessage.hide();
    await tester.pumpAndSettle();
    expect(tester.takeException(), isNull);
  });
}
