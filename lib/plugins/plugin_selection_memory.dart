import 'package:c_editor/screens/select/plant_selection_screen.dart';
import 'package:c_editor/screens/select/zombie_selection_screen.dart';

void clearPluginSelectionMemory(String pluginId, int generation) {
  final prefix = 'plugin:$pluginId::$generation::';
  forgetPlantSelectionViewStates(prefix);
  forgetZombieSelectionViewStates(prefix);
}
