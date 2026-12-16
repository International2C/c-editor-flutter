import 'package:c_editor/data/pvz_models.dart';
import 'package:c_editor/data/registry/event_registry.dart';
import 'package:c_editor/data/registry/object_order_registry.dart';
import 'package:c_editor/l10n/app_localizations.dart';
import 'package:c_editor/screens/select/event_selection_screen.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

const _ordinary = 'WaveActionMagicMirrorTeleportationArrayProps';
const _styled = 'WaveActionMagicMirrorTeleportationArrayProps2';
const _legacy = 'MagicMirrorWaveActionProps';

void main() {
  test(
    'recognizes styled imports without adding a duplicate selection entry',
    () {
      final ordinary = EventRegistry.getByObjClass(_ordinary)!;
      final styled = EventRegistry.getByObjClass(_styled)!;
      final entries = EventRegistry.getAll().where(
        (metadata) => metadata.titleKey == ordinary.titleKey,
      );

      expect(entries, [ordinary]);
      expect(ordinary.defaultObjClass, _ordinary);
      expect(styled.defaultObjClass, _styled);
      expect(styled.titleKey, ordinary.titleKey);
      expect(styled.descriptionKey, ordinary.descriptionKey);
      expect(styled.category, ordinary.category);
      expect(styled.icon, ordinary.icon);
      expect(styled.color, ordinary.color);
      expect(styled.darkColor, ordinary.darkColor);
      expect(
        (styled.initialDataFactory() as MagicMirrorWaveActionData).toJson(),
        {
          'MagicMirrorTeleportationArrays': [MagicMirrorArrayData().toJson()],
        },
      );
    },
  );

  test('legacy editor mirrors resolve to the canonical playable class', () {
    final ordinary = EventRegistry.getByObjClass(_ordinary)!;
    final legacy = EventRegistry.getByObjClass(_legacy)!;
    expect(legacy, same(ordinary));
    expect(legacy.defaultObjClass, _ordinary);
    expect(EventRegistry.getByObjClass(null), isNull);
    expect(EventRegistry.getByObjClass('UnknownMirrorProps'), isNull);
  });

  test('both native variants keep the existing mirror ordering priority', () {
    final mirrorPriority = ObjectOrderRegistry.getPriority(_ordinary);
    expect(ObjectOrderRegistry.getPriority(_styled), mirrorPriority);
    expect(ObjectOrderRegistry.getPriority(_legacy), mirrorPriority);
    expect(
      ObjectOrderRegistry.getPriority('SpawnEagleFlagsWaveActionProps'),
      mirrorPriority + 1,
    );

    final objects = [
      for (final type in ['SpawnEagleFlagsWaveActionProps', _styled, _ordinary])
        PvzObject(objClass: type, objData: {}),
    ]..sort(ObjectOrderRegistry.compare);
    expect(objects.last.objClass, 'SpawnEagleFlagsWaveActionProps');
    expect(
      objects.take(2).map((o) => o.objClass),
      containsAll([_styled, _ordinary]),
    );
  });

  for (final locale in ['zh', 'en', 'ru']) {
    testWidgets(
      'both mirror classes and the legacy alias localize in $locale',
      (tester) async {
        final l10n = lookupAppLocalizations(Locale(locale));
        await tester.pumpWidget(
          MaterialApp(
            locale: Locale(locale),
            localizationsDelegates: AppLocalizations.localizationsDelegates,
            supportedLocales: AppLocalizations.supportedLocales,
            home: Builder(
              builder: (context) => Scaffold(
                body: Column(
                  children: [
                    for (final type in [_ordinary, _styled, _legacy]) ...[
                      Text(
                        EventSelectionScreen.resolveEventTitleByObjClass(
                          context,
                          type,
                          l10n,
                        ),
                      ),
                      Text(
                        EventSelectionScreen.resolveEventDescription(
                          context,
                          EventRegistry.getByObjClass(type)!,
                          l10n,
                        ),
                      ),
                    ],
                  ],
                ),
              ),
            ),
          ),
        );
        await tester.pumpAndSettle();

        expect(
          find.text(l10n.eventTitle_MagicMirrorWaveActionProps),
          findsNWidgets(3),
        );
        expect(
          find.text(l10n.eventDesc_MagicMirrorWaveActionProps),
          findsNWidgets(3),
        );
        expect(tester.takeException(), isNull);
      },
    );
  }
}
