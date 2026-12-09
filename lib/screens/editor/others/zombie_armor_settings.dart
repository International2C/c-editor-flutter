import 'package:c_editor/data/custom_zombie_level_utils.dart';
import 'package:c_editor/data/custom_zombie_property_sync.dart';
import 'package:c_editor/data/pvz_models.dart';
import 'package:c_editor/data/rtid_parser.dart';
import 'package:c_editor/data/zombie_armor_catalog.dart';
import 'package:c_editor/l10n/app_localizations.dart';
import 'package:c_editor/l10n/resource_names.dart';
import 'package:c_editor/widgets/asset_image.dart';
import 'package:c_editor/widgets/custom_stage_editor_widgets.dart';
import 'package:c_editor/widgets/dropdown_pointer_focus.dart';
import 'package:c_editor/widgets/editor_components.dart';
import 'package:flutter/foundation.dart' show setEquals;
import 'package:flutter/material.dart';

enum _Helmet { none, cone, bucket, keep }

enum _ArmorAction { edit, remove }

typedef _ArmorSelection = ({ZombieArmorOption option, bool createCustom});

num? _parseArmorHealth(String value) {
  final number = num.tryParse(value.trim().replaceAll(',', '.'));
  return number != null && number.isFinite && number >= 0 ? number : null;
}

class ZombieArmorSettings extends StatefulWidget {
  const ZombieArmorSettings({
    super.key,
    required this.levelFile,
    required this.zombieAlias,
    required this.propertyObject,
    required this.onChanged,
    this.zombieType,
    this.zombieAnimation,
    this.racerDefaults = false,
  });

  final PvzLevelFile levelFile;
  final String zombieAlias;
  final PvzObject propertyObject;
  final VoidCallback onChanged;
  final ZombieTypeData? zombieType;
  final String? zombieAnimation;
  final bool racerDefaults;

  @override
  State<ZombieArmorSettings> createState() => _ZombieArmorSettingsState();
}

class _ZombieArmorSettingsState extends State<ZombieArmorSettings> {
  late Map<String, Object?> _originalHelmet;
  late _Helmet _helmet;
  final _helmetHealthController = TextEditingController();
  bool _invalidHelmetHealth = false;
  AssetBundle? _assetBundle;
  Future<List<ZombieArmorOption>>? _gameOptions;
  late List<UniqueKey> _attachmentKeys = _newAttachmentKeys();

  Map get _data => widget.propertyObject.objData as Map;

  List<Object?> get _references {
    final value = _data['ZombieArmorProps'];
    return value is List ? List<Object?>.of(value) : [];
  }

  List<UniqueKey> _newAttachmentKeys() =>
      List.generate(_references.length, (_) => UniqueKey());

  @override
  void initState() {
    super.initState();
    _loadHelmet();
  }

  @override
  void didUpdateWidget(covariant ZombieArmorSettings oldWidget) {
    super.didUpdateWidget(oldWidget);
    if (oldWidget.propertyObject != widget.propertyObject) {
      _loadHelmet();
      _attachmentKeys = _newAttachmentKeys();
    }
  }

  @override
  void dispose() {
    _helmetHealthController.dispose();
    super.dispose();
  }

  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    final bundle = DefaultAssetBundle.of(context);
    if (_assetBundle == bundle) return;
    _assetBundle = bundle;
    _gameOptions = ZombieArmorOption.loadGameOptions(bundle);
  }

  void _loadHelmet() {
    _originalHelmet = {
      'Helm': _data['Helm'],
      'HelmHitpoints': _data['HelmHitpoints'],
    };
    _helmet = _originalHelmetSelection;
    _resetHelmetHealthInput(_originalHelmet['HelmHitpoints']);
  }

  _Helmet get _originalHelmetSelection => switch (_originalHelmet['Helm']) {
    null => _Helmet.none,
    'cone' => _Helmet.cone,
    'bucket' => _Helmet.bucket,
    final String code
        when code.trim().isEmpty || code.trim().toLowerCase() == 'none' =>
      _Helmet.none,
    _ => _Helmet.keep,
  };

  num? _defaultHelmetHealth(_Helmet helmet) => switch (helmet) {
    _Helmet.cone => widget.racerDefaults ? 320 : 370,
    _Helmet.bucket => widget.racerDefaults ? 960 : 1100,
    _ => null,
  };

  void _setHelmet(_Helmet? selection) {
    if (selection == null || selection == _helmet) return;
    final fields = switch (selection) {
      _Helmet.keep => _originalHelmet,
      _Helmet.none => <String, Object?>{'Helm': null, 'HelmHitpoints': null},
      _Helmet.cone || _Helmet.bucket
          when selection == _originalHelmetSelection =>
        _originalHelmet,
      _Helmet.cone || _Helmet.bucket => <String, Object?>{
        'Helm': selection.name,
        'HelmHitpoints': _defaultHelmetHealth(selection),
      },
    };
    _helmet = selection;
    _resetHelmetHealthInput(fields['HelmHitpoints']);
    _patchArmor(fields: fields);
  }

  void _resetHelmetHealthInput(Object? health) {
    _invalidHelmetHealth = false;
    _helmetHealthController.text =
        (health ?? _defaultHelmetHealth(_helmet))?.toString() ?? '';
  }

  void _onHelmetHealthChanged(String text) {
    final health = _parseArmorHealth(text);
    final wasInvalid = _invalidHelmetHealth;
    _invalidHelmetHealth = health == null;
    if (health != null && health != _data['HelmHitpoints']) {
      _patchArmor(fields: {'HelmHitpoints': health});
    } else if (_invalidHelmetHealth != wasInvalid) {
      setState(() {});
    }
  }

  void _patchArmor({
    Map<String, Object?> fields = const {},
    List<Object?>? references,
  }) {
    CustomZombiePropertySync.patchArmor(
      propsObj: widget.propertyObject,
      fields: fields,
      armorReferences: references,
    );
    setState(() {});
    widget.onChanged();
  }

  Future<void> _pickArmor(
    List<ZombieArmorOption> options, {
    required bool catalogFailed,
  }) async {
    final choice = await showDialog<_ArmorSelection>(
      context: context,
      builder: (context) =>
          _ArmorPickerDialog(options: options, catalogFailed: catalogFailed),
    );
    if (!mounted || choice == null) return;

    PvzObject? customArmor;
    if (choice.createCustom) {
      final fields = await _showArmorFields(choice.option, creating: true);
      if (!mounted || fields == null) return;
      customArmor = CustomZombieLevelUtils.cloneArmor(
        levelFile: widget.levelFile,
        template: choice.option.object,
        alias: '${widget.zombieAlias}_${choice.option.alias}',
        fields: fields,
      );
      if (customArmor == null) return;
    }

    final rtid = customArmor == null
        ? choice.option.rtid
        : RtidParser.build(customArmor.aliases!.single, 'CurrentLevel');
    if (customArmor != null) widget.levelFile.objects.add(customArmor);
    _attachmentKeys.add(UniqueKey());
    _patchArmor(references: [..._references, rtid]);
  }

  Future<Map<String, Object?>?> _showArmorFields(
    ZombieArmorOption option, {
    bool creating = false,
  }) {
    final l10n = AppLocalizations.of(context);
    return showDialog<Map<String, Object?>>(
      context: context,
      builder: (context) => _ArmorPropertiesDialog(
        title: creating
            ? l10n?.zombieArmorCreate ?? 'New custom armor'
            : l10n?.edit ?? 'Edit',
        option: option,
        sharedEdit: !creating,
      ),
    );
  }

  Future<void> _editArmor(ZombieArmorOption option) async {
    final fields = await _showArmorFields(option);
    if (!mounted || fields == null || fields.isEmpty) return;
    option.object.objData = {...option.data, ...fields};
    setState(() {});
    widget.onChanged();
  }

  void _onArmorAction(
    _ArmorAction action,
    int index,
    ZombieArmorOption? option,
  ) {
    switch (action) {
      case _ArmorAction.edit:
        if (option != null) _editArmor(option);
      case _ArmorAction.remove:
        _attachmentKeys.removeAt(index);
        _patchArmor(references: _references..removeAt(index));
    }
  }

  void _reorderAttachments(int oldIndex, int newIndex) {
    if (oldIndex == newIndex) return;
    final references = _references;
    references.insert(newIndex, references.removeAt(oldIndex));
    _attachmentKeys.insert(newIndex, _attachmentKeys.removeAt(oldIndex));
    _patchArmor(references: references);
  }

  String _helmetLabel(_Helmet value, AppLocalizations? l10n) => switch (value) {
    _Helmet.keep =>
      l10n?.zombieArmorHelmetKeep ?? 'Keep original configuration',
    _Helmet.none => l10n?.zombieArmorHelmetNone ?? 'No helmet',
    _Helmet.cone => l10n?.zombieArmorHelmetCone ?? 'Cone',
    _Helmet.bucket => l10n?.zombieArmorHelmetBucket ?? 'Bucket',
  };

  Widget _buildHelmet(AppLocalizations? l10n) {
    final currentType = _data['Helm'];
    final originalType = _originalHelmet['Helm'];
    final originalSelection = _originalHelmetSelection;
    final choices = _Helmet.values.where(
      (value) => value != _Helmet.keep || value == originalSelection,
    );
    final originalAppearance =
        originalSelection == _Helmet.keep && originalType is String
        ? ZombieArmorOption.legacyHelmetAppearance(
            originalType,
            zombieTypeName: widget.zombieType?.typeName,
            animation: widget.zombieAnimation,
          )
        : null;
    final canEditHealth =
        currentType is String &&
        currentType.trim().isNotEmpty &&
        currentType.trim().toLowerCase() != 'none';
    final healthLabel =
        l10n?.zombieArmorHelmetHealth ?? 'Helmet base health (HelmHitpoints)';
    final health = _data['HelmHitpoints'];
    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        DropdownPointerFocus(
          builder: (context, focusNode) => DropdownButtonFormField<_Helmet>(
            key: const ValueKey('zombie-armor-helmet'),
            focusNode: focusNode,
            initialValue: _helmet,
            isDense: true,
            isExpanded: true,
            decoration: InputDecoration(
              labelText: l10n?.zombieArmorHelmet ?? 'Helmet (Helm)',
              border: const OutlineInputBorder(),
              filled: false,
            ),
            items: [
              for (final value in choices)
                DropdownMenuItem(
                  value: value,
                  child: Row(
                    children: [
                      if (value == _Helmet.cone || value == _Helmet.bucket) ...[
                        _ArmorIcon(value == _Helmet.cone ? 'Cone' : 'Bucket'),
                        const SizedBox(width: 8),
                      ] else if (value == _Helmet.keep &&
                          originalAppearance != null) ...[
                        _ArmorIcon(originalAppearance.icon),
                        const SizedBox(width: 8),
                      ],
                      Flexible(
                        child: Text(
                          value == _Helmet.keep && originalAppearance != null
                              ? ResourceNames.lookupOrFallback(
                                  context,
                                  originalAppearance.nameKey,
                                  originalType as String,
                                )
                              : _helmetLabel(value, l10n),
                          maxLines: 1,
                          overflow: TextOverflow.ellipsis,
                        ),
                      ),
                    ],
                  ),
                ),
            ],
            onChanged: _setHelmet,
          ),
        ),
        if (canEditHealth || currentType != null || health != null) ...[
          const SizedBox(height: 12),
          EditorResponsiveInputField(
            label: healthLabel,
            helper:
                _helmet == _Helmet.keep &&
                    originalAppearance == null &&
                    currentType is String &&
                    !_invalidHelmetHealth
                ? EditorFieldHint(currentType)
                : null,
            decoration: InputDecoration(
              border: const OutlineInputBorder(),
              errorText: _invalidHelmetHealth
                  ? l10n?.zombieArmorInvalidHealth ??
                        'Enter a valid number of 0 or greater.'
                  : null,
              errorMaxLines: 3,
            ),
            builder: (context, decoration) => TextField(
              key: const ValueKey('zombie-armor-helmet-health'),
              controller: _helmetHealthController,
              enabled: canEditHealth,
              keyboardType: const TextInputType.numberWithOptions(
                decimal: true,
              ),
              decoration: decoration,
              onChanged: _onHelmetHealthChanged,
            ),
          ),
        ],
      ],
    );
  }

  Widget _buildAttachment(
    AppLocalizations? l10n,
    List<ZombieArmorOption> options,
    List<Object?> references,
    int index,
  ) {
    final reference = references[index];
    final option = ZombieArmorOption.resolve(reference, options);
    final rtid = reference is String ? RtidParser.parse(reference) : null;
    final name = option?.displayName(context) ?? rtid?.alias ?? '$reference';
    final details = option == null
        ? rtid?.fullString
        : _armorDetails(option, l10n, displayName: name, options: options);
    final canEdit = option?.isLocal == true;
    final deleteLabel = l10n?.delete ?? 'Delete';
    return ListTile(
      key: ValueKey('zombie-armor-item-$index'),
      contentPadding: EdgeInsets.zero,
      leading: references.length > 1
          ? Row(
              mainAxisSize: MainAxisSize.min,
              children: [
                ReorderableDragStartListener(
                  key: ValueKey('zombie-armor-drag-$index'),
                  index: index,
                  child: const Padding(
                    padding: EdgeInsets.all(8),
                    child: Icon(Icons.drag_indicator),
                  ),
                ),
                _ArmorIcon(option?.icon),
              ],
            )
          : _ArmorIcon(option?.icon),
      title: _armorTitle(context, name, isCustom: option?.isLocal == true),
      subtitle: details == null || details.isEmpty ? null : Text(details),
      trailing: !canEdit
          ? IconButton(
              key: ValueKey('zombie-armor-delete-$index'),
              icon: const Icon(Icons.delete_outline),
              tooltip: deleteLabel,
              onPressed: () =>
                  _onArmorAction(_ArmorAction.remove, index, option),
            )
          : PopupMenuButton<_ArmorAction>(
              key: ValueKey('zombie-armor-menu-$index'),
              onSelected: (action) => _onArmorAction(action, index, option),
              itemBuilder: (context) => [
                PopupMenuItem(
                  value: _ArmorAction.edit,
                  child: Text(l10n?.edit ?? 'Edit'),
                ),
                PopupMenuItem(
                  value: _ArmorAction.remove,
                  child: Text(deleteLabel),
                ),
              ],
            ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final l10n = AppLocalizations.of(context);
    final references = _references;
    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        _buildHelmet(l10n),
        const SizedBox(height: 16),
        FutureBuilder<List<ZombieArmorOption>>(
          future: _gameOptions,
          builder: (context, snapshot) {
            final options = [
              ...ZombieArmorOption.levelOptions(widget.levelFile),
              ...?snapshot.data,
            ];
            return Column(
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                EditorResponsiveActionRow(
                  content: Text(
                    l10n?.zombieArmorAttachments ??
                        'Additional armor (ZombieArmorProps)',
                    style: Theme.of(context).textTheme.titleSmall,
                  ),
                  action: TextButton.icon(
                    key: const ValueKey('zombie-armor-add'),
                    onPressed: snapshot.connectionState == ConnectionState.done
                        ? () => _pickArmor(
                            options,
                            catalogFailed: snapshot.hasError,
                          )
                        : null,
                    icon: const Icon(Icons.add),
                    label: Text(l10n?.zombieArmorAdd ?? 'Add armor'),
                  ),
                ),
                if (references.length > 1) ...[
                  Text(
                    l10n?.zombieArmorReorderHint ?? 'Drag ⋮⋮ to reorder armor',
                    style: Theme.of(context).textTheme.bodySmall,
                  ),
                  const SizedBox(height: 8),
                ],
                if (references.isNotEmpty)
                  ConstrainedBox(
                    constraints: BoxConstraints(
                      maxHeight: (MediaQuery.sizeOf(context).height * .45)
                          .clamp(120.0, 420.0),
                    ),
                    child: ReorderableListView.builder(
                      key: const ValueKey('zombie-armor-reorder'),
                      shrinkWrap: true,
                      primary: false,
                      padding: EdgeInsets.zero,
                      physics: const ClampingScrollPhysics(),
                      buildDefaultDragHandles: false,
                      onReorderItem: _reorderAttachments,
                      itemCount: references.length,
                      itemBuilder: (context, index) => KeyedSubtree(
                        key: _attachmentKeys[index],
                        child: _buildAttachment(
                          l10n,
                          options,
                          references,
                          index,
                        ),
                      ),
                    ),
                  ),
              ],
            );
          },
        ),
      ],
    );
  }
}

String _armorDetails(
  ZombieArmorOption option,
  AppLocalizations? l10n, {
  required String displayName,
  required List<ZombieArmorOption> options,
}) {
  final ambiguousAlias = options.any(
    (other) => other.alias == option.alias && other.source != option.source,
  );
  final health = option.data['BaseHealth'];
  return [
    if (ambiguousAlias)
      '${option.alias}@${option.source}'
    else if (displayName != option.alias)
      option.alias,
    if (health != null)
      '${l10n?.zombieArmorHealthSummary ?? 'Base health'} $health',
  ].join(' · ');
}

Widget _armorTitle(
  BuildContext context,
  String name, {
  required bool isCustom,
}) {
  if (!isCustom) return Text(name);
  return Row(
    children: [
      CustomResourceBadge(color: userCustomResourceBadgeColor(context)),
      const SizedBox(width: 6),
      Expanded(child: Text(name)),
    ],
  );
}

class _ArmorIcon extends StatelessWidget {
  const _ArmorIcon(this.icon);

  final String? icon;

  @override
  Widget build(BuildContext context) {
    return icon == null
        ? const SizedBox(width: 32, child: Icon(Icons.shield_outlined))
        : AssetImageWidget(
            assetPath: 'assets/images/armors/$icon.webp',
            width: 32,
            height: 32,
            fit: BoxFit.contain,
            errorWidget: const Icon(Icons.shield_outlined),
          );
  }
}

class _ArmorPickerDialog extends StatefulWidget {
  const _ArmorPickerDialog({
    required this.options,
    required this.catalogFailed,
  });

  final List<ZombieArmorOption> options;
  final bool catalogFailed;

  @override
  State<_ArmorPickerDialog> createState() => _ArmorPickerDialogState();
}

class _ArmorPickerDialogState extends State<_ArmorPickerDialog> {
  String _query = '';
  bool _choosingBase = false;

  @override
  Widget build(BuildContext context) {
    final l10n = AppLocalizations.of(context);
    final options = widget.options.where((option) {
      if (_query.isEmpty) return true;
      final name = option.displayName(context);
      final terms =
          '$name ${option.alias} ${option.source} ${option.data['ArmorType'] ?? ''} '
          '${_armorDetails(option, l10n, displayName: name, options: widget.options)}';
      return terms.toLowerCase().contains(_query);
    }).toList();
    final title = _choosingBase
        ? l10n?.zombieArmorSelectBase ?? 'Select a base armor'
        : l10n?.zombieArmorAdd ?? 'Add armor';
    return AlertDialog(
      title: Text(title),
      content: SizedBox(
        width: 500,
        height: 380,
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            if (widget.catalogFailed)
              Text(
                l10n?.zombieArmorUnavailable ??
                    'The built-in armor catalog could not be loaded.',
              ),
            TextField(
              key: const ValueKey('zombie-armor-search'),
              decoration: InputDecoration(
                labelText: l10n?.search ?? 'Search',
                prefixIcon: const Icon(Icons.search),
              ),
              onChanged: (query) =>
                  setState(() => _query = query.trim().toLowerCase()),
            ),
            const SizedBox(height: 8),
            Expanded(
              child: options.isEmpty
                  ? Center(
                      child: Text(
                        l10n?.zombieArmorNoMatches ?? 'No matching armor',
                      ),
                    )
                  : ListView.builder(
                      itemCount: options.length,
                      itemBuilder: (context, index) {
                        final option = options[index];
                        final name = option.displayName(context);
                        final details = _armorDetails(
                          option,
                          l10n,
                          displayName: name,
                          options: widget.options,
                        );
                        return ListTile(
                          key: ValueKey('zombie-armor-option-${option.rtid}'),
                          contentPadding: EdgeInsets.zero,
                          leading: _ArmorIcon(option.icon),
                          title: _armorTitle(
                            context,
                            name,
                            isCustom: option.isLocal,
                          ),
                          subtitle: details.isEmpty ? null : Text(details),
                          onTap: () => Navigator.pop(context, (
                            option: option,
                            createCustom: _choosingBase,
                          )),
                        );
                      },
                    ),
            ),
          ],
        ),
      ),
      actions: [
        TextButton(
          onPressed: _choosingBase
              ? () => setState(() => _choosingBase = false)
              : () => Navigator.pop(context),
          child: Text(
            _choosingBase ? l10n?.back ?? 'Back' : l10n?.cancel ?? 'Cancel',
          ),
        ),
        if (!_choosingBase && widget.options.isNotEmpty)
          FilledButton.icon(
            key: const ValueKey('zombie-armor-create'),
            onPressed: () => setState(() => _choosingBase = true),
            icon: const Icon(Icons.add),
            label: Text(l10n?.zombieArmorCreate ?? 'New custom armor'),
          ),
      ],
    );
  }
}

class _ArmorPropertiesDialog extends StatefulWidget {
  const _ArmorPropertiesDialog({
    required this.title,
    required this.option,
    this.sharedEdit = false,
  });

  final String title;
  final ZombieArmorOption option;
  final bool sharedEdit;

  @override
  State<_ArmorPropertiesDialog> createState() => _ArmorPropertiesDialogState();
}

class _ArmorPropertiesDialogState extends State<_ArmorPropertiesDialog> {
  final _formKey = GlobalKey<FormState>();
  final Map<String, Object?> _fields = {};
  final Set<String> _customFlagOptions = {};
  bool _addingCustomFlags = false;

  List<String> _lines(String value) => [
    for (final line in value.split('\n'))
      if (line.trim().isNotEmpty) line.trim(),
  ];

  Future<void> _addCustomFlags(FormFieldState<Set<String>> field) async {
    if (_addingCustomFlags) return;
    setState(() => _addingCustomFlags = true);
    try {
      final codes = await showDialog<List<String>>(
        context: context,
        builder: (context) => const _CustomArmorFlagDialog(),
      );
      if (!mounted || !field.mounted || codes == null || codes.isEmpty) {
        return;
      }
      setState(() => _customFlagOptions.addAll(codes));
      field.didChange({...?field.value, ...codes});
    } finally {
      if (mounted) setState(() => _addingCustomFlags = false);
    }
  }

  Widget _armorFlags(AppLocalizations? l10n) {
    final value = widget.option.data['ArmorFlags'];
    final original = value is List
        ? List<Object?>.of(value)
        : const <Object?>[];
    final initial = original.whereType<String>().toSet();
    final flags = {
      'metallic': l10n?.zombieArmorFlagMetallic ?? 'Metal armor',
      'damageable': l10n?.zombieArmorFlagDamageable ?? 'Use damaged layers',
      'droppable': l10n?.zombieArmorFlagDroppable ?? 'Droppable',
      'passdamage': l10n?.zombieArmorFlagPassDamage ?? 'Pass damage through',
      'absorboverflow':
          l10n?.zombieArmorFlagAbsorbOverflow ?? 'Absorb overflow damage',
      'body': l10n?.zombieArmorFlagBody ?? 'Body armor',
      'helm': l10n?.zombieArmorFlagHelm ?? 'Head armor',
      'invincible':
          l10n?.zombieArmorFlagInvincible ?? 'Immune to normal attacks',
      'visibleondestroy':
          l10n?.zombieArmorFlagVisibleOnDestroy ?? 'Visible when destroyed',
      if (initial.contains('none') || _customFlagOptions.contains('none'))
        'none': l10n?.zombieArmorFlagNone ?? 'No flags',
    };
    final optionCodes = <String>{
      ...flags.keys,
      ...original.whereType<String>(),
      ..._customFlagOptions,
    }.toList();

    return FormField<Set<String>>(
      key: const ValueKey('zombie-armor-flags'),
      initialValue: initial,
      onSaved: (selected) {
        if (selected == null || setEquals(selected, initial)) return;
        _fields['ArmorFlags'] = [
          for (final flag in original)
            if (flag is! String || selected.contains(flag)) flag,
          for (final code in optionCodes)
            if (selected.contains(code) && !initial.contains(code)) code,
        ];
      },
      builder: (field) {
        final selected = field.value!;
        return Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            const SizedBox(height: 16),
            EditorResponsiveActionRow(
              content: Text(
                l10n?.zombieArmorFlags ?? 'Armor flags (ArmorFlags)',
                style: Theme.of(context).textTheme.titleSmall,
              ),
              action: TextButton.icon(
                key: const ValueKey('zombie-armor-add-custom-flag'),
                onPressed: _addingCustomFlags
                    ? null
                    : () => _addCustomFlags(field),
                icon: const Icon(Icons.add),
                label: Text(
                  l10n?.zombieArmorAddCustomFlag ?? 'Add custom flag',
                ),
              ),
            ),
            for (final code in optionCodes)
              CheckboxListTile(
                key: ValueKey('zombie-armor-flag-$code'),
                contentPadding: EdgeInsets.zero,
                controlAffinity: ListTileControlAffinity.leading,
                dense: true,
                title: Text(
                  flags[code] == null ? code : '${flags[code]} ($code)',
                ),
                value: selected.contains(code),
                onChanged: (checked) {
                  final updated = {...selected};
                  if (checked == true) {
                    updated.add(code);
                  } else {
                    updated.remove(code);
                  }
                  field.didChange(updated);
                },
              ),
          ],
        );
      },
    );
  }

  Widget _listField(
    String key,
    String label,
    String hint,
    AppLocalizations? l10n, {
    bool numeric = false,
  }) {
    final list = widget.option.data[key];
    final initial = list is List ? list.join('\n') : '';
    final hintParts = hint.split('**');
    return Padding(
      padding: const EdgeInsets.only(top: 12),
      child: EditorResponsiveInputField(
        label: label,
        helper: EditorFieldHint.rich(
          TextSpan(
            children: [
              for (final (index, part) in hintParts.indexed)
                TextSpan(
                  text: part,
                  style: index.isOdd
                      ? const TextStyle(fontWeight: FontWeight.bold)
                      : null,
                ),
            ],
          ),
        ),
        builder: (context, decoration) => TextFormField(
          key: ValueKey('zombie-armor-$key'),
          initialValue: initial,
          minLines: 1,
          maxLines: 4,
          decoration: decoration,
          validator: (value) {
            if (!numeric || value == initial) return null;
            return _lines(value ?? '')
                    .any((line) => _parseArmorHealth(line) == null)
                ? l10n?.zombieArmorInvalidThresholds ??
                      'Enter one valid number of 0 or greater per line.'
                : null;
          },
          onSaved: (value) {
            if (value == initial) return;
            final lines = _lines(value ?? '');
            _fields[key] = numeric
                ? lines.map((line) => _parseArmorHealth(line)!).toList()
                : lines;
          },
        ),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final l10n = AppLocalizations.of(context);
    final option = widget.option;
    final armorName = option.displayName(context);
    final initialHealth = option.data['BaseHealth']?.toString() ?? '';
    return AlertDialog(
      title: Text(widget.title),
      scrollable: true,
      // Responsive fields need a concrete width rather than intrinsic sizing.
      constraints: const BoxConstraints.tightFor(width: 508),
      content: SizedBox(
        width: 460,
        child: Form(
          key: _formKey,
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              ListTile(
                contentPadding: EdgeInsets.zero,
                leading: _ArmorIcon(option.icon),
                title: _armorTitle(
                  context,
                  armorName,
                  isCustom: option.isLocal,
                ),
                subtitle: Text(
                  [
                    if (armorName != option.alias) option.alias,
                    option.object.objClass,
                    if (option.data['ArmorType'] case final String type) type,
                    if (option.data['ClassName'] case final String className)
                      className,
                  ].join(' · '),
                ),
              ),
              if (widget.sharedEdit)
                Text(
                  l10n?.zombieArmorSharedEdit ??
                      'Changes affect every use of this armor in the level.',
                ),
              Padding(
                padding: const EdgeInsets.only(top: 12),
                child: EditorResponsiveInputField(
                  label:
                      l10n?.zombieArmorBaseHealth ?? 'Base health (BaseHealth)',
                  builder: (context, decoration) => TextFormField(
                    key: const ValueKey('zombie-armor-health-input'),
                    initialValue: initialHealth,
                    keyboardType: const TextInputType.numberWithOptions(
                      decimal: true,
                    ),
                    decoration: decoration,
                    validator: (value) =>
                        value != initialHealth &&
                            _parseArmorHealth(value ?? '') == null
                        ? l10n?.zombieArmorInvalidHealth ??
                              'Enter a valid number of 0 or greater.'
                        : null,
                    onSaved: (value) {
                      if (value != initialHealth) {
                        _fields['BaseHealth'] = _parseArmorHealth(value!);
                      }
                    },
                  ),
                ),
              ),
              _armorFlags(l10n),
              _listField(
                'ArmorLayers',
                l10n?.zombieArmorLayers ?? 'Armor layers (ArmorLayers)',
                l10n?.zombieArmorLayersHint ?? 'Enter one existing zombie animation layer name per line. Each name must match exactly.',
                l10n,
              ),
              _listField(
                'ArmorLayerHealth',
                l10n?.zombieArmorLayerHealth ??
                    'Damage thresholds (ArmorLayerHealth)',
                l10n?.zombieArmorLayerHealthHint ?? 'Enter one health threshold per line. The armor switches to the next layer when its remaining health falls **below** the threshold. For three layers, enter two thresholds. For one layer, leave this blank.\nChanging base health does not adjust the thresholds. They still use their original values.',
                l10n,
                numeric: true,
              ),
            ],
          ),
        ),
      ),
      actions: [
        TextButton(
          onPressed: () => Navigator.pop(context),
          child: Text(l10n?.cancel ?? 'Cancel'),
        ),
        FilledButton(
          onPressed: () {
            final form = _formKey.currentState!;
            if (!form.validate()) return;
            form.save();
            Navigator.pop(context, _fields);
          },
          child: Text(l10n?.save ?? 'Save'),
        ),
      ],
    );
  }
}

class _CustomArmorFlagDialog extends StatefulWidget {
  const _CustomArmorFlagDialog();

  @override
  State<_CustomArmorFlagDialog> createState() => _CustomArmorFlagDialogState();
}

class _CustomArmorFlagDialogState extends State<_CustomArmorFlagDialog> {
  final TextEditingController _controller = TextEditingController();
  bool _completed = false;

  List<String> get _codes => <String>{
    for (final line in _controller.text.split('\n'))
      if (line.trim().isNotEmpty) line.trim(),
  }.toList();

  void _complete(List<String>? codes) {
    if (_completed) return;
    _completed = true;
    Navigator.of(context).pop(codes);
  }

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final l10n = AppLocalizations.of(context);
    return AlertDialog(
      key: const ValueKey('zombie-armor-custom-flag-dialog'),
      title: Text(l10n?.zombieArmorAddCustomFlag ?? 'Add custom flag'),
      scrollable: true,
      constraints: const BoxConstraints.tightFor(width: 508),
      content: SizedBox(
        width: 460,
        child: EditorResponsiveInputField(
          label: l10n?.manualInput ?? 'Manual input',
          helper: EditorFieldHint(
            l10n?.zombieArmorCustomFlagHint ??
                'Enter one exact flag code per line.',
          ),
          builder: (context, decoration) => TextFormField(
            key: const ValueKey('zombie-armor-custom-flag-input'),
            controller: _controller,
            autofocus: true,
            minLines: 3,
            maxLines: 6,
            autocorrect: false,
            enableSuggestions: false,
            smartDashesType: SmartDashesType.disabled,
            smartQuotesType: SmartQuotesType.disabled,
            keyboardType: TextInputType.multiline,
            decoration: decoration,
            onChanged: (_) => setState(() {}),
          ),
        ),
      ),
      actions: [
        TextButton(
          key: const ValueKey('zombie-armor-custom-flag-cancel'),
          onPressed: () => _complete(null),
          child: Text(l10n?.cancel ?? 'Cancel'),
        ),
        FilledButton(
          key: const ValueKey('zombie-armor-custom-flag-add'),
          onPressed: _codes.isEmpty ? null : () => _complete(_codes),
          child: Text(l10n?.add ?? 'Add'),
        ),
      ],
    );
  }
}
