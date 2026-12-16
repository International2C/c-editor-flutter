import 'package:c_editor/data/pvz_models/PvzModel.dart';

import 'package:c_editor/data/pvz_models/FishPositionData.dart';

class FishSpawnData extends PvzModel {
  FishSpawnData({this.type = '', FishPositionData? position})
    : position = position ?? FishPositionData();

  String type;
  FishPositionData position;
  final Map<String, dynamic> _extraData = {};

  factory FishSpawnData.fromJson(Map<String, dynamic> json) {
    final pos = json['Position'];
    return FishSpawnData(
        type: json['Type'] as String? ?? '',
        position: pos is Map<String, dynamic>
            ? FishPositionData.fromJson(pos)
            : FishPositionData(),
      )
      .._extraData.addAll(
        Map<String, dynamic>.from(json)
          ..remove('Type')
          ..remove('Position'),
      );
  }

  @override
  Map<String, dynamic> toJson() => {
    ..._extraData,
    'Type': type,
    'Position': position.toJson(),
  };
}
