import 'package:c_editor/data/pvz_models/PvzModel.dart';

class FishPositionData extends PvzModel {
  FishPositionData({this.mX = 0, this.mY = 0});

  int mX;
  int mY;
  final Map<String, dynamic> _extraData = {};

  factory FishPositionData.fromJson(Map<String, dynamic> json) {
    return FishPositionData(
        mX: json['mX'] as int? ?? 0,
        mY: json['mY'] as int? ?? 0,
      )
      .._extraData.addAll(
        Map<String, dynamic>.from(json)
          ..remove('mX')
          ..remove('mY'),
      );
  }

  @override
  Map<String, dynamic> toJson() => {..._extraData, 'mX': mX, 'mY': mY};
}
