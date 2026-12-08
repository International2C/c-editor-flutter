import 'package:c_editor/data/gladiator_row_utils.dart';
import 'package:c_editor/data/grid_override_module_utils.dart';
import 'package:c_editor/data/ice_road_tile_data.dart';
import 'package:c_editor/data/pvz_models.dart';
import 'package:c_editor/data/rtid_parser.dart';
import 'package:c_editor/screens/common/level_preview_grid_helpers.dart';

/// The shared category collector also serves editable, intentionally empty
/// canvases. Only the read-only overview omits empty placement previews.
List<GridPreviewCategoryOption> filterOverviewGridCategories(
  PvzLevelFile levelFile,
  Iterable<GridPreviewCategoryOption> categories,
) {
  final visibility = _OverviewGridVisibility(levelFile);
  return categories.where((category) {
    try {
      return visibility.hasCategory(category);
    } catch (_) {
      // Invalid imported module data must not break unrelated previews.
      return false;
    }
  }).toList();
}

bool hasOverviewPlantPlacements(
  PvzLevelFile levelFile, {
  required bool frozen,
}) => readOverviewPlacementGrid(
  levelFile,
  GridPreviewModuleKind.plants,
  frozen: frozen,
).isNotEmpty;

/// Shared by visibility checks and the native overview's placement renderer.
/// Unknown resource IDs remain visible through the usual fallback icons.
Map<String, List<String>> readOverviewPlacementGrid(
  PvzLevelFile levelFile,
  GridPreviewModuleKind kind, {
  bool frozen = false,
}) => _OverviewGridVisibility(levelFile).placementGrid(kind, frozen: frozen);

class _OverviewGridVisibility {
  _OverviewGridVisibility(this.levelFile) {
    final dimensions = getGridDimensions(levelFile);
    rows = dimensions.$1;
    cols = dimensions.$2;
  }

  final PvzLevelFile levelFile;
  late final int rows;
  late final int cols;

  bool inside(int x, int y) => x >= 0 && x < cols && y >= 0 && y < rows;

  bool anyCell(bool Function(int x, int y) predicate) {
    for (var y = 0; y < rows; y++) {
      for (var x = 0; x < cols; x++) {
        if (predicate(x, y)) return true;
      }
    }
    return false;
  }

  Iterable<Map> moduleData(String objClass) sync* {
    for (final object in levelFile.objects) {
      if (object.objClass == objClass && object.objData is Map) {
        yield object.objData as Map;
      }
    }
  }

  Map<String, List<String>> placementGrid(
    GridPreviewModuleKind kind, {
    bool frozen = false,
  }) {
    final result = <String, List<String>>{};
    switch (kind) {
      case GridPreviewModuleKind.plants:
        if (frozen) {
          // Keep source order when legacy and modern frozen modules coexist.
          for (final object in levelFile.objects) {
            final data = object.objData;
            if (data is! Map) continue;
            if (object.objClass == 'FrozenPlantPlacement') {
              addPlacements(
                result,
                data['InitialPlantPlacements'] ?? data['InitialPlantList'],
                typeKey: 'PlantType',
              );
            } else if (object.objClass == 'InitialPlantProperties') {
              addPlacements(result, plantList(data));
            }
          }
        } else {
          for (final data in moduleData('InitialPlantEntryProperties')) {
            addPlacements(result, plantList(data));
          }
        }
        break;
      case GridPreviewModuleKind.zombies:
        for (final data in moduleData('InitialZombieProperties')) {
          addPlacements(
            result,
            data['InitialZombiePlacements'] ?? data['Zombies'],
          );
        }
        break;
      case GridPreviewModuleKind.common:
        for (final data in moduleData('InitialGridItemProperties')) {
          addPlacements(
            result,
            data['InitialGridItemPlacements'] ?? data['GridItems'],
          );
        }
        break;
      default:
        break;
    }
    return result;
  }

  dynamic plantList(Map data) =>
      data['Plants'] ??
      data['Placements'] ??
      data['InitialPlantPlacements'] ??
      data['InitialPlantList'];

  void addPlacements(
    Map<String, List<String>> result,
    dynamic list, {
    String typeKey = 'TypeName',
  }) {
    if (list is! List) return;
    for (final entry in list.whereType<Map>()) {
      final x = coordinate(
        entry['GridX'] ?? entry['gridX'] ?? entry['mX'] ?? entry['X'],
      );
      final y = coordinate(
        entry['GridY'] ?? entry['gridY'] ?? entry['mY'] ?? entry['Y'],
      );
      dynamic type =
          entry[typeKey] ??
          entry['TypeName'] ??
          entry['PlantType'] ??
          entry['ZombieType'] ??
          entry['Type'];
      final alternatives = entry['PlantTypes'];
      if (type == null && alternatives is List && alternatives.isNotEmpty) {
        type = alternatives.first;
      }
      if (x == null || y == null || !inside(x, y) || type is! String) continue;
      final id = RtidParser.parse(type)?.alias ?? type;
      if (id.trim().isEmpty) continue;
      (result['$x,$y'] ??= []).add(id);
    }
  }

  // Retain numeric coordinate coercion and legacy keys without moving invalid
  // or missing coordinates to the origin.
  int? coordinate(dynamic value) {
    if (value == null) return null;
    final number = value is num ? value : num.tryParse(value.toString());
    return number != null && number.isFinite ? number.toInt() : null;
  }

  bool hasCategory(GridPreviewCategoryOption category) {
    switch (category.kind) {
      case GridPreviewModuleKind.plants:
        return placementGrid(category.kind).isNotEmpty ||
            placementGrid(category.kind, frozen: true).isNotEmpty;
      case GridPreviewModuleKind.zombies:
      case GridPreviewModuleKind.common:
        return placementGrid(category.kind).isNotEmpty;
      case GridPreviewModuleKind.initialLawnOverview:
        return initialLawnOverviewKinds(
              levelFile,
            ).where(hasInitialLayer).length >=
            2;
      case GridPreviewModuleKind.wizardCauldron:
        return moduleData('InitialGridItemWizardCrucibleProps').any((data) {
          final items = data['InitialGridItemWizardCrucibles'];
          return items is List &&
              items.whereType<Map>().any(
                (item) =>
                    anyCell((x, y) => item['GridX'] == x && item['GridY'] == y),
              );
        });
      case GridPreviewModuleKind.piratePlank:
        return readPiratePlankModuleData(
              levelFile,
            )?.plankRows.any((row) => row >= 0 && row < rows) ??
            false;
      case GridPreviewModuleKind.railcart:
        final data = readRailcartModuleData(levelFile);
        return data != null &&
            (data.rails.any(
                  (rail) =>
                      rail.column >= 0 &&
                      rail.column < cols &&
                      rail.rowStart <= rail.rowEnd &&
                      rail.rowStart < rows &&
                      rail.rowEnd >= 0,
                ) ||
                data.railcarts.any((cart) => inside(cart.column, cart.row)));
      case GridPreviewModuleKind.mechanismPlank:
        final state = buildMechanismPlankPreviewState(
          readMechanismPlankModuleData(levelFile),
        );
        return state != null &&
            anyCell((x, y) => state.hasRailAt(x, y) || state.hasCartAt(x, y));
      case GridPreviewModuleKind.armrack:
        return armrackItemsForModuleWave(
          readArmrackModuleData(levelFile),
          category.wave ?? gridOverrideInitialWave,
        ).any((item) => inside(item.mX, item.mY));
      case GridPreviewModuleKind.energyGrid:
        return energyGridItemsForModuleWave(
          readEnergyGridModuleData(levelFile),
          category.wave ?? gridOverrideInitialWave,
        ).any((item) => inside(item.mX, item.mY));
      case GridPreviewModuleKind.lunarMineVein:
        return readLunarMineVeinModuleData(levelFile)?.placements.any(
              (item) =>
                  item.emergenceWave == (category.wave ?? 1) &&
                  inside(item.gridX, item.gridY),
            ) ??
            false;
      case GridPreviewModuleKind.radiationMeteor:
        return readRadiationMeteorModuleData(levelFile)?.spawnSchedule.any(
              (item) =>
                  item.wave == (category.wave ?? 1) &&
                  inside(item.gridX, item.gridY),
            ) ??
            false;
      case GridPreviewModuleKind.gladiatorRow:
        final data = readGladiatorRowModuleData(levelFile);
        final index = category.index ?? 0;
        return data != null &&
            data.usesTrophyMode &&
            index >= 0 &&
            index < data.encounters.length &&
            data.encounters[index].row >= 0 &&
            data.encounters[index].row < rows;
      case GridPreviewModuleKind.bronzeStatue:
        return readBronzeModuleData(levelFile)?.data.any(
              (batch) => batch.itemList.any((item) => inside(item.mX, item.mY)),
            ) ??
            false;
      case GridPreviewModuleKind.powerTile:
        return readPowerTileModuleData(levelFile)?.linkedTiles.any(
              (tile) => inside(tile.location.mx, tile.location.my),
            ) ??
            false;
      case GridPreviewModuleKind.smokePollution:
        return readSmokePollutionData(levelFile)?.smokeManholeList.any(
              (item) => inside(item.gridColumn, item.gridRow),
            ) ??
            false;
      case GridPreviewModuleKind.manholePipeline:
        final pipes = readManholePipelineData(levelFile)?.pipelineList;
        final index = category.index ?? 0;
        if (pipes == null || index < 0 || index >= pipes.length) return false;
        final pipe = pipes[index];
        return inside(pipe.startX, pipe.startY) || inside(pipe.endX, pipe.endY);
      case GridPreviewModuleKind.renaissance:
        final data = readRenaiModuleData(levelFile);
        final statues = category.index == 1
            ? data?.statueNightInfos
            : data?.statueInfos;
        return statues?.any((item) => inside(item.gridX, item.gridY)) ?? false;
      case GridPreviewModuleKind.speedUpTile:
        return readSpeedUpTileData(
              levelFile,
            )?.roads.any((item) => inside(item.gridX, item.gridY)) ??
            false;
      case GridPreviewModuleKind.tunnelDefend:
        return readTunnelDefendData(
              levelFile,
            )?.roads.any((item) => inside(item.gridX, item.gridY)) ??
            false;
      case GridPreviewModuleKind.gulliverTunnel:
        return readGulliverTunnelData(
              levelFile,
            )?.tunnelPlacements.any((item) => inside(item.gridX, item.gridY)) ??
            false;
      case GridPreviewModuleKind.iceRoadTile:
        final data = readIceRoadTileData(levelFile);
        return IceRoadTileKind.values.any(
          (kind) =>
              data
                  ?.positions(kind)
                  .any((item) => inside(item.column, item.row)) ??
              false,
        );
      case GridPreviewModuleKind.protectPlants:
        return readProtectPlantData(
              levelFile,
            )?.plants.any((item) => inside(item.gridX, item.gridY)) ??
            false;
      case GridPreviewModuleKind.initialProtectedPlants:
        return readInitialProtectedPlants(
          levelFile,
        ).any((item) => inside(item.gridX, item.gridY));
      case GridPreviewModuleKind.seeingStars:
        return readSeeingStarsModuleData(
              levelFile,
            )?.matchPlants.any((item) => inside(item.gridX, item.gridY)) ??
            false;
      case GridPreviewModuleKind.protectItems:
        return readProtectGridItemData(
              levelFile,
            )?.gridItems.any((item) => inside(item.gridX, item.gridY)) ??
            false;
      case GridPreviewModuleKind.explosiveBarrels:
        return readBombPropertiesData(levelFile)?.fuseLengths
                .take(rows)
                .any((length) => (num.tryParse(length)?.toInt() ?? 8) > 0) ??
            false;
      case GridPreviewModuleKind.vases:
        final data = readVaseBreakerData(levelFile);
        if (data == null) return false;
        return (data.minColumnIndex <= data.maxColumnIndex &&
                data.minColumnIndex < cols &&
                data.maxColumnIndex >= 0) ||
            data.gridSquareBlacklist.any((item) => inside(item.x, item.y)) ||
            data.vases.any((vase) {
              final id =
                  vase.plantTypeName ??
                  vase.zombieTypeName ??
                  vase.collectableTypeName;
              return id != null && id.trim().isNotEmpty;
            });
      case GridPreviewModuleKind.fogSystem:
      case GridPreviewModuleKind.tideSystem:
      case GridPreviewModuleKind.roofProperties:
        return hasInitialLayer(category.kind);
      case GridPreviewModuleKind.flowers:
        final distance = readFlowersChallengeData(levelFile)?.targetDistance;
        return distance != null &&
            distance.isFinite &&
            distance >= 0 &&
            distance <= cols;
      // These previews show configured regions, boundaries, generated layouts,
      // or reserved columns rather than an explicit placement list.
      case GridPreviewModuleKind.expeditionTiles:
      case GridPreviewModuleKind.portalFight:
      case GridPreviewModuleKind.bowlingFoulLine:
      case GridPreviewModuleKind.dropShip:
      case GridPreviewModuleKind.zombossMech:
      case GridPreviewModuleKind.zomboss:
        return true;
      case GridPreviewModuleKind.moldColony:
        final layout = readMoldColonyLayoutData(
          levelFile,
        )?.normalized(rows: rows, columns: cols);
        return layout?.values.any((row) => row.any((value) => value != 0)) ??
            false;
      case GridPreviewModuleKind.empty:
        return false;
    }
  }

  bool hasInitialLayer(GridPreviewModuleKind kind) {
    switch (kind) {
      case GridPreviewModuleKind.fogSystem:
        final data = readWarMistModuleData(levelFile);
        final start = (data?.initMistPosX ?? 5) * 64;
        final end = start + (data?.normValX ?? 0);
        return end > start && start < cols * 64 && end > 0;
      case GridPreviewModuleKind.tideSystem:
        return (readTideModuleData(levelFile)?.startingWaveLocation ?? 0) > 0;
      case GridPreviewModuleKind.roofProperties:
        final data = readRoofPropertiesData(levelFile);
        return data != null &&
            data.flowerPotStartColumn <= data.flowerPotEndColumn &&
            data.flowerPotStartColumn < cols &&
            data.flowerPotEndColumn >= 0;
      case GridPreviewModuleKind.lunarMineVein:
        // Dormant veins are painted initially even if they emerge later.
        return readLunarMineVeinModuleData(
              levelFile,
            )?.placements.any((item) => inside(item.gridX, item.gridY)) ??
            false;
      case GridPreviewModuleKind.manholePipeline:
        // The combined initial layer paints all pipelines together.
        return readManholePipelineData(levelFile)?.pipelineList.any(
              (pipe) =>
                  inside(pipe.startX, pipe.startY) ||
                  inside(pipe.endX, pipe.endY),
            ) ??
            false;
      default:
        return hasCategory(GridPreviewCategoryOption(kind: kind, label: ''));
    }
  }
}
