# Native plugin viewports

Plugins import `package:c_editor/plugin_api.dart` to use these factories. Both
the source compiler and the bytecode runtime register the same API.

`host.registerScreen(id, titleKey, builder, [iconCodePoint])` exposes a screen in
the Plugins page. Its optional Material icon takes priority. Older registrations
without an icon reuse the unique icon declared by the same plugin's UI elements
with the same untranslated title key. Missing or conflicting declarations use
the generic extension icon. Resolving icons never builds the destination screen.

`host.registerFileType(extension, titleKey, onOpen, [iconCodePoint])` contributes
one custom workspace file format. `onOpen(context, fileName, filePath)` is an
asynchronous action; paths are opaque and may refer to native or web storage.
The registered title and Material icon identify files in the workspace. Native
formats cannot be overridden. Recognition, file-picker extensions and opening
are available only while the owning plugin is installed, enabled and loaded;
disabling or removing the plugin hides its files without deleting them.

| Factory | Purpose |
| --- | --- |
| `pluginReadEditorDataJson()` | Reads the current editor installation's raw game resources, localized names, category metadata and available character assets. Returns a cached JSON envelope; ordinary load failures resolve an error and remain retryable. |
| `pluginReadEditorFavoritesJson()` | Reads editor-wide plant/zombie favorite IDs from preferences without loading the catalogues. Resolves `{status:"ok", plants:[ids], zombies:[ids], revision}` or `{status:"error",code}`. |
| `pluginWatchEditorFavorites(child, onChanged)` | Reports the initial favorites after loading and then changes from either native or plugin views. Callbacks run after a frame, coalesce changes and stop on disposal or plugin unload. |
| `pluginFavoriteAvatar(child, kind, id)` | Wraps a bounded portrait with native long-press favorite toggling, the editor's localized notice and a gold star badge. `kind` is `plants` or `zombies`; normal taps remain available. Invalid kinds or empty IDs leave the child unchanged. |
| `pluginPickTextFile(extensions)` | Selects a bounded UTF-8 text file; extensions are a comma-separated list without wildcards. |
| `pluginReadTextFile(path)` | Reads a registered action's opaque workspace path, with workspace containment and UTF-8 checks. |
| `pluginExportTextFile(folder, name, content)` | Writes a new UTF-8 file under a relative workspace folder. Existing names receive a numeric suffix; exports never overwrite existing files. |
| `pluginExportTextFileWithAlias(context, folder, defaultFileName, content)` | The same export, respecting the editor's "Ask for alias when creating" preference. When enabled, the shared workspace Rename dialog edits the suggested base name and preserves its format extension. Cancellation returns `cancel`; when disabled, the supplied default name is used directly. |
| `pluginChooseExportFolder(context, host, initialFolder)` | Uses the editor's existing export-folder navigation/new-folder UI and the calling plugin's localized labels. Returns a workspace-relative folder, including `.` for the root. |
| `pluginWhenComplete(future, onComplete, [suppressErrors])` | Runs completion cleanup exactly once with a success flag, including failures from native futures awaited by EVC. Returns a future that retains the original task error unless the optional flag is true; completion runs before that future settles. |
| `pluginAccentTheme(child, accent)` | Overrides selected checkbox, radio, switch and slider colors while retaining the host's brightness, typography, disabled states and other theme settings. Enabled checkboxes retain a white mark; overly light checkbox fills are darkened within the same hue for contrast. Enabled switches retain a white thumb on the supplied accent track; off and disabled switch states keep their inherited styling. |
| `pluginLinkedText(text, linksJson, fontSize, color, linkColor)` | A wrapping native paragraph with underlined, clickable literal labels. `linksJson` is an array of `{label, url}`; only absolute HTTP(S) links open externally. |
| `pluginCenteredText(text, fontSize, color, bold)` | A wrapping native text widget with centered lines; `color` is a Flutter `Color`. |
| `pluginHintHeading(title, hint, fontSize, color, bold)` | Centers wrapping heading text with an optional 18-pixel help icon inside a 24-pixel hit area (4-pixel gap). The native tooltip opens on hover or tap, uses a readable theme-aware font, and scrolls within the space above the icon; it only falls below when even a line cannot fit above. An empty hint shows only the title. Reserve 28 pixels when measuring heading text. |
| `pluginInlineLabel(leading, text, fontSize, color, bold, gap)` | Centers a leading widget and wrapping text together, with a fixed gap and no stretched space between them. |
| `pluginSearchField(controller, hint, textColor, fillColor, enabled, clearLabel, onChanged, onClear)` | A native rounded search input. The hint and input wrap at their normal text size; the caller owns the `TextEditingController`. |
| `pluginShowNotice(context, message)` | Shows the editor's theme-aware central confirmation banner. Returns void. |
| `pluginGlyph(glyph, size, color)` | A centered Material icon without button behavior. |
| `pluginIconAction(glyph, tooltip, color, onTap)` | A native icon button with a centered 22-pixel icon and 40-pixel hit area. |
| `pluginCheckboxOption(title, state, onTap)` | A native checkbox row; state is `0` (unchecked), `1` (checked), or `2` (partially checked). |
| `pluginAlert(context, title, message, close)` | Shows an informational native dialog with a single close action. Returns void. |
| `pluginPickEntities(context, key, zombies, initialIds, excludedIds, multiple, onSelected)` | Opens the actual editor plant or zombie selector, with native tooltips, fixed text sizes, remembered tabs, and multi-selection controls. |
| `pluginChoiceOption(title, description, selected, onTap)` | A native radio option using the editor's text theme and a wrapping description. |
| `pluginOptionCard(leading, title, description, selected, accent, onTap)` | A wrapping selectable card with a caller-supplied illustration, outlined frame, and radio state. |
| `pluginPeriodicRefresh(child, active, onTick)` | Calls `onTick` every 250 ms while mounted and active; pauses when inactive and cancels on disposal. |
| `pluginConfirmAction(context, title, message, cancel, confirm, onConfirmed)` | Shows a native confirmation dialog and awaits its callback after acceptance. Returns void. |
| `pluginExitGuard(child, needsConfirm, title, message, cancel, confirm, onLeave)` | Confirms a route exit when requested and awaits the plugin's leave work before popping. |
| `pluginSettingsExitGuard(child, dirty, autosave, title, message, save, discard, cancel, onSave, onDiscard, [busy])` | Uses the editor's Save / Discard / Cancel dialog for unsaved settings, or saves automatically when enabled. Blocks settings input while saving, waits for completion, and only closes its owning route. Failed callbacks keep the page open for retry. `busy` also covers a save started by the plugin's own button. |
| `pluginCollapsibleHeader(key, expanded, collapsed, isCollapsed, expandLabel, collapseLabel, onChanged)` | A controlled header with a native drag/click handle and localized tooltips. |
| `pluginResponsiveLayout(builder)` | Calls `builder(width, height)` with the actual available logical dimensions. |
| `pluginDeferredContent(loading, builder, defer)` | For a cold page, paints the supplied loading widget and completes its route's entrance transition before calling `builder()`. Pass `false` for an immediate warm render. No timer delay is added; leaving the route or revoking its runtime prevents pending preparation. |
| `pluginHorizontalViewport(key, child, contentWidth, initialOffset, onOffset)` | A native horizontal viewport with an interactive scrollbar when content overflows. |
| `pluginAccentHorizontalViewport(key, child, contentWidth, initialOffset, onOffset)` | The same viewport with a light scrollbar for a saturated accent header. |
| `pluginListViewport(key, count, itemExtent, initialOffset, onOffset, itemBuilder)` | A lazy vertical list; an extent of zero permits variable-height items. |
| `pluginGridViewport(key, count, maxTileWidth, tileHeight, initialOffset, onOffset, itemBuilder)` | A lazy grid whose column count follows the available width. |

Arguments are positional; trailing optional arguments are shown in brackets.
Builders return Flutter widgets. Grid and list item builders receive an integer
index; offset callbacks receive a double in logical pixels.

The text-file functions return a `Future<String>` containing a JSON envelope.
`status` is `ok`, `cancel`, or `error`; errors include a stable `code`. Pick/read
success includes `name`, `content`, and `path`; export includes `name` and `path`;
folder selection includes `folder` and `path`. Normal picker cancellation and
I/O failures do not reject the future. Files are limited to 8 MiB; invalid UTF-8,
absolute export folders and traversal are rejected. This keeps primitive EVC
callers independent of platform file classes.

`pluginReadEditorDataJson()` resolves `{status:"ok", format:"c-editor-data",
version:1, revision, resources}`. `revision` is a SHA-256 of the serialized
resource payload. `resources` contains raw `plants` and `zombies` roster arrays;
`plantTypes`, `zombieTypes`, `propertySheets`, `armorTypes`, `resilienceConfig`
and `projectileTypes` reference roots (including each object's `aliases`,
`objclass` and `objdata`); `plantWorldAssignments`; and `names:{zh,en,ru}`.
Optional `referenceIndexes` maps each of those six reference-root keys to an
alias-to-object-position map. Exact aliases, their lowercase forms and explicit
`objdata.TypeName` values use first-match-wins ordering. Positions refer to the
unchanged `objects` array, so callers can read both `objdata` and `objclass`
without rebuilding the indexes in interpreted code. This metadata does not
resolve references or calculate gameplay properties.
It also supplies `categories:{plants,zombies}` in editor enum order, with
`id`, `group`, `zh`, `en`, `ru` and `icon` fields; `worldLabels` keyed by
normalized plant world-tag suffix; and `availableAssets` containing existing
plant/zombie image paths. Raw fields, missing values and numeric zero are
preserved. Plugins perform their own interpretation and calculations.

This data follows the editor's installed asset bundle; it is not a frozen
plugin-bundled catalog or a network update service. Successful reads are shared
within one editor process because bundled assets are immutable. A newer editor
installation supplies its newer assets. Missing optional English/Russian name
files become empty maps; missing required resources and malformed required
roots resolve `{status:"error",code}` and can be retried. Plugins should keep
saved historical results independent of subsequent reads of current data.

Favorites use the same `favorite_plants` / `favorite_zombies` preferences as
native character selectors. Their reads do not initialize full catalogues, and
concurrent native/plugin writes are serialized per kind. They are editor data,
not plugin configuration, so disabling or uninstalling a plugin never clears
them. All plugins can use these APIs; no plugin IDs or catalogue ownership are
required. The EVC bridge suppresses stale watcher callbacks and long presses
after its runtime is revoked. An already accepted native save may finish, while
its obsolete plugin notice/callback is suppressed.

The collapsible header follows the pointer continuously and retains intermediate
heights after release. It requests `onChanged(true)` at the compact boundary and
`onChanged(false)` for an expanded or intermediate height. Clicking the handle
toggles fully expanded/compact. The plugin updates its controlled `isCollapsed`
value and may persist it with other view settings. Native intermediate height
is retained while the widget's key remains mounted. A bounded parent limits the
visible content height while keeping the drag handle visible; restoring the
space restores the requested intermediate height without replacing input fields.
Both header widgets should have an intrinsic or explicitly bounded height. The confirmation banner uses
the editor's existing global message messenger and remains visible when the
calling plugin route is popped immediately afterwards.

```dart
Widget buildItems() {
  return pluginResponsiveLayout((double width, double height) {
    return pluginGridViewport(
      'catalog/items', 200, 80.0, 100.0, 0.0,
      (double offset) { /* Keep this offset in the plugin's view state. */ },
      (int index) { return Text(index.toString()); },
    );
  });
}
```

Give each independent view a stable key, and pass its saved offset when opening
it again. A changed key starts a different native scroll state. Keep a tab strip's
key independent of its selected item so selecting an item does not reset the
strip. Result lists can use separate keys for their filters.

For an existing key, rebuilding preserves the live controller position rather
than applying `initialOffset` again. Use a different key for a different logical
content view.

`onOffset` runs when scrolling ends and when the viewport is disposed, rather
than on each animation frame. The native widget does not persist data: the
plugin decides when to save its filters, selected tabs and offsets, for example
through `host.writeConfigJson`. A callback can run during disposal and must not
call `setState` on a page which has already been disposed. Serialize or coalesce
configuration writes when multiple viewports report offsets together.

Viewports need bounded dimensions, such as an `Expanded` child of a `Column`.
They fill the available area. Scrollbars and their 14-pixel gutters appear only
when content overflows. A fixed-width table should include the right gutter in
its horizontal content width only when its rows require vertical scrolling, and
account for the bottom gutter when its columns require horizontal scrolling. Initial
offsets outside the current scroll range are clamped after layout.

The factories affect only widgets created through them; other screens keep
their existing layout and scrolling behavior.

Selectors return a one-element list in single mode or the confirmed list in
multi mode. Cancel does not invoke the callback. The selector route is already
popped when `onSelected` runs, so the plugin should not pop again. Keys isolate
the selector's tab/search/scroll memory. Excluded IDs are hidden from selection.

The confirmation and exit callbacks may return `Future<void>`; they are awaited
by the native host. Explicit plugin back buttons should call
`Navigator.maybePop()` so the guard can intercept them. A direct `Navigator.pop()`
deliberately bypasses Flutter's pop disposition and is for already approved exits.

An empty title or message in alert, confirmation and settings-exit dialogs omits
that region entirely. Informational messages can pass an empty title; a question
with no additional consequences can pass an empty message. For an unavailable
action that still explains why it is unavailable when tapped, use the existing
`Theme.of(context).disabledColor` as its icon color and retain its callback. This
matches the editor's general disabled component foreground and follows theme
changes without a hard-coded opaque gray.

The settings exit guard leaves clean settings directly without callbacks. With
dirty settings, it awaits `onSave` when automatic saving is enabled; otherwise it
awaits the chosen save/discard callback. Canceling or dismissing the dialog leaves
the route open. After an explicit save, set `dirty` to false before requesting a
route exit to avoid saving twice. All dialog labels are supplied by the plugin.

Native glyph names include `arrow_back`, `help_outline`, `history`, `storage`,
`settings`, `refresh`, `visibility`, `visibility_off`, `close`, `arrow_upward`,
`arrow_downward`, `remove`, `add`, `delete`, `chevron_right`, `save`, `filter_list`,
`grid_view`, `view_list`, `search`, `check`, `expand_more`, `expand_less`, `sort`,
`info_outline`, `casino`, `speed`, `fact_check`, and `checklist`. Unknown names use the extension icon. Use
`pluginGlyph` inside an existing clickable row, avoiding nested buttons.

Linked paragraphs retain the host's font family, text scale, brightness and
normal wrapping. Labels in `linksJson` are matched literally, including repeated
occurrences; when labels overlap, the longest match at the same position wins.
Keep destination URLs in the plugin's resources and pass their JSON mapping to
`pluginLinkedText`. Empty or malformed mappings render ordinary text. Only
absolute HTTP(S) destinations are interactive, and clicks open the platform's
external handler. Each paragraph owns and disposes its tap recognizers when its
text changes or the widget is removed.

These native widgets inherit the editor's root UI scaler, theme and locale.
`pluginToolbarMenu(tooltip, color, titles, unavailable, onSelected, [glyphs])` places a
forty-pixel overflow button in a compact toolbar. It returns the selected title's
zero-based index; unavailable entries use the theme's disabled foreground while
remaining clickable so the plugin can explain the restriction.
The optional glyph list supplies the icon for each corresponding title; omitting
it preserves the existing text-only menu and five-argument bytecode API.
`pluginTextHeight(context, text, maxWidth, fontSize, bold)` measures a wrapping
label with Material body typography and inherited text scaling, including when
the caller builds its Scaffold below that context; use the result when aligning
variable-length headers rather than estimating from character counts.
`pluginSearchField` stops retaining the hint's size after text is entered, so a
single-line query remains vertically centered even after a multiline hint.
The periodic refresh callback should calculate elapsed time from a timestamp
rather than counting ticks. Rebuilding updates its callback without restarting
the active timer. The caller remains responsible for its own state changes.
Option cards keep the theme's surface and text colors in both selection states.
Selection changes only the outline, radio indicator and illustration frame;
Material elevation tint is disabled so it never darkens the card's content.
Do not multiply font sizes by the editor zoom again: `AppUiScaler` already scales
the entire navigator and adjusts hit testing. Native selector labels use fixed
theme-based sizes with ellipsis and hover/long-press tooltips rather than shrinking
individual names with `FittedBox`.

## Native plugin media

The following factories are available to compiled EVC plugins. Media paths are
relative to the plugin's own `assets/` directory; the editor ships no plugin
scene recipes or illustrations.

```dart
Widget pluginAnimatedImage(CPluginHost host, String path,
  double width, double height, bool loop, String token,
  [String layoutJson = '']);
Widget pluginSceneAnchor(String id, Widget child);
Widget pluginSceneLayer(CPluginHost host, Widget child,
  String sceneJson, VoidCallback onComplete);
Widget pluginValueSlider(String label, double value,
  ValueChanged<double> onChanged);
```

`pluginAnimatedImage` decodes GIFs one frame at a time and retains only the
current decoded frame. A looping image repeats; a one-shot image holds its last
frame. Playback uses elapsed-time deadlines so decoding overhead does not add
to every frame's duration; the final frame always receives its full duration.
Change `token` to restart it. Width and height are logical pixels with
`BoxFit.contain`. The slider uses the 0..1 range, 100 divisions, and a percentage
tooltip; plugins own preference persistence.

Wrap a plugin screen in `pluginSceneLayer`, put anchors inside its child, and
pass an empty string or `{}` while idle. A scene JSON object accepts:

| Field | Behavior |
| --- | --- |
| `token` | Unique string identifying a playback; rebuilding with the same token does not restart it. |
| `durationMs` | Minimum scene duration before the group exit fade. |
| `fadeOutMs` | Optional fade of the complete overlay, including its scrim, after the minimum duration and all required media finish. Input remains blocked through the fade. |
| `blocking` | Defaults to true; blocks pointer input, focused keyboard events, and back from the owner route. |
| `scrimColor` | ARGB integer; defaults to `0xBB000000` for blocking scenes and transparent otherwise. |
| `volume` | Master sound volume, 0..1; zero skips sound playback. |
| `layers` | Ordered image, text, ribbon, or glow objects. |
| `sounds` | Objects containing `path`, `startMs`, `volume`, and optional `waitForComplete`. |

Layer centers use normalized full-screen `x` and `y` coordinates (default .5).
`width` and `height` use logical pixels. `startMs` delays appearance; `endMs`
ends a layer. All types support `fadeInMs`, `fadeOutMs`, `scaleFrom`, `rotation`
(radians), and `spinTurns` (total revolutions during the layer).

An `image` layer supplies `path`, optional `loop` (default false), `playbackRate`
(default 1), and `waitForComplete`. A waiting one-shot extends the scene until
all frames and the final frame's duration have finished; it remains present
after `endMs` when needed. `fromAnchor` and `travelMs` animate the image from the
marked widget's actual rectangle into the target rectangle; its first frame is
held during travel and playback starts on arrival. Use separate layers for a
different travel image and destination animation. The registered anchor child
is hidden for the active scene whenever any layer names its `fromAnchor`; its
state and layout remain intact so the origin can still be measured. It is
restored when the scene finishes, is replaced, or its owner unloads.

One-shot image layers may supply a positive integer `endFrame`, the exclusive
zero-based frame boundary. For example, `endFrame:75` plays frames 0 through 74,
including frame 74's full duration, then holds that frame. Values beyond the
codec's frame count are clamped; invalid values and looping images play normally.
This lets the asset owner omit a known fully transparent suffix without changing
the file or truncating its visible animation. `playbackRate` still applies to
every displayed frame. Omit per-layer `endMs` and `fadeOutMs` when the scene's
group fade should retire all final visuals together.

Image layers may supply `sourceRect:[x,y,width,height]` in original source image
pixels. The region is clamped to each decoded frame and fitted into the layer
with `BoxFit.contain`, which removes transparent canvas without changing the
asset or caching extra frames. Coordinates must be finite and dimensions
positive; invalid or wholly out-of-image regions use the full frame. Omitting
`sourceRect` preserves the full image.

`sourceCanvas:[width,height]` supplies a virtual source-pixel canvas, with the
cropped pixels placed at `sourceOffset:[left,top]` (default `[0,0]`) inside it.
The virtual canvas fits the layer with `BoxFit.contain`; the crop retains its
pixel scale and position within that canvas. Give differently cropped stages
the same virtual world extent and layer bounds to retain their relative size
and shared foot origin. The virtual canvas must have finite positive dimensions;
invalid values fall back to ordinary crop fitting. Drawing clips to the layer.
The inline `pluginAnimatedImage` accepts the same `sourceRect`, `sourceCanvas`,
`sourceOffset`, and `endFrame` fields through its optional `layoutJson` string.
Omitting it retains the original full-frame behavior and six-argument API.

Text layers use `text`, `textColor` (ARGB, default white), and `fontSize`.
They center, wrap, and scale down within their rectangle, with bold type and a
small dark shadow. Ribbon/glow layers use `color`; supplied PNG ribbon and burst
artwork can instead be ordinary image layers.

Sounds load bundled bytes through the owner's asset accessor and play through
the native `audioplayers` implementation, with per-sound and master volume
multiplied. `waitForComplete:true` waits for actual audio completion as well as
the scene duration. Unsupported or missing media releases its completion wait.
Use WAV for broadly supported short effects; OGG decoding depends on the
platform/browser codec support. Web playback follows browser autoplay rules.
An audio-only scene uses `blocking:false`, `scrimColor:0`, and no layers.

Scenes render in the root overlay, so child help/selection routes cannot cover
them and do not pause their timeline. `onComplete` runs once after all requested
waits. Replacing the scene, disposing its owner, disabling/unloading the plugin,
or clearing the registry cancels frames, audio, overlays, and stale callbacks.
Plugins with their own global hardware-key handlers must also ignore those
handlers while a blocking scene is active; Flutter global handlers run before
focus dispatch. Direct `Navigator.pop()` remains Flutter's deliberate bypass
of a route pop guard and should not be used to skip a blocking scene.

Linux builds require GStreamer development packages; see `AGENTS.md` and the
Linux release workflows for build/runtime package lists. API and lifecycle
coverage lives in `test/plugins/plugin_native_media_test.dart` and includes an
actual EVC compile-and-execute test.
