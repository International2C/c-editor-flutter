import 'package:flutter/material.dart';
import 'package:c_editor/plugin_api/c_plugin_host.dart';
import 'package:c_editor/plugins/plugin_material_icon.dart';

/// A screen registered by a loaded plugin (Plugins management UI).
class PluginRegisteredScreen {
  const PluginRegisteredScreen({
    required this.pluginId,
    required this.screenId,
    required this.title,
    required this.builder,
    this.titleBuilder,
    this.iconCodePoint,
  });

  final String pluginId;
  final String screenId;
  final String title;
  final CPluginScreenBuilder builder;
  final PluginTitleBuilder? titleBuilder;
  final int? iconCodePoint;

  String get key => '$pluginId::$screenId';

  String resolvedTitle(BuildContext context) =>
      titleBuilder?.call(context) ?? title;
}

/// A button / menu item a plugin injects into the host chrome.
class PluginUiElement {
  const PluginUiElement({
    required this.pluginId,
    required this.id,
    required this.title,
    required this.slot,
    required this.builder,
    this.iconCodePoint,
    this.titleBuilder,
  });

  final String pluginId;
  final String id;
  final String title;
  final String slot;
  final CPluginScreenBuilder builder;
  final int? iconCodePoint;
  final PluginTitleBuilder? titleBuilder;

  String get key => '$pluginId::$slot::$id';

  IconData get icon => pluginMaterialIcon(iconCodePoint);

  String resolvedTitle(BuildContext context) =>
      titleBuilder?.call(context) ?? title;
}

/// Localized title for bundled plugin actions.
typedef PluginTitleBuilder = String Function(BuildContext context);

/// An autosave preference contributed by a currently loaded plugin.
class PluginAutosaveTarget {
  const PluginAutosaveTarget({
    required this.pluginId,
    required this.id,
    required this.titleBuilder,
  });

  final String pluginId;
  final String id;
  final PluginTitleBuilder titleBuilder;

  String get key => '$pluginId::$id';
  String resolvedTitle(BuildContext context) => titleBuilder(context);
}

/// Immediate action in the editor AppBar / overflow (no full-screen route).
class PluginEditorAction {
  const PluginEditorAction({
    required this.pluginId,
    required this.id,
    required this.titleBuilder,
    required this.icon,
    required this.slot,
    required this.onActivate,
  });

  final String pluginId;
  final String id;
  final PluginTitleBuilder titleBuilder;
  final IconData icon;
  final String slot;
  final Future<void> Function(BuildContext context) onActivate;

  String get key => '$pluginId::editorAction::$slot::$id';
}

/// Action shown on each level-file overflow menu in the level list.
class PluginLevelFileAction {
  const PluginLevelFileAction({
    required this.pluginId,
    required this.id,
    required this.titleBuilder,
    required this.icon,
    required this.onActivate,
    this.matchesFileName,
  });

  final String pluginId;
  final String id;
  final PluginTitleBuilder titleBuilder;
  final IconData icon;
  final Future<void> Function(
    BuildContext context,
    String fileName,
    String filePath,
  )
  onActivate;
  final bool Function(String fileName)? matchesFileName;

  String get key => '$pluginId::fileAction::$id';

  bool matches(String fileName) =>
      matchesFileName == null || matchesFileName!(fileName);
}

/// A workspace format owned by one currently loaded plugin.
class PluginRegisteredFileType {
  const PluginRegisteredFileType({
    required this.pluginId,
    required this.extension,
    required this.titleBuilder,
    required this.onOpen,
    this.iconCodePoint,
  });

  final String pluginId, extension;
  final PluginTitleBuilder titleBuilder;
  final int? iconCodePoint;
  final Future<void> Function(BuildContext, String, String) onOpen;

  String get key => '$pluginId::$extension';
  IconData get icon =>
      pluginMaterialIcon(iconCodePoint, fallback: Icons.description);
  String resolvedTitle(BuildContext context) => titleBuilder(context);
  bool matches(String name) => name.toLowerCase().endsWith(extension);
}

/// Holds screens and UI elements contributed by currently loaded plugins.
class PluginScreenRegistry extends ChangeNotifier {
  final Map<String, int> _mediaEpochs = {};
  int _allMediaEpoch = 0;

  /// Invalidates mounted native media when its owning plugin is unloaded.
  String mediaEpochForPlugin(String pluginId) =>
      '$_allMediaEpoch:${_mediaEpochs[pluginId] ?? 0}';
  final List<PluginRegisteredScreen> _screens = [];
  final List<PluginUiElement> _uiElements = [];
  final List<PluginEditorAction> _editorActions = [];
  final List<PluginLevelFileAction> _levelFileActions = [];
  final List<PluginAutosaveTarget> _autosaveTargets = [];
  final List<PluginRegisteredFileType> _fileTypes = [];

  List<PluginRegisteredScreen> get screens => List.unmodifiable(_screens);

  List<PluginUiElement> get uiElements => List.unmodifiable(_uiElements);

  /// Reuses the function's chrome icon for older screen registrations.
  /// Match untranslated title keys within the owning plugin, not localized
  /// labels or builder identity (EVC wraps each callback separately).
  IconData iconForScreen(PluginRegisteredScreen screen) {
    if (screen.iconCodePoint != null) {
      return pluginMaterialIcon(screen.iconCodePoint);
    }
    final icons = _uiElements
        .where(
          (element) =>
              element.pluginId == screen.pluginId &&
              screen.title.isNotEmpty &&
              element.title == screen.title &&
              element.iconCodePoint != null,
        )
        .map((element) => element.iconCodePoint!)
        .toSet();
    // Do not borrow another function's icon when the association is ambiguous.
    return icons.length == 1
        ? pluginMaterialIcon(icons.single)
        : Icons.extension;
  }

  List<PluginEditorAction> get editorActions =>
      List.unmodifiable(_editorActions);

  List<PluginLevelFileAction> get levelFileActions =>
      List.unmodifiable(_levelFileActions);

  List<PluginAutosaveTarget> get autosaveTargets =>
      List.unmodifiable(_autosaveTargets);

  List<PluginRegisteredFileType> get fileTypes => List.unmodifiable(_fileTypes);

  PluginRegisteredFileType? fileTypeFor(String fileName) {
    for (final type in _fileTypes) {
      if (type.matches(fileName)) return type;
    }
    return null;
  }

  List<PluginUiElement> elementsForSlot(String slot) =>
      _uiElements.where((e) => e.slot == slot).toList(growable: false);

  List<PluginEditorAction> editorActionsForSlot(String slot) =>
      _editorActions.where((e) => e.slot == slot).toList(growable: false);

  List<PluginLevelFileAction> levelFileActionsFor(String fileName) =>
      _levelFileActions
          .where((e) => e.matches(fileName))
          .toList(growable: false);

  void clearForPlugin(String pluginId) {
    _mediaEpochs.update(pluginId, (epoch) => epoch + 1, ifAbsent: () => 1);
    _screens.removeWhere((s) => s.pluginId == pluginId);
    _uiElements.removeWhere((e) => e.pluginId == pluginId);
    _editorActions.removeWhere((e) => e.pluginId == pluginId);
    _levelFileActions.removeWhere((e) => e.pluginId == pluginId);
    _autosaveTargets.removeWhere((e) => e.pluginId == pluginId);
    _fileTypes.removeWhere((e) => e.pluginId == pluginId);
    notifyListeners();
  }

  void clearAll() {
    _allMediaEpoch++;
    _mediaEpochs.clear();
    _screens.clear();
    _uiElements.clear();
    _editorActions.clear();
    _levelFileActions.clear();
    _autosaveTargets.clear();
    _fileTypes.clear();
    notifyListeners();
  }

  void register(PluginRegisteredScreen screen) {
    _screens.removeWhere((s) => s.key == screen.key);
    _screens.add(screen);
    notifyListeners();
  }

  void registerUiElement(PluginUiElement element) {
    _uiElements.removeWhere((e) => e.key == element.key);
    _uiElements.add(element);
    notifyListeners();
  }

  void registerAutosaveTarget(PluginAutosaveTarget target) {
    _autosaveTargets.removeWhere((e) => e.key == target.key);
    _autosaveTargets.add(target);
    notifyListeners();
  }

  void registerEditorAction(PluginEditorAction action) {
    _editorActions.removeWhere((e) => e.key == action.key);
    _editorActions.add(action);
    notifyListeners();
  }

  void registerLevelFileAction(PluginLevelFileAction action) {
    _levelFileActions.removeWhere((e) => e.key == action.key);
    _levelFileActions.add(action);
    notifyListeners();
  }

  void registerFileType(PluginRegisteredFileType type) {
    if (_fileTypes.any(
      (entry) =>
          entry.extension == type.extension && entry.pluginId != type.pluginId,
    )) {
      throw ArgumentError(
        'File extension already registered: ${type.extension}',
      );
    }
    _fileTypes.removeWhere((entry) => entry.key == type.key);
    _fileTypes.add(type);
    notifyListeners();
  }
}
