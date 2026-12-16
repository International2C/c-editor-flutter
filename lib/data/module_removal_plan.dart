import 'package:c_editor/data/pvz_models.dart';
import 'package:c_editor/data/registry/event_registry.dart';
import 'package:c_editor/data/repository/challenge_repository.dart';

/// A conservative deletion preview for objects owned by one local module.
///
/// Only explicit ownership links are followed. Other references (for example,
/// an event's custom zombie type) are not ownership and are never swept up.
/// Every retained object's references protect both the target and its children.
class ModuleRemovalPlan {
  const ModuleRemovalPlan._({
    required this.moduleObject,
    required this.relatedObjects,
    required this.objectsToRemove,
  });

  final PvzObject? moduleObject;
  final List<PvzObject> relatedObjects;
  final List<PvzObject> objectsToRemove;

  factory ModuleRemovalPlan.forModule({
    required PvzLevelFile levelFile,
    required LevelDefinitionData levelDef,
    required String rtid,
    bool includeRelated = true,
  }) {
    // Duplicate aliases are ambiguous; retain such objects rather than guessing.
    final aliases = <String, List<PvzObject>>{};
    for (final object in levelFile.objects) {
      for (final alias in object.aliases ?? const <String>[]) {
        final matches = aliases.putIfAbsent(alias, () => []);
        if (!matches.contains(object)) matches.add(object);
      }
    }
    PvzObject? resolve(String alias) {
      final matches = aliases[alias];
      return matches?.length == 1 ? matches!.single : null;
    }

    final moduleAlias = _localAlias(rtid);
    final root = moduleAlias == null ? null : resolve(moduleAlias);
    if (root == null ||
        root.objClass == 'LevelDefinition' ||
        !levelDef.modules.contains(rtid)) {
      return const ModuleRemovalPlan._(
        moduleObject: null,
        relatedObjects: [],
        objectsToRemove: [],
      );
    }
    final candidates = Set<PvzObject>.identity()..add(root);
    if (includeRelated) {
      final pending = [root];
      for (var index = 0; index < pending.length; index++) {
        final owner = pending[index];
        for (final reference in _ownedReferences(owner)) {
          final child = resolve(reference);
          if (child != null &&
              _isOwnedChild(owner, child) &&
              candidates.add(child)) {
            pending.add(child);
          }
        }
      }
    }

    // The parsed definition can be newer than its raw JSON object. Preview the
    // remaining module list without mutating either representation.
    final remainingModules = [...levelDef.modules]..remove(rtid);
    final definition = {...levelDef.toJson(), 'Modules': remainingModules};
    final firstDefinition = levelFile.objects
        .where((object) => object.objClass == 'LevelDefinition')
        .firstOrNull;
    final removable = Set<PvzObject>.identity()..addAll(candidates);
    var changed = true;
    while (changed) {
      changed = false;
      final protectedAliases = <String>{..._localReferences(definition)};
      for (final object in levelFile.objects) {
        if (removable.contains(object) || identical(object, firstDefinition)) {
          continue;
        }
        protectedAliases.addAll(_localReferences(object.objData));
      }
      for (final object in [...removable]) {
        if (object.aliases?.any(protectedAliases.contains) == true) {
          removable.remove(object);
          changed = true;
        }
      }
    }
    final objects = levelFile.objects.where(removable.contains).toList();
    return ModuleRemovalPlan._(
      moduleObject: removable.contains(root) ? root : null,
      relatedObjects: List.unmodifiable(
        objects.where((object) => !identical(object, root)),
      ),
      objectsToRemove: List.unmodifiable(objects),
    );
  }

  static final _localRtid = RegExp(r'^RTID\(([^@()]*)@CurrentLevel\)$');

  static String? _localAlias(String value) =>
      _localRtid.firstMatch(value.trim())?.group(1);

  static Iterable<String> _localReferences(dynamic value) sync* {
    if (value is String) {
      final alias = _localAlias(value);
      if (alias != null) yield alias;
    } else if (value is Map) {
      for (final item in value.values) {
        yield* _localReferences(item);
      }
    } else if (value is Iterable) {
      for (final item in value) {
        yield* _localReferences(item);
      }
    }
  }

  static Iterable<String> _ownedReferences(PvzObject owner) {
    final data = owner.objData;
    if (data is! Map) return const [];
    final field = switch (owner.objClass) {
      'WaveManagerModuleProperties' ||
      'LevelEscalationModuleProperties' => 'WaveManagerProps',
      'WaveManagerProperties' => 'Waves',
      'StarChallengeModuleProperties' => 'Challenges',
      'GladiatorRowModuleProperties' => 'BaseConfig',
      'MoldColonyChallengeProps' => 'Locations',
      _ => null,
    };
    return field == null ? const [] : _localReferences(data[field]);
  }

  static bool _isOwnedChild(PvzObject owner, PvzObject child) =>
      switch (owner.objClass) {
        'WaveManagerModuleProperties' || 'LevelEscalationModuleProperties' =>
          child.objClass == 'WaveManagerProperties',
        'StarChallengeModuleProperties' =>
          ChallengeRepository.getInfo(child.objClass) != null,
        'GladiatorRowModuleProperties' =>
          child.objClass == 'GladiatorRowModuleProperties',
        'MoldColonyChallengeProps' => child.objClass == 'BoardGridMapProps',
        'WaveManagerProperties' =>
          EventRegistry.getByObjClass(child.objClass) != null,
        _ => false,
      };
}
