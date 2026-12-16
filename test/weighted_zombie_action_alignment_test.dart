import 'package:c_editor/l10n/app_localizations.dart';
import 'package:c_editor/widgets/zomboss_mech_weighted_zombie_list.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

void main() {
  for (final width in [320.0, 970.0]) {
    for (final scale in [1.0, 1.5]) {
      testWidgets('weighted zombie actions center at $width / $scale', (
        tester,
      ) async {
        tester.view.physicalSize = Size(width, 900);
        tester.view.devicePixelRatio = 1;
        addTearDown(tester.view.resetPhysicalSize);
        addTearDown(tester.view.resetDevicePixelRatio);
        await tester.pumpWidget(
          MaterialApp(
            locale: const Locale('zh'),
            localizationsDelegates: AppLocalizations.localizationsDelegates,
            supportedLocales: AppLocalizations.supportedLocales,
            builder: (context, child) => MediaQuery(
              data: MediaQuery.of(
                context,
              ).copyWith(textScaler: TextScaler.linear(scale)),
              child: child!,
            ),
            home: Scaffold(
              body: SingleChildScrollView(
                padding: const EdgeInsets.all(16),
                child: ZombossMechWeightedZombieListEditor(
                  fieldLabel: '僵尸名称 (ZombieNames)',
                  weightLabel: '僵尸权重 (ZombieWeights)',
                  zombieIds: const ['lostcity_lostpilot'],
                  weights: const [12],
                  editable: true,
                  onChanged: (_, _) {},
                ),
              ),
            ),
          ),
        );
        await tester.pumpAndSettle();

        final card = tester.getRect(
          find
              .ancestor(
                of: find.byType(TextFormField),
                matching: find.byType(Material),
              )
              .first,
        );
        final copy = tester.getRect(find.byIcon(Icons.copy_outlined));
        final delete = tester.getRect(find.byIcon(Icons.delete_outline));
        expect(copy.center.dy, closeTo(card.center.dy, 0.1));
        expect(delete.center.dy, closeTo(card.center.dy, 0.1));
        expect(copy.right, lessThan(delete.left));
        final field = tester.getRect(find.byType(TextFormField));
        expect(field.right, lessThan(copy.left));
        if (width < 480) {
          final zombie = tester.getRect(find.text('lostcity_lostpilot').last);
          expect(field.top, greaterThan(zombie.bottom));
        }
        expect(tester.takeException(), isNull);
      });
    }
  }
}
