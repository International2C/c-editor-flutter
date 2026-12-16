import 'package:c_editor/plugins/active_editor_session.dart';

/// Work that should be saved or allowed to finish before an app update.
class AppUpdateWorkState {
  const AppUpdateWorkState({
    this.hasUnsavedLevel = false,
    this.hasUnsavedJson = false,
    this.hasUnsavedPreview = false,
    this.isExportingPreview = false,
  });

  final bool hasUnsavedLevel;
  final bool hasUnsavedJson;
  final bool hasUnsavedPreview;
  final bool isExportingPreview;

  bool get hasUnsavedWork =>
      hasUnsavedLevel || hasUnsavedJson || hasUnsavedPreview;
}

/// Reads live editor state only when the update prompt needs it.
class AppUpdateWorkTracker {
  AppUpdateWorkTracker();

  static final instance = AppUpdateWorkTracker();

  final _sources = Map<Object, AppUpdateWorkState Function()>.identity();

  void register(Object owner, AppUpdateWorkState Function() read) {
    _sources[owner] = read;
  }

  void unregister(Object owner) {
    _sources.remove(owner);
  }

  AppUpdateWorkState get current {
    var hasUnsavedLevel =
        ActiveEditorSession.instance.cubit?.state.hasChanges ?? false;
    var hasUnsavedJson = false;
    var hasUnsavedPreview = false;
    var isExportingPreview = false;
    for (final read in _sources.values) {
      final state = read();
      hasUnsavedLevel |= state.hasUnsavedLevel;
      hasUnsavedJson |= state.hasUnsavedJson;
      hasUnsavedPreview |= state.hasUnsavedPreview;
      isExportingPreview |= state.isExportingPreview;
    }
    return AppUpdateWorkState(
      hasUnsavedLevel: hasUnsavedLevel,
      hasUnsavedJson: hasUnsavedJson,
      hasUnsavedPreview: hasUnsavedPreview,
      isExportingPreview: isExportingPreview,
    );
  }
}
