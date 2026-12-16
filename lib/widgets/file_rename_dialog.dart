import 'package:flutter/material.dart';

import '../l10n/app_localizations.dart';

/// The workspace's native name editor, also used when creating exported files.
Future<String?> showFileRenameDialog(
  BuildContext context, {
  required String initialName,
  ValueChanged<String>? onChanged,
  String? Function(String)? validator,
}) => showDialog<String>(
  context: context,
  barrierDismissible: false,
  builder: (_) => _FileRenameDialog(
    initialName: initialName,
    onChanged: onChanged,
    validator: validator,
  ),
);

class _FileRenameDialog extends StatefulWidget {
  const _FileRenameDialog({
    required this.initialName,
    this.onChanged,
    this.validator,
  });

  final String initialName;
  final ValueChanged<String>? onChanged;
  final String? Function(String)? validator;

  @override
  State<_FileRenameDialog> createState() => _FileRenameDialogState();
}

class _FileRenameDialogState extends State<_FileRenameDialog> {
  late final TextEditingController _controller = TextEditingController(
    text: widget.initialName,
  );
  String? _error;

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  void _submit() {
    final value = _controller.text;
    final error = widget.validator?.call(value);
    if (error != null) {
      setState(() => _error = error);
      return;
    }
    Navigator.pop(context, value);
  }

  @override
  Widget build(BuildContext context) {
    final l10n = AppLocalizations.of(context)!;
    return AlertDialog(
      title: Text(l10n.rename),
      content: TextField(
        controller: _controller,
        decoration: InputDecoration(labelText: l10n.newName, errorText: _error),
        onChanged: (value) {
          if (_error != null) setState(() => _error = null);
          widget.onChanged?.call(value);
        },
      ),
      actions: [
        TextButton(
          onPressed: () => Navigator.pop(context),
          child: Text(l10n.cancel),
        ),
        FilledButton(onPressed: _submit, child: Text(l10n.confirm)),
      ],
    );
  }
}
