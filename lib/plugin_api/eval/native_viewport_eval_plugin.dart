import 'package:dart_eval/dart_eval_bridge.dart';
import 'package:dart_eval/stdlib/core.dart';
import 'package:flutter/material.dart';
import 'package:flutter_eval/widgets.dart';
import 'package:flutter_eval/ui.dart' show $Color;

import '../native_viewports.dart';
import '../native_media.dart';
import '../native_links.dart';
import '../native_async.dart';
import '../native_files.dart';
import '../native_editor_data.dart';
import '../native_favorites.dart';
import '../c_plugin_host.dart';
import 'host_wrappers.dart' show $CPluginHost;
import '../../plugins/plugin_runtime_scope.dart';

/// Exposes native layout and scroll viewports to interpreted plugins.
class PluginViewportEvalPlugin implements EvalPlugin {
  const PluginViewportEvalPlugin();

  static const libraryUri = 'package:c_editor/plugin_api.dart';

  @override
  String get identifier => 'package:c_editor/plugin_viewports';

  static const _string = BridgeTypeAnnotation(BridgeTypeRef(CoreTypes.string));
  static const _double = BridgeTypeAnnotation(BridgeTypeRef(CoreTypes.double));
  static const _int = BridgeTypeAnnotation(BridgeTypeRef(CoreTypes.int));
  static const _bool = BridgeTypeAnnotation(BridgeTypeRef(CoreTypes.bool));
  static const _function = BridgeTypeAnnotation(
    BridgeTypeRef(CoreTypes.function),
  );
  static const _widget = BridgeTypeAnnotation($Widget.$type);
  static const _strings = BridgeTypeAnnotation(
    BridgeTypeRef(CoreTypes.list, [_string]),
  );

  @override
  void configureForCompile(BridgeDeclarationRegistry registry) {
    void textOperation(String name, List<BridgeParameter> parameters) {
      registry.defineBridgeTopLevelFunction(
        BridgeFunctionDeclaration(
          libraryUri,
          name,
          BridgeFunctionDef(
            returns: const BridgeTypeAnnotation(
              BridgeTypeRef(CoreTypes.future, [_string]),
            ),
            params: parameters,
          ),
        ),
      );
    }

    textOperation('pluginReadEditorDataJson', []);
    textOperation('pluginReadEditorFavoritesJson', []);
    textOperation('pluginPickTextFile', [
      const BridgeParameter('extensions', _string, false),
    ]);
    textOperation('pluginReadTextFile', [
      const BridgeParameter('path', _string, false),
    ]);
    textOperation('pluginExportTextFile', [
      const BridgeParameter('folder', _string, false),
      const BridgeParameter('name', _string, false),
      const BridgeParameter('content', _string, false),
    ]);
    textOperation('pluginExportTextFileWithAlias', [
      const BridgeParameter(
        'context',
        BridgeTypeAnnotation($BuildContext.$type),
        false,
      ),
      const BridgeParameter('folder', _string, false),
      const BridgeParameter('defaultFileName', _string, false),
      const BridgeParameter('content', _string, false),
    ]);
    textOperation('pluginChooseExportFolder', [
      const BridgeParameter(
        'context',
        BridgeTypeAnnotation($BuildContext.$type),
        false,
      ),
      const BridgeParameter(
        'host',
        BridgeTypeAnnotation($CPluginHost.$type),
        false,
      ),
      const BridgeParameter('initialFolder', _string, false),
    ]);

    void factory(String name, List<BridgeParameter> parameters) {
      registry.defineBridgeTopLevelFunction(
        BridgeFunctionDeclaration(
          libraryUri,
          name,
          BridgeFunctionDef(returns: _widget, params: parameters),
        ),
      );
    }

    registry.defineBridgeTopLevelFunction(
      const BridgeFunctionDeclaration(
        libraryUri,
        'pluginWhenComplete',
        BridgeFunctionDef(
          returns: BridgeTypeAnnotation(
            BridgeTypeRef(CoreTypes.future, [
              BridgeTypeAnnotation(BridgeTypeRef(CoreTypes.voidType)),
            ]),
          ),
          params: [
            BridgeParameter(
              'future',
              BridgeTypeAnnotation(
                BridgeTypeRef(CoreTypes.future, [
                  BridgeTypeAnnotation(BridgeTypeRef(CoreTypes.voidType)),
                ]),
              ),
              false,
            ),
            BridgeParameter('onComplete', _function, false),
            BridgeParameter('suppressErrors', _bool, true),
          ],
        ),
      ),
    );

    factory('pluginResponsiveLayout', [
      const BridgeParameter('builder', _function, false),
    ]);
    factory('pluginWatchEditorFavorites', [
      const BridgeParameter('child', _widget, false),
      const BridgeParameter('onChanged', _function, false),
    ]);
    factory('pluginFavoriteAvatar', [
      const BridgeParameter('child', _widget, false),
      const BridgeParameter('kind', _string, false),
      const BridgeParameter('id', _string, false),
    ]);
    factory('pluginDeferredContent', [
      const BridgeParameter('loading', _widget, false),
      const BridgeParameter('builder', _function, false),
      const BridgeParameter('defer', _bool, false),
    ]);
    factory('pluginAccentTheme', [
      const BridgeParameter('child', _widget, false),
      const BridgeParameter(
        'accent',
        BridgeTypeAnnotation($Color.$type),
        false,
      ),
    ]);
    factory('pluginLinkedText', [
      const BridgeParameter('text', _string, false),
      const BridgeParameter('linksJson', _string, false),
      const BridgeParameter('fontSize', _double, false),
      const BridgeParameter('color', BridgeTypeAnnotation($Color.$type), false),
      const BridgeParameter(
        'linkColor',
        BridgeTypeAnnotation($Color.$type),
        false,
      ),
    ]);
    factory('pluginSceneLayer', [
      const BridgeParameter(
        'host',
        BridgeTypeAnnotation($CPluginHost.$type),
        false,
      ),
      const BridgeParameter('child', _widget, false),
      const BridgeParameter('sceneJson', _string, false),
      const BridgeParameter('onComplete', _function, false),
    ]);
    factory('pluginSceneAnchor', [
      const BridgeParameter('id', _string, false),
      const BridgeParameter('child', _widget, false),
    ]);
    factory('pluginValueSlider', [
      const BridgeParameter('label', _string, false),
      const BridgeParameter('value', _double, false),
      const BridgeParameter('onChanged', _function, false),
    ]);
    factory('pluginAnimatedImage', [
      const BridgeParameter(
        'host',
        BridgeTypeAnnotation($CPluginHost.$type),
        false,
      ),
      const BridgeParameter('path', _string, false),
      const BridgeParameter('width', _double, false),
      const BridgeParameter('height', _double, false),
      const BridgeParameter('loop', _bool, false),
      const BridgeParameter('token', _string, false),
      const BridgeParameter('layoutJson', _string, true),
    ]);
    factory('pluginCenteredText', [
      const BridgeParameter('text', _string, false),
      const BridgeParameter('fontSize', _double, false),
      const BridgeParameter('color', BridgeTypeAnnotation($Color.$type), false),
      const BridgeParameter('bold', _bool, false),
    ]);
    factory('pluginHintHeading', [
      const BridgeParameter('title', _string, false),
      const BridgeParameter('hint', _string, false),
      const BridgeParameter('fontSize', _double, false),
      const BridgeParameter('color', BridgeTypeAnnotation($Color.$type), false),
      const BridgeParameter('bold', _bool, false),
    ]);
    registry.defineBridgeTopLevelFunction(
      BridgeFunctionDeclaration(
        libraryUri,
        'pluginTextHeight',
        BridgeFunctionDef(
          returns: _double,
          params: [
            const BridgeParameter(
              'context',
              BridgeTypeAnnotation($BuildContext.$type),
              false,
            ),
            const BridgeParameter('text', _string, false),
            const BridgeParameter('maxWidth', _double, false),
            const BridgeParameter('fontSize', _double, false),
            const BridgeParameter('bold', _bool, false),
          ],
        ),
      ),
    );
    factory('pluginInlineLabel', [
      const BridgeParameter('leading', _widget, false),
      const BridgeParameter('text', _string, false),
      const BridgeParameter('fontSize', _double, false),
      const BridgeParameter('color', BridgeTypeAnnotation($Color.$type), false),
      const BridgeParameter('bold', _bool, false),
      const BridgeParameter('gap', _double, false),
    ]);
    factory('pluginSearchField', [
      const BridgeParameter(
        'controller',
        BridgeTypeAnnotation($TextEditingController.$type),
        false,
      ),
      const BridgeParameter('hint', _string, false),
      const BridgeParameter(
        'textColor',
        BridgeTypeAnnotation($Color.$type),
        false,
      ),
      const BridgeParameter(
        'fillColor',
        BridgeTypeAnnotation($Color.$type),
        false,
      ),
      const BridgeParameter('enabled', _bool, false),
      const BridgeParameter('clearLabel', _string, false),
      const BridgeParameter('onChanged', _function, false),
      const BridgeParameter('onClear', _function, false),
    ]);
    factory('pluginGlyph', [
      const BridgeParameter('glyph', _string, false),
      const BridgeParameter('size', _double, false),
      const BridgeParameter('color', BridgeTypeAnnotation($Color.$type), false),
    ]);
    factory('pluginIconAction', [
      const BridgeParameter('glyph', _string, false),
      const BridgeParameter('tooltip', _string, false),
      const BridgeParameter('color', BridgeTypeAnnotation($Color.$type), false),
      const BridgeParameter('onTap', _function, false),
    ]);
    factory('pluginToolbarMenu', [
      const BridgeParameter('tooltip', _string, false),
      const BridgeParameter('color', BridgeTypeAnnotation($Color.$type), false),
      const BridgeParameter('titles', _strings, false),
      const BridgeParameter('unavailable', _bool, false),
      const BridgeParameter('onSelected', _function, false),
      const BridgeParameter('glyphs', _strings, true),
    ]);
    factory('pluginOptionCard', [
      const BridgeParameter('leading', _widget, false),
      const BridgeParameter('title', _string, false),
      const BridgeParameter('description', _string, false),
      const BridgeParameter('selected', _bool, false),
      const BridgeParameter(
        'accent',
        BridgeTypeAnnotation($Color.$type),
        false,
      ),
      const BridgeParameter('onTap', _function, false),
    ]);
    factory('pluginPeriodicRefresh', [
      const BridgeParameter('child', _widget, false),
      const BridgeParameter('active', _bool, false),
      const BridgeParameter('onTick', _function, false),
    ]);
    factory('pluginCheckboxOption', [
      const BridgeParameter('title', _string, false),
      const BridgeParameter('state', _int, false),
      const BridgeParameter('onTap', _function, false),
    ]);
    factory('pluginSettingsExitGuard', [
      const BridgeParameter('child', _widget, false),
      const BridgeParameter('dirty', _bool, false),
      const BridgeParameter('autosave', _bool, false),
      const BridgeParameter('title', _string, false),
      const BridgeParameter('message', _string, false),
      const BridgeParameter('saveLabel', _string, false),
      const BridgeParameter('discardLabel', _string, false),
      const BridgeParameter('cancelLabel', _string, false),
      const BridgeParameter('onSave', _function, false),
      const BridgeParameter('onDiscard', _function, false),
      const BridgeParameter('busy', _bool, true),
    ]);
    registry.defineBridgeTopLevelFunction(
      const BridgeFunctionDeclaration(
        libraryUri,
        'pluginAlert',
        BridgeFunctionDef(
          returns: BridgeTypeAnnotation(BridgeTypeRef(CoreTypes.voidType)),
          params: [
            BridgeParameter(
              'context',
              BridgeTypeAnnotation($BuildContext.$type),
              false,
            ),
            BridgeParameter('title', _string, false),
            BridgeParameter('message', _string, false),
            BridgeParameter('closeLabel', _string, false),
          ],
        ),
      ),
    );
    factory('pluginChoiceOption', [
      const BridgeParameter('title', _string, false),
      const BridgeParameter('description', _string, false),
      const BridgeParameter('selected', _bool, false),
      const BridgeParameter('onTap', _function, false),
    ]);
    factory('pluginExitGuard', [
      const BridgeParameter('child', _widget, false),
      const BridgeParameter('needsConfirm', _bool, false),
      const BridgeParameter('title', _string, false),
      const BridgeParameter('message', _string, false),
      const BridgeParameter('cancelLabel', _string, false),
      const BridgeParameter('confirmLabel', _string, false),
      const BridgeParameter('onLeave', _function, false),
    ]);
    registry.defineBridgeTopLevelFunction(
      const BridgeFunctionDeclaration(
        libraryUri,
        'pluginPickEntities',
        BridgeFunctionDef(
          returns: BridgeTypeAnnotation(BridgeTypeRef(CoreTypes.voidType)),
          params: [
            BridgeParameter(
              'context',
              BridgeTypeAnnotation($BuildContext.$type),
              false,
            ),
            BridgeParameter('memoryKey', _string, false),
            BridgeParameter('zombies', _bool, false),
            BridgeParameter('initialIds', _strings, false),
            BridgeParameter('excludedIds', _strings, false),
            BridgeParameter('multiple', _bool, false),
            BridgeParameter('onSelected', _function, false),
          ],
        ),
      ),
    );
    registry.defineBridgeTopLevelFunction(
      const BridgeFunctionDeclaration(
        libraryUri,
        'pluginConfirmAction',
        BridgeFunctionDef(
          returns: BridgeTypeAnnotation(BridgeTypeRef(CoreTypes.voidType)),
          params: [
            BridgeParameter(
              'context',
              BridgeTypeAnnotation($BuildContext.$type),
              false,
            ),
            BridgeParameter('title', _string, false),
            BridgeParameter('message', _string, false),
            BridgeParameter('cancelLabel', _string, false),
            BridgeParameter('confirmLabel', _string, false),
            BridgeParameter('onConfirmed', _function, false),
          ],
        ),
      ),
    );
    registry.defineBridgeTopLevelFunction(
      const BridgeFunctionDeclaration(
        libraryUri,
        'pluginShowNotice',
        BridgeFunctionDef(
          returns: BridgeTypeAnnotation(BridgeTypeRef(CoreTypes.voidType)),
          params: [
            BridgeParameter(
              'context',
              BridgeTypeAnnotation($BuildContext.$type),
              false,
            ),
            BridgeParameter('message', _string, false),
          ],
        ),
      ),
    );
    factory('pluginCollapsibleHeader', [
      const BridgeParameter('memoryKey', _string, false),
      const BridgeParameter('expanded', _widget, false),
      const BridgeParameter('collapsed', _widget, false),
      const BridgeParameter('isCollapsed', _bool, false),
      const BridgeParameter('expandLabel', _string, false),
      const BridgeParameter('collapseLabel', _string, false),
      const BridgeParameter('onChanged', _function, false),
    ]);
    factory('pluginHorizontalViewport', [
      const BridgeParameter('memoryKey', _string, false),
      const BridgeParameter('child', _widget, false),
      const BridgeParameter('contentWidth', _double, false),
      const BridgeParameter('initialOffset', _double, false),
      const BridgeParameter('onOffset', _function, false),
    ]);
    factory('pluginAccentHorizontalViewport', [
      const BridgeParameter('memoryKey', _string, false),
      const BridgeParameter('child', _widget, false),
      const BridgeParameter('contentWidth', _double, false),
      const BridgeParameter('initialOffset', _double, false),
      const BridgeParameter('onOffset', _function, false),
    ]);
    factory('pluginListViewport', [
      const BridgeParameter('memoryKey', _string, false),
      const BridgeParameter('count', _int, false),
      const BridgeParameter('itemExtent', _double, false),
      const BridgeParameter('initialOffset', _double, false),
      const BridgeParameter('onOffset', _function, false),
      const BridgeParameter('itemBuilder', _function, false),
    ]);
    factory('pluginGridViewport', [
      const BridgeParameter('memoryKey', _string, false),
      const BridgeParameter('count', _int, false),
      const BridgeParameter('maxTileWidth', _double, false),
      const BridgeParameter('tileHeight', _double, false),
      const BridgeParameter('initialOffset', _double, false),
      const BridgeParameter('onOffset', _function, false),
      const BridgeParameter('itemBuilder', _function, false),
    ]);
  }

  @override
  void configureForRuntime(Runtime runtime) {
    $Future wrapText(Future<String> result) =>
        $Future.wrap(result.then((value) => $String(value)));
    runtime.registerBridgeFunc(
      libraryUri,
      'pluginReadEditorFavoritesJson',
      (runtime, target, args) => wrapText(pluginReadEditorFavoritesJson()),
    );
    runtime.registerBridgeFunc(libraryUri, 'pluginWatchEditorFavorites', (
      runtime,
      target,
      args,
    ) {
      final changed = args[1]! as EvalCallable;
      return $Widget.wrap(
        pluginWatchEditorFavorites(
          args[0]!.$value as Widget,
          (snapshot) => changed.call(runtime, null, [$String(snapshot)]),
          () => isPluginRuntimeScopeCurrent(runtime),
        ),
      );
    });
    runtime.registerBridgeFunc(
      libraryUri,
      'pluginFavoriteAvatar',
      (runtime, target, args) => $Widget.wrap(
        pluginFavoriteAvatar(
          args[0]!.$value as Widget,
          args[1]!.$value as String,
          args[2]!.$value as String,
          () => isPluginRuntimeScopeCurrent(runtime),
        ),
      ),
    );
    runtime.registerBridgeFunc(libraryUri, 'pluginDeferredContent', (
      runtime,
      target,
      args,
    ) {
      final loading = args[0]!.$value as Widget;
      final builder = args[1]! as EvalCallable;
      return $Widget.wrap(
        pluginDeferredContent(loading, () {
          if (!isPluginRuntimeScopeCurrent(runtime)) return loading;
          final result = builder.call(runtime, null, []);
          return result!.$value as Widget;
        }, args[2]!.$value as bool),
      );
    });
    runtime.registerBridgeFunc(
      libraryUri,
      'pluginReadEditorDataJson',
      (runtime, target, args) => wrapText(pluginReadEditorDataJson()),
    );
    runtime.registerBridgeFunc(
      libraryUri,
      'pluginPickTextFile',
      (runtime, target, args) =>
          wrapText(pluginPickTextFile(args[0]!.$value as String)),
    );
    runtime.registerBridgeFunc(
      libraryUri,
      'pluginReadTextFile',
      (runtime, target, args) =>
          wrapText(pluginReadTextFile(args[0]!.$value as String)),
    );
    runtime.registerBridgeFunc(
      libraryUri,
      'pluginExportTextFile',
      (runtime, target, args) => wrapText(
        pluginExportTextFile(
          args[0]!.$value as String,
          args[1]!.$value as String,
          args[2]!.$value as String,
        ),
      ),
    );
    runtime.registerBridgeFunc(
      libraryUri,
      'pluginExportTextFileWithAlias',
      (runtime, target, args) => wrapText(
        pluginExportTextFileWithAlias(
          args[0]!.$value as BuildContext,
          args[1]!.$value as String,
          args[2]!.$value as String,
          args[3]!.$value as String,
        ),
      ),
    );
    runtime.registerBridgeFunc(
      libraryUri,
      'pluginChooseExportFolder',
      (runtime, target, args) => wrapText(
        pluginChooseExportFolder(
          args[0]!.$value as BuildContext,
          args[1]!.$value as CPluginHost,
          args[2]!.$value as String,
        ),
      ),
    );
    runtime.registerBridgeFunc(libraryUri, 'pluginWhenComplete', (
      runtime,
      target,
      args,
    ) {
      final future = args[0]!.$value as Future;
      final completed = args[1]! as EvalCallable;
      final suppressErrors = args.length > 2
          ? args[2]?.$value as bool? ?? false
          : false;
      return $Future.wrap(
        pluginWhenComplete(
          future.then<void>((_) {}),
          (succeeded) => completed.call(runtime, null, [$bool(succeeded)]),
          suppressErrors,
        ),
      );
    });
    runtime.registerBridgeFunc(
      libraryUri,
      'pluginLinkedText',
      (runtime, target, args) => $Widget.wrap(
        pluginLinkedText(
          args[0]!.$value as String,
          args[1]!.$value as String,
          (args[2]!.$value as num).toDouble(),
          args[3]!.$value as Color,
          args[4]!.$value as Color,
        ),
      ),
    );
    runtime.registerBridgeFunc(libraryUri, 'pluginAccentTheme', (
      runtime,
      target,
      args,
    ) {
      return $Widget.wrap(
        pluginAccentTheme(args[0]!.$value as Widget, args[1]!.$value as Color),
      );
    });
    runtime.registerBridgeFunc(libraryUri, 'pluginValueSlider', (
      runtime,
      target,
      args,
    ) {
      final changed = args[2]! as EvalCallable;
      return $Widget.wrap(
        pluginValueSlider(
          args[0]!.$value as String,
          (args[1]!.$value as num).toDouble(),
          (value) => changed.call(runtime, null, [$double(value)]),
        ),
      );
    });
    runtime.registerBridgeFunc(libraryUri, 'pluginSceneLayer', (
      runtime,
      target,
      args,
    ) {
      final completed = args[3]! as EvalCallable;
      return $Widget.wrap(
        pluginSceneLayer(
          args[0]!.$value as CPluginHost,
          args[1]!.$value as Widget,
          args[2]!.$value as String,
          () => completed.call(runtime, null, []),
        ),
      );
    });
    runtime.registerBridgeFunc(
      libraryUri,
      'pluginSceneAnchor',
      (runtime, target, args) => $Widget.wrap(
        pluginSceneAnchor(args[0]!.$value as String, args[1]!.$value as Widget),
      ),
    );
    runtime.registerBridgeFunc(
      libraryUri,
      'pluginAnimatedImage',
      (runtime, target, args) => $Widget.wrap(
        pluginAnimatedImage(
          args[0]!.$value as CPluginHost,
          args[1]!.$value as String,
          (args[2]!.$value as num).toDouble(),
          (args[3]!.$value as num).toDouble(),
          args[4]!.$value as bool,
          args[5]!.$value as String,
          args.length > 6 ? args[6]?.$value as String? ?? '' : '',
        ),
      ),
    );
    Future<void> invokeAsync(EvalCallable callback) async {
      final result = callback.call(runtime, null, []);
      final value = result?.$value;
      if (value is Future) await value;
    }

    runtime.registerBridgeFunc(
      libraryUri,
      'pluginTextHeight',
      (runtime, target, args) => $double(
        pluginTextHeight(
          args[0]!.$value as BuildContext,
          args[1]!.$value as String,
          (args[2]!.$value as num).toDouble(),
          (args[3]!.$value as num).toDouble(),
          args[4]!.$value as bool,
        ),
      ),
    );

    runtime.registerBridgeFunc(
      libraryUri,
      'pluginHintHeading',
      (runtime, target, args) => $Widget.wrap(
        pluginHintHeading(
          args[0]!.$value as String,
          args[1]!.$value as String,
          (args[2]!.$value as num).toDouble(),
          args[3]!.$value as Color,
          args[4]!.$value as bool,
        ),
      ),
    );

    runtime.registerBridgeFunc(
      libraryUri,
      'pluginInlineLabel',
      (runtime, target, args) => $Widget.wrap(
        pluginInlineLabel(
          args[0]!.$value as Widget,
          args[1]!.$value as String,
          (args[2]!.$value as num).toDouble(),
          args[3]!.$value as Color,
          args[4]!.$value as bool,
          (args[5]!.$value as num).toDouble(),
        ),
      ),
    );
    runtime.registerBridgeFunc(libraryUri, 'pluginSearchField', (
      runtime,
      target,
      args,
    ) {
      final changed = args[6]! as EvalCallable;
      final cleared = args[7]! as EvalCallable;
      return $Widget.wrap(
        pluginSearchField(
          args[0]!.$value as TextEditingController,
          args[1]!.$value as String,
          args[2]!.$value as Color,
          args[3]!.$value as Color,
          args[4]!.$value as bool,
          args[5]!.$value as String,
          (value) => changed.call(runtime, null, [$String(value)]),
          () => cleared.call(runtime, null, []),
        ),
      );
    });

    runtime.registerBridgeFunc(
      libraryUri,
      'pluginGlyph',
      (runtime, target, args) => $Widget.wrap(
        pluginGlyph(
          args[0]!.$value as String,
          (args[1]!.$value as num).toDouble(),
          args[2]!.$value as Color,
        ),
      ),
    );
    runtime.registerBridgeFunc(libraryUri, 'pluginIconAction', (
      runtime,
      target,
      args,
    ) {
      final tapped = args[3]! as EvalCallable;
      return $Widget.wrap(
        pluginIconAction(
          args[0]!.$value as String,
          args[1]!.$value as String,
          args[2]!.$value as Color,
          () => tapped.call(runtime, null, []),
        ),
      );
    });
    runtime.registerBridgeFunc(libraryUri, 'pluginToolbarMenu', (
      runtime,
      target,
      args,
    ) {
      final selected = args[4]! as EvalCallable;
      final titles = (args[2]! as $List).$reified.cast<String>();
      return $Widget.wrap(
        pluginToolbarMenu(
          args[0]!.$value as String,
          args[1]!.$value as Color,
          titles,
          args[3]!.$value as bool,
          (index) => selected.call(runtime, null, [$int(index)]),
          args.length > 5 && args[5] != null
              ? (args[5]! as $List).$reified.cast<String>()
              : const [],
        ),
      );
    });
    runtime.registerBridgeFunc(libraryUri, 'pluginOptionCard', (
      runtime,
      target,
      args,
    ) {
      final tapped = args[5]! as EvalCallable;
      return $Widget.wrap(
        pluginOptionCard(
          args[0]!.$value as Widget,
          args[1]!.$value as String,
          args[2]!.$value as String,
          args[3]!.$value as bool,
          args[4]!.$value as Color,
          () => tapped.call(runtime, null, []),
        ),
      );
    });
    runtime.registerBridgeFunc(libraryUri, 'pluginPeriodicRefresh', (
      runtime,
      target,
      args,
    ) {
      final tick = args[2]! as EvalCallable;
      return $Widget.wrap(
        pluginPeriodicRefresh(
          args[0]!.$value as Widget,
          args[1]!.$value as bool,
          () => tick.call(runtime, null, []),
        ),
      );
    });
    runtime.registerBridgeFunc(libraryUri, 'pluginCheckboxOption', (
      runtime,
      target,
      args,
    ) {
      final tapped = args[2]! as EvalCallable;
      return $Widget.wrap(
        pluginCheckboxOption(
          args[0]!.$value as String,
          args[1]!.$value as int,
          () => tapped.call(runtime, null, []),
        ),
      );
    });
    runtime.registerBridgeFunc(libraryUri, 'pluginAlert', (
      runtime,
      target,
      args,
    ) {
      pluginAlert(
        args[0]!.$value as BuildContext,
        args[1]!.$value as String,
        args[2]!.$value as String,
        args[3]!.$value as String,
      );
      return $null();
    });
    runtime.registerBridgeFunc(libraryUri, 'pluginSettingsExitGuard', (
      runtime,
      target,
      args,
    ) {
      final save = args[8]! as EvalCallable;
      final discard = args[9]! as EvalCallable;
      return $Widget.wrap(
        pluginSettingsExitGuard(
          args[0]!.$value as Widget,
          args[1]!.$value as bool,
          args[2]!.$value as bool,
          args[3]!.$value as String,
          args[4]!.$value as String,
          args[5]!.$value as String,
          args[6]!.$value as String,
          args[7]!.$value as String,
          () => invokeAsync(save),
          () => invokeAsync(discard),
          args.length > 10 ? args[10]?.$value as bool? ?? false : false,
        ),
      );
    });

    runtime.registerBridgeFunc(libraryUri, 'pluginChoiceOption', (
      runtime,
      target,
      args,
    ) {
      final tapped = args[3]! as EvalCallable;
      return $Widget.wrap(
        pluginChoiceOption(
          args[0]!.$value as String,
          args[1]!.$value as String,
          args[2]!.$value as bool,
          () => tapped.call(runtime, null, []),
        ),
      );
    });
    runtime.registerBridgeFunc(libraryUri, 'pluginPickEntities', (
      runtime,
      target,
      args,
    ) {
      final changed = args[6]! as EvalCallable;
      pluginPickEntities(
        args[0]!.$value as BuildContext,
        scopedPluginSelectionMemoryKey(runtime, args[1]!.$value as String),
        args[2]!.$value as bool,
        (args[3]!.$reified as List).cast<String>(),
        (args[4]!.$reified as List).cast<String>(),
        args[5]!.$value as bool,
        (ids) => changed.call(runtime, null, [
          $List.wrap(ids.map((id) => $String(id)).toList()),
        ]),
      );
      return $null();
    });
    runtime.registerBridgeFunc(libraryUri, 'pluginConfirmAction', (
      runtime,
      target,
      args,
    ) {
      final confirmed = args[5]! as EvalCallable;
      pluginConfirmAction(
        args[0]!.$value as BuildContext,
        args[1]!.$value as String,
        args[2]!.$value as String,
        args[3]!.$value as String,
        args[4]!.$value as String,
        () => invokeAsync(confirmed),
      );
      return $null();
    });
    runtime.registerBridgeFunc(libraryUri, 'pluginExitGuard', (
      runtime,
      target,
      args,
    ) {
      final leave = args[6]! as EvalCallable;
      return $Widget.wrap(
        pluginExitGuard(
          args[0]!.$value as Widget,
          args[1]!.$value as bool,
          args[2]!.$value as String,
          args[3]!.$value as String,
          args[4]!.$value as String,
          args[5]!.$value as String,
          () => invokeAsync(leave),
        ),
      );
    });
    runtime.registerBridgeFunc(
      libraryUri,
      'pluginCenteredText',
      (runtime, target, args) => $Widget.wrap(
        pluginCenteredText(
          args[0]!.$value as String,
          (args[1]!.$value as num).toDouble(),
          args[2]!.$value as Color,
          args[3]!.$value as bool,
        ),
      ),
    );
    runtime.registerBridgeFunc(libraryUri, 'pluginShowNotice', (
      runtime,
      target,
      args,
    ) {
      pluginShowNotice(
        args[0]!.$value as BuildContext,
        args[1]!.$value as String,
      );
      return $null();
    });
    runtime.registerBridgeFunc(libraryUri, 'pluginCollapsibleHeader', (
      runtime,
      target,
      args,
    ) {
      final changed = args[6]! as EvalCallable;
      return $Widget.wrap(
        pluginCollapsibleHeader(
          args[0]!.$value as String,
          args[1]!.$value as Widget,
          args[2]!.$value as Widget,
          args[3]!.$value as bool,
          args[4]!.$value as String,
          args[5]!.$value as String,
          (collapsed) => changed.call(runtime, null, [$bool(collapsed)]),
        ),
      );
    });
    runtime.registerBridgeFunc(libraryUri, 'pluginResponsiveLayout', (
      runtime,
      target,
      args,
    ) {
      final builder = args[0]! as EvalCallable;
      return $Widget.wrap(
        pluginResponsiveLayout((width, height) {
          return builder.call(runtime, null, [
                $double(width),
                $double(height),
              ])!.$value
              as Widget;
        }),
      );
    });
    void registerHorizontal(String name, bool accent) {
      runtime.registerBridgeFunc(libraryUri, name, (runtime, target, args) {
        final changed = args[4]! as EvalCallable;
        return $Widget.wrap(
          (accent ? pluginAccentHorizontalViewport : pluginHorizontalViewport)(
            args[0]!.$value as String,
            args[1]!.$value as Widget,
            (args[2]!.$value as num).toDouble(),
            (args[3]!.$value as num).toDouble(),
            (offset) => changed.call(runtime, null, [$double(offset)]),
          ),
        );
      });
    }

    registerHorizontal('pluginHorizontalViewport', false);
    registerHorizontal('pluginAccentHorizontalViewport', true);
    runtime.registerBridgeFunc(libraryUri, 'pluginListViewport', (
      runtime,
      target,
      args,
    ) {
      final changed = args[4]! as EvalCallable;
      final builder = args[5]! as EvalCallable;
      return $Widget.wrap(
        pluginListViewport(
          args[0]!.$value as String,
          args[1]!.$value as int,
          (args[2]!.$value as num).toDouble(),
          (args[3]!.$value as num).toDouble(),
          (offset) => changed.call(runtime, null, [$double(offset)]),
          (index) =>
              builder.call(runtime, null, [$int(index)])!.$value as Widget,
        ),
      );
    });
    runtime.registerBridgeFunc(libraryUri, 'pluginGridViewport', (
      runtime,
      target,
      args,
    ) {
      final changed = args[5]! as EvalCallable;
      final builder = args[6]! as EvalCallable;
      return $Widget.wrap(
        pluginGridViewport(
          args[0]!.$value as String,
          args[1]!.$value as int,
          (args[2]!.$value as num).toDouble(),
          (args[3]!.$value as num).toDouble(),
          (args[4]!.$value as num).toDouble(),
          (offset) => changed.call(runtime, null, [$double(offset)]),
          (index) =>
              builder.call(runtime, null, [$int(index)])!.$value as Widget,
        ),
      );
    });
  }
}
