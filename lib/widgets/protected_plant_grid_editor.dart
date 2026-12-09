import 'package:flutter/material.dart';
import 'package:c_editor/data/level_parser.dart';
import 'package:c_editor/data/pvz_models.dart';
import 'package:c_editor/data/repository/plant_repository.dart';
import 'package:c_editor/l10n/app_localizations.dart';
import 'package:c_editor/l10n/resource_names.dart';
import 'package:c_editor/screens/common/level_preview_grid_helpers.dart';
import 'package:c_editor/screens/select/plant_selection_screen.dart';
import 'package:c_editor/widgets/asset_image.dart'
    show AssetImageWidget, imageAltCandidates;
import 'package:c_editor/widgets/editor_components.dart'
    show scaleTableForDesktop;
import 'package:c_editor/widgets/lawn_grid.dart';

/// Edits protected plants in place without normalizing imported challenge JSON.
class ProtectedPlantGridEditor extends StatefulWidget {
  const ProtectedPlantGridEditor({
    super.key,
    required this.object,
    required this.onChanged,
    this.levelFile,
    this.onAddModule,
  });

  final PvzObject object;
  final VoidCallback onChanged;
  final PvzLevelFile? levelFile;
  final void Function(String objClass)? onAddModule;

  @override
  State<ProtectedPlantGridEditor> createState() =>
      _ProtectedPlantGridEditorState();
}

class _ProtectedPlantGridEditorState extends State<ProtectedPlantGridEditor> {
  int? _selectedX;
  int? _selectedY;
  bool _editing = false;

  List<dynamic> get _plants {
    final data = widget.object.objData;
    final plants = data is Map ? data['Plants'] : null;
    return plants is List ? plants : const [];
  }

  List<_PlantEntry> get _entries {
    final plants = _plants;
    return [for (var i = 0; i < plants.length; i++) _PlantEntry(i, plants[i])];
  }

  bool _isInBounds(_PlantEntry entry, int rows, int cols) {
    final x = entry.x;
    final y = entry.y;
    return x != null && y != null && x >= 0 && y >= 0 && x < cols && y < rows;
  }

  void _writePlants(List<dynamic> plants) {
    // Read the current map: the surrounding dialog can edit other fields while
    // this widget remains mounted (including the standard challenge count).
    final data = widget.object.objData;
    if (data is! Map) return;
    widget.object.objData = {...data, 'Plants': plants};
    setState(() {});
    widget.onChanged();
  }

  int _currentIndex(_PlantEntry entry, List<dynamic> plants) {
    if (entry.index < plants.length &&
        identical(plants[entry.index], entry.raw)) {
      return entry.index;
    }
    return plants.indexWhere((plant) => identical(plant, entry.raw));
  }

  void _removePlant(_PlantEntry entry) {
    final plants = List<dynamic>.from(_plants);
    final index = _currentIndex(entry, plants);
    if (index < 0) return;
    plants.removeAt(index);
    _writePlants(plants);
  }

  Future<String?> _selectPlant() {
    var completed = false;
    return Navigator.of(context).push<String>(
      MaterialPageRoute<String>(
        builder: (routeContext) => PlantSelectionScreen(
          isMultiSelect: false,
          levelFile: widget.levelFile,
          onAddModule: widget.onAddModule,
          onPlantSelected: (id) {
            if (completed ||
                id.trim().isEmpty ||
                !routeContext.mounted ||
                ModalRoute.of(routeContext)?.isCurrent != true) {
              return;
            }
            completed = true;
            Navigator.of(routeContext).pop(id);
          },
          onBack: () {
            if (completed ||
                !routeContext.mounted ||
                ModalRoute.of(routeContext)?.isCurrent != true) {
              return;
            }
            completed = true;
            Navigator.of(routeContext).pop();
          },
        ),
      ),
    );
  }

  Future<void> _replacePlant(_PlantEntry entry) async {
    final object = widget.object;
    final id = await _selectPlant();
    if (!mounted || !identical(widget.object, object) || id == null) return;
    final plants = List<dynamic>.from(_plants);
    final index = _currentIndex(entry, plants);
    if (index < 0 || entry.data == null || entry.plantType == id) return;
    plants[index] = {...entry.data!, 'PlantType': id};
    _writePlants(plants);
  }

  Future<void> _runEdit(Future<void> Function() edit) async {
    if (!mounted || _editing) return;
    _editing = true;
    try {
      await edit();
    } finally {
      _editing = false;
    }
  }

  Future<void> _tapCell(int x, int y) => _runEdit(() async {
    final object = widget.object;
    setState(() {
      _selectedX = x;
      _selectedY = y;
    });
    final entries = _entries
        .where((entry) => entry.x == x && entry.y == y)
        .toList();
    if (entries.isEmpty) {
      final id = await _selectPlant();
      if (!mounted || !identical(widget.object, object) || id == null) return;
      _writePlants([
        ..._plants,
        {'GridX': x, 'GridY': y, 'PlantType': id},
      ]);
      return;
    }

    var sheetCompleted = false;
    void chooseAction(BuildContext sheetContext, _PlantAction action) {
      if (sheetCompleted || !sheetContext.mounted) return;
      sheetCompleted = true;
      Navigator.of(sheetContext).pop(action);
    }

    final action = await showModalBottomSheet<_PlantAction>(
      context: context,
      isScrollControlled: true,
      builder: (sheetContext) => SafeArea(
        child: ConstrainedBox(
          constraints: BoxConstraints(
            maxHeight: MediaQuery.sizeOf(sheetContext).height * 0.75,
          ),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              Padding(
                padding: const EdgeInsets.all(16),
                child: Text(
                  _positionLabel(x, y),
                  style: Theme.of(sheetContext).textTheme.titleMedium,
                ),
              ),
              Flexible(
                child: SingleChildScrollView(
                  padding: const EdgeInsets.fromLTRB(12, 0, 12, 12),
                  child: Column(
                    mainAxisSize: MainAxisSize.min,
                    children: [
                      for (final entry in entries)
                        _buildEntry(
                          entry,
                          showPosition: false,
                          onReplace: () => chooseAction(
                            sheetContext,
                            _PlantAction(entry, delete: false),
                          ),
                          onDelete: () => chooseAction(
                            sheetContext,
                            _PlantAction(entry, delete: true),
                          ),
                        ),
                    ],
                  ),
                ),
              ),
            ],
          ),
        ),
      ),
    );
    if (!mounted || !identical(widget.object, object) || action == null) return;
    if (action.delete) {
      _removePlant(action.entry);
    } else {
      await _replacePlant(action.entry);
    }
  });

  String _positionLabel(int? x, int? y) {
    final l10n = AppLocalizations.of(context)!;
    return l10n.gridPositionLabel(
      y == null ? '?' : '${y + 1}',
      x == null ? '?' : '${x + 1}',
    );
  }

  String _plantName(String id) {
    final l10n = AppLocalizations.of(context)!;
    return ResourceNames.lookupOrFallback(
      context,
      PlantRepository().getName(id),
      id.isEmpty ? l10n.plantLabel : id,
    );
  }

  Widget _buildEntry(
    _PlantEntry entry, {
    bool showPosition = true,
    required VoidCallback onReplace,
    required VoidCallback onDelete,
  }) {
    final l10n = AppLocalizations.of(context)!;
    return Padding(
      key: ValueKey('protectPlantEntry-${entry.index}'),
      padding: const EdgeInsets.symmetric(vertical: 4),
      child: Row(
        children: [
          _PlantIcon(entry.plantType),
          const SizedBox(width: 8),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(_plantName(entry.plantType)),
                Text(
                  showPosition
                      ? _positionLabel(entry.x, entry.y)
                      : l10n.endangeredPlant,
                  style: Theme.of(context).textTheme.bodySmall,
                ),
              ],
            ),
          ),
          if (entry.data != null)
            IconButton(
              key: ValueKey('protectPlantReplace-${entry.index}'),
              tooltip: l10n.replacePlant,
              icon: const Icon(Icons.edit),
              onPressed: onReplace,
            ),
          IconButton(
            key: ValueKey('protectPlantDelete-${entry.index}'),
            tooltip: l10n.delete,
            icon: const Icon(Icons.delete_outline),
            onPressed: onDelete,
          ),
        ],
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final l10n = AppLocalizations.of(context)!;
    final theme = Theme.of(context);
    final levelFile = widget.levelFile;
    final deepSea =
        levelFile != null && LevelParser.isDeepSeaLawnFromFile(levelFile);
    final rows = deepSea ? 6 : 5;
    final cols = deepSea ? 10 : 9;
    final entries = _entries;
    final outside = entries
        .where((entry) => !_isInBounds(entry, rows, cols))
        .toList();

    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      mainAxisSize: MainAxisSize.min,
      children: [
        Row(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Icon(Icons.info, color: theme.colorScheme.primary, size: 20),
            const SizedBox(width: 8),
            Expanded(
              child: Text(
                l10n.protectedPlantChallengeLevelsFollowGlobal,
                style: theme.textTheme.bodySmall,
              ),
            ),
          ],
        ),
        const SizedBox(height: 12),
        scaleTableForDesktop(
          context: context,
          child: LawnGrid(
            key: const ValueKey('protectPlantGrid'),
            rows: rows,
            cols: cols,
            maxWidth: 480,
            style: resolveGridStyle(context, GridPreviewModuleKind.plants),
            selectedX: _selectedX,
            selectedY: _selectedY,
            onCellTap: _tapCell,
            cellBuilder: (context, x, y) {
              final plants = entries
                  .where((entry) => entry.x == x && entry.y == y)
                  .toList();
              return Semantics(
                key: ValueKey('protectPlantCell-$x-$y'),
                button: true,
                label: [
                  _positionLabel(x, y),
                  ...plants.map((entry) => _plantName(entry.plantType)),
                ].join(', '),
                child: SizedBox.expand(
                  child: plants.isEmpty
                      ? null
                      : Stack(
                          fit: StackFit.expand,
                          children: [
                            Padding(
                              padding: const EdgeInsets.all(2),
                              child: FittedBox(
                                fit: BoxFit.contain,
                                child: _PlantIcon(plants.first.plantType),
                              ),
                            ),
                            if (plants.length > 1)
                              Positioned(
                                right: 1,
                                bottom: 1,
                                child: SizedBox(
                                  width: 16,
                                  height: 16,
                                  child: FittedBox(
                                    child: DecoratedBox(
                                      decoration: BoxDecoration(
                                        color: theme.colorScheme.primary,
                                        borderRadius: BorderRadius.circular(8),
                                      ),
                                      child: Padding(
                                        padding: const EdgeInsets.symmetric(
                                          horizontal: 4,
                                          vertical: 1,
                                        ),
                                        child: Text(
                                          '${plants.length}',
                                          style: TextStyle(
                                            fontSize: 10,
                                            color: theme.colorScheme.onPrimary,
                                          ),
                                        ),
                                      ),
                                    ),
                                  ),
                                ),
                              ),
                          ],
                        ),
                ),
              );
            },
          ),
        ),
        if (outside.isNotEmpty) ...[
          const SizedBox(height: 12),
          for (final entry in outside)
            _buildEntry(
              entry,
              onReplace: () => _runEdit(() => _replacePlant(entry)),
              onDelete: () => _runEdit(() async => _removePlant(entry)),
            ),
        ],
      ],
    );
  }
}

class _PlantEntry {
  const _PlantEntry(this.index, this.raw);

  final int index;
  final dynamic raw;

  Map? get data => raw is Map ? raw as Map : null;
  int? get x => _coordinate(data?['GridX']);
  int? get y => _coordinate(data?['GridY']);
  String get plantType =>
      data?['PlantType'] is String ? data!['PlantType'] as String : '';

  static int? _coordinate(dynamic value) {
    if (value is int) return value;
    if (value is num && value.isFinite && value == value.toInt()) {
      return value.toInt();
    }
    return value is String ? int.tryParse(value) : null;
  }
}

class _PlantAction {
  const _PlantAction(this.entry, {required this.delete});

  final _PlantEntry entry;
  final bool delete;
}

class _PlantIcon extends StatelessWidget {
  const _PlantIcon(this.plantType);

  final String plantType;

  @override
  Widget build(BuildContext context) {
    final info = PlantRepository().getPlantInfoById(plantType);
    final path = info?.icon != null
        ? 'assets/images/plants/${info!.icon}'
        : 'assets/images/others/unknown.webp';
    return AssetImageWidget(
      assetPath: path,
      width: 32,
      height: 32,
      fit: BoxFit.contain,
      altCandidates: imageAltCandidates(path),
    );
  }
}
