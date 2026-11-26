import 'package:c_editor/l10n/app_localizations.dart';
import 'package:flutter/material.dart';

Future<bool> confirmPluginUninstall(BuildContext context, String name) async {
  final l10n = AppLocalizations.of(context)!;
  return await showDialog<bool>(
        context: context,
        builder: (dialogContext) => AlertDialog(
          key: const ValueKey('pluginUninstallDialog'),
          scrollable: true,
          constraints: const BoxConstraints(maxWidth: 560),
          title: Text(l10n.pluginUninstallConfirm(name)),
          content: Text(l10n.pluginUninstallDataWarning),
          actions: [
            TextButton(
              onPressed: () => Navigator.pop(dialogContext, false),
              child: Text(l10n.cancel),
            ),
            FilledButton(
              style: FilledButton.styleFrom(
                backgroundColor: Theme.of(dialogContext).colorScheme.error,
                foregroundColor: Theme.of(dialogContext).colorScheme.onError,
              ),
              onPressed: () => Navigator.pop(dialogContext, true),
              child: Text(l10n.pluginUninstall),
            ),
          ],
        ),
      ) ??
      false;
}
