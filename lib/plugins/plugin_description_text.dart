import 'package:flutter/material.dart';

/// Plugin-owned display copy can emphasize a notice with `[blue]...[/blue]`.
/// All other text stays literal; this is not HTML or executable plugin content.
class PluginDescriptionText extends StatelessWidget {
  const PluginDescriptionText(
    this.data, {
    super.key,
    this.style,
    this.maxLines,
    this.overflow,
  });

  final String data;
  final TextStyle? style;
  final int? maxLines;
  final TextOverflow? overflow;

  static final _blueNotice = RegExp(r'\[blue\]([\s\S]*?)\[/blue\]');

  @override
  Widget build(BuildContext context) {
    final matches = _blueNotice.allMatches(data).toList();
    if (matches.isEmpty) {
      return Text(data, style: style, maxLines: maxLines, overflow: overflow);
    }
    final blue = Theme.of(context).brightness == Brightness.dark
        ? Colors.blue.shade300
        : Colors.blue.shade700;
    final spans = <InlineSpan>[];
    var end = 0;
    for (final match in matches) {
      if (match.start > end) {
        spans.add(TextSpan(text: data.substring(end, match.start)));
      }
      spans.add(
        TextSpan(
          text: match.group(1),
          style: TextStyle(color: blue),
        ),
      );
      end = match.end;
    }
    if (end < data.length) spans.add(TextSpan(text: data.substring(end)));
    return Text.rich(
      TextSpan(children: spans),
      style: style,
      maxLines: maxLines,
      overflow: overflow,
    );
  }
}
