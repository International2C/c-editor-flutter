import 'package:c_editor/bloc/editor/editor_cubit.dart';
import 'package:c_editor/bloc/settings/settings_cubit.dart';
import 'package:c_editor/data/level_parser.dart';
import 'package:c_editor/data/pvz_models.dart';
import 'package:c_editor/l10n/app_localizations.dart';
import 'package:c_editor/screens/editor_screen.dart';
import 'package:c_editor/widgets/persistent_scrollbar_scroll_behavior.dart';
import 'package:flutter/material.dart';
import 'package:flutter_bloc/flutter_bloc.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';

class _ReadyEditorCubit extends EditorCubit {
  _ReadyEditorCubit(String path, int waveCount)
    : super(fileName: path, filePath: path) {
    final level = PvzLevelFile(
      objects: [
        PvzObject(
          aliases: const ['LevelDefinition'],
          objClass: 'LevelDefinition',
          objData: LevelDefinitionData(
            modules: const ['RTID(NewWaves@CurrentLevel)'],
          ).toJson(),
        ),
        PvzObject(
          aliases: const ['NewWaves'],
          objClass: 'WaveManagerModuleProperties',
          objData: WaveManagerModuleData(
            waveManagerProps: 'RTID(Waves@CurrentLevel)',
          ).toJson(),
        ),
        PvzObject(
          aliases: const ['Waves'],
          objClass: 'WaveManagerProperties',
          objData: WaveManagerData(
            waveCount: waveCount,
            waves: List.generate(waveCount, (_) => <String>[]),
          ).toJson(),
        ),
      ],
    );
    emit(
      EditorState(
        levelFile: level,
        parsedData: LevelParser.parseLevel(level),
        availableTabs: const [EditorTabType.settings, EditorTabType.timeline],
        isLoading: false,
      ),
    );
  }
}

Finder get _timelineList =>
    find.byKey(const PageStorageKey('waveTimelineScrollView'));

ScrollController _timelineController(WidgetTester tester) =>
    tester.widget<ListView>(_timelineList).controller!;

class _EditorHarness {
  _EditorHarness(this.active);

  _ReadyEditorCubit? active;
  late StateSetter rebuild;

  void show(_ReadyEditorCubit? editor) => rebuild(() => active = editor);
}

Future<_EditorHarness> _pumpEditor(
  WidgetTester tester,
  TargetPlatform platform,
) async {
  SharedPreferences.setMockInitialValues({});
  tester.view.physicalSize = const Size(480, 900);
  tester.view.devicePixelRatio = 1;
  addTearDown(tester.view.reset);
  final settings = SettingsCubit(await SharedPreferences.getInstance());
  final first = _ReadyEditorCubit('long-level.json', 80);
  addTearDown(settings.close);
  addTearDown(first.close);
  final harness = _EditorHarness(first);

  await tester.pumpWidget(
    BlocProvider<SettingsCubit>.value(
      value: settings,
      child: MaterialApp(
        theme: ThemeData(platform: platform),
        scrollBehavior: const PersistentScrollbarScrollBehavior(),
        locale: const Locale('en'),
        localizationsDelegates: AppLocalizations.localizationsDelegates,
        supportedLocales: AppLocalizations.supportedLocales,
        home: StatefulBuilder(
          builder: (context, setState) {
            harness.rebuild = setState;
            final editor = harness.active;
            return editor == null
                ? const SizedBox.expand()
                : BlocProvider<EditorCubit>.value(
                    // Match app.dart: changing files replaces the editor,
                    // while the enclosing MaterialPageRoute stays alive.
                    key: ValueKey(editor.filePath),
                    value: editor,
                    child: EditorScreen(
                      onBack: () {},
                      onRegisterBackHandler: (_) {},
                      onLanguageTap: (_) {},
                    ),
                  );
          },
        ),
      ),
    ),
  );
  await tester.pumpAndSettle();
  return harness;
}

Future<void> _tapTimeline(WidgetTester tester) =>
    tester.tap(find.text(lookupAppLocalizations(const Locale('en')).timeline));

Future<double> _scrollTimeline(WidgetTester tester) async {
  final controller = _timelineController(tester);
  final savedOffset = controller.position.maxScrollExtent
      .clamp(0, 4000.0)
      .toDouble();
  expect(savedOffset, greaterThan(1500));
  controller.jumpTo(savedOffset);
  await tester.pumpAndSettle();
  expect(controller.offset, closeTo(savedOffset, 0.001));
  return savedOffset;
}

Future<void> _expectTimelinePosition(
  WidgetTester tester,
  double expected,
) async {
  final pixels = <double>[];
  for (var frame = 0; frame < 90; frame++) {
    await tester.pump(const Duration(milliseconds: 16));
    if (_timelineList.evaluate().isNotEmpty) {
      pixels.add(_timelineController(tester).offset);
    }
  }
  expect(pixels, isNotEmpty);
  // A final pumpAndSettle-only assertion misses the large spring back
  // from a previous file's restored offset to a shorter page's bounds.
  expect(pixels, everyElement(closeTo(expected, 0.001)));
  expect(tester.takeException(), isNull);
}

void main() {
  for (final platform in [TargetPlatform.iOS, TargetPlatform.windows]) {
    for (final newWaveCount in [0, 80]) {
      testWidgets(
        'a newly opened $newWaveCount-wave level starts at the top on every '
        '${platform.name} frame',
        (tester) async {
          final harness = await _pumpEditor(tester, platform);
          final second = _ReadyEditorCubit('new-level.json', newWaveCount);
          addTearDown(second.close);
          await _tapTimeline(tester);
          await tester.pumpAndSettle();
          await _scrollTimeline(tester);

          // The app returns to its level list and opens another file in the
          // same route. Ordinary ValueKeys do not scope PageStorage offsets.
          harness.show(null);
          await tester.pumpAndSettle();
          harness.show(second);
          await tester.pumpAndSettle();
          await _tapTimeline(tester);
          await _expectTimelinePosition(tester, 0);
        },
      );
    }

    testWidgets(
      'a cold editor starts at the top on every ${platform.name} frame',
      (tester) async {
        await _pumpEditor(tester, platform);
        await _tapTimeline(tester);
        await _expectTimelinePosition(tester, 0);
      },
    );

    testWidgets(
      'switching tabs in one ${platform.name} editor preserves timeline position',
      (tester) async {
        await _pumpEditor(tester, platform);
        await _tapTimeline(tester);
        await tester.pumpAndSettle();
        final savedOffset = await _scrollTimeline(tester);
        await tester.tap(
          find.text(lookupAppLocalizations(const Locale('en')).settings),
        );
        await tester.pumpAndSettle();
        await _tapTimeline(tester);
        await _expectTimelinePosition(tester, savedOffset);
      },
    );
  }
}
