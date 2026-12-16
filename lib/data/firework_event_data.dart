import 'dart:convert';

import 'package:c_editor/data/pvz_models/PvzModel.dart';

/// The two seasonal events share a 1-based placement format.
enum FireworkEventKind {
  springFirecrackers(
    objClass: 'NewYearFireCrackerWaveActionProps',
    listKey: 'FireCrackers',
    iconType: 'firecracker',
  ),
  summertimeFireworks(
    objClass: 'SummerFireworksWaveActionProps',
    listKey: 'SummerFireworksGroup',
    iconType: 'summerfireworks',
  );

  const FireworkEventKind({
    required this.objClass,
    required this.listKey,
    required this.iconType,
  });

  final String objClass;
  final String listKey;
  final String iconType;
}

/// Keeps the original item maps so future game fields survive every edit.
class FireworkEventData extends PvzModel {
  FireworkEventData({required this.kind}) : data = {kind.listKey: <dynamic>[]};

  FireworkEventData._(this.kind, this.data);

  factory FireworkEventData.fromJson(
    Map<String, dynamic> json, {
    required FireworkEventKind kind,
  }) {
    final data = jsonDecode(jsonEncode(json)) as Map<String, dynamic>;
    if (data[kind.listKey] is! List) data[kind.listKey] = <dynamic>[];
    return FireworkEventData._(kind, data);
  }

  final FireworkEventKind kind;
  final Map<String, dynamic> data;

  List<dynamic> get placements => data[kind.listKey] as List<dynamic>;

  @override
  Map<String, dynamic> toJson() => data;
}

/// [column] and [row] use the game's 1-based coordinates.
Map<String, dynamic> newFireworkPlacement({int column = 1, int row = 1}) => {
  'Column': column,
  'Row': row,
  'Hitpoints': 20000,
  'ExplodeDamageAmount': 2000,
};
