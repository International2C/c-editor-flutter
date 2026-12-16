import 'package:flutter/foundation.dart';
import 'package:flutter/material.dart';
import 'package:c_editor/l10n/app_localizations.dart';
import 'package:c_editor/plugins/c_plugin_validator.dart';
import 'package:c_editor/plugins/plugin_description_text.dart';
import 'package:c_editor/plugins/plugin_kind.dart';
import 'package:c_editor/plugins/plugin_manager.dart';
import 'package:c_editor/plugins/plugin_storage.dart';

CPluginPackage _validatePackage(Uint8List bytes) =>
    const CPluginValidator().validate(bytes);

Future<CPluginPackage> _readPackage(Uint8List bytes) =>
    compute(_validatePackage, bytes, debugLabel: 'Preview plugin package');

/// Previews and installs a package without closing its progress/result dialog.
///
/// Returns whether installation succeeded, including when the result is closed
/// with the system back button. The optional actions let callers test delayed
/// work without replacing the application's singleton plugin manager.
Future<bool> showCpluginInstallDialog(
  BuildContext context, {
  required Uint8List bytes,
  @visibleForTesting
  Future<InstalledPluginRecord> Function(Uint8List bytes)? installer,
  @visibleForTesting
  Future<CPluginPackage> Function(Uint8List bytes)? packageReader,
}) async {
  var installed = false;
  await showDialog<void>(
    context: context,
    barrierDismissible: false,
    builder: (_) => _CpluginInstallDialog(
      bytes: bytes,
      installer: installer ?? PluginManager.instance.installBytes,
      packageReader: packageReader ?? _readPackage,
      onInstalled: () => installed = true,
    ),
  );
  return installed;
}

class _CpluginInstallDialog extends StatefulWidget {
  const _CpluginInstallDialog({
    required this.bytes,
    required this.installer,
    required this.packageReader,
    required this.onInstalled,
  });

  final Uint8List bytes;
  final Future<InstalledPluginRecord> Function(Uint8List bytes) installer;
  final Future<CPluginPackage> Function(Uint8List bytes) packageReader;
  final VoidCallback onInstalled;

  @override
  State<_CpluginInstallDialog> createState() => _CpluginInstallDialogState();
}

class _CpluginInstallDialogState extends State<_CpluginInstallDialog> {
  InstalledPluginRecord? _preview;
  InstalledPluginRecord? _installed;
  Object? _error;
  bool _reading = true;
  bool _installing = false;

  @override
  void initState() {
    super.initState();
    _prepare();
  }

  Future<void> _prepare() async {
    try {
      final package = await widget.packageReader(widget.bytes);
      if (!mounted) return;
      setState(() {
        _preview = InstalledPluginRecord(
          manifest: package.manifest,
          evcBytes: package.evcBytes,
          assets: package.assets,
          enabled: false,
          kind: PluginKind.imported,
        );
        _reading = false;
      });
    } catch (error) {
      if (!mounted) return;
      setState(() {
        _error = error;
        _reading = false;
      });
    }
  }

  Future<void> _install() async {
    if (_installing || _reading || _installed != null || _preview == null) {
      return;
    }
    setState(() {
      _installing = true;
      _error = null;
    });
    // Paint the real waiting state before validation or native file work starts.
    await WidgetsBinding.instance.endOfFrame;
    if (!mounted) return;
    try {
      final record = await widget.installer(widget.bytes);
      if (!mounted) return;
      setState(() {
        _installed = record;
        _installing = false;
      });
      widget.onInstalled();
    } catch (error) {
      if (!mounted) return;
      setState(() {
        _error = error;
        _installing = false;
      });
    }
  }

  void _close() {
    if (!_installing) Navigator.of(context).pop();
  }

  String _errorMessage(AppLocalizations l10n) {
    final error = _error!;
    if (_preview == null || error is CPluginValidationException) {
      return l10n.pluginInvalidFile(
        error is CPluginValidationException ? error.message : error.toString(),
      );
    }
    if (error is StateError &&
        error.message.toString().contains('level library')) {
      return l10n.pluginNoLibraryForInstall;
    }
    return l10n.pluginInstallFailed(error.toString());
  }

  Widget _previewContent(InstalledPluginRecord preview, String language) {
    final l10n = AppLocalizations.of(context)!;
    final theme = Theme.of(context);
    final description = preview.localizedDescription(language);
    final icon = preview.iconImageProvider();
    final fallbackIcon = Icon(
      Icons.extension,
      size: 72,
      color: theme.colorScheme.primary,
    );
    return Column(
      mainAxisSize: MainAxisSize.min,
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Center(
          child: icon == null
              ? fallbackIcon
              : Image(
                  image: icon,
                  width: 72,
                  height: 72,
                  fit: BoxFit.contain,
                  errorBuilder: (_, _, _) => fallbackIcon,
                ),
        ),
        const SizedBox(height: 16),
        Text(
          l10n.pluginVersionLabel(preview.manifest.version),
          style: theme.textTheme.titleMedium,
        ),
        const SizedBox(height: 8),
        PluginDescriptionText(
          description.isEmpty ? l10n.pluginNoDescription : description,
          style: theme.textTheme.bodyMedium,
        ),
        if (preview.manifest.configurable) ...[
          const SizedBox(height: 12),
          Text(
            l10n.pluginConfigurable,
            style: theme.textTheme.titleMedium?.copyWith(
              color: Colors.green,
              fontWeight: FontWeight.bold,
            ),
          ),
        ],
      ],
    );
  }

  @override
  Widget build(BuildContext context) {
    final l10n = AppLocalizations.of(context)!;
    final language = Localizations.localeOf(context).languageCode;
    final theme = Theme.of(context);
    final preview = _preview;
    final installed = _installed;
    final compact = MediaQuery.sizeOf(context).width < 480;
    return PopScope<void>(
      canPop: !_installing,
      child: AlertDialog(
        key: const ValueKey('pluginInstallDialog'),
        scrollable: true,
        constraints: const BoxConstraints(maxWidth: 560),
        insetPadding: EdgeInsets.symmetric(
          horizontal: compact ? 12 : 40,
          vertical: compact ? 16 : 24,
        ),
        title: Text(preview?.localizedName(language) ?? l10n.pluginInstallNew),
        content: SizedBox(
          width: double.maxFinite,
          child: Column(
            mainAxisSize: MainAxisSize.min,
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              if (_reading)
                Center(
                  child: CircularProgressIndicator(
                    color: theme.colorScheme.primary,
                    backgroundColor: theme.colorScheme.primary.withValues(
                      alpha: 0.16,
                    ),
                    semanticsLabel: l10n.pluginInstallNew,
                  ),
                )
              else if (_installing) ...[
                Text(l10n.pluginInstalling),
                const SizedBox(height: 16),
                LinearProgressIndicator(
                  color: theme.colorScheme.primary,
                  backgroundColor: theme.colorScheme.primary.withValues(
                    alpha: 0.16,
                  ),
                  semanticsLabel: l10n.pluginInstalling,
                ),
              ] else if (installed != null) ...[
                Icon(
                  Icons.check_circle,
                  size: 48,
                  color: theme.colorScheme.primary,
                ),
                const SizedBox(height: 12),
                Text(
                  l10n.pluginInstallSuccess(
                    installed.localizedName(language),
                    installed.manifest.version,
                  ),
                ),
              ] else ...[
                if (preview != null) _previewContent(preview, language),
                if (_error != null) ...[
                  if (preview != null) const SizedBox(height: 16),
                  Text(
                    _errorMessage(l10n),
                    key: const ValueKey('pluginInstallError'),
                    style: TextStyle(color: theme.colorScheme.error),
                  ),
                ],
              ],
            ],
          ),
        ),
        actions: [
          TextButton(
            onPressed: _installing ? null : _close,
            child: Text(l10n.close),
          ),
          if (preview != null && installed == null)
            FilledButton(
              onPressed: _installing ? null : _install,
              child: Text(l10n.pluginInstallAction),
            ),
        ],
      ),
    );
  }
}
