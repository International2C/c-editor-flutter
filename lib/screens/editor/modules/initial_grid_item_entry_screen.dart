import 'package:collection/collection.dart';
import 'package:flutter/material.dart';
import 'package:c_editor/data/placement_json_preserver.dart';
import 'package:c_editor/data/repository/grid_item_repository.dart';
import 'package:c_editor/data/level_parser.dart';
import 'package:c_editor/data/pvz_models.dart';
import 'package:c_editor/l10n/app_localizations.dart';
import 'package:c_editor/screens/select/grid_item_selection_screen.dart';
import 'package:c_editor/l10n/resource_names.dart';
import 'package:c_editor/widgets/custom_stage_editor_widgets.dart';
import 'package:c_editor/widgets/editor_components.dart';
import 'package:c_editor/widgets/editor_object_alias.dart';

/// Initial grid item entry. Ported from Z-Editor-master InitialGridItemEntryEP.kt
class InitialGridItemEntryScreen extends StatefulWidget {
  const InitialGridItemEntryScreen({
    super.key,
    required this.rtid,
    required this.levelFile,
    required this.onChanged,
    required this.onBack,
    this.onAddModule,
    this.onOpenCustomStageSelection,
  });

  final String rtid;
  final PvzLevelFile levelFile;
  final VoidCallback onChanged;
  final VoidCallback onBack;
  final void Function(String objClass)? onAddModule;
  final Future<void> Function()? onOpenCustomStageSelection;

  @override
  State<InitialGridItemEntryScreen> createState() =>
      _InitialGridItemEntryScreenState();
}

class _InitialGridItemEntryScreenState
    extends State<InitialGridItemEntryScreen> {
  late String _alias;
  late PvzObject _moduleObj;
  late InitialGridItemEntryData _data;
  late PlacementJsonPreserver<InitialGridItemData> _json;
  int _selectedX = 0;
  int _selectedY = 0;
  InitialGridItemData? _itemToDelete;

  @override
  void initState() {
    super.initState();
    _alias = aliasFromRtid(widget.rtid);
    _loadData();
  }

  void _loadData() {
    final alias = _alias;
    _moduleObj = widget.levelFile.objects.firstWhere(
      (o) => o.aliases?.contains(alias) == true,
      orElse: () => PvzObject(
        aliases: [alias],
        objClass: 'InitialGridItemProperties',
        objData: InitialGridItemEntryData().toJson(),
      ),
    );
    if (!widget.levelFile.objects.contains(_moduleObj)) {
      widget.levelFile.objects.add(_moduleObj);
    }
    try {
      _data = InitialGridItemEntryData.fromJson(
        Map<String, dynamic>.from(_moduleObj.objData as Map),
      );
    } catch (_) {
      _data = InitialGridItemEntryData();
    }
    _data = InitialGridItemEntryData(
      placements: List.from(_data.placements),
      fieldName: _data.fieldName,
    );
    _json = PlacementJsonPreserver<InitialGridItemData>(
      moduleJson: Map<String, dynamic>.from(_moduleObj.objData as Map),
      items: _data.placements,
      fieldName: _data.fieldName,
      itemFields: {'GridX', 'GridY', 'TypeName'},
      moduleFields: {},
    );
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

  void _sync() {
    _moduleObj.objData = GridItemRepository.ensurePlacementResources(
      _json.encode(
        moduleJson: _data.toJson(),
        items: _data.placements,
        itemJson: (item) => item.toJson(),
      ),
      _data.placements.map((item) => item.typeName),
      previousPayload: Map<String, dynamic>.from(_moduleObj.objData as Map),
    );
    widget.onChanged();
    setState(() {});
  }

  void _handleSelectItem() {
    Navigator.push(
      context,
      MaterialPageRoute(
        builder: (_) => GridItemSelectionScreen(
          filterMode: GridItemFilterMode.all,
          levelFile: widget.levelFile,
          onAddModule: widget.onAddModule,
          onOpenCustomStageSelection: widget.onOpenCustomStageSelection,
          onGridItemSelected: (typeName) {
            Navigator.pop(context);
            final newList = List<InitialGridItemData>.from(_data.placements);
            newList.add(
              InitialGridItemData(
                gridX: _selectedX,
                gridY: _selectedY,
                typeName: typeName,
              ),
            );
            _data = InitialGridItemEntryData(
              placements: newList,
              fieldName: _data.fieldName,
            );
            _sync();
          },
          onBack: () => Navigator.pop(context),
        ),
      ),
    );
  }

  void _deleteItem(InitialGridItemData target) {
    final newList = List<InitialGridItemData>.from(_data.placements);
    newList.remove(target);
    _data = InitialGridItemEntryData(
      placements: newList,
      fieldName: _data.fieldName,
    );
    _sync();
  }

  void _copyPlacement(InitialGridItemData item) {
    if (!_data.placements.contains(item)) return;
    final copy = InitialGridItemData.fromJson(item.toJson());
    _json.copyExtras(item, copy);
    _data.placements.add(copy);
    _sync();
  }

  void _movePlacement(Object rawItem, int column, int row) {
    if (rawItem is! InitialGridItemData ||
        !_data.placements.contains(rawItem) ||
        column < 0 ||
        column >= _gridCols ||
        row < 0 ||
        row >= _gridRows ||
        (rawItem.gridX == column && rawItem.gridY == row)) {
      return;
    }
    rawItem.gridX = column;
    rawItem.gridY = row;
    _selectedX = column;
    _selectedY = row;
    _sync();
  }

  Widget _draggable(InitialGridItemData item, Widget child) =>
      PlacementDraggable(
        key: ObjectKey(item),
        scope: this,
        item: item,
        feedback: SizedBox.square(
          dimension: 48,
          child: FittedBox(
            child: GridItemIcon(
              levelFile: widget.levelFile,
              typeName:
                  GridItemRepository.displayTypeNameForLevel(
                    item.typeName,
                    widget.levelFile,
                  ) ??
                  '__unknown__',
              size: 48,
              fit: BoxFit.contain,
              borderRadius: 0,
            ),
          ),
        ),
        child: child,
      );

  Widget _dropCell(
    InitialGridItemData? item,
    int column,
    int row,
    Widget child,
  ) => PlacementDropTarget(
    key: ValueKey('placementCell-$column-$row'),
    scope: this,
    column: column,
    row: row,
    onMove: _movePlacement,
    child: item == null ? child : _draggable(item, child),
  );

  bool get _isDeepSeaLawn {
    final parsed = LevelParser.parseLevel(widget.levelFile);
    return LevelParser.isDeepSeaLawn(parsed.levelDef, widget.levelFile);
  }

  int get _gridRows => _isDeepSeaLawn ? 6 : 5;
  int get _gridCols => _isDeepSeaLawn ? 10 : 9;

  void _showHelp() {
    final l10n = AppLocalizations.of(context)!;
    showEditorHelpDialog(
      context,
      title: l10n.moduleTitle_InitialGridItemProperties,
      isEvent: false,
      sections: [
        HelpSectionData(
          title: l10n.overview,
          body: l10n.initialGridItemEntryHelpOverviewBody,
        ),
        HelpSectionData(
          title: l10n.initialPlacementHelpCoordinatesTitle,
          body: l10n.initialGridItemEntryHelpCoordinatesBody,
        ),
        HelpSectionData(
          title: l10n.initialGridItemEntryHelpLilyPadsTitle,
          body: l10n.initialGridItemEntryHelpLilyPadsBody(
            ResourceNames.lookup(context, 'stage_BeachStage'),
          ),
        ),
      ],
    );
  }

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final l10n = AppLocalizations.of(context);
    final itemsAtPosition = _data.placements
        .where(
          (p) =>
              p.gridX == _selectedX &&
              p.gridY == _selectedY &&
              p.gridX >= 0 &&
              p.gridY >= 0 &&
              p.gridX < _gridCols &&
              p.gridY < _gridRows,
        )
        .toList();
    final itemsOutsideLawn = _data.placements
        .where(
          (p) =>
              p.gridX < 0 ||
              p.gridY < 0 ||
              p.gridX >= _gridCols ||
              p.gridY >= _gridRows,
        )
        .toList();

    return Scaffold(
      appBar: AppBar(
        title: Text(
          l10n?.gridItemLayout ?? 'Grid item layout',
          overflow: TextOverflow.ellipsis,
        ),
        leading: IconButton(
          icon: const Icon(Icons.arrow_back),
          tooltip: l10n?.back ?? 'Back',
          onPressed: widget.onBack,
        ),
        actions: [
          IconButton(
            key: const ValueKey('initialGridItemEntryHelp'),
            icon: const Icon(Icons.help_outline),
            onPressed: _showHelp,
          ),
        ],
      ),
      body: Stack(
        children: [
          PlacementDragScrollArea(
            child: SingleChildScrollView(
              padding: const EdgeInsets.all(16),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  ModuleAliasInputField(
                    rtid: widget.rtid,
                    alias: _alias,
                    levelFile: widget.levelFile,
                    onAliasChanged: _handleAliasChanged,
                    onChanged: widget.onChanged,
                  ),
                  const SizedBox(height: 16),
                  EditorPlacementGridCard(
                    header: Row(
                      children: [
                        Expanded(
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Text(
                                l10n?.selectedPosition ?? 'Selected position',
                                style: theme.textTheme.bodySmall?.copyWith(
                                  color: theme.colorScheme.onSurfaceVariant,
                                ),
                              ),
                              Text(
                                'R${_selectedY + 1} : C${_selectedX + 1}',
                                style: theme.textTheme.titleLarge?.copyWith(
                                  fontWeight: FontWeight.bold,
                                  color: theme.colorScheme.primary,
                                ),
                              ),
                            ],
                          ),
                        ),
                      ],
                    ),
                    grid: _buildGrid(),
                  ),
                  const SizedBox(height: 16),
                  Text(
                    l10n?.itemListRowFirst ?? 'Item list (row-first)',
                    style: theme.textTheme.titleSmall?.copyWith(
                      fontWeight: FontWeight.bold,
                      color: theme.colorScheme.onSurfaceVariant,
                    ),
                  ),
                  const SizedBox(height: 8),
                  EditorItemCardGrid(
                    spacing: 8,
                    runSpacing: 8,
                    children: [
                      ...itemsAtPosition.map(
                        (item) => _draggable(
                          item,
                          _GridItemCard(
                            item: item,
                            levelFile: widget.levelFile,
                            displayTypeName:
                                GridItemRepository.displayTypeNameForLevel(
                                  item.typeName,
                                  widget.levelFile,
                                ),
                            gridRows: _gridRows,
                            gridCols: _gridCols,
                            showCoordinates: false,
                            onCopy: () => _copyPlacement(item),
                            onDelete: () =>
                                setState(() => _itemToDelete = item),
                            deleteTooltip: l10n?.delete ?? 'Delete',
                          ),
                        ),
                      ),
                      AddItemCard(onPressed: _handleSelectItem),
                    ],
                  ),
                  if (itemsOutsideLawn.isNotEmpty) ...[
                    const SizedBox(height: 24),
                    Text(
                      l10n?.outsideLawnItems ?? 'Objects outside the lawn',
                      style: theme.textTheme.titleSmall?.copyWith(
                        fontWeight: FontWeight.bold,
                        color: theme.colorScheme.onSurfaceVariant,
                      ),
                    ),
                    const SizedBox(height: 8),
                    Wrap(
                      spacing: 8,
                      runSpacing: 8,
                      children: itemsOutsideLawn
                          .map(
                            (item) => _draggable(
                              item,
                              _GridItemCard(
                                item: item,
                                levelFile: widget.levelFile,
                                displayTypeName:
                                    GridItemRepository.displayTypeNameForLevel(
                                      item.typeName,
                                      widget.levelFile,
                                    ),
                                gridRows: _gridRows,
                                gridCols: _gridCols,
                                showCoordinates: true,
                                onCopy: () => _copyPlacement(item),
                                onDelete: () =>
                                    setState(() => _itemToDelete = item),
                                deleteTooltip: l10n?.delete ?? 'Delete',
                              ),
                            ),
                          )
                          .toList(),
                    ),
                  ],
                ],
              ),
            ),
          ),
          if (_itemToDelete != null) _buildDeleteDialog(),
        ],
      ),
    );
  }

  Widget _buildGrid() {
    final theme = Theme.of(context);
    return scaleTableForDesktop(
      context: context,
      child: Container(
        constraints: const BoxConstraints(
          maxWidth: EditorItemCardLayout.placementGridMaxWidth,
        ),
        child: AspectRatio(
          aspectRatio: _gridCols / _gridRows,
          child: Container(
            decoration: BoxDecoration(
              color: theme.brightness == Brightness.dark
                  ? const Color(0xFF31383B)
                  : const Color(0xFFD7ECF1),
              borderRadius: BorderRadius.circular(6),
              border: Border.all(color: const Color(0xFF6B899A), width: 1),
            ),
            child: Column(
              children: List.generate(_gridRows, (row) {
                return Expanded(
                  child: Row(
                    children: List.generate(_gridCols, (col) {
                      final isSelected = row == _selectedY && col == _selectedX;
                      final cellItems = _data.placements
                          .where((p) => p.gridX == col && p.gridY == row)
                          .toList();
                      final firstItem = cellItems.firstOrNull;
                      final count = cellItems.length;
                      return Expanded(
                        child: _dropCell(
                          firstItem,
                          col,
                          row,
                          GestureDetector(
                            onTap: () => setState(() {
                              _selectedX = col;
                              _selectedY = row;
                            }),
                            child: Container(
                              margin: const EdgeInsets.all(0.5),
                              decoration: BoxDecoration(
                                color: isSelected
                                    ? theme.colorScheme.primary.withValues(
                                        alpha: 0.2,
                                      )
                                    : Colors.transparent,
                                border: Border.all(
                                  color: isSelected
                                      ? theme.colorScheme.primary
                                      : const Color(0xFF6B899A),
                                  width: 0.5,
                                ),
                              ),
                              child: count > 0 && firstItem != null
                                  ? LayoutBuilder(
                                      builder: (context, constraints) {
                                        return Stack(
                                          fit: StackFit.expand,
                                          children: [
                                            Positioned.fill(
                                              child: Padding(
                                                padding: const EdgeInsets.all(
                                                  2,
                                                ),
                                                child: FittedBox(
                                                  fit: BoxFit.contain,
                                                  child: GridItemIcon(
                                                    levelFile: widget.levelFile,
                                                    typeName:
                                                        GridItemRepository.displayTypeNameForLevel(
                                                          firstItem.typeName,
                                                          widget.levelFile,
                                                        ) ??
                                                        '__unknown__',
                                                    size: 32,
                                                    fit: BoxFit.contain,
                                                    borderRadius: 4,
                                                  ),
                                                ),
                                              ),
                                            ),
                                            if (count > 1)
                                              GridCellCountBadge(
                                                label: '+${count - 1}',
                                                cellWidth: constraints.maxWidth,
                                              ),
                                          ],
                                        );
                                      },
                                    )
                                  : null,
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

  Widget _buildDeleteDialog() {
    final l10n = AppLocalizations.of(context);
    final item = _itemToDelete!;
    final displayTypeName =
        GridItemRepository.displayTypeNameForLevel(
          item.typeName,
          widget.levelFile,
        ) ??
        item.typeName;
    final displayName = ResourceNames.lookup(
      context,
      'griditem_$displayTypeName',
    );
    final name = displayName != 'griditem_$displayTypeName'
        ? displayName
        : displayTypeName;
    return AlertDialog(
      title: Text(l10n?.removeItem ?? 'Remove item'),
      content: Text(
        l10n?.removeItemConfirm(
              'R${item.gridY + 1}:C${item.gridX + 1} $name',
            ) ??
            'Remove R${item.gridY + 1}:C${item.gridX + 1} $name?',
      ),
      actions: [
        TextButton(
          onPressed: () => setState(() => _itemToDelete = null),
          child: Text(l10n?.cancel ?? 'Cancel'),
        ),
        TextButton(
          onPressed: () {
            _deleteItem(item);
            setState(() => _itemToDelete = null);
          },
          style: TextButton.styleFrom(
            foregroundColor: Theme.of(context).colorScheme.error,
          ),
          child: Text(l10n?.remove ?? 'Remove'),
        ),
      ],
    );
  }
}

class _GridItemCard extends StatelessWidget {
  const _GridItemCard({
    required this.item,
    required this.levelFile,
    required this.displayTypeName,
    required this.gridRows,
    required this.gridCols,
    required this.showCoordinates,
    required this.onDelete,
    required this.onCopy,
    required this.deleteTooltip,
  });

  final InitialGridItemData item;
  final PvzLevelFile levelFile;
  final String? displayTypeName;
  final int gridRows;
  final int gridCols;
  final bool showCoordinates;
  final VoidCallback onDelete;
  final VoidCallback onCopy;
  final String deleteTooltip;

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final isKnown = displayTypeName != null;
    final displayName = isKnown
        ? ResourceNames.lookup(context, 'griditem_$displayTypeName')
        : '';
    final name = !isKnown
        ? item.typeName
        : displayName != 'griditem_$displayTypeName'
        ? displayName
        : displayTypeName!;

    return Card(
      clipBehavior: Clip.antiAlias,
      child: SizedBox(
        width: EditorItemCardLayout.cardWidth(context),
        child: EditorItemCardBody(
          icon: PresetAwareGridItemIcon(
            typeName: displayTypeName ?? '__unknown__',
            levelFile: levelFile,
            size: 64,
            fit: BoxFit.contain,
          ),
          onCopy: onCopy,
          onDelete: onDelete,
          deleteTooltip: deleteTooltip,
          child: Column(
            mainAxisSize: MainAxisSize.min,
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              Padding(
                padding: const EdgeInsets.fromLTRB(8, 4, 8, 0),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      name,
                      style: theme.textTheme.labelMedium?.copyWith(
                        fontWeight: FontWeight.bold,
                      ),
                    ),
                    if (showCoordinates)
                      Padding(
                        padding: const EdgeInsets.only(top: 4),
                        child: Row(
                          children: [
                            Icon(
                              editorWarningIcon,
                              color: editorWarningBannerForeground(
                                theme.brightness,
                              ),
                              size: 16,
                            ),
                            const SizedBox(width: 4),
                            Text(
                              'R${item.gridY + 1}:C${item.gridX + 1}',
                              style: theme.textTheme.bodySmall?.copyWith(
                                color: editorWarningBannerForeground(
                                  theme.brightness,
                                ),
                              ),
                            ),
                          ],
                        ),
                      ),
                  ],
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}
