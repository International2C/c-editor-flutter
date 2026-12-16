import 'dart:convert';

import 'package:c_editor/data/pvz_models/PvzModel.dart';

const cannonMinigameClass = 'CannonMinigameProperties';
const cannonMinigameAlias = 'CannonMinigame';
const pirateCannonTutorialClass = 'PirateCannonTutorialProperties';
const pirateCannonTutorialAlias = 'PirateCannonTutorial';

Map<String, dynamic> _copy(Map value) =>
    jsonDecode(jsonEncode(value)) as Map<String, dynamic>;

/// Exact defaults from the shipped PIRATE4 level, independent for every editor.
Map<String, dynamic> cannonMinigameDefaultData() => _copy(_cannonDefaults);

Map<String, dynamic> pirateCannonTutorialDefaultData() =>
    _copy(_tutorialDefaults);

/// Map-backed payloads deliberately preserve imported, unrecognized fields.
/// Coordinates, row flags and combo thresholds are never sorted or normalized.
class CannonMinigameData extends PvzModel {
  CannonMinigameData({Map<String, dynamic>? json})
    : _json = _copy(json ?? _cannonDefaults);
  CannonMinigameData.fromJson(Map<String, dynamic> json) : _json = _copy(json);
  final Map<String, dynamic> _json;

  @override
  Map<String, dynamic> toJson() => _copy(_json);
}

class PirateCannonTutorialData extends PvzModel {
  PirateCannonTutorialData({Map<String, dynamic>? json})
    : _json = _copy(json ?? _tutorialDefaults);
  PirateCannonTutorialData.fromJson(Map<String, dynamic> json)
    : _json = _copy(json);
  final Map<String, dynamic> _json;

  @override
  Map<String, dynamic> toJson() => _copy(_json);
}

/// Game strings are kept as actual bracketed LawnStrings references on save.
class CannonExclamationOption {
  const CannonExclamationOption({
    required this.key,
    required this.zh,
    required this.en,
  });
  final String key;
  final String zh;
  final String en;
  String get value => '[$key]';

  /// The supplied game sources contain Chinese and English; other locales show
  /// the game's English caption rather than an invented translation.
  String textForLocale(String locale) => locale.startsWith('zh') ? zh : en;
}

/// Captions from 4.2.8_5_ad.txt and LawnStrings-en-us.json, grouped by kill count.
const cannonExclamationOptions = <CannonExclamationOption>[
  CannonExclamationOption(
    key: "DAVE_CANNONMINIGAME_3_KILLED_1",
    zh: "帅气！",
    en: "Cool!",
  ),
  CannonExclamationOption(
    key: "DAVE_CANNONMINIGAME_3_KILLED_2",
    zh: "不错！",
    en: "Not Bad!",
  ),
  CannonExclamationOption(
    key: "DAVE_CANNONMINIGAME_3_KILLED_3",
    zh: "还行！",
    en: "Alright!",
  ),
  CannonExclamationOption(
    key: "DAVE_CANNONMINIGAME_5_KILLED_1",
    zh: "无人可挡了！",
    en: "Twiddydinkies!",
  ),
  CannonExclamationOption(
    key: "DAVE_CANNONMINIGAME_5_KILLED_2",
    zh: "漂亮！",
    en: "Sweet!",
  ),
  CannonExclamationOption(
    key: "DAVE_CANNONMINIGAME_5_KILLED_3",
    zh: "疯狂！",
    en: "Crazy!",
  ),
  CannonExclamationOption(
    key: "DAVE_CANNONMINIGAME_8_KILLED_1",
    zh: "太棒了！",
    en: "AWESOME!",
  ),
  CannonExclamationOption(
    key: "DAVE_CANNONMINIGAME_8_KILLED_2",
    zh: "疯狂连击！！",
    en: "I'M CRAZY FOR COMBOS!",
  ),
  CannonExclamationOption(
    key: "DAVE_CANNONMINIGAME_8_KILLED_3",
    zh: "哇喔喔喔喔！",
    en: "WOOOOOOOOOOOOO!",
  ),
  CannonExclamationOption(
    key: "DAVE_CANNONMINIGAME_12_KILLED_1",
    zh: "超-超-超准啊！！",
    en: "M-M-M-MONSTER TACO!",
  ),
  CannonExclamationOption(
    key: "DAVE_CANNONMINIGAME_12_KILLED_2",
    zh: "不可思议！！！",
    en: "ARGLEBARGLE!",
  ),
  CannonExclamationOption(
    key: "DAVE_CANNONMINIGAME_12_KILLED_3",
    zh: "爆爽！！",
    en: "TOASTY!",
  ),
];

/// Unknown references and literal custom captions remain visibly unchanged.
String cannonExclamationText(String value, String locale) {
  for (final option in cannonExclamationOptions) {
    if (option.value == value) return option.textForLocale(locale);
  }
  return value;
}

const Map<String, dynamic> _cannonDefaults = {
  "BaseMovementRate": 80,
  "BaseZombieKillScore": 100,
  "BufferDistance": 50,
  "ComboBrackets": [
    {
      "AudioCue": "Play_CrazyDave_Short",
      "Exclamations": [
        "[DAVE_CANNONMINIGAME_3_KILLED_1]",
        "[DAVE_CANNONMINIGAME_3_KILLED_2]",
        "[DAVE_CANNONMINIGAME_3_KILLED_3]",
      ],
      "MessageColor": {"mAlpha": 255, "mBlue": 220, "mGreen": 255, "mRed": 220},
      "ScoreMultiplier": 2,
      "ZombiesKilled": 3,
    },
    {
      "AudioCue": "Play_CrazyDave_Scream",
      "Exclamations": [
        "[DAVE_CANNONMINIGAME_5_KILLED_1]",
        "[DAVE_CANNONMINIGAME_5_KILLED_2]",
        "[DAVE_CANNONMINIGAME_5_KILLED_3]",
      ],
      "MessageColor": {"mAlpha": 255, "mBlue": 255, "mGreen": 220, "mRed": 220},
      "ScoreMultiplier": 3,
      "ZombiesKilled": 5,
    },
    {
      "AudioCue": "Play_CrazyDave_Scream2",
      "Exclamations": [
        "[DAVE_CANNONMINIGAME_8_KILLED_1]",
        "[DAVE_CANNONMINIGAME_8_KILLED_2]",
        "[DAVE_CANNONMINIGAME_8_KILLED_3]",
      ],
      "MessageColor": {"mAlpha": 255, "mBlue": 220, "mGreen": 240, "mRed": 255},
      "ScoreMultiplier": 4,
      "ZombiesKilled": 8,
    },
    {
      "AudioCue": "Play_CrazyDave_Crazy",
      "Exclamations": [
        "[DAVE_CANNONMINIGAME_12_KILLED_1]",
        "[DAVE_CANNONMINIGAME_12_KILLED_2]",
        "[DAVE_CANNONMINIGAME_12_KILLED_3]",
      ],
      "MessageColor": {"mAlpha": 255, "mBlue": 200, "mGreen": 200, "mRed": 255},
      "ScoreMultiplier": 5,
      "ZombiesKilled": 12,
    },
  ],
  "Lanes": [
    {
      "SplinePoints": [
        {"x": 792, "y": 228},
        {"x": 514, "y": 314},
        {"x": 517, "y": 539},
        {"x": 695, "y": 545},
        {"x": 742, "y": 309},
        {"x": 625, "y": 109},
        {"x": 453, "y": 239},
        {"x": 389, "y": 532},
      ],
    },
    {
      "SplinePoints": [
        {"x": 799, "y": 528},
        {"x": 527, "y": 449},
        {"x": 518, "y": 232},
        {"x": 693, "y": 226},
        {"x": 753, "y": 460},
        {"x": 643, "y": 595},
        {"x": 451, "y": 527},
        {"x": 375, "y": 89},
      ],
    },
    {
      "SplinePoints": [
        {"x": 799, "y": 298},
        {"x": 534, "y": 245},
        {"x": 389, "y": 390},
        {"x": 452, "y": 538},
        {"x": 592, "y": 532},
        {"x": 644, "y": 317},
        {"x": 523, "y": 156},
        {"x": 386, "y": 310},
        {"x": 399, "y": 582},
      ],
    },
    {
      "SplinePoints": [
        {"x": 799, "y": 450},
        {"x": 524, "y": 538},
        {"x": 388, "y": 383},
        {"x": 449, "y": 232},
        {"x": 590, "y": 235},
        {"x": 639, "y": 446},
        {"x": 517, "y": 595},
        {"x": 391, "y": 462},
        {"x": 403, "y": 124},
        {"x": 421, "y": 7},
      ],
    },
    {
      "SplinePoints": [
        {"x": 797, "y": 389},
        {"x": 563, "y": 371},
        {"x": 516, "y": 232},
        {"x": 689, "y": 303},
        {"x": 682, "y": 473},
        {"x": 509, "y": 521},
        {"x": 534, "y": 372},
        {"x": 731, "y": 445},
        {"x": 735, "y": 593},
      ],
    },
  ],
  "MaxRewardGold": 1500,
  "MinRewardGold": 10,
  "MinScore": 5000,
  "ResourceGroupNames": [],
  "RowHasCannon": [1, 1, 1, 1, 1],
  "SlowdownMovementRate": 45,
};

const Map<String, dynamic> _tutorialDefaults = {
  "ResourceGroupNames": [],
  "ShowTutorial": true,
};
