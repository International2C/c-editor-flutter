import 'dart:convert';
import 'dart:typed_data';

const originalTestApplication = 'com.talkweb.securitypay.TwApplication';
const hookedTestApplication = 'com.talkweb.securitypay.HookApplication';

/// Reads binary Android XML and changes only the Application class value.
/// Resource ids, string indices and every non-string-pool chunk stay intact.
class ApkManifest {
  ApkManifest._(
    this.bytes,
    this._poolOffset,
    this._poolSize,
    this._strings,
    this._nodes,
  );

  factory ApkManifest.parse(Uint8List bytes) {
    final view = ByteData.sublistView(bytes);
    if (bytes.length < 8 ||
        view.getUint16(0, Endian.little) != 3 ||
        view.getUint16(2, Endian.little) != 8 ||
        view.getUint32(4, Endian.little) != bytes.length) {
      throw const FormatException('Expected binary AndroidManifest.xml');
    }
    var poolAt = -1;
    var poolSize = 0;
    List<String>? strings;
    final nodes = <_ManifestNode>[];
    var offset = 8;
    while (offset < bytes.length) {
      if (offset + 8 > bytes.length) {
        throw const FormatException('Truncated AXML');
      }
      final kind = view.getUint16(offset, Endian.little);
      final header = view.getUint16(offset + 2, Endian.little);
      final size = view.getUint32(offset + 4, Endian.little);
      if (header < 8 || size < header || offset + size > bytes.length) {
        throw const FormatException('Invalid AXML chunk');
      }
      if (kind == 1) {
        if (poolAt >= 0) {
          throw const FormatException('Multiple AXML string pools');
        }
        poolAt = offset;
        poolSize = size;
        strings = _readStrings(
          Uint8List.sublistView(bytes, offset, offset + size),
        );
      } else if (kind == 0x102) {
        if (strings == null || size < 36) {
          throw const FormatException('Missing AXML strings');
        }
        final tag = _string(
          strings,
          view.getUint32(offset + 20, Endian.little),
        );
        final start = view.getUint16(offset + 24, Endian.little);
        final stride = view.getUint16(offset + 26, Endian.little);
        final count = view.getUint16(offset + 28, Endian.little);
        if (stride < 20 || 16 + start + stride * count > size) {
          throw const FormatException('Invalid AXML attributes');
        }
        final attributes = <_ManifestAttribute>[];
        for (var i = 0; i < count; i++) {
          final p = offset + 16 + start + stride * i;
          final name = _string(strings, view.getUint32(p + 4, Endian.little));
          final type = bytes[p + 15];
          final data = view.getUint32(p + 16, Endian.little);
          attributes.add(
            _ManifestAttribute(
              name,
              type,
              data,
              type == 3 ? _string(strings, data) : data,
            ),
          );
        }
        nodes.add(_ManifestNode(tag, attributes));
      }
      offset += size;
    }
    if (offset != bytes.length || poolAt < 0 || strings == null) {
      throw const FormatException('Incomplete AXML');
    }
    return ApkManifest._(bytes, poolAt, poolSize, strings, nodes);
  }

  final Uint8List bytes;
  final int _poolOffset;
  final int _poolSize;
  final List<String> _strings;
  final List<_ManifestNode> _nodes;

  Object? _value(String tag, String attribute) {
    for (final node in _nodes) {
      if (node.tag != tag) continue;
      for (final attr in node.attributes) {
        if (attr.name == attribute) return attr.value;
      }
    }
    return null;
  }

  String get packageName => _value('manifest', 'package')?.toString() ?? '';
  String get versionName => _value('manifest', 'versionName')?.toString() ?? '';
  int get versionCode => _value('manifest', 'versionCode') as int? ?? 0;
  int get minSdk => _value('uses-sdk', 'minSdkVersion') as int? ?? 1;

  /// Null means the application did not explicitly declare this attribute.
  bool? get extractNativeLibs {
    final value = _value('application', 'extractNativeLibs');
    if (value == null) return null;
    if (value is! int) {
      throw const FormatException('Invalid extractNativeLibs attribute');
    }
    return value != 0;
  }

  String get applicationName {
    final value = _value('application', 'name')?.toString() ?? '';
    if (value.startsWith('.')) return '$packageName$value';
    if (value.isNotEmpty && !value.contains('.')) return '$packageName.$value';
    return value;
  }

  /// [expectedApplication] must first be verified against the APK's DEX when it
  /// differs from the original TwApplication. This only performs the XML edit.
  Uint8List withTestingApplication({
    String expectedApplication = originalTestApplication,
  }) {
    if (applicationName == hookedTestApplication) {
      return Uint8List.fromList(bytes);
    }
    if (expectedApplication.isEmpty || applicationName != expectedApplication) {
      throw const FormatException('Unsupported Application class');
    }
    final app = _nodes.where((n) => n.tag == 'application').single;
    final attribute = app.attributes.where((a) => a.name == 'name').single;
    if (attribute.type != 3) {
      throw const FormatException('Application must be a string');
    }
    final index = attribute.data;
    // A shared string must not silently change an unrelated component name.
    final uses = _nodes
        .expand((node) => node.attributes.map((a) => (node, a)))
        .where((pair) => pair.$2.type == 3 && pair.$2.data == index)
        .toList();
    if (uses.length != 1) {
      throw const FormatException('Application string is shared');
    }
    final strings = [..._strings]..[index] = hookedTestApplication;
    final oldPool = Uint8List.sublistView(
      bytes,
      _poolOffset,
      _poolOffset + _poolSize,
    );
    final newPool = _writeStrings(oldPool, strings);
    final result = BytesBuilder(copy: false)
      ..add(Uint8List.sublistView(bytes, 0, _poolOffset))
      ..add(newPool)
      ..add(Uint8List.sublistView(bytes, _poolOffset + _poolSize));
    final output = result.takeBytes();
    ByteData.sublistView(output).setUint32(4, output.length, Endian.little);
    final check = ApkManifest.parse(output);
    if (check.packageName != packageName ||
        check.versionCode != versionCode ||
        check.minSdk != minSdk ||
        check.extractNativeLibs != extractNativeLibs ||
        check.applicationName != hookedTestApplication) {
      throw const FormatException('Manifest round-trip verification failed');
    }
    return output;
  }

  static String _string(List<String> strings, int index) {
    if (index < 0 || index >= strings.length) {
      throw const FormatException('Invalid AXML string index');
    }
    return strings[index];
  }

  static List<String> _readStrings(Uint8List pool) {
    final view = ByteData.sublistView(pool);
    if (pool.length < 28) {
      throw const FormatException('Truncated AXML string pool');
    }
    final header = view.getUint16(2, Endian.little);
    final count = view.getUint32(8, Endian.little);
    final utf8Pool = view.getUint32(16, Endian.little) & 0x100 != 0;
    final start = view.getUint32(20, Endian.little);
    if (header < 28 ||
        header + count * 4 > pool.length ||
        start > pool.length) {
      throw const FormatException('Invalid AXML string table');
    }
    return List.generate(count, (i) {
      var p = start + view.getUint32(header + i * 4, Endian.little);
      final first = _length(pool, p, utf8Pool);
      p = first.$2;
      if (utf8Pool) {
        final second = _length(pool, p, true);
        p = second.$2;
        if (p + second.$1 >= pool.length || pool[p + second.$1] != 0) {
          throw const FormatException('Invalid AXML UTF-8 string');
        }
        return utf8.decode(Uint8List.sublistView(pool, p, p + second.$1));
      }
      final length = first.$1;
      if (p + length * 2 + 2 > pool.length ||
          view.getUint16(p + length * 2, Endian.little) != 0) {
        throw const FormatException('Invalid AXML UTF-16 string');
      }
      return String.fromCharCodes(
        List.generate(length, (j) => view.getUint16(p + j * 2, Endian.little)),
      );
    }, growable: false);
  }

  static (int, int) _length(Uint8List data, int offset, bool utf8Pool) {
    if (offset < 0 || offset + (utf8Pool ? 1 : 2) > data.length) {
      throw const FormatException('Truncated AXML string length');
    }
    final view = ByteData.sublistView(data);
    final value = utf8Pool
        ? data[offset]
        : view.getUint16(offset, Endian.little);
    final high = utf8Pool ? 0x80 : 0x8000;
    if (value & high == 0) return (value, offset + (utf8Pool ? 1 : 2));
    if (offset + (utf8Pool ? 2 : 4) > data.length) {
      throw const FormatException('Truncated AXML length');
    }
    return utf8Pool
        ? (((value & 0x7f) << 8) | data[offset + 1], offset + 2)
        : (
            ((value & 0x7fff) << 16) |
                view.getUint16(offset + 2, Endian.little),
            offset + 4,
          );
  }

  static void _putLength(BytesBuilder out, int value, bool utf8Pool) {
    if (utf8Pool) {
      if (value > 0x7fff) {
        throw const FormatException('AXML UTF-8 string too long');
      }
      if (value >= 0x80) out.addByte(0x80 | (value >> 8));
      out.addByte(value & 255);
    } else {
      final buffer = ByteData(value < 0x8000 ? 2 : 4);
      if (value < 0x8000) {
        buffer.setUint16(0, value, Endian.little);
      } else {
        buffer.setUint16(0, 0x8000 | (value >> 16), Endian.little);
        buffer.setUint16(2, value & 0xffff, Endian.little);
      }
      out.add(buffer.buffer.asUint8List());
    }
  }

  static Uint8List _writeStrings(Uint8List oldPool, List<String> strings) {
    final old = ByteData.sublistView(oldPool);
    final headerSize = old.getUint16(2, Endian.little);
    final flags = old.getUint32(16, Endian.little);
    final start = old.getUint32(20, Endian.little);
    final styleStart = old.getUint32(24, Endian.little);
    final utf8Pool = flags & 0x100 != 0;
    final prefix = Uint8List.fromList(Uint8List.sublistView(oldPool, 0, start));
    final view = ByteData.sublistView(prefix);
    final data = BytesBuilder(copy: false);
    for (var i = 0; i < strings.length; i++) {
      view.setUint32(headerSize + i * 4, data.length, Endian.little);
      final text = strings[i];
      _putLength(data, text.length, utf8Pool);
      if (utf8Pool) {
        final encoded = utf8.encode(text);
        _putLength(data, encoded.length, true);
        data.add(encoded);
        data.addByte(0);
      } else {
        final encoded = ByteData(text.length * 2 + 2);
        for (var j = 0; j < text.length; j++) {
          encoded.setUint16(j * 2, text.codeUnitAt(j), Endian.little);
        }
        data.add(encoded.buffer.asUint8List());
      }
    }
    while (data.length % 4 != 0) {
      data.addByte(0);
    }
    final payload = data.takeBytes();
    final styles = styleStart == 0
        ? Uint8List(0)
        : Uint8List.sublistView(oldPool, styleStart);
    view.setUint32(
      4,
      prefix.length + payload.length + styles.length,
      Endian.little,
    );
    view.setUint32(
      16,
      flags & ~1,
      Endian.little,
    ); // String order may no longer be sorted.
    view.setUint32(
      24,
      styleStart == 0 ? 0 : start + payload.length,
      Endian.little,
    );
    return (BytesBuilder(copy: false)
          ..add(prefix)
          ..add(payload)
          ..add(styles))
        .takeBytes();
  }
}

class _ManifestNode {
  const _ManifestNode(this.tag, this.attributes);
  final String tag;
  final List<_ManifestAttribute> attributes;
}

class _ManifestAttribute {
  const _ManifestAttribute(this.name, this.type, this.data, this.value);
  final String name;
  final int type;
  final int data;
  final Object value;
}
