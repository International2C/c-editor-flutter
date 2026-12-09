import 'dart:async';
import 'dart:typed_data';

import 'package:c_editor/plugin_api/native_async.dart';
import 'package:c_editor/plugin_api/eval/c_editor_plugin_eval_plugin.dart';
import 'package:c_editor/plugin_api/eval/native_viewport_eval_plugin.dart';
import 'package:c_editor/plugin_api/eval/host_wrappers.dart';
import 'package:c_editor/plugins/plugin_host_impl.dart';
import 'package:c_editor/plugins/plugin_runtime.dart';
import 'package:c_editor/plugins/plugin_screen_registry.dart';
import 'package:dart_eval/dart_eval.dart';
import 'package:dart_eval/dart_eval_bridge.dart';
import 'package:flutter_eval/flutter_eval.dart';
import 'package:flutter_test/flutter_test.dart';

const _uri = 'package:async_probe/main.dart';
const _source = '''
import 'package:c_editor/plugin_api.dart';
int outcome=-1;
int completions=0;
int state()=>outcome;
int count()=>completions;
void complete(bool succeeded){outcome=succeeded ? 1:0;completions++;}
Future<void> run(CPluginHost host){
  return pluginWhenComplete(host.writeConfigJson('{}'),complete);
}
Future<void> suppress(CPluginHost host){
  return pluginWhenComplete(host.writeConfigJson('{}'),complete,true);
}
''';

class _Host extends PluginHostImpl {
  _Host()
    : super(
        pluginId: 'test.async_completion',
        assets: MemoryCPluginAssets({}),
        registry: PluginScreenRegistry(),
      );

  final pending = Completer<void>();

  @override
  Future<void> writeConfigJson(String json) => pending.future;
}

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();

  test('completion runs once before success reaches callers', () async {
    final pending = Completer<void>();
    final outcomes = <bool>[];
    final task = pluginWhenComplete(pending.future, outcomes.add);
    expect(outcomes, isEmpty);
    pending.complete();
    await task;
    expect(outcomes, [true]);
  });

  test(
    'failed task keeps its original error and stack after cleanup',
    () async {
      final pending = Completer<void>();
      final failure = StateError('write failed');
      final stack = StackTrace.fromString('original operation stack');
      final outcomes = <bool>[];
      final task = pluginWhenComplete(pending.future, outcomes.add);
      Object? observed;
      StackTrace? observedStack;
      final handled = task.then<void>(
        (_) => fail('Failure must not become success'),
        onError: (Object error, StackTrace stack) {
          observed = error;
          observedStack = stack;
          expect(outcomes, [false]);
        },
      );
      pending.completeError(failure, stack);
      await handled;
      expect(observed, same(failure));
      expect(observedStack.toString(), stack.toString());
    },
  );

  test('suppression still reports failure to completion bookkeeping', () async {
    final pending = Completer<void>();
    final outcomes = <bool>[];
    final task = pluginWhenComplete(pending.future, outcomes.add, true);
    pending.completeError(StateError('write failed'));
    await task;
    expect(outcomes, [false]);
  });

  test('failed cleanup cannot replace the original operation error', () async {
    final pending = Completer<void>();
    final failure = StateError('original failure');
    final task = pluginWhenComplete(pending.future, (_) {
      throw ArgumentError('cleanup failed');
    });
    final expected = expectLater(task, throwsA(same(failure)));
    pending.completeError(failure);
    await expected;
  });

  test(
    'actual EVC receives native rejection, cleanup, suppression and retry',
    () async {
      final compiler = Compiler();
      compiler.addPlugin(flutterEvalPlugin);
      compiler.addPlugin(const CEditorPluginEvalPlugin());
      compiler.addPlugin(const PluginViewportEvalPlugin());
      compiler.entrypoints.add(_uri);
      final bytecode = Uint8List.fromList(
        compiler.compile({
          'async_probe': {'main.dart': _source},
        }).write(),
      );
      final runtime = createPluginRuntime(bytecode);
      int read(String name) {
        final result = runtime.executeLib(_uri, name);
        return (result is $Value ? result.$value : result) as int;
      }

      Future<void> run(_Host host, String name) {
        final result = runtime.executeLib(_uri, name, [
          $CPluginHost.wrap(host),
        ]);
        return ((result as $Value).$value as Future).then<void>((_) {});
      }

      final failing = _Host();
      final failure = StateError('native failure');
      final task = run(failing, 'run');
      final expected = expectLater(task, throwsA(same(failure)));
      expect(read('state'), -1);
      failing.pending.completeError(failure);
      await expected;
      expect(read('state'), 0);
      expect(read('count'), 1);

      final retry = _Host();
      final retryTask = run(retry, 'run');
      retry.pending.complete();
      await retryTask;
      expect(read('state'), 1);
      expect(read('count'), 2);

      final suppressed = _Host();
      final suppressedTask = run(suppressed, 'suppress');
      suppressed.pending.completeError(StateError('handled native failure'));
      await suppressedTask;
      expect(read('state'), 0);
      expect(read('count'), 3);
    },
  );
}
