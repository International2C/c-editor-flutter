import 'package:collection/collection.dart';
import 'package:flutter/material.dart';
import 'package:c_editor/data/level_parser.dart';
import 'package:c_editor/data/pvz_models.dart';
import 'package:c_editor/l10n/app_localizations.dart';
import 'package:c_editor/l10n/resource_names.dart';
import 'package:c_editor/widgets/asset_image.dart'
    show AssetImageWidget, imageAltCandidates;
import 'package:c_editor/widgets/editor_components.dart';
import 'package:c_editor/widgets/editor_object_alias.dart';

/// Magic mirror event editor. Ported from Z-Editor-master MagicMirrorEventEP.kt
class MagicMirrorEventScreen extends StatefulWidget {
  const MagicMirrorEventScreen({
    super.key,
    required this.rtid,
    required this.levelFile,
    required this.onChanged,
    required this.onBack,
  });

  final String rtid;
  final PvzLevelFile levelFile;
  final VoidCallback onChanged;
  final VoidCallback onBack;

  @override
  State<MagicMirrorEventScreen> createState() => _MagicMirrorEventScreenState();
}

class _MagicMirrorEventScreenState extends State<MagicMirrorEventScreen> {
  static const _plainClass = 'WaveActionMagicMirrorTeleportationArrayProps';
  static const _styledClass = 'WaveActionMagicMirrorTeleportationArrayProps2';

  late PvzObject _moduleObj;
  late MagicMirrorWaveActionData _data;
  late String _alias;
  int _selectedIndex = 0;
  bool _isEditingMirror2 = false;
  bool _useStyles = false;
  bool _loadFailed = false;
  final List<Object> _groupKeys = [];

  bool get _isDeepSeaLawn {
    final parsed = LevelParser.parseLevel(widget.levelFile);
    return LevelParser.isDeepSeaLawn(parsed.levelDef, widget.levelFile);
  }

  int get _gridCols => _isDeepSeaLawn ? 10 : 9;
  int get _gridRows => _isDeepSeaLawn ? 6 : 5;

  @override
  void initState() {
    super.initState();
    _alias = aliasFromRtid(widget.rtid);
    _loadData();
  }

  bool _isOutOfLawn(int x, int y) =>
      x < 0 || x >= _gridCols || y < 0 || y >= _gridRows;

  void _loadData() {
    final alias = _alias;
    final existing = widget.levelFile.objects.firstWhereOrNull(
      (o) => o.aliases?.contains(alias) == true,
    );
    if (existing != null) {
      _moduleObj = existing;
    } else {
      _moduleObj = PvzObject(
        aliases: [alias],
        objClass: _plainClass,
        objData: MagicMirrorWaveActionData(
          arrays: [MagicMirrorArrayData()],
        ).toJson(),
      );
      widget.levelFile.objects.add(_moduleObj);
    }
    try {
      _data = MagicMirrorWaveActionData.fromJson(
        Map<String, dynamic>.from(_moduleObj.objData as Map),
      );
    } catch (_) {
      // Keep malformed imported data intact instead of replacing the event.
      _data = MagicMirrorWaveActionData();
      _loadFailed = true;
      return;
    }
    _groupKeys.addAll(List.generate(_data.arrays.length, (_) => Object()));
    _useStyles =
        _moduleObj.objClass == _styledClass ||
        _data.arrays.any((array) => array.typeIndex != null);
    final correctClass = _useStyles ? _styledClass : _plainClass;
    final correctedClass = _moduleObj.objClass != correctClass;
    // Migrate styles written by older editor versions into the plain class.
    // Do not rewrite objdata just by opening an imported event.
    _moduleObj.objClass = correctClass;
    if (existing == null || correctedClass) {
      WidgetsBinding.instance.addPostFrameCallback((_) {
        if (mounted) {
          widget.onChanged();
        }
      });
    }
  }

  void _sync() {
    if (_loadFailed) return;
    _moduleObj.objClass = _useStyles ? _styledClass : _plainClass;
    _moduleObj.objData = _data.toJson();
    widget.onChanged();
    setState(() {});
  }

  void _updateArray(int index, MagicMirrorArrayData arr) {
    final arrays = List<MagicMirrorArrayData>.from(_data.arrays);
    if (index < arrays.length) {
      arrays[index] = arr;
      _data = _data.copyWith(arrays: arrays);
      _sync();
    }
  }

  void _addArray() {
    _groupKeys.add(Object());
    _data = _data.copyWith(
      arrays: [
        ..._data.arrays,
        MagicMirrorArrayData(
          mirror1GridX: 2,
          mirror1GridY: 2,
          mirror2GridX: 6,
          mirror2GridY: 2,
          typeIndex: _useStyles ? 1 : null,
          mirrorExistDuration: 300,
        ),
      ],
    );
    _selectedIndex = _data.arrays.length - 1;
    _sync();
  }

  void _removeArray(int index) {
    if (_data.arrays.length <= 1) return;
    final arrays = List<MagicMirrorArrayData>.from(_data.arrays)
      ..removeAt(index);
    _groupKeys.removeAt(index);
    _data = _data.copyWith(arrays: arrays);
    if (index < _selectedIndex) {
      _selectedIndex--;
    } else if (_selectedIndex >= arrays.length) {
      _selectedIndex = arrays.length - 1;
    }
    _sync();
  }

  void _setUseStyles(bool value) {
    _useStyles = value;
    _data = _data.copyWith(
      arrays: _data.arrays
          .map(
            (array) => value
                ? array.copyWith(typeIndex: array.typeIndex ?? 1)
                : array.copyWith(clearTypeIndex: true),
          )
          .toList(),
    );
    _sync();
  }

  void _handleAliasChanged(String newAlias) {
    renameLevelObjectAlias(
      levelFile: widget.levelFile,
      oldAlias: _alias,
      newAlias: newAlias,
      onChanged: widget.onChanged,
    );
    setState(() => _alias = newAlias);
  }

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final l10n = AppLocalizations.of(context);
    final eventTitle = resolveEventTitleByObjClass(
      context,
      _moduleObj.objClass,
      l10n,
    );
    final currentArray = _data.arrays.elementAtOrNull(_selectedIndex);

    return Scaffold(
      appBar: AppBar(
        leading: IconButton(
          icon: const Icon(Icons.arrow_back),
          onPressed: widget.onBack,
        ),
        title: buildEditorObjectAppBarTitle(
          context: context,
          localizedName: eventTitle,
          isEvent: true,
          objClass: _moduleObj.objClass,
        ),
        actions: [
          IconButton(
            icon: const Icon(Icons.help_outline),
            onPressed: () => showEditorHelpDialog(
              context,
              isEvent: true,
              title: l10n?.eventMagicMirror ?? 'Magic mirror event',
              sections: [
                HelpSectionData(
                  title: l10n?.overview ?? 'Overview',
                  body: l10n?.eventHelpMagicMirrorBody ?? '',
                ),
                HelpSectionData(
                  title:
                      l10n?.eventHelpMagicMirrorAppearanceTitle ??
                      'Appearance settings',
                  body: l10n?.eventHelpMagicMirrorType ?? '',
                ),
              ],
            ),
          ),
        ],
      ),
      body: _loadFailed
          ? Padding(
              padding: const EdgeInsets.all(16),
              child: Card(
                color: theme.colorScheme.errorContainer,
                child: Padding(
                  padding: const EdgeInsets.all(16),
                  child: Text(
                    l10n?.magicMirrorInvalidData ??
                        'Cannot read the magic mirror configuration. The original data has been preserved. Check its JSON structure before editing.',
                    style: TextStyle(color: theme.colorScheme.onErrorContainer),
                  ),
                ),
              ),
            )
          : GestureDetector(
              onTap: () => FocusScope.of(context).unfocus(),
              child: SingleChildScrollView(
                padding: const EdgeInsets.all(16),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.stretch,
                  children: [
                    EditorAliasInputField(
                      alias: _alias,
                      levelFile: widget.levelFile,
                      onAliasChanged: _handleAliasChanged,
                      onChanged: widget.onChanged,
                    ),
                    const SizedBox(height: 16),
                    Card(
                      child: SwitchListTile(
                        key: const ValueKey('magicMirrorUseStyles'),
                        title: Text(
                          l10n?.magicMirrorUseStyles ??
                              'Customize mirror appearance',
                        ),
                        subtitle: Text(
                          l10n?.magicMirrorStylesScope ??
                              'When disabled, mirrors use their default appearance without gemstones.',
                        ),
                        value: _useStyles,
                        onChanged: _setUseStyles,
                      ),
                    ),
                    const SizedBox(height: 16),
                    HorizontalTagScroller(
                      key: const ValueKey('magicMirrorGroupScroller'),
                      padding: const EdgeInsets.fromLTRB(0, 0, 0, 14),
                      children: [
                        for (
                          var index = 0;
                          index <= _data.arrays.length;
                          index++
                        ) ...[
                          if (index > 0) const SizedBox(width: 8),
                          if (index == _data.arrays.length)
                            OutlinedButton.icon(
                              onPressed: _addArray,
                              icon: const Icon(Icons.add),
                              label: Text(l10n?.add ?? 'Add'),
                            )
                          else
                            FilterChip(
                              label: Text(
                                l10n?.groupN(index + 1) ?? 'Group ${index + 1}',
                              ),
                              selected: index == _selectedIndex,
                              onSelected: (_) =>
                                  setState(() => _selectedIndex = index),
                              deleteIcon: const Icon(Icons.close),
                              onDeleted: _data.arrays.length > 1
                                  ? () => _removeArray(index)
                                  : null,
                            ),
                        ],
                      ],
                    ),
                    const SizedBox(height: 16),
                    if (currentArray != null) ...[
                      Card(
                        key: ObjectKey(_groupKeys[_selectedIndex]),
                        child: Padding(
                          padding: const EdgeInsets.all(16),
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Text(
                                l10n?.groupConfigN(_selectedIndex + 1) ??
                                    'Group ${_selectedIndex + 1} config',
                                style: theme.textTheme.titleMedium?.copyWith(
                                  fontWeight: FontWeight.bold,
                                ),
                              ),
                              const SizedBox(height: 12),
                              if (_useStyles) ...[
                                Align(
                                  alignment: AlignmentDirectional.centerStart,
                                  child: ConstrainedBox(
                                    key: const ValueKey(
                                      'magicMirrorAppearanceField',
                                    ),
                                    constraints: const BoxConstraints(
                                      maxWidth: 560,
                                    ),
                                    child: EditorResponsiveInputField(
                                      label:
                                          l10n?.typeIndex ??
                                          'Mirror appearance (TypeIndex)',
                                      builder: (context, decoration) =>
                                          ButtonTheme.fromButtonThemeData(
                                            data: ButtonTheme.of(
                                              context,
                                            ).copyWith(alignedDropdown: true),
                                            child: DropdownButtonFormField<int>(
                                              key: ValueKey(
                                                'magicMirrorStyle$_selectedIndex',
                                              ),
                                              isExpanded: true,
                                              isDense: false,
                                              itemHeight: null,
                                              initialValue:
                                                  currentArray.typeIndex ?? 1,
                                              decoration: decoration,
                                              items: [
                                                if (currentArray.typeIndex !=
                                                        null &&
                                                    ![1, 2, 3].contains(
                                                      currentArray.typeIndex,
                                                    ))
                                                  DropdownMenuItem<int>(
                                                    value:
                                                        currentArray.typeIndex,
                                                    child: Text(
                                                      l10n?.styleN(
                                                            currentArray
                                                                .typeIndex!,
                                                          ) ??
                                                          'Style ${currentArray.typeIndex}',
                                                    ),
                                                  ),
                                                ...([1, 2, 3].map(
                                                  (i) => DropdownMenuItem<int>(
                                                    value: i,
                                                    child: Text(
                                                      ResourceNames.lookupOrFallback(
                                                        context,
                                                        'griditem_magic_mirror$i',
                                                        l10n?.styleN(i) ??
                                                            'Style $i',
                                                      ),
                                                    ),
                                                  ),
                                                )),
                                              ],
                                              onChanged: (v) {
                                                if (v == null) return;
                                                _updateArray(
                                                  _selectedIndex,
                                                  currentArray.copyWith(
                                                    typeIndex: v,
                                                  ),
                                                );
                                              },
                                            ),
                                          ),
                                    ),
                                  ),
                                ),
                                const SizedBox(height: 12),
                              ],
                              EditorResponsiveInputField(
                                label:
                                    l10n?.existDurationSec ??
                                    'Exist duration (sec)',
                                builder: (context, decoration) => TextFormField(
                                  key: ValueKey(
                                    'magicMirrorDuration$_selectedIndex',
                                  ),
                                  initialValue: currentArray.mirrorExistDuration
                                      .toString(),
                                  decoration: decoration,
                                  keyboardType:
                                      const TextInputType.numberWithOptions(
                                        decimal: true,
                                        signed: true,
                                      ),
                                  onChanged: (v) {
                                    final n = num.tryParse(v);
                                    if (n != null && n.isFinite) {
                                      _updateArray(
                                        _selectedIndex,
                                        currentArray.copyWith(
                                          mirrorExistDuration: n,
                                        ),
                                      );
                                    }
                                  },
                                ),
                              ),
                              const SizedBox(height: 12),
                              SegmentedButton<bool>(
                                segments: [
                                  ButtonSegment(
                                    value: false,
                                    label: Text(l10n?.mirror1 ?? 'Mirror 1'),
                                    icon: const Icon(Icons.login),
                                  ),
                                  ButtonSegment(
                                    value: true,
                                    label: Text(l10n?.mirror2 ?? 'Mirror 2'),
                                    icon: const Icon(Icons.logout),
                                  ),
                                ],
                                selected: {_isEditingMirror2},
                                onSelectionChanged: (s) =>
                                    setState(() => _isEditingMirror2 = s.first),
                              ),
                              const SizedBox(height: 12),
                              Wrap(
                                spacing: 12,
                                runSpacing: 4,
                                children: [
                                  for (final (label, x, y) in [
                                    (
                                      'M1',
                                      currentArray.mirror1GridX,
                                      currentArray.mirror1GridY,
                                    ),
                                    (
                                      'M2',
                                      currentArray.mirror2GridX,
                                      currentArray.mirror2GridY,
                                    ),
                                  ])
                                    Row(
                                      mainAxisSize: MainAxisSize.min,
                                      children: [
                                        if (_isOutOfLawn(x, y))
                                          Padding(
                                            padding: const EdgeInsets.only(
                                              right: 4,
                                            ),
                                            child: Icon(
                                              editorWarningIcon,
                                              color:
                                                  editorWarningBannerForeground(
                                                    theme.brightness,
                                                  ),
                                              size: 20,
                                            ),
                                          ),
                                        Text(
                                          '$label: R${y + 1}:C${x + 1}',
                                          style: theme.textTheme.bodySmall,
                                        ),
                                      ],
                                    ),
                                ],
                              ),
                            ],
                          ),
                        ),
                      ),
                      const SizedBox(height: 16),
                      _buildGrid(theme, currentArray),
                    ] else
                      Center(
                        child: Padding(
                          padding: const EdgeInsets.all(32),
                          child: Text(
                            l10n?.addMirrorGroup ?? 'Add a mirror group above',
                          ),
                        ),
                      ),
                    const SizedBox(height: 32),
                  ],
                ),
              ),
            ),
    );
  }

  Widget _buildGrid(ThemeData theme, MagicMirrorArrayData currentArray) {
    return scaleTableForDesktop(
      context: context,
      child: Container(
        constraints: const BoxConstraints(maxWidth: 480),
        child: AspectRatio(
          aspectRatio: _gridCols / _gridRows,
          child: Container(
            decoration: BoxDecoration(
              color: theme.brightness == Brightness.dark
                  ? const Color(0xFF2A2A2A)
                  : const Color(0xFFE0E0E0),
              borderRadius: BorderRadius.circular(8),
              border: Border.all(color: theme.dividerColor),
            ),
            child: Column(
              children: List.generate(_gridRows, (row) {
                return Expanded(
                  child: Row(
                    children: List.generate(_gridCols, (col) {
                      final isTarget = _isEditingMirror2
                          ? col == currentArray.mirror2GridX &&
                                row == currentArray.mirror2GridY
                          : col == currentArray.mirror1GridX &&
                                row == currentArray.mirror1GridY;
                      final mirrorsInCell =
                          _data.arrays.indexed
                              .where((e) {
                                final arr = e.$2;
                                return (arr.mirror1GridX == col &&
                                        arr.mirror1GridY == row) ||
                                    (arr.mirror2GridX == col &&
                                        arr.mirror2GridY == row);
                              })
                              .map(
                                (e) => (
                                  e.$1,
                                  _useStyles ? e.$2.typeIndex ?? 1 : null,
                                ),
                              )
                              .toList()
                            ..sort(
                              (a, b) => a.$1 == _selectedIndex
                                  ? 1
                                  : b.$1 == _selectedIndex
                                  ? -1
                                  : a.$1.compareTo(b.$1),
                            );
                      return Expanded(
                        child: GestureDetector(
                          key: ValueKey('magicMirrorCell$row:$col'),
                          onTap: () {
                            if (_isEditingMirror2) {
                              _updateArray(
                                _selectedIndex,
                                currentArray.copyWith(
                                  mirror2GridX: col,
                                  mirror2GridY: row,
                                ),
                              );
                            } else {
                              _updateArray(
                                _selectedIndex,
                                currentArray.copyWith(
                                  mirror1GridX: col,
                                  mirror1GridY: row,
                                ),
                              );
                            }
                          },
                          child: Container(
                            margin: const EdgeInsets.all(0.5),
                            decoration: BoxDecoration(
                              color: isTarget
                                  ? theme.colorScheme.primaryContainer
                                  : null,
                              border: Border.all(
                                color: isTarget
                                    ? theme.colorScheme.primary
                                    : theme.dividerColor,
                                width: isTarget ? 1 : 0.5,
                              ),
                            ),
                            clipBehavior: Clip.hardEdge,
                            child: mirrorsInCell.isEmpty
                                ? null
                                : Stack(
                                    fit: StackFit.expand,
                                    children: [
                                      for (final e in mirrorsInCell)
                                        Positioned.fill(
                                          child: Opacity(
                                            opacity: e.$1 == _selectedIndex
                                                ? 1.0
                                                : 0.5,
                                            child: AssetImageWidget(
                                              assetPath: e.$2 == null
                                                  ? 'assets/images/griditems/magic_mirror.webp'
                                                  : 'assets/images/griditems/magic_mirror${e.$2}.webp',
                                              fit: BoxFit.contain,
                                              altCandidates: imageAltCandidates(
                                                e.$2 == null
                                                    ? 'assets/images/griditems/magic_mirror.webp'
                                                    : 'assets/images/griditems/magic_mirror${e.$2}.webp',
                                              ),
                                            ),
                                          ),
                                        ),
                                    ],
                                  ),
                          ),
                        ),
                      );
                    }),
                  ),
                );
              }),
            ),
          ),
        ),
      ),
    );
  }
}
