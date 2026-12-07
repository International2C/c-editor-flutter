import 'package:c_editor/data/ice_road_tile_data.dart';
import 'package:c_editor/widgets/asset_image.dart';
import 'package:flutter/material.dart';

/// In-grid artwork shared by the module editor and the level overview.
class IceRoadTilePreview extends StatelessWidget {
  const IceRoadTilePreview({super.key, required this.kind});

  final IceRoadTileKind kind;

  // The 128×152 source has transparent margins and ragged side/bottom fringe.
  // Keep its top contour, but crop into the continuous strip on the other
  // edges so adjacent cells join and the ice reaches the bottom of each cell.
  static const _trailCrop = Rect.fromLTWH(20, 33, 92, 80);

  @override
  Widget build(BuildContext context) {
    final image = AssetImageWidget(
      assetPath: kind.assetPath,
      altCandidates: imageAltCandidates(kind.assetPath),
      fit: kind == IceRoadTileKind.platform ? BoxFit.contain : BoxFit.fill,
    );
    return SizedBox.expand(
      child: kind == IceRoadTileKind.platform
          ? image
          : FittedBox(
              fit: BoxFit.fitWidth,
              alignment: Alignment.bottomCenter,
              clipBehavior: Clip.hardEdge,
              child: SizedBox(
                width: _trailCrop.width,
                height: _trailCrop.height,
                child: ClipRect(
                  child: Stack(
                    children: [
                      Positioned(
                        left: -_trailCrop.left,
                        top: -_trailCrop.top,
                        width: 128,
                        height: 152,
                        child: image,
                      ),
                    ],
                  ),
                ),
              ),
            ),
    );
  }
}
