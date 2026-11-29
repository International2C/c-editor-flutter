import 'package:c_editor/bloc/settings/settings_cubit.dart';
import 'package:c_editor/l10n/app_localizations.dart';
import 'package:c_editor/plugins/plugin_manager.dart';
import 'package:c_editor/plugins/plugin_host_hooks.dart';
import 'package:c_editor/plugins/plugin_autosave.dart';
import 'package:c_editor/plugins/plugin_screen_registry.dart';
import 'package:flutter/material.dart';
import 'package:flutter_bloc/flutter_bloc.dart';

/// Opens the Autosave settings dialog. Applies changes only when the user taps Confirm.
Future<void> showAutosaveSettingsDialog(
  BuildContext context, {
  bool? previewImagePluginEnabledOverride,
  PluginScreenRegistry? pluginRegistry,
}) async {
  final l10n = AppLocalizations.of(context);
  final cubit = context.read<SettingsCubit>();
  final selected = {...cubit.state.autosaveTargets};
  final selectedPlugins = {...cubit.state.pluginAutosaveTargets};
  final pluginManager = PluginManager.isInitialized
      ? PluginManager.instance
      : null;
  final labels = <AutosaveTarget, String>{
    AutosaveTarget.level:
        l10n?.autosaveSubtitle ?? 'Save changes when leaving a level',
    AutosaveTarget.zombossAction:
        l10n?.autosaveZombossAction ?? 'Save custom Zomboss mech actions',
    AutosaveTarget.portal: l10n?.autosavePortal ?? 'Save custom portals',
    AutosaveTarget.resilienceShield:
        l10n?.autosaveResilienceShield ?? 'Save custom resilience shields',
    AutosaveTarget.previewImage:
        l10n?.autosavePreviewImage ?? 'Save preview images',
  };

  final saved = await showDialog<bool>(
    context: context,
    builder: (ctx) => StatefulBuilder(
      builder: (ctx, setDialogState) {
        Widget buildDialog() {
          final previewImagePluginEnabled =
              previewImagePluginEnabledOverride ??
              PluginHostHooks.openPreviewImageGenerator != null;
          final visibleTargets = AutosaveTarget.values
              .where(
                (target) =>
                    target != AutosaveTarget.previewImage ||
                    previewImagePluginEnabled,
              )
              .toList(growable: false);
          final pluginTargets = activePluginAutosaveTargets(
            registry: pluginRegistry,
          );
          final visibleCount = visibleTargets.length + pluginTargets.length;
          final selectedVisibleCount =
              pluginTargets
                  .where((target) => selectedPlugins.contains(target.key))
                  .length +
              visibleTargets.where(selected.contains).length;

          return AlertDialog(
            title: Text(l10n?.autosave ?? 'Autosave'),
            scrollable: true,
            content: SizedBox(
              width: 480,
              child: Column(
                mainAxisSize: MainAxisSize.min,
                children: [
                  CheckboxListTile(
                    key: const ValueKey('autosaveSelectAll'),
                    tristate: true,
                    value: selectedVisibleCount == 0
                        ? false
                        : selectedVisibleCount == visibleCount
                        ? true
                        : null,
                    onChanged: (_) => setDialogState(() {
                      if (selectedVisibleCount == visibleCount) {
                        selected.removeAll(visibleTargets);
                        selectedPlugins.removeAll(
                          pluginTargets.map((target) => target.key),
                        );
                      } else {
                        selected.addAll(visibleTargets);
                        selectedPlugins.addAll(
                          pluginTargets.map((target) => target.key),
                        );
                      }
                    }),
                    title: Text(l10n?.selectAll ?? 'Select all'),
                    controlAffinity: ListTileControlAffinity.leading,
                    contentPadding: EdgeInsets.zero,
                  ),
                  const Divider(),
                  for (final target in visibleTargets)
                    CheckboxListTile(
                      key: ValueKey('autosave_${target.name}'),
                      value: selected.contains(target),
                      onChanged: (value) => setDialogState(() {
                        value == true
                            ? selected.add(target)
                            : selected.remove(target);
                      }),
                      title: Text(labels[target]!),
                      controlAffinity: ListTileControlAffinity.leading,
                      contentPadding: EdgeInsets.zero,
                    ),
                  for (final target in pluginTargets)
                    CheckboxListTile(
                      key: ValueKey('autosave_plugin_${target.key}'),
                      value: selectedPlugins.contains(target.key),
                      onChanged: (value) => setDialogState(() {
                        value == true
                            ? selectedPlugins.add(target.key)
                            : selectedPlugins.remove(target.key);
                      }),
                      title: Text(target.resolvedTitle(ctx)),
                      controlAffinity: ListTileControlAffinity.leading,
                      contentPadding: EdgeInsets.zero,
                    ),
                ],
              ),
            ),
            actions: [
              TextButton(
                onPressed: () => Navigator.pop(ctx, false),
                child: Text(l10n?.autosaveExit ?? 'Exit'),
              ),
              FilledButton(
                onPressed: () => Navigator.pop(ctx, true),
                child: Text(l10n?.confirm ?? 'Confirm'),
              ),
            ],
          );
        }

        if (pluginRegistry != null) {
          return ListenableBuilder(
            listenable: pluginRegistry,
            builder: (_, _) => buildDialog(),
          );
        }
        if (previewImagePluginEnabledOverride == null &&
            pluginManager != null) {
          return ListenableBuilder(
            listenable: pluginManager,
            builder: (_, _) => buildDialog(),
          );
        }
        return buildDialog();
      },
    ),
  );

  if (saved == true && context.mounted) {
    cubit.setAutosaveTargets(selected);
    cubit.setPluginAutosaveTargets(selectedPlugins);
  }
}
