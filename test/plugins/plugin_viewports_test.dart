import 'dart:io';
import 'dart:convert';
import 'dart:ui' show PointerDeviceKind;

import 'package:dart_eval/dart_eval_bridge.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:flutter/rendering.dart';
import 'package:c_editor/widgets/app_message.dart';
import 'package:c_editor/screens/select/plant_selection_screen.dart';
import 'package:c_editor/screens/select/zombie_selection_screen.dart';
import 'package:c_editor/data/repository/plant_repository.dart';
import 'package:c_editor/data/repository/zombie_repository.dart';
import 'package:c_editor/l10n/app_localizations.dart';
import 'package:c_editor/l10n/resource_names.dart';
import 'package:c_editor/widgets/app_ui_scaler.dart';
import 'package:flutter_localizations/flutter_localizations.dart';
import 'package:shared_preferences/shared_preferences.dart';
import 'package:c_editor/plugins/plugin_runtime.dart';

import 'package:c_editor/plugins/plugin_source_compiler.dart';
import 'package:c_editor/plugins/plugin_screen_registry.dart';
import 'package:c_editor/plugins/plugin_config_store.dart';
import 'package:c_editor/plugins/plugin_runtime_scope.dart';
import 'package:c_editor/plugins/plugin_selection_memory.dart';
import 'package:c_editor/widgets/editor_components.dart'
    show SelectionSearchField;
import 'package:c_editor/plugin_api/native_viewports.dart';

const _source = '''
import 'dart:async';
import 'package:flutter/material.dart';
import 'package:c_editor/plugin_api.dart';

double rememberedOffset = 0.0;
void storeOffset(double value) { rememberedOffset = value; }
double savedOffset() { return rememberedOffset; }
void initialize(CPluginHost host) {
  host.registerScreen('horizontal', 'Horizontal', (context) => horizontal());
  host.registerScreen('accent', 'Accent', (context) => accent());
  host.registerScreen('grid', 'Grid', (context) => grid());
  host.registerScreen('restored', 'Restored', (context) => restored());
  host.registerScreen('list', 'List', (context) => list());
  host.registerScreen('offset', 'Offset', (context) => Text(savedOffset().toString()));
  host.registerScreen('centered', 'Centered', (context) => centered());
  host.registerScreen('notice', 'Notice', (context) => notice());
  host.registerScreen('header', 'Header', (context) => header());
  host.registerScreen('zeroHeader', 'Zero header', (context) => zeroHeader());
  host.registerScreen('picker', 'Picker', (context) => picker());
  host.registerScreen('guard', 'Guard', (context) => guard());
  host.registerScreen('controls', 'Controls', (context) => controls());
  host.registerScreen('settingsGuard', 'Settings guard', (context) => settingsGuard());
  host.registerScreen('inlineLabels', 'Inline labels', (context) => inlineLabels());
  host.registerScreen('search', 'Search', (context) => search());
  host.registerScreen('toolbar', 'Toolbar', (context) => toolbar());
  host.registerScreen('toolbarIcons', 'Toolbar icons', (context) => toolbarIcons());
  host.registerScreen('optionCards', 'Options', (context) => optionCards());
  host.registerScreen('periodic', 'Periodic', (context) => periodic());
  host.registerScreen('outlined', 'Outlined', (context) => outlined());
}
Widget outlined() => Container(width: 160.0, height: 60.0,
  decoration: BoxDecoration(color: Color(0xFFEEEEEE), border: Border.all(color: Color(0xFF6750A4), width: 2.0)),
  child: Text('OUTLINED CELL'));
void timerProbe() { Timer.periodic(Duration(milliseconds: 10), (timer) { timer.cancel(); }); }
Widget toolbarIcons() => pluginToolbarMenu('ICON TOOLS', Color(0xFF123456),
  <String>['FIRST ICON TOOL', 'SECOND ICON TOOL', 'THIRD ICON TOOL'], false,
  (int value) { toolbarSelection = value; }, <String>['history', 'storage', 'settings']);
Widget optionCards() => OptionCardsProbe();
class OptionCardsProbe extends StatefulWidget {
  @override
  State<OptionCardsProbe> createState() => OptionCardsProbeState();
}
class OptionCardsProbeState extends State<OptionCardsProbe> {
  int selected = 0;
  @override
  Widget build(BuildContext context) => Column(children: [
    pluginOptionCard(pluginGlyph('casino', 40.0, Color(0xFF123456)), 'FIRST OPTION',
      'A wrapping description for the first selectable option.', selected == 0, Color(0xFF6750A4),
      () { setState(() { selected = 0; }); }),
    pluginOptionCard(pluginGlyph('fact_check', 40.0, Color(0xFF123456)), 'SECOND OPTION',
      'A second wrapping option description.', selected == 1, Color(0xFF6750A4),
      () { setState(() { selected = 1; }); }),
    Text('OPTION:' + selected.toString()),
  ]);
}
int periodicTicks = 0;
int ticks() => periodicTicks;
Widget periodic() { periodicTicks = 0; return PeriodicProbe(); }
class PeriodicProbe extends StatefulWidget {
  @override
  State<PeriodicProbe> createState() => PeriodicProbeState();
}
class PeriodicProbeState extends State<PeriodicProbe> {
  bool active = false;
  @override
  Widget build(BuildContext context) => pluginPeriodicRefresh(Column(children: [
    Text('TICKS:' + periodicTicks.toString()),
    TextButton(onPressed: () { setState(() { active = !active; }); }, child: Text('TOGGLE REFRESH')),
  ]), active, () { setState(() { periodicTicks = periodicTicks + 1; }); });
}
int toolbarSelection = -1;
Widget toolbar() => ToolbarProbe();
class ToolbarProbe extends StatelessWidget {
  @override
  Widget build(BuildContext context) => Column(children: [
    pluginToolbarMenu('MORE TOOLS', Color(0xFF123456), <String>['FIRST TOOL', 'SECOND TOOL'], true,
      (int value) { toolbarSelection = value; }),
    Container(width: 96.0, child: pluginCenteredText('A LONG HEADING THAT WRAPS', 13.0, Color(0xFF123456), true)),
    Text('HEIGHT:' + pluginTextHeight(context, 'A LONG HEADING THAT WRAPS', 96.0, 13.0, true).toString()),
  ]);
}
int chosenTool() => toolbarSelection;
Widget inlineLabels() {
  return Column(children: [
    Container(width: 240.0, height: 60.0, child: pluginInlineLabel(
      pluginGlyph('fact_check', 16.0, Color(0xFF123456)), 'SHORT LABEL', 12.0, Color(0xFF123456), false, 4.0)),
    Container(width: 96.0, child: pluginInlineLabel(
      pluginGlyph('checklist', 16.0, Color(0xFF123456)), 'A LONG LABEL THAT WRAPS', 12.0, Color(0xFF123456), false, 4.0)),
  ]);
}
Widget search() { return SearchProbe(); }
class SearchProbe extends StatefulWidget {
  @override
  State<SearchProbe> createState() => SearchProbeState();
}
class SearchProbeState extends State<SearchProbe> {
  TextEditingController controller = TextEditingController();
  String query = '';
  @override
  void dispose() { controller.dispose(); super.dispose(); }
  @override
  Widget build(BuildContext context) {
    return Column(children: [
      pluginSearchField(controller, 'Search a long localized name or English codename without shrinking the hint',
        Color(0xFF123456), Color(0xFFEDE7F6), true, 'CLEAR SEARCH', (String value) {
          query = value; setState(() {});
        }, () { controller.clear(); query = ''; setState(() {}); }),
      Text('QUERY:' + query),
    ]);
  }
}
Widget controls() { return ControlsProbe(); }
class ControlsProbe extends StatefulWidget {
  @override
  State<ControlsProbe> createState() => ControlsProbeState();
}
class ControlsProbeState extends State<ControlsProbe> {
  int checked = 0;
  int taps = 0;
  @override
  Widget build(BuildContext context) {
    return Column(children: [
      Row(children: [
        pluginGlyph('chevron_right', 20.0, Color(0xFF123456)),
        pluginIconAction('add', 'ADD ITEM', Color(0xFF123456), () { setState(() { taps = taps + 1; }); }),
        pluginIconAction('remove', 'REMOVE ITEM', Color(0xFF123456), () {}),
        pluginIconAction('arrow_upward', 'ASCENDING', Color(0xFF123456), () {}),
        pluginIconAction('arrow_downward', 'DESCENDING', Color(0xFF123456), () {}),
        pluginIconAction('settings', 'SETTINGS', Color(0xFF123456), () {}),
        pluginIconAction('save', 'SAVE', Color(0xFF123456), () {}),
      ]),
      Text('TAPS:' + taps.toString()),
      Container(color: Color(0xFFEDE7F6), child: pluginCheckboxOption('GROUP SELECTION', checked, () {
        setState(() { checked = (checked + 1) % 3; });
      })),
      TextButton(onPressed: () {
        pluginAlert(context, 'INFORMATION', 'ACTION UNAVAILABLE', 'CLOSE INFORMATION');
      }, child: Text('OPEN INFORMATION')),
      TextButton(onPressed: () {
        pluginAlert(context, '', 'INFORMATION WITHOUT A TITLE', 'CLOSE TITLELESS');
      }, child: Text('OPEN TITLELESS')),
      TextButton(onPressed: () {
        pluginConfirmAction(context, 'CONFIRM QUESTION ONLY?', '', 'CANCEL QUESTION', 'CONFIRM QUESTION', () async {});
      }, child: Text('OPEN QUESTION ONLY')),
      TextButton(onPressed: () {
        pluginConfirmAction(context, '', 'CONFIRM MESSAGE ONLY', 'CANCEL MESSAGE', 'CONFIRM MESSAGE', () async {});
      }, child: Text('OPEN MESSAGE ONLY')),
    ]);
  }
}
int settingsGuardMode = 0;
int settingsSaved = 0;
int settingsDiscarded = 0;
void resetSettingsGuard() { settingsGuardMode = 0; settingsSaved = 0; settingsDiscarded = 0; }
void automaticSettingsGuard() { settingsGuardMode = 1; settingsSaved = 0; settingsDiscarded = 0; }
void cleanSettingsGuard() { settingsGuardMode = 2; settingsSaved = 0; settingsDiscarded = 0; }
void titlelessSettingsGuard() { settingsGuardMode = 3; settingsSaved = 0; settingsDiscarded = 0; }
int savedSettingsCount() { return settingsSaved; }
int discardedSettingsCount() { return settingsDiscarded; }
Widget settingsGuard() { return SettingsGuardProbe(); }
class SettingsGuardProbe extends StatefulWidget {
  @override
  State<SettingsGuardProbe> createState() => SettingsGuardProbeState();
}
class SettingsGuardProbeState extends State<SettingsGuardProbe> {
  bool dirty = true;
  @override
  Widget build(BuildContext context) {
    return pluginSettingsExitGuard(Scaffold(body: Column(children: [
      TextButton(onPressed: () { Navigator.of(context).maybePop(); }, child: Text('LEAVE SETTINGS')),
      TextButton(onPressed: () async {
        await Future.delayed(Duration(milliseconds: 40));
        settingsSaved = settingsSaved + 1;
        setState(() { dirty = false; });
      }, child: Text('MANUAL SAVE')),
    ])), dirty && settingsGuardMode != 2, settingsGuardMode == 1,
      settingsGuardMode == 3 ? '' : 'UNSAVED SETTINGS', 'SAVE BEFORE LEAVING?', 'SAVE SETTINGS', 'DISCARD SETTINGS', 'CANCEL SETTINGS', () async {
        await Future.delayed(Duration(milliseconds: 40));
        settingsSaved = settingsSaved + 1;
      }, () async {
        await Future.delayed(Duration(milliseconds: 40));
        settingsDiscarded = settingsDiscarded + 1;
      });
  }
}
Widget picker() { return PickerProbe(); }
class PickerProbe extends StatefulWidget {
  @override
  State<PickerProbe> createState() => PickerProbeState();
}
class PickerProbeState extends State<PickerProbe> {
  String selected = 'NONE';
  @override
  Widget build(BuildContext context) {
    return Column(children: [
      Text('SELECTED:' + selected),
      TextButton(onPressed: () {
        pluginPickEntities(context, 'probe-single', false, [], ['sunflower'], false,
          (List<String> ids) { setState(() { selected = ids.join(','); }); });
      }, child: Text('SINGLE PICKER')),
      TextButton(onPressed: () {
        pluginPickEntities(context, 'probe-multi', false, ['peashooter'], [], true,
          (List<String> ids) { setState(() { selected = ids.join(','); }); });
      }, child: Text('MULTI PICKER')),
      TextButton(onPressed: () {
        pluginPickEntities(context, 'probe-zombie', true, [], [], false,
          (List<String> ids) { setState(() { selected = ids.join(','); }); });
      }, child: Text('ZOMBIE PICKER')),
      pluginChoiceOption('OPTION TITLE', 'OPTION DESCRIPTION', true, () {}),
      TextButton(onPressed: () {
        pluginConfirmAction(context, 'ACTION TITLE', 'ACTION MESSAGE', 'CANCEL ACTION', 'ACCEPT ACTION', () async {
          await Future.delayed(Duration(milliseconds: 40));
          setState(() { selected = 'ACTION DONE'; });
        });
      }, child: Text('ASK ACTION')),
    ]);
  }
}
Widget guard() { return GuardProbe(); }
class GuardProbe extends StatefulWidget {
  @override
  State<GuardProbe> createState() => GuardProbeState();
}
class GuardProbeState extends State<GuardProbe> {
  @override
  Widget build(BuildContext context) {
    return pluginExitGuard(Scaffold(body: TextButton(
      onPressed: () { Navigator.of(context).maybePop(); }, child: Text('LEAVE PAGE'))),
      true, 'CONFIRM LEAVE', 'UNFINISHED WORK', 'CANCEL LEAVE', 'ACCEPT LEAVE', () async {
        await Future.delayed(Duration(milliseconds: 40));
        pluginShowNotice(context, 'LEFT AFTER SAVE');
      });
  }
}
Widget centered() {
  return Center(child: Container(width: 110.0,
    child: pluginCenteredText('FIRST SECOND\\nLAST', 16.0, Color(0xFF123456), true)));
}
Widget notice() {
  return NoticeProbe();
}
class NoticeProbe extends StatefulWidget {
  @override
  State<NoticeProbe> createState() => NoticeProbeState();
}
class NoticeProbeState extends State<NoticeProbe> {
  @override
  Widget build(BuildContext context) {
    return TextButton(onPressed: () {
      pluginShowNotice(context, 'CONFIRMED');
    }, child: Text('SHOW NOTICE'));
  }
}
bool zeroHeaderHeight = false;
Widget header() { zeroHeaderHeight = false; return HeaderProbe(); }
Widget zeroHeader() { zeroHeaderHeight = true; return HeaderProbe(); }
class HeaderProbe extends StatefulWidget {
  @override
  State<HeaderProbe> createState() => HeaderProbeState();
}
class HeaderProbeState extends State<HeaderProbe> {
  bool collapsed = false;
  @override
  Widget build(BuildContext context) {
    return pluginCollapsibleHeader('header',
      Container(height: 160.0, child: Text('EXPANDED CONTENT')),
      Container(height: zeroHeaderHeight ? 0.0 : 36.0, child: Text('COMPACT CONTENT')),
      collapsed, 'EXPAND HEADER', 'COLLAPSE HEADER', (bool value) {
        setState(() { collapsed = value; });
      });
  }
}
Widget list() {
  return pluginListViewport('list', 200, 40.0, 200.0, storeOffset,
    (int index) { return Text(index.toString()); });
}
Widget horizontal() {
  return pluginResponsiveLayout((double width, double height) {
    return pluginHorizontalViewport('probe', Row(children: [
      Container(width: 1200.0, color: Color(0xFFE8F5E9), child: Text('FIRST')),
      Container(width: 1200.0, color: Color(0xFFEDE7F6), child: Text('LAST')),
    ]), 2400.0, 0.0, (double offset) {});
  });
}

Widget restored() {
  return pluginHorizontalViewport('restored', Container(width: 2400.0, child: Text('CONTENT')),
    2400.0, 420.0, (double offset) {});
}

Widget accent() {
  return pluginAccentHorizontalViewport('accent',
    Container(width: 2400.0, color: Color(0xFF4CAF50), child: Text('ACCENT')),
    2400.0, 0.0, (double offset) {});
}

Widget grid() {
  return pluginResponsiveLayout((double width, double height) {
    return pluginGridViewport('grid', 1000, 80.0, 100.0, 0.0,
      (double offset) {}, (int index) { return Text(index.toString()); });
  });
}
''';

// Exercise ordinary mouse press-and-move without a long-press delay.
void main() {
  TestWidgetsFlutterBinding.ensureInitialized();
  late Runtime runtime;
  setUpAll(() {
    final directory = Directory.systemTemp.createTempSync('plugin_viewports_');
    final lib = Directory('${directory.path}/lib')..createSync();
    final source = File('${lib.path}/main.dart')..writeAsStringSync(_source);
    final manifest = File('${directory.path}/manifest.json')
      ..writeAsStringSync(
        jsonEncode({
          'format': 'cplugin',
          'formatVersion': 1,
          'id': 'test.plugin_viewports',
          'version': '1.0.0',
          'entry': {
            'library': 'package:viewport_probe/main.dart',
            'function': 'initialize',
          },
        }),
      );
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
  });

  Future<void> mount(WidgetTester tester, String function, Size size) async {
    await tester.binding.setSurfaceSize(size);
    final value = runtime.executeLib(
      'package:viewport_probe/main.dart',
      function,
    );
    final widget = (value as $Value).$value as Widget;
    await tester.pumpWidget(
      MaterialApp(
        builder: (context, child) => AppMessageMessenger(child: child!),
        home: Scaffold(body: widget),
      ),
    );
    await tester.pumpAndSettle();
    expect(tester.takeException(), isNull);
  }

  int settingsCount(String name) {
    final result = runtime.executeLib('package:viewport_probe/main.dart', name);
    return (result is $Value ? result.$value : result) as int;
  }

  Future<void> openSettings(WidgetTester tester, String mode) async {
    runtime.executeLib('package:viewport_probe/main.dart', mode);
    final value = runtime.executeLib(
      'package:viewport_probe/main.dart',
      'settingsGuard',
    );
    final widget = (value as $Value).$value as Widget;
    await tester.pumpWidget(
      MaterialApp(
        home: Builder(
          builder: (context) => Scaffold(
            body: TextButton(
              onPressed: () => Navigator.of(
                context,
              ).push<void>(MaterialPageRoute<void>(builder: (_) => widget)),
              child: const Text('OPEN SETTINGS'),
            ),
          ),
        ),
      ),
    );
    await tester.pumpAndSettle();
    await tester.tap(find.text('OPEN SETTINGS'));
    await tester.pumpAndSettle();
  }

  testWidgets(
    'compact toolbar menu forwards selections and text measurement matches layout',
    (tester) async {
      addTearDown(() => tester.binding.setSurfaceSize(null));
      await mount(tester, 'toolbar', const Size(240, 640));
      final more = find.byIcon(Icons.more_vert);
      final button = find.ancestor(
        of: more,
        matching: find.byType(PopupMenuButton<int>),
      );
      expect(tester.getSize(button), const Size.square(40));
      expect(tester.getSize(more), const Size.square(22));
      expect(tester.getCenter(more), tester.getCenter(button));
      final measuredText = tester
          .widgetList<Text>(find.byType(Text))
          .singleWhere((text) => (text.data ?? '').startsWith('HEIGHT:'));
      final measured = double.parse(
        measuredText.data!.substring('HEIGHT:'.length),
      );
      expect(
        measured,
        closeTo(
          tester.getSize(find.text('A LONG HEADING THAT WRAPS')).height,
          0.01,
        ),
      );
      await tester.tap(find.byTooltip('MORE TOOLS'));
      await tester.pumpAndSettle();
      final menuText = tester.widget<Text>(find.text('SECOND TOOL'));
      expect(
        menuText.style!.color,
        Theme.of(tester.element(find.text('SECOND TOOL'))).disabledColor,
      );
      await tester.tap(find.text('SECOND TOOL'));
      await tester.pumpAndSettle();
      expect(settingsCount('chosenTool'), 1);
      expect(tester.takeException(), isNull);
    },
  );

  testWidgets(
    'toolbar glyphs remain optional and follow their supplied order',
    (tester) async {
      addTearDown(() => tester.binding.setSurfaceSize(null));
      await mount(tester, 'toolbarIcons', const Size(320, 640));
      await tester.tap(find.byTooltip('ICON TOOLS'));
      await tester.pumpAndSettle();
      for (final icon in [Icons.history, Icons.storage, Icons.settings]) {
        expect(find.byIcon(icon), findsOneWidget);
      }
      expect(
        tester.getTopLeft(find.byIcon(Icons.history)).dy,
        lessThan(tester.getTopLeft(find.byIcon(Icons.storage)).dy),
      );
      await tester.tap(find.text('THIRD ICON TOOL'));
      await tester.pumpAndSettle();
      expect(settingsCount('chosenTool'), 2);
      expect(tester.takeException(), isNull);
    },
  );

  testWidgets('option cards wrap and retain exactly one selected state', (
    tester,
  ) async {
    addTearDown(() => tester.binding.setSurfaceSize(null));
    for (final brightness in [Brightness.light, Brightness.dark]) {
      await tester.binding.setSurfaceSize(const Size(320, 750));
      final value =
          runtime.executeLib('package:viewport_probe/main.dart', 'optionCards')
              as $Value;
      await tester.pumpWidget(
        MaterialApp(
          theme: ThemeData(brightness: brightness),
          builder: (context, child) => MediaQuery(
            data: MediaQuery.of(
              context,
            ).copyWith(textScaler: TextScaler.linear(1.5)),
            child: child!,
          ),
          home: Scaffold(body: value.$value as Widget),
        ),
      );
      await tester.pumpAndSettle();
      expect(find.byIcon(Icons.radio_button_checked), findsOneWidget);
      expect(find.byIcon(Icons.radio_button_unchecked), findsOneWidget);
      final cards = tester.widgetList<Card>(find.byType(Card)).toList();
      expect((cards.first.shape as RoundedRectangleBorder).side.width, 2);
      final colors = Theme.of(
        tester.element(find.byType(Card).first),
      ).colorScheme;
      for (final card in cards) {
        expect(card.color, colors.surface);
        expect(card.elevation, 0);
        expect(card.surfaceTintColor, Colors.transparent);
      }
      expect(
        tester.widget<Text>(find.text('FIRST OPTION')).style!.color,
        colors.onSurface,
      );
      await tester.tap(find.text('SECOND OPTION'));
      await tester.pumpAndSettle();
      expect(find.text('OPTION:1'), findsOneWidget);
      expect(find.byIcon(Icons.radio_button_checked), findsOneWidget);
      final selectedInk = find.ancestor(
        of: find.text('SECOND OPTION'),
        matching: find.byType(InkWell),
      );
      final ink = tester.widget<InkWell>(selectedInk);
      expect(
        ink.overlayColor!.resolve({
          WidgetState.selected,
          WidgetState.focused,
          WidgetState.hovered,
        }),
        Colors.transparent,
      );
      Focus.of(tester.element(find.text('SECOND OPTION'))).requestFocus();
      await tester.pumpAndSettle();
      final mouse = await tester.createGesture(kind: PointerDeviceKind.mouse);
      await mouse.addPointer();
      await mouse.moveTo(tester.getCenter(find.text('SECOND OPTION')));
      await tester.pumpAndSettle();
      expect(
        Focus.of(tester.element(find.text('SECOND OPTION'))).hasFocus,
        true,
      );
      expect(
        ink.overlayColor!.resolve({WidgetState.hovered}),
        Colors.transparent,
      );
      await mouse.removePointer();
      for (final card in tester.widgetList<Card>(find.byType(Card))) {
        expect(card.color, colors.surface);
        expect(card.elevation, 0);
        expect(card.surfaceTintColor, Colors.transparent);
      }
      expect(tester.takeException(), isNull);
      await tester.pumpWidget(const SizedBox.shrink());
    }
  });

  testWidgets('interpreted cell borders use the existing decoration bridge', (
    tester,
  ) async {
    addTearDown(() => tester.binding.setSurfaceSize(null));
    await mount(tester, 'outlined', const Size(320, 600));
    final container = tester
        .widgetList<Container>(find.byType(Container))
        .singleWhere((widget) => widget.decoration is BoxDecoration);
    final decoration = container.decoration! as BoxDecoration;
    expect(decoration.color, const Color(0xFFEEEEEE));
    final border = decoration.border! as Border;
    expect(border.top.width, 2);
    expect(border.top.color, const Color(0xFF6750A4));
    expect(tester.takeException(), isNull);
  });

  testWidgets('native periodic refresh pauses and cancels on disposal', (
    tester,
  ) async {
    addTearDown(() => tester.binding.setSurfaceSize(null));
    await mount(tester, 'periodic', const Size(320, 600));
    await tester.pump(const Duration(seconds: 1));
    expect(settingsCount('ticks'), 0);
    await tester.tap(find.text('TOGGLE REFRESH'));
    await tester.pump();
    await tester.pump(const Duration(milliseconds: 250));
    expect(settingsCount('ticks'), 1);
    await tester.pump(const Duration(milliseconds: 500));
    expect(settingsCount('ticks'), 3);
    await tester.tap(find.text('TOGGLE REFRESH'));
    await tester.pump();
    await tester.pump(const Duration(seconds: 1));
    expect(settingsCount('ticks'), 3);
    await tester.tap(find.text('TOGGLE REFRESH'));
    await tester.pump();
    await tester.pumpWidget(const SizedBox.shrink());
    await tester.pump(const Duration(seconds: 1));
    expect(settingsCount('ticks'), 3);
    expect(tester.takeException(), isNull);
  });

  test(
    'interpreter timer duration wrapper requires the native periodic helper',
    () {
      expect(
        () => runtime.executeLib(
          'package:viewport_probe/main.dart',
          'timerProbe',
        ),
        throwsA(anything),
      );
    },
  );

  testWidgets(
    'single line search text stays vertically centered after a long hint',
    (tester) async {
      addTearDown(() => tester.binding.setSurfaceSize(null));
      await mount(tester, 'search', const Size(240, 600));
      await tester.enterText(find.byType(TextField), 'a');
      await tester.pumpAndSettle();
      final field = tester.getRect(find.byType(TextField));
      final editable = tester.getRect(find.byType(EditableText));
      expect(editable.center.dy, closeTo(field.center.dy, 1));
      expect(field.height, lessThanOrEqualTo(49));
      expect(tester.takeException(), isNull);
    },
  );

  testWidgets('text measurement matches a label inside a nested material', (
    tester,
  ) async {
    const label = 'Level 1\nNormal attack damage';
    double measured = 0;
    await tester.pumpWidget(
      MaterialApp(
        home: Builder(
          builder: (context) {
            measured = pluginTextHeight(context, label, 61, 12, true);
            return Scaffold(
              body: SizedBox(
                width: 61,
                child: pluginCenteredText(label, 12, Colors.black, true),
              ),
            );
          },
        ),
      ),
    );
    await tester.pumpAndSettle();
    expect(measured, closeTo(tester.getSize(find.text(label)).height, 0.01));
  });

  testWidgets('native actions center every icon and retain tri-state checks', (
    tester,
  ) async {
    addTearDown(() => tester.binding.setSurfaceSize(null));
    await mount(tester, 'controls', const Size(360, 600));
    final glyph = find.byIcon(Icons.chevron_right);
    expect(tester.getSize(glyph), const Size.square(20));
    for (final icon in [
      Icons.add,
      Icons.remove,
      Icons.arrow_upward,
      Icons.arrow_downward,
      Icons.settings,
      Icons.save,
    ]) {
      final finder = find.byIcon(icon);
      final action = find.ancestor(
        of: finder,
        matching: find.byType(IconButton),
      );
      expect(tester.getSize(action), const Size.square(40));
      expect(tester.getSize(finder), const Size.square(22));
      expect(tester.getCenter(finder), tester.getCenter(action));
      final button = tester.widget<IconButton>(action);
      for (final state in [
        WidgetState.hovered,
        WidgetState.focused,
        WidgetState.pressed,
      ]) {
        expect(
          button.style!.overlayColor!.resolve({state}),
          Colors.transparent,
        );
      }
    }
    await tester.tap(find.byTooltip('ADD ITEM'));
    await tester.pumpAndSettle();
    expect(find.text('TAPS:1'), findsOneWidget);
    final checkbox = find.byType(CheckboxListTile);
    expect(
      tester.element(checkbox).findAncestorWidgetOfExactType<Material>()!.type,
      MaterialType.transparency,
    );
    expect(tester.widget<CheckboxListTile>(checkbox).value, isFalse);
    await tester.tap(find.text('GROUP SELECTION'));
    await tester.pumpAndSettle();
    expect(tester.widget<CheckboxListTile>(checkbox).value, isTrue);
    await tester.tap(find.text('GROUP SELECTION'));
    await tester.pumpAndSettle();
    expect(tester.widget<CheckboxListTile>(checkbox).value, isNull);
    expect(tester.takeException(), isNull);
  });

  testWidgets(
    'inline labels center the icon and text together with a fixed gap',
    (tester) async {
      addTearDown(() => tester.binding.setSurfaceSize(null));
      await mount(tester, 'inlineLabels', const Size(360, 600));
      final label = find.text('SHORT LABEL');
      final glyph = find.byIcon(Icons.fact_check);
      final labelRect = tester.getRect(label);
      final glyphRect = tester.getRect(glyph);
      expect(labelRect.left - glyphRect.right, closeTo(4, 0.01));
      expect(labelRect.center.dy, closeTo(glyphRect.center.dy, 0.01));
      final container = find.ancestor(
        of: label,
        matching: find.byWidgetPredicate(
          (widget) =>
              widget is Container && widget.constraints?.maxWidth == 240,
        ),
      );
      expect(
        (glyphRect.left + labelRect.right) / 2,
        closeTo(tester.getRect(container.first).center.dx, 0.1),
      );
      final wrapped = tester.renderObject<RenderParagraph>(
        find.text('A LONG LABEL THAT WRAPS'),
      );
      expect(wrapped.size.height, greaterThan(15));
      expect(tester.takeException(), isNull);
    },
  );

  testWidgets(
    'native search wraps hints without shrinking and retains input focus',
    (tester) async {
      addTearDown(() => tester.binding.setSurfaceSize(null));
      await mount(tester, 'search', const Size(240, 600));
      final hint = find.text(
        'Search a long localized name or English codename without shrinking the hint',
      );
      final hintText = tester.widget<Text>(hint);
      final hintParagraph = tester.renderObject<RenderParagraph>(hint);
      expect(hintText.style!.fontSize, 14);
      expect(hintParagraph.size.height, greaterThan(35));
      expect(hintParagraph.didExceedMaxLines, false);
      final field = find.byType(TextField);
      expect(
        tester.getRect(field).contains(tester.getRect(hint).bottomRight),
        true,
      );
      await tester.tap(field);
      await tester.enterText(field, 'a');
      await tester.pumpAndSettle();
      final original = tester.state<EditableTextState>(
        find.byType(EditableText),
      );
      expect(original.widget.focusNode.hasFocus, true);
      tester.testTextInput.enterText('ab');
      await tester.pumpAndSettle();
      final current = tester.state<EditableTextState>(
        find.byType(EditableText),
      );
      expect(identical(original, current), true);
      expect(current.widget.focusNode.hasFocus, true);
      expect(find.text('QUERY:ab'), findsOneWidget);
      await tester.tap(find.byTooltip('CLEAR SEARCH'));
      await tester.pumpAndSettle();
      expect(current.widget.controller.text, isEmpty);
      expect(find.text('QUERY:'), findsOneWidget);
      expect(tester.takeException(), isNull);
    },
  );

  testWidgets('native informational alerts only close their dialog', (
    tester,
  ) async {
    addTearDown(() => tester.binding.setSurfaceSize(null));
    await mount(tester, 'controls', const Size(360, 600));
    await tester.tap(find.text('OPEN INFORMATION'));
    await tester.pumpAndSettle();
    final dialog = tester.widget<AlertDialog>(find.byType(AlertDialog));
    expect(dialog.actions, hasLength(1));
    expect(find.text('ACTION UNAVAILABLE'), findsOneWidget);
    await tester.tap(find.text('CLOSE INFORMATION'));
    await tester.pumpAndSettle();
    expect(find.byType(AlertDialog), findsNothing);
    expect(find.text('OPEN INFORMATION'), findsOneWidget);
    expect(tester.takeException(), isNull);
  });

  testWidgets('empty dialog titles or messages omit the entire native region', (
    tester,
  ) async {
    addTearDown(() => tester.binding.setSurfaceSize(null));
    await mount(tester, 'controls', const Size(360, 600));
    await tester.tap(find.text('OPEN TITLELESS'));
    await tester.pumpAndSettle();
    var dialog = tester.widget<AlertDialog>(find.byType(AlertDialog));
    expect(dialog.title, isNull);
    expect(dialog.content, isA<Text>());
    expect(find.text('INFORMATION WITHOUT A TITLE'), findsOneWidget);
    await tester.tap(find.text('CLOSE TITLELESS'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('OPEN QUESTION ONLY'));
    await tester.pumpAndSettle();
    dialog = tester.widget<AlertDialog>(find.byType(AlertDialog));
    expect(dialog.title, isA<Text>());
    expect(dialog.content, isNull);
    await tester.tap(find.text('CANCEL QUESTION'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('OPEN MESSAGE ONLY'));
    await tester.pumpAndSettle();
    dialog = tester.widget<AlertDialog>(find.byType(AlertDialog));
    expect(dialog.title, isNull);
    expect(dialog.content, isA<Text>());
    await tester.tap(find.text('CANCEL MESSAGE'));
    await tester.pumpAndSettle();
    await openSettings(tester, 'titlelessSettingsGuard');
    await tester.tap(find.text('LEAVE SETTINGS'));
    await tester.pumpAndSettle();
    dialog = tester.widget<AlertDialog>(find.byType(AlertDialog));
    expect(dialog.title, isNull);
    expect(find.text('SAVE BEFORE LEAVING?'), findsOneWidget);
    await tester.tap(find.text('CANCEL SETTINGS'));
    await tester.pumpAndSettle();
    expect(tester.takeException(), isNull);
  });

  testWidgets('settings guard awaits save or discard and honors cancel', (
    tester,
  ) async {
    await openSettings(tester, 'resetSettingsGuard');
    await tester.tap(find.text('LEAVE SETTINGS'));
    await tester.pumpAndSettle();
    expect(find.text('UNSAVED SETTINGS'), findsOneWidget);
    await tester.tap(find.text('CANCEL SETTINGS'));
    await tester.pumpAndSettle();
    expect(find.text('LEAVE SETTINGS'), findsOneWidget);
    expect(settingsCount('savedSettingsCount'), 0);
    expect(settingsCount('discardedSettingsCount'), 0);
    await tester.tap(find.text('LEAVE SETTINGS'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('SAVE SETTINGS'));
    await tester.pump(const Duration(milliseconds: 20));
    expect(settingsCount('savedSettingsCount'), 0);
    expect(find.text('LEAVE SETTINGS'), findsOneWidget);
    await tester.pumpAndSettle();
    expect(find.text('LEAVE SETTINGS'), findsNothing);
    expect(settingsCount('savedSettingsCount'), 1);
    expect(settingsCount('discardedSettingsCount'), 0);
    await tester.pumpWidget(const SizedBox());
    await tester.pumpAndSettle();
    await openSettings(tester, 'resetSettingsGuard');
    await tester.tap(find.text('LEAVE SETTINGS'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('DISCARD SETTINGS'));
    await tester.pump(const Duration(milliseconds: 20));
    expect(settingsCount('discardedSettingsCount'), 0);
    await tester.pumpAndSettle();
    expect(find.text('LEAVE SETTINGS'), findsNothing);
    expect(settingsCount('savedSettingsCount'), 0);
    expect(settingsCount('discardedSettingsCount'), 1);
    expect(tester.takeException(), isNull);
  });

  testWidgets('settings guard autosaves only dirty settings without a dialog', (
    tester,
  ) async {
    for (final mode in ['automaticSettingsGuard', 'cleanSettingsGuard']) {
      await openSettings(tester, mode);
      await tester.tap(find.text('LEAVE SETTINGS'));
      await tester.pump();
      expect(find.byType(AlertDialog), findsNothing);
      await tester.pumpAndSettle();
      expect(find.text('LEAVE SETTINGS'), findsNothing);
      expect(
        settingsCount('savedSettingsCount'),
        mode == 'automaticSettingsGuard' ? 1 : 0,
      );
      expect(settingsCount('discardedSettingsCount'), 0);
      await tester.pumpWidget(const SizedBox());
      await tester.pumpAndSettle();
    }
    await openSettings(tester, 'resetSettingsGuard');
    await tester.tap(find.text('MANUAL SAVE'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('LEAVE SETTINGS'));
    await tester.pumpAndSettle();
    expect(find.byType(AlertDialog), findsNothing);
    expect(find.text('LEAVE SETTINGS'), findsNothing);
    expect(settingsCount('savedSettingsCount'), 1);
    expect(settingsCount('discardedSettingsCount'), 0);
    expect(tester.takeException(), isNull);
  });

  testWidgets('ordinary mouse drag moves the real horizontal scrollbar', (
    tester,
  ) async {
    addTearDown(() => tester.binding.setSurfaceSize(null));
    await mount(tester, 'horizontal', const Size(1320, 600));
    final finder = find.byType(Scrollbar).first;
    final bar = tester.widget<Scrollbar>(finder);
    final controller = bar.controller!;
    expect(controller.offset, 0);
    final box = tester.getRect(finder);
    final thumbWidth = box.width * box.width / 2400;
    final pointer = await tester.createGesture(kind: PointerDeviceKind.mouse);
    await pointer.addPointer(
      location: Offset(box.left + thumbWidth / 2, box.bottom - 5),
    );
    await tester.pump();
    await pointer.down(Offset(box.left + thumbWidth / 2, box.bottom - 5));
    await tester.pump(const Duration(milliseconds: 16));
    await pointer.moveBy(const Offset(240, 0));
    await tester.pump(const Duration(milliseconds: 16));
    await pointer.up();
    await tester.pumpAndSettle();
    expect(controller.offset, greaterThan(100));
    expect(tester.takeException(), isNull);
  });

  testWidgets('responsive grid fills small and large application windows', (
    tester,
  ) async {
    addTearDown(() => tester.binding.setSurfaceSize(null));
    for (final width in [800.0, 1320.0, 1800.0]) {
      await mount(tester, 'grid', Size(width, 600));
      final box = tester.getRect(find.byType(GridView));
      expect(box.left, 0);
      // The helper leaves a 14px gutter for the actual vertical scrollbar.
      expect(box.width, closeTo(width - 14, 0.1));
      expect(tester.takeException(), isNull);
      await tester.pumpWidget(const SizedBox());
      await tester.pumpAndSettle();
    }
  });

  testWidgets('accent factory keeps the editor light draggable scrollbar', (
    tester,
  ) async {
    addTearDown(() => tester.binding.setSurfaceSize(null));
    await mount(tester, 'accent', const Size(1320, 600));
    final finder = find.byType(Scrollbar).first;
    final bar = tester.widget<Scrollbar>(finder);
    final theme = ScrollbarTheme.of(tester.element(finder));
    for (final states in [
      <WidgetState>{},
      {WidgetState.hovered},
      {WidgetState.dragged},
    ]) {
      expect(
        theme.thumbColor!.resolve(states),
        Colors.white.withValues(alpha: 0.75),
      );
      expect(
        theme.trackColor!.resolve(states),
        Colors.white.withValues(alpha: 0.18),
      );
      expect(theme.trackBorderColor!.resolve(states), Colors.transparent);
    }
    expect(bar.thickness, 6);
    expect(bar.radius, const Radius.circular(4));
    expect(bar.interactive, isTrue);
    final box = tester.getRect(finder);
    final thumbWidth = box.width * box.width / 2400;
    final pointer = await tester.createGesture(kind: PointerDeviceKind.mouse);
    final start = Offset(box.left + thumbWidth / 2, box.bottom - 3);
    await pointer.addPointer(location: start);
    await tester.pump();
    await pointer.down(start);
    await tester.pump(const Duration(milliseconds: 16));
    await pointer.moveBy(const Offset(240, 0));
    await tester.pump(const Duration(milliseconds: 16));
    await pointer.up();
    await tester.pumpAndSettle();
    expect(bar.controller!.offset, greaterThan(100));
    expect(tester.takeException(), isNull);
  });

  testWidgets('native viewport restores actual controller offset', (
    tester,
  ) async {
    addTearDown(() => tester.binding.setSurfaceSize(null));
    await mount(tester, 'restored', const Size(1320, 600));
    final bar = tester.widget<Scrollbar>(find.byType(Scrollbar).first);
    expect(bar.controller!.offset, closeTo(420, 0.1));
  });
  testWidgets('native list restores and reports its actual vertical offset', (
    tester,
  ) async {
    addTearDown(() => tester.binding.setSurfaceSize(null));
    await mount(tester, 'list', const Size(800, 600));
    final controller = tester
        .widget<Scrollbar>(find.byType(Scrollbar).first)
        .controller!;
    expect(controller.offset, 200.0);
    controller.jumpTo(640.0);
    await tester.pumpAndSettle();
    final result = runtime.executeLib(
      'package:viewport_probe/main.dart',
      'savedOffset',
    );
    expect(result is $Value ? result.$value : result, 640.0);
    expect(tester.takeException(), isNull);
  });

  testWidgets(
    'centered native text centers each wrapped line without scaling',
    (tester) async {
      addTearDown(() => tester.binding.setSurfaceSize(null));
      await mount(tester, 'centered', const Size(360, 600));
      final finder = find.text('FIRST SECOND\nLAST');
      final text = tester.widget<Text>(finder);
      expect(text.textAlign, TextAlign.center);
      expect(text.softWrap, isTrue);
      expect(text.style!.color, const Color(0xFF123456));
      expect(text.style!.fontWeight, FontWeight.w600);
      expect(text.style!.fontSize, 16);
      final paragraph = tester.renderObject<RenderParagraph>(finder);
      final boxes = paragraph
          .getBoxesForSelection(
            const TextSelection(baseOffset: 13, extentOffset: 17),
          )
          .where((box) => box.right > box.left)
          .toList();
      expect(paragraph.size.height, greaterThan(16 * 1.25));
      expect(boxes, isNotEmpty);
      for (final box in boxes) {
        expect(
          (box.left + box.right) / 2,
          closeTo(paragraph.size.width / 2, 1),
        );
      }
      expect(tester.takeException(), isNull);
    },
  );

  testWidgets('native notice uses the editor central messenger', (
    tester,
  ) async {
    addTearDown(() => tester.binding.setSurfaceSize(null));
    addTearDown(AppMessage.hide);
    await tester.binding.setSurfaceSize(const Size(360, 600));
    final value = runtime.executeLib(
      'package:viewport_probe/main.dart',
      'notice',
    );
    final widget = (value as $Value).$value as Widget;
    await tester.pumpWidget(
      MaterialApp(
        builder: (context, child) => AppMessageMessenger(child: child!),
        home: Builder(
          builder: (context) => Scaffold(
            body: TextButton(
              onPressed: () => Navigator.of(context).push(
                MaterialPageRoute<void>(
                  builder: (context) => Scaffold(body: widget),
                ),
              ),
              child: const Text('OPEN PAGE'),
            ),
          ),
        ),
      ),
    );
    await tester.tap(find.text('OPEN PAGE'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('SHOW NOTICE'));
    await tester.pump();
    Navigator.of(tester.element(find.text('SHOW NOTICE'))).pop();
    await tester.pumpAndSettle();
    expect(find.text('SHOW NOTICE'), findsNothing);
    expect(find.text('OPEN PAGE'), findsOneWidget);
    expect(AppMessage.controller.message, 'CONFIRMED');
    expect(AppMessage.controller.icon, Icons.check_circle);
    expect(find.text('CONFIRMED'), findsOneWidget);
    final banner = tester.getRect(find.text('CONFIRMED'));
    expect(banner.center.dy, closeTo(300, 20));
    AppMessage.hide();
    await tester.pumpAndSettle();
    expect(tester.takeException(), isNull);
  });

  testWidgets(
    'native header tracks every drag frame and retains intermediate height',
    (tester) async {
      addTearDown(() => tester.binding.setSurfaceSize(null));
      await mount(tester, 'header', const Size(360, 600));
      final handle = find.byTooltip('COLLAPSE HEADER');
      final initial = tester.getRect(handle).top;
      final gesture = await tester.startGesture(tester.getCenter(handle));
      await gesture.moveBy(const Offset(0, -50));
      await tester.pump();
      final middle = tester.getRect(handle).top;
      expect(middle, lessThan(initial - 10));
      expect(middle, greaterThan(36));
      await gesture.up();
      await tester.pumpAndSettle();
      expect(tester.getRect(handle).top, closeTo(middle, 0.1));
      await tester.drag(handle, const Offset(0, -300));
      await tester.pumpAndSettle();
      expect(find.text('COMPACT CONTENT'), findsOneWidget);
      await tester.tap(find.byTooltip('EXPAND HEADER'));
      await tester.pumpAndSettle();
      expect(
        tester.getRect(find.byTooltip('COLLAPSE HEADER')).top,
        closeTo(initial, 0.1),
      );
      expect(tester.takeException(), isNull);
    },
  );

  testWidgets('native header can fully collapse an empty compact region', (
    tester,
  ) async {
    addTearDown(() => tester.binding.setSurfaceSize(null));
    await mount(tester, 'zeroHeader', const Size(360, 600));
    final handle = find.byTooltip('COLLAPSE HEADER');
    await tester.drag(handle, const Offset(0, -300));
    await tester.pumpAndSettle();
    final compactHandle = find.byTooltip('EXPAND HEADER');
    expect(tester.getRect(compactHandle).top, 0);
    expect(tester.getRect(compactHandle).height, 24);
    await tester.tap(compactHandle);
    await tester.pumpAndSettle();
    expect(tester.getRect(find.byTooltip('COLLAPSE HEADER')).top, 160);
    expect(tester.takeException(), isNull);
  });

  testWidgets(
    'native selectors are the editor screens with single and confirmed multi selection',
    (tester) async {
      addTearDown(() => tester.binding.setSurfaceSize(null));
      SharedPreferences.setMockInitialValues({});
      await tester.runAsync(() async {
        await Future.wait([
          PlantRepository().init(),
          ZombieRepository().init(),
          ResourceNames.ensureLoaded(),
        ]);
      });
      await tester.binding.setSurfaceSize(const Size(800, 700));
      final value = runtime.executeLib(
        'package:viewport_probe/main.dart',
        'picker',
      );
      final widget = (value as $Value).$value as Widget;
      await tester.pumpWidget(
        MaterialApp(
          locale: const Locale('en'),
          supportedLocales: AppLocalizations.supportedLocales,
          localizationsDelegates: const [
            AppLocalizations.delegate,
            GlobalMaterialLocalizations.delegate,
            GlobalWidgetsLocalizations.delegate,
            GlobalCupertinoLocalizations.delegate,
          ],
          home: Scaffold(body: widget),
        ),
      );
      await tester.pumpAndSettle();
      await tester.tap(find.text('SINGLE PICKER'));
      await tester.pumpAndSettle();
      final single = tester.widget<PlantSelectionScreen>(
        find.byType(PlantSelectionScreen),
      );
      expect(single.isMultiSelect, isFalse);
      expect(single.excludeIds, ['sunflower']);
      expect(
        single.stateBucketId,
        'plugin:test.plugin_viewports::0::probe-single',
      );
      tester
          .widget<SelectionSearchField>(find.byType(SelectionSearchField))
          .onChanged('peashooter');
      await tester.pumpAndSettle();
      Navigator.of(tester.element(find.byType(PlantSelectionScreen))).pop();
      await tester.pumpAndSettle();
      await tester.tap(find.text('SINGLE PICKER'));
      await tester.pumpAndSettle();
      expect(
        tester
            .widget<SelectionSearchField>(find.byType(SelectionSearchField))
            .query,
        'peashooter',
      );
      // Revoking a plugin clears its native chooser cache even if an old route
      // then disposes and tries to remember its search again.
      clearPluginSelectionMemory('test.plugin_viewports', 0);
      await PluginConfigStore.instance.purge('test.plugin_viewports');
      Navigator.of(tester.element(find.byType(PlantSelectionScreen))).pop();
      await tester.pumpAndSettle();
      await tester.tap(find.text('SINGLE PICKER'));
      await tester.pumpAndSettle();
      expect(
        tester
            .widget<SelectionSearchField>(find.byType(SelectionSearchField))
            .query,
        '',
      );
      Navigator.of(tester.element(find.byType(PlantSelectionScreen))).pop();
      await tester.pumpAndSettle();
      bindPluginRuntimeScope(runtime, 'test.plugin_viewports');
      await tester.tap(find.text('SINGLE PICKER'));
      await tester.pumpAndSettle();
      expect(
        tester
            .widget<PlantSelectionScreen>(find.byType(PlantSelectionScreen))
            .stateBucketId,
        'plugin:test.plugin_viewports::1::probe-single',
      );
      expect(
        tester
            .widget<SelectionSearchField>(find.byType(SelectionSearchField))
            .query,
        '',
      );
      final code = find.text('peashooter');
      expect(code, findsOneWidget);
      final text = tester.widget<Text>(code);
      expect(text.style!.fontSize, 8);
      expect(
        find.ancestor(of: code, matching: find.byType(Tooltip)),
        findsWidgets,
      );
      await tester.tap(code);
      await tester.pumpAndSettle();
      expect(find.text('SELECTED:peashooter'), findsOneWidget);
      await tester.tap(find.text('MULTI PICKER'));
      await tester.pumpAndSettle();
      final multi = tester.widget<PlantSelectionScreen>(
        find.byType(PlantSelectionScreen),
      );
      expect(multi.isMultiSelect, isTrue);
      expect(multi.initialSelectedIds, ['peashooter']);
      await tester.tap(find.byType(FloatingActionButton));
      await tester.pumpAndSettle();
      expect(find.text('SELECTED:peashooter'), findsOneWidget);
      await tester.tap(find.text('ZOMBIE PICKER'));
      await tester.pumpAndSettle();
      expect(find.byType(ZombieSelectionScreen), findsOneWidget);
      Navigator.of(tester.element(find.byType(ZombieSelectionScreen))).pop();
      await tester.pumpAndSettle();
      expect(find.text('OPTION DESCRIPTION'), findsOneWidget);
      await tester.tap(find.text('ASK ACTION'));
      await tester.pumpAndSettle();
      expect(find.text('ACTION MESSAGE'), findsOneWidget);
      await tester.tap(find.text('CANCEL ACTION'));
      await tester.pumpAndSettle();
      expect(find.text('SELECTED:peashooter'), findsOneWidget);
      await tester.tap(find.text('ASK ACTION'));
      await tester.pumpAndSettle();
      await tester.tap(find.text('ACCEPT ACTION'));
      await tester.pumpAndSettle();
      expect(find.text('SELECTED:ACTION DONE'), findsOneWidget);
      expect(tester.takeException(), isNull);
    },
  );

  testWidgets(
    'native route guard cancels or confirms and awaits interpreted leave work',
    (tester) async {
      addTearDown(() => tester.binding.setSurfaceSize(null));
      addTearDown(AppMessage.hide);
      final value = runtime.executeLib(
        'package:viewport_probe/main.dart',
        'guard',
      );
      final widget = (value as $Value).$value as Widget;
      await tester.pumpWidget(
        MaterialApp(
          builder: (context, child) => AppMessageMessenger(child: child!),
          home: Builder(
            builder: (context) => Scaffold(
              body: TextButton(
                onPressed: () {
                  Navigator.of(
                    context,
                  ).push(MaterialPageRoute<void>(builder: (_) => widget));
                },
                child: const Text('OPEN GUARDED'),
              ),
            ),
          ),
        ),
      );
      await tester.pumpAndSettle();
      await tester.tap(find.text('OPEN GUARDED'));
      await tester.pumpAndSettle();
      await tester.tap(find.text('LEAVE PAGE'));
      await tester.pumpAndSettle();
      expect(find.text('CONFIRM LEAVE'), findsOneWidget);
      await tester.tap(find.text('CANCEL LEAVE'));
      await tester.pumpAndSettle();
      expect(find.text('LEAVE PAGE'), findsOneWidget);
      await tester.tap(find.text('LEAVE PAGE'));
      await tester.pumpAndSettle();
      await tester.tap(find.text('ACCEPT LEAVE'));
      await tester.pumpAndSettle();
      expect(find.text('LEAVE PAGE'), findsNothing);
      expect(find.text('OPEN GUARDED'), findsOneWidget);
      expect(AppMessage.controller.message, 'LEFT AFTER SAVE');
      AppMessage.hide();
      await tester.pumpAndSettle();
      expect(tester.takeException(), isNull);
    },
  );

  testWidgets('interpreted native text follows the editor root zoom', (
    tester,
  ) async {
    addTearDown(() => tester.binding.setSurfaceSize(null));
    await tester.binding.setSurfaceSize(const Size(800, 600));
    final value = runtime.executeLib(
      'package:viewport_probe/main.dart',
      'centered',
    );
    final widget = (value as $Value).$value as Widget;
    Future<double> widthAt(double scale) async {
      await tester.pumpWidget(
        MaterialApp(
          builder: (context, child) => AppUiScaler(scale: scale, child: child!),
          home: Scaffold(body: widget),
        ),
      );
      await tester.pumpAndSettle();
      return tester.getRect(find.text('FIRST SECOND\nLAST')).width;
    }

    final normal = await widthAt(1);
    final enlarged = await widthAt(1.5);
    expect(enlarged / normal, closeTo(1.5, 0.05));
    expect(tester.takeException(), isNull);
  });
}
