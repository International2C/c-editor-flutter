import 'package:c_editor/data/pvz_models/PvzModel.dart';

import 'package:c_editor/data/pvz_models/MagicMirrorArrayData.dart';

class MagicMirrorWaveActionData extends PvzModel {
  MagicMirrorWaveActionData({
    this.arrays = const [],
    Map<String, dynamic> extraFields = const {},
  }) : _extraFields = Map<String, dynamic>.from(extraFields);

  List<MagicMirrorArrayData> arrays;
  final Map<String, dynamic> _extraFields;

  factory MagicMirrorWaveActionData.fromJson(Map<String, dynamic> json) {
    final arrays = json['MagicMirrorTeleportationArrays'];
    if (arrays != null && arrays is! List) {
      throw FormatException('MagicMirrorTeleportationArrays must be a list');
    }
    return MagicMirrorWaveActionData(
      arrays:
          (arrays as List?)?.map((entry) {
            if (entry is! Map) {
              throw FormatException(
                'Each magic mirror array must be an object',
              );
            }
            return MagicMirrorArrayData.fromJson(
              Map<String, dynamic>.from(entry),
            );
          }).toList() ??
          [],
      extraFields: Map<String, dynamic>.from(json)
        ..remove('MagicMirrorTeleportationArrays'),
    );
  }

  MagicMirrorWaveActionData copyWith({List<MagicMirrorArrayData>? arrays}) =>
      MagicMirrorWaveActionData(
        arrays: arrays ?? this.arrays,
        extraFields: _extraFields,
      );

  @override
  Map<String, dynamic> toJson() => {
    ..._extraFields,
    'MagicMirrorTeleportationArrays': arrays.map((e) => e.toJson()).toList(),
  };
}
