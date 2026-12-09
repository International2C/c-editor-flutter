import 'package:c_editor/data/cannon_minigame_data.dart';
import 'package:c_editor/data/pvz_models.dart';
import 'package:c_editor/data/registry/module_registry.dart';
import 'package:c_editor/l10n/app_localizations.dart';
import 'package:c_editor/widgets/cannon_minigame_warnings.dart';
import 'package:c_editor/widgets/editor_components.dart';
import 'package:c_editor/widgets/editor_object_alias.dart';
import 'package:flutter/material.dart';

class PirateCannonTutorialScreen extends StatefulWidget {
  const PirateCannonTutorialScreen({
    super.key,
    required this.rtid,
    required this.levelFile,
    required this.onChanged,
    required this.onBack,
  });
  final String rtid;
  final PvzLevelFile levelFile;
  final VoidCallback onChanged;
  final VoidCallback onBack;
  @override
  State<PirateCannonTutorialScreen> createState() =>
      _PirateCannonTutorialScreenState();
}

class _PirateCannonTutorialScreenState
    extends State<PirateCannonTutorialScreen> {
  late final PvzObject _object;
  late String _alias;
  @override
  void initState() {
    super.initState();
    _alias = aliasFromRtid(widget.rtid);
    _object =
        widget.levelFile.objects
            .where((object) => object.aliases?.contains(_alias) == true)
            .firstOrNull ??
        PvzObject(
          aliases: [_alias],
          objClass: 'PirateCannonTutorialProperties',
          objData: pirateCannonTutorialDefaultData(),
        );
    if (!widget.levelFile.objects.contains(_object)) {
      widget.levelFile.objects.add(_object);
    }
  }

  @override
  Widget build(BuildContext context) {
    final l10n = AppLocalizations.of(context)!;
    final data = _object.objData is Map
        ? (_object.objData as Map).cast<String, dynamic>()
        : <String, dynamic>{};
    return Scaffold(
      appBar: AppBar(
        title: buildEditorObjectAppBarTitle(
          context: context,
          localizedName: l10n.moduleTitle_PirateCannonTutorialProperties,
          isEvent: false,
          objClass: 'PirateCannonTutorialProperties',
        ),
        leading: IconButton(
          onPressed: widget.onBack,
          icon: const Icon(Icons.arrow_back),
          tooltip: l10n.back,
        ),
        actions: [
          IconButton(
            key: const ValueKey('cannonTutorialHelp'),
            icon: const Icon(Icons.help_outline),
            tooltip: l10n.tooltipAboutModule,
            onPressed: () => showEditorHelpDialog(
              context,
              isEvent: false,
              title: l10n.moduleTitle_PirateCannonTutorialProperties,
              icon: ModuleRegistry.getMetadata(pirateCannonTutorialClass).icon,
              sections: [
                HelpSectionData(
                  title: l10n.overview,
                  body: l10n.cannonTutorialHelpOverview,
                ),
                HelpSectionData(
                  title: l10n.cannonTutorialHelpFlowTitle,
                  body: l10n.cannonTutorialHelpFlow,
                ),
                HelpSectionData(
                  title: l10n.cannonTutorialHelpTipsTitle,
                  body: l10n.cannonTutorialHelpTips,
                ),
              ],
            ),
          ),
        ],
      ),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            ModuleAliasInputField(
              rtid: widget.rtid,
              alias: _alias,
              levelFile: widget.levelFile,
              onAliasChanged: (alias) {
                renameLevelObjectAlias(
                  levelFile: widget.levelFile,
                  oldAlias: _alias,
                  newAlias: alias,
                  onChanged: widget.onChanged,
                );
                setState(() => _alias = alias);
              },
              onChanged: widget.onChanged,
            ),
            const SizedBox(height: 16),
            CannonMinigameWarnings(levelFile: widget.levelFile),
            Card(
              child: ResponsiveSwitchTile(
                tile: SwitchListTile(
                  key: const ValueKey('cannonShowTutorial'),
                  title: Text('${l10n.cannonShowTutorial} (ShowTutorial)'),
                  value: data['ShowTutorial'] == true,
                  onChanged: (value) {
                    data['ShowTutorial'] = value;
                    _object.objData = data;
                    widget.onChanged();
                    setState(() {});
                  },
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }
}
