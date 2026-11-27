import 'package:c_editor/data/pvz_models/PvzModel.dart';

class MagicMirrorArrayData extends PvzModel {
  MagicMirrorArrayData({
    this.mirror1GridX = 2,
    this.mirror1GridY = 2,
    this.mirror2GridX = 6,
    this.mirror2GridY = 2,
    this.typeIndex,
    this.mirrorExistDuration = 300,
    Map<String, dynamic> extraFields = const {},
  }) : _extraFields = Map<String, dynamic>.from(extraFields);

  int mirror1GridX;
  int mirror1GridY;
  int mirror2GridX;
  int mirror2GridY;

  /// null omits TypeIndex. The original event has no styles; Props2 defaults to 1.
  int? typeIndex;
  num mirrorExistDuration;

  // Keep game fields that are not exposed by this editor, such as BlingInterval.
  final Map<String, dynamic> _extraFields;

  static const _knownKeys = {
    'Mirror1GridX',
    'Mirror1GridY',
    'Mirror2GridX',
    'Mirror2GridY',
    'TypeIndex',
    'MirrorExistDuration',
  };

  factory MagicMirrorArrayData.fromJson(Map<String, dynamic> json) {
    return MagicMirrorArrayData(
      mirror1GridX: _readInt(json, 'Mirror1GridX') ?? 2,
      mirror1GridY: _readInt(json, 'Mirror1GridY') ?? 2,
      mirror2GridX: _readInt(json, 'Mirror2GridX') ?? 6,
      mirror2GridY: _readInt(json, 'Mirror2GridY') ?? 2,
      typeIndex: _readInt(json, 'TypeIndex'),
      mirrorExistDuration: _readDuration(json['MirrorExistDuration']),
      extraFields: Map<String, dynamic>.from(json)
        ..removeWhere((key, _) => _knownKeys.contains(key)),
    );
  }

  static int? _readInt(Map<String, dynamic> json, String key) {
    final value = json[key];
    if (value == null) return null;
    if (value is int) return value;
    if (value is num && value.isFinite && value == value.truncateToDouble()) {
      return value.toInt();
    }
    throw FormatException('$key must be an integer', value);
  }

  static num _readDuration(Object? value) {
    if (value == null) return 5;
    if (value is num && value.isFinite) return value;
    throw FormatException('MirrorExistDuration must be a finite number', value);
  }

  MagicMirrorArrayData copyWith({
    int? mirror1GridX,
    int? mirror1GridY,
    int? mirror2GridX,
    int? mirror2GridY,
    int? typeIndex,
    bool clearTypeIndex = false,
    num? mirrorExistDuration,
  }) => MagicMirrorArrayData(
    mirror1GridX: mirror1GridX ?? this.mirror1GridX,
    mirror1GridY: mirror1GridY ?? this.mirror1GridY,
    mirror2GridX: mirror2GridX ?? this.mirror2GridX,
    mirror2GridY: mirror2GridY ?? this.mirror2GridY,
    typeIndex: clearTypeIndex ? null : typeIndex ?? this.typeIndex,
    mirrorExistDuration: mirrorExistDuration ?? this.mirrorExistDuration,
    extraFields: _extraFields,
  );

  @override
  Map<String, dynamic> toJson() {
    final map = <String, dynamic>{
      ..._extraFields,
      'Mirror1GridX': mirror1GridX,
      'Mirror1GridY': mirror1GridY,
      'Mirror2GridX': mirror2GridX,
      'Mirror2GridY': mirror2GridY,
      'MirrorExistDuration': mirrorExistDuration,
    };
    if (typeIndex != null) {
      map['TypeIndex'] = typeIndex;
    }
    return map;
  }
}
