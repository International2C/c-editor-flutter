import 'package:c_editor/data/level_escalation_runtime.dart';
import 'package:c_editor/data/pvz_models.dart';
import 'package:c_editor/data/repository/reference_repository.dart';
import 'package:c_editor/data/rtid_parser.dart';

/// Non-mutating checks for the wave dependencies of Seeing Stars.
///
/// A loose WaveManagerProperties object is not enough: one of the mounted wave
/// modules must actually reference it. Empty containers exist, but have no
/// valid loop index unless effective Escalation Spawning generates waves.
class SeeingStarsValidation {
  const SeeingStarsValidation._({
    required this.isActive,
    required this.hasWaveContainer,
    required this.totalWaves,
    required this.loopOutOfRange,
  });

  final bool isActive;
  final bool hasWaveContainer;
  final int totalWaves;
  final bool loopOutOfRange;

  bool get missingWaveContainer => isActive && !hasWaveContainer;

  /// [moduleRtids] lets callers use the editor's current parsed module list.
  /// [referenceLookup] defaults to the loaded LevelModules reference catalog.
  factory SeeingStarsValidation.fromLevel(
    PvzLevelFile levelFile, {
    Iterable<String>? moduleRtids,
    PvzObject? Function(String alias)? referenceLookup,
  }) {
    final localObjects = <String, List<PvzObject>>{};
    for (final object in levelFile.objects) {
      for (final alias in object.aliases ?? const <String>[]) {
        final objects = localObjects.putIfAbsent(alias, () => []);
        if (!objects.contains(object)) objects.add(object);
      }
    }
    PvzObject? resolve(dynamic value) {
      if (value is! String) return null;
      final reference = RtidParser.parse(value.trim());
      if (reference == null) return null;
      if (reference.source == 'LevelModules') {
        return (referenceLookup ?? ReferenceRepository.instance.objectForAlias)(
          reference.alias,
        );
      }
      if (reference.source != 'CurrentLevel') return null;
      final objects = localObjects[reference.alias];
      return objects?.length == 1 ? objects!.single : null;
    }

    final definition = levelFile.objects
        .where((object) => object.objClass == 'LevelDefinition')
        .firstOrNull;
    final rawModules = definition?.objData is Map
        ? (definition!.objData as Map)['Modules']
        : null;
    final modules =
        (moduleRtids ??
                (rawModules is List
                    ? rawModules.whereType<String>()
                    : <String>[]))
            .toList();
    final seeingStars = <Map>[];
    Map? waveModule;
    Map? escalationModule;
    int? waveModuleIndex;
    int? escalationModuleIndex;
    for (final (index, rtid) in modules.indexed) {
      final object = resolve(rtid);
      if (object == null) continue;
      final data = object.objData;
      if (object.objClass == 'PVZ1SeeingStarsModuleProperties') {
        // The imported editor model uses CycleIndex=5 when it is absent.
        seeingStars.add(data is Map ? data : const {});
      } else if (object.objClass == 'WaveManagerModuleProperties') {
        waveModuleIndex = index;
        waveModule = data is Map ? data : null;
      } else if (object.objClass == 'LevelEscalationModuleProperties' &&
          data is Map) {
        escalationModuleIndex = index;
        escalationModule = data;
      }
    }
    if (seeingStars.isEmpty) {
      return const SeeingStarsValidation._(
        isActive: false,
        hasWaveContainer: false,
        totalWaves: 0,
        loopOutOfRange: false,
      );
    }

    PvzObject? container(dynamic reference) {
      final object = resolve(reference);
      return object?.objClass == 'WaveManagerProperties' &&
              object!.objData is Map
          ? object
          : null;
    }

    final waveRtid = waveModule?['WaveManagerProps'];
    final escalationRtid = escalationModule?['WaveManagerProps'];
    final waveContainer = container(waveRtid);
    final escalationContainer = container(escalationRtid);
    final competing =
        waveContainer != null &&
        escalationContainer != null &&
        !_sameReference(waveRtid as String, escalationRtid as String);
    final order = waveModuleIndex == null || escalationModuleIndex == null
        ? LevelEscalationModuleOrder.missing
        : escalationModuleIndex > waveModuleIndex
        ? LevelEscalationModuleOrder.afterWaveManager
        : LevelEscalationModuleOrder.beforeWaveManager;
    final effectiveContainer =
        competing && order == LevelEscalationModuleOrder.beforeWaveManager
        ? waveContainer
        : escalationContainer ?? waveContainer;
    if (effectiveContainer == null) {
      return const SeeingStarsValidation._(
        isActive: true,
        hasWaveContainer: false,
        totalWaves: 0,
        loopOutOfRange: false,
      );
    }

    final runtime = LevelEscalationRuntime(
      order: order,
      data: escalationModule == null
          ? null
          : LevelEscalationModuleData(
              flagCount: _integer(escalationModule['FlagCount'], 3),
              wavesPerFlag: _integer(escalationModule['WavesPerFlag'], 4),
            ),
      escalationIndex: escalationModuleIndex,
      waveManagerIndex: waveModuleIndex,
      hasValidEscalationProps: escalationContainer != null,
      hasValidWaveManagerProps: waveContainer != null,
      hasCompetingWaveManagerProps: competing,
    );
    final containerData = effectiveContainer.objData as Map;
    final waves = containerData['Waves'];
    final totalWaves = runtime.effectiveWaveCount(
      WaveManagerData(
        waveCount: _integer(containerData['WaveCount'], 1),
        waves: List.generate(waves is List ? waves.length : 0, (_) => []),
      ),
    );
    return SeeingStarsValidation._(
      isActive: true,
      hasWaveContainer: true,
      totalWaves: totalWaves,
      // CycleIndex is zero-based; the editor displays this as cycle + 1.
      loopOutOfRange: seeingStars.any((data) {
        final cycle = _integer(data['CycleIndex'], 5);
        return cycle < 0 || cycle >= totalWaves;
      }),
    );
  }

  static int _integer(dynamic value, int fallback) =>
      value is num && value.isFinite ? value.toInt() : fallback;

  static bool _sameReference(String left, String right) {
    final a = RtidParser.parse(left);
    final b = RtidParser.parse(right);
    return a?.source == b?.source && a?.alias == b?.alias;
  }
}
