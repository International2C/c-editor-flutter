import 'dart:async';
import 'dart:convert';

import 'package:flutter/gestures.dart';
import 'package:flutter/material.dart';

import '../data/launch_external_url.dart';

/// A wrapping paragraph with literal, clickable labels supplied as JSON.
///
/// [linksJson] is an array of `{"label":"Project","url":"https://…"}`.
/// Every occurrence is linked. Invalid entries are ordinary text. Only absolute
/// HTTP(S) URLs are accepted; plugin-specific URLs belong in plugin resources.
Widget pluginLinkedText(
  String text,
  String linksJson,
  double fontSize,
  Color color,
  Color linkColor,
) => _PluginLinkedText(
  text: text,
  linksJson: linksJson,
  fontSize: fontSize,
  color: color,
  linkColor: linkColor,
);

class _LinkRun {
  _LinkRun(this.text, [this.url]);
  final String text;
  final String? url;
  TapGestureRecognizer? recognizer;
}

class _PluginLinkedText extends StatefulWidget {
  const _PluginLinkedText({
    required this.text,
    required this.linksJson,
    required this.fontSize,
    required this.color,
    required this.linkColor,
  });
  final String text, linksJson;
  final double fontSize;
  final Color color, linkColor;

  @override
  State<_PluginLinkedText> createState() => _PluginLinkedTextState();
}

class _PluginLinkedTextState extends State<_PluginLinkedText> {
  final List<_LinkRun> _runs = [];

  @override
  void initState() {
    super.initState();
    _updateRuns();
  }

  @override
  void didUpdateWidget(_PluginLinkedText oldWidget) {
    super.didUpdateWidget(oldWidget);
    if (widget.text != oldWidget.text ||
        widget.linksJson != oldWidget.linksJson) {
      _updateRuns();
    }
  }

  void _disposeRecognizers() {
    for (final run in _runs) {
      run.recognizer?.dispose();
    }
    _runs.clear();
  }

  Future<void> _open(String url) async {
    try {
      await launchExternalUrl(url);
    } catch (error) {
      debugPrint('Unable to open plugin link: $error');
    }
  }

  void _updateRuns() {
    _disposeRecognizers();
    final links = <String, String>{};
    try {
      final decoded = jsonDecode(widget.linksJson);
      if (decoded is List) {
        for (final value in decoded) {
          if (value is! Map) continue;
          final label = value['label'], url = value['url'];
          if (label is! String || label.isEmpty || url is! String) continue;
          final uri = Uri.tryParse(url);
          if (uri == null ||
              (uri.scheme != 'https' && uri.scheme != 'http') ||
              uri.host.isEmpty) {
            continue;
          }
          links.putIfAbsent(label, () => uri.toString());
        }
      }
    } on FormatException {
      // A malformed optional link map must not hide the paragraph itself.
    }
    int offset = 0;
    while (offset < widget.text.length) {
      int next = widget.text.length;
      String? selectedLabel;
      for (final label in links.keys) {
        final index = widget.text.indexOf(label, offset);
        if (index >= 0 &&
            (index < next ||
                (index == next &&
                    label.length > (selectedLabel?.length ?? 0)))) {
          next = index;
          selectedLabel = label;
        }
      }
      if (offset < next) {
        _runs.add(_LinkRun(widget.text.substring(offset, next)));
      }
      if (selectedLabel == null) break;
      final url = links[selectedLabel]!;
      final run = _LinkRun(selectedLabel, url);
      run.recognizer = TapGestureRecognizer()
        ..onTap = () => unawaited(_open(url));
      _runs.add(run);
      offset = next + selectedLabel.length;
    }
  }

  @override
  void dispose() {
    _disposeRecognizers();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final style = Theme.of(context).textTheme.bodyMedium?.copyWith(
      fontSize: widget.fontSize,
      height: 1.5,
      color: widget.color,
    );
    return Text.rich(
      TextSpan(
        children: [
          for (final run in _runs)
            TextSpan(
              text: run.text,
              style: run.url == null
                  ? null
                  : TextStyle(
                      color: widget.linkColor,
                      decoration: TextDecoration.underline,
                      decorationColor: widget.linkColor,
                    ),
              recognizer: run.recognizer,
              mouseCursor: run.url == null ? null : SystemMouseCursors.click,
            ),
        ],
      ),
      style: style,
      softWrap: true,
    );
  }
}
