import 'dart:convert';

import 'package:c_editor/data/pvz_models/PvzModel.dart';

enum IceRoadTileKind {
  trail('assets/images/tunnels/IceRoad.webp'),
  platform('assets/images/griditems/planted_platform.webp');

  const IceRoadTileKind(this.assetPath);
  final String assetPath;
}

class IceRoadTilePosition {
  const IceRoadTilePosition({required this.column, required this.row});

  final int column;
  final int row;
}

/// Uses native zero-based Point coordinates and retains imported fields/order.
class IceRoadTileData extends PvzModel {
  IceRoadTileData()
    : _data = {
        'Tiles': <dynamic>[],
        'Platforms': <dynamic>[],
        'BlizzardTimes': <dynamic>[],
      };

  IceRoadTileData._(this._data);

  static const objClass = 'IceRoadTileModuleProperties';
  static const platformResourceGroup = 'PVZ2SnowMan';
  final Map<String, dynamic> _data;

  factory IceRoadTileData.fromJson(Map<String, dynamic> json) =>
      IceRoadTileData._(jsonDecode(jsonEncode(json)) as Map<String, dynamic>);

  String _key(IceRoadTileKind kind) => switch (kind) {
    IceRoadTileKind.trail => 'Tiles',
    IceRoadTileKind.platform => 'Platforms',
  };

  List<dynamic> _list(String key) =>
      _data[key] is List ? _data[key] as List<dynamic> : const [];

  List<dynamic> _editableList(String key) {
    if (_data[key] is! List) _data[key] = <dynamic>[];
    return _data[key] as List<dynamic>;
  }

  static int? _coordinate(dynamic value) =>
      value is num && value.isFinite && value == value.roundToDouble()
      ? value.toInt()
      : null;

  static IceRoadTilePosition? _position(dynamic json) {
    if (json is! Map) return null;
    final column = _coordinate(json['mX']);
    final row = _coordinate(json['mY']);
    return column == null || row == null
        ? null
        : IceRoadTilePosition(column: column, row: row);
  }

  static bool _matches(dynamic json, int column, int row) {
    final position = _position(json);
    return position?.column == column && position?.row == row;
  }

  List<IceRoadTilePosition> positions(IceRoadTileKind kind) => [
    for (final json in _list(_key(kind))) ?_position(json),
  ];

  bool hasTile(IceRoadTileKind kind, int column, int row) =>
      _list(_key(kind)).any((json) => _matches(json, column, row));

  void toggleTile(IceRoadTileKind kind, int column, int row) {
    final entries = _editableList(_key(kind));
    if (hasTile(kind, column, row)) {
      entries.removeWhere((json) => _matches(json, column, row));
    } else {
      entries.add({'mX': column, 'mY': row});
      if (kind == IceRoadTileKind.platform) ensurePlatformResources();
    }
  }

  /// The module loads ice/wind itself, while the current platform artwork is
  /// in PVZ2SnowMan. Keep imported resource groups and add this dependency once.
  void ensurePlatformResources() {
    if (positions(IceRoadTileKind.platform).isEmpty) return;
    final groups = _editableList('ResourceGroupNames');
    if (!groups.contains(platformResourceGroup)) {
      groups.add(platformResourceGroup);
    }
  }

  List<dynamic> get blizzardTimes => List.unmodifiable(_list('BlizzardTimes'));

  // The game sorts a runtime copy of this list. Keep source order and repeated
  // times intact rather than silently changing imported scheduling data.
  void addBlizzardTime(num seconds) =>
      _editableList('BlizzardTimes').add(seconds);

  void setBlizzardTime(int index, num seconds) =>
      _editableList('BlizzardTimes')[index] = seconds;

  void removeBlizzardTime(int index) =>
      _editableList('BlizzardTimes').removeAt(index);

  void clear() {
    _data['Tiles'] = <dynamic>[];
    _data['Platforms'] = <dynamic>[];
    _data['BlizzardTimes'] = <dynamic>[];
  }

  @override
  Map<String, dynamic> toJson() =>
      jsonDecode(jsonEncode(_data)) as Map<String, dynamic>;
}
