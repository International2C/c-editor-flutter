import 'package:c_editor/data/pvz_models/PvzModel.dart';

/// One weighted zombie entry inside a tent (`ZombieTypesToSpawn` item).
class ZombieTentSpawnEntryData extends PvzModel {
  ZombieTentSpawnEntryData({
    this.zombieTypeName = '',
    this.weight = 10,
    this.level = 0,
  });

  String zombieTypeName;
  num weight;
  int level;
  final Map<String, dynamic> _extraData = {};

  factory ZombieTentSpawnEntryData.fromJson(Map<String, dynamic> json) {
    return ZombieTentSpawnEntryData(
        zombieTypeName: json['ZombieTypeName'] as String? ?? '',
        weight: _parseNum(json['Weight']) ?? 10,
        level: _parseInt(json['Level']) ?? 0,
      )
      .._extraData.addAll(
        Map<String, dynamic>.from(json)
          ..remove('ZombieTypeName')
          ..remove('Weight')
          ..remove('Level'),
      );
  }

  @override
  Map<String, dynamic> toJson() => {
    ..._extraData,
    'ZombieTypeName': zombieTypeName,
    'Weight': weight,
    'Level': level,
  };

  ZombieTentSpawnEntryData copyWith({
    String? zombieTypeName,
    num? weight,
    int? level,
  }) => ZombieTentSpawnEntryData.fromJson({
    ...toJson(),
    'ZombieTypeName': zombieTypeName ?? this.zombieTypeName,
    'Weight': weight ?? this.weight,
    'Level': level ?? this.level,
  });

  static int? _parseInt(dynamic value) {
    if (value == null) return null;
    if (value is int) return value;
    if (value is num) return value.toInt();
    if (value is String) return int.tryParse(value);
    return null;
  }

  static num? _parseNum(dynamic value) {
    if (value == null) return null;
    if (value is num) return value;
    if (value is String) return num.tryParse(value);
    return null;
  }
}
