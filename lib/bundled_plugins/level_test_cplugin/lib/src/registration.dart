import 'package:flutter/material.dart';
import 'package:c_editor/l10n/app_localizations.dart';
import 'package:c_editor/screens/export/export_screen.dart';
import 'package:c_editor/plugin_api/c_plugin_host.dart';
import 'package:c_editor/bundled_plugins/level_test_cplugin/lib/src/level_test_localizations.dart';
import 'package:c_editor/plugins/plugin_host_hooks.dart';

/// Built-in level-testing-mod plugin id (must match `manifest.json`).
const kLevelTestingModPluginId = 'team.international2c.level_testing_mod';

/// Deprecated alias for [kLevelTestingModPluginId].
const kDynamicFetchPluginId = kLevelTestingModPluginId;

const kLevelTestingModScreenId = 'level_testing_mod';
const kLevelTestingModOverflowId = 'level_testing_mod_overflow';

/// Explains why Android APK testing cannot create or sign an iOS IPA.
Future<void> showLevelTestPackageUnavailableDialog(BuildContext context) async {
  final text = await LevelTestLocalizations.loadBundled(context);
  if (!context.mounted) return;
  final l10n = AppLocalizations.of(context)!;
  return showDialog<void>(
    context: context,
    builder: (dialogContext) => AlertDialog(
      scrollable: true,
      content: Text(text.levelTestPackageUnavailable),
      actions: [
        TextButton(
          onPressed: () => Navigator.of(dialogContext).pop(),
          child: Text(l10n.helpDialogGotIt),
        ),
      ],
    ),
  );
}

/// Retains the original plugin and menu identities for the APK testing flow.
void registerLevelTestingMod(CPluginHost host) {
  final packageIcon = Icons.inventory_2.codePoint;
  host.registerScreen(
    kLevelTestingModScreenId,
    'levelTestingMod',
    (_) => ExportScreen(host: host),
    packageIcon,
  );

  host.registerUiElement(
    kLevelTestingModOverflowId,
    'levelTestingMod',
    CPluginUiSlots.levelListOverflow,
    (_) => ExportScreen(host: host),
    packageIcon,
  );

  PluginHostHooks.offerExternalDynamic = null;
}

/// Deprecated alias for [registerLevelTestingMod].
void registerDynamicFetch(CPluginHost host) => registerLevelTestingMod(host);
