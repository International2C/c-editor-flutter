import 'dart:convert';
import 'dart:math';
import 'dart:typed_data';

import 'package:crypto/crypto.dart' as crypto;
import 'package:pointycastle/export.dart';

import 'apk_io.dart';
import 'apk_zip.dart';

const _sha256RsaId = 0x0103;
const _chunkSize = 1024 * 1024;

Uint8List _join(Iterable<List<int>> parts) {
  final builder = BytesBuilder(copy: false);
  for (final part in parts) {
    builder.add(part);
  }
  return builder.takeBytes();
}

Uint8List _uint32(int n) {
  if (n < 0 || n >= 0xffffffff) {
    throw const FormatException('APK v2 field exceeds uint32');
  }
  return Uint8List(4)..buffer.asByteData().setUint32(0, n, Endian.little);
}

Uint8List _uint64Small(int n) => _join([_uint32(n), Uint8List(4)]);
Uint8List _lp(List<int> bytes) => _join([_uint32(bytes.length), bytes]);

Uint8List _der(int tag, List<int> data) {
  final length = data.length;
  final encodedLength = <int>[];
  var n = length;
  do {
    encodedLength.insert(0, n & 255);
    n ~/= 256;
  } while (n != 0);
  return _join([
    [tag],
    length < 128 ? [length] : [0x80 | encodedLength.length, ...encodedLength],
    data,
  ]);
}

Uint8List _sequence(Iterable<List<int>> items) => _der(0x30, _join(items));
Uint8List _integer(BigInt number) {
  if (number.isNegative) throw ArgumentError('DER integer must be positive');
  var hex = number.toRadixString(16);
  if (hex.length.isOdd) hex = '0$hex';
  final bytes = [
    for (var p = 0; p < hex.length; p += 2)
      int.parse(hex.substring(p, p + 2), radix: 16),
  ];
  if (bytes.first & 0x80 != 0) bytes.insert(0, 0);
  return _der(2, bytes);
}

Uint8List _oid(String dotted) {
  final arcs = dotted.split('.').map(int.parse).toList();
  final values = [40 * arcs[0] + arcs[1], ...arcs.skip(2)];
  final output = <int>[];
  for (var value in values) {
    final group = <int>[value & 127];
    value ~/= 128;
    while (value > 0) {
      group.insert(0, 128 | (value & 127));
      value ~/= 128;
    }
    output.addAll(group);
  }
  return _der(6, output);
}

Uint8List _algorithm(String oid) => _sequence([
  _oid(oid),
  [5, 0],
]);
Uint8List _encodePublicKey(RSAPublicKey key) => _sequence([
  _algorithm('1.2.840.113549.1.1.1'),
  _der(
    3,
    _join([
      [0],
      _sequence([_integer(key.modulus!), _integer(key.publicExponent!)]),
    ]),
  ),
]);
Uint8List _rsaSign(Uint8List data, RSAPrivateKey key) {
  final signer = RSASigner(SHA256Digest(), '0609608648016503040201')
    ..init(true, PrivateKeyParameter<RSAPrivateKey>(key));
  return signer.generateSignature(data).bytes;
}

/// A device/browser-local identity. JSON contains PRIVATE key material; callers
/// must keep it in private application storage and export only at user request.
/// No default/shared key is embedded in the application.
class ApkSigningIdentity {
  final RSAPrivateKey _privateKey;
  final RSAPublicKey _publicKey;
  final Uint8List _certificate;

  ApkSigningIdentity._(this._privateKey, this._publicKey, this._certificate);

  Uint8List get certificateDer => Uint8List.fromList(_certificate);
  Uint8List get publicKeySpki => _publicKeyEncoded;
  Uint8List get _publicKeyEncoded => _encodePublicKey(_publicKey);
  String get certificateSha256 =>
      crypto.sha256.convert(_certificate).toString();

  /// Generate on a background worker/isolate where possible. Entropy always
  /// comes from Random.secure(), including Web Crypto in supported browsers.
  static ApkSigningIdentity generate() {
    final entropy = Random.secure();
    final random = FortunaRandom()
      ..seed(
        KeyParameter(
          Uint8List.fromList(List.generate(32, (_) => entropy.nextInt(256))),
        ),
      );
    final generator = RSAKeyGenerator()
      ..init(
        ParametersWithRandom(
          RSAKeyGeneratorParameters(BigInt.from(65537), 2048, 64),
          random,
        ),
      );
    final keys = generator.generateKeyPair();
    return ApkSigningIdentity.fromRsaParameters(
      n: keys.publicKey.modulus!,
      e: keys.publicKey.publicExponent!,
      d: keys.privateKey.privateExponent!,
      p: keys.privateKey.p!,
      q: keys.privateKey.q!,
    );
  }

  /// Accepts native Web Crypto RSA JWK parameters without repeating expensive
  /// prime generation in dart2js. The caller must use a cryptographically secure
  /// key generator and keep these private values off logs and public assets.
  factory ApkSigningIdentity.fromRsaParameters({
    required BigInt n,
    required BigInt e,
    required BigInt d,
    required BigInt p,
    required BigInt q,
  }) {
    final privateKey = _validatedRsaPrivateKey(n, e, d, p, q);
    final publicKey = RSAPublicKey(n, e);
    final identity = ApkSigningIdentity._newCertificate(privateKey, publicKey);
    _validateCertificate(identity._certificate, publicKey);
    return identity;
  }

  static ApkSigningIdentity _newCertificate(
    RSAPrivateKey privateKey,
    RSAPublicKey publicKey,
  ) {
    final entropy = Random.secure();
    final serial =
        BigInt.parse(
          List.generate(
            16,
            (_) => entropy.nextInt(256).toRadixString(16).padLeft(2, '0'),
          ).join(),
          radix: 16,
        ) +
        BigInt.one;
    final signatureAlgorithm = _algorithm('1.2.840.113549.1.1.11');
    final name = _sequence([
      _der(
        0x31,
        _sequence([
          _oid('2.5.4.3'),
          _der(12, utf8.encode('C-Editor Local APK')),
        ]),
      ),
    ]);
    final tbs = _sequence([
      _der(0xa0, _integer(BigInt.two)),
      _integer(serial),
      signatureAlgorithm,
      name,
      _sequence([
        _der(0x18, ascii.encode('20200101000000Z')),
        _der(0x18, ascii.encode('21200101000000Z')),
      ]),
      name,
      _encodePublicKey(publicKey),
    ]);
    final certificate = _sequence([
      tbs,
      signatureAlgorithm,
      _der(
        3,
        _join([
          [0],
          _rsaSign(tbs, privateKey),
        ]),
      ),
    ]);
    return ApkSigningIdentity._(privateKey, publicKey, certificate);
  }

  Map<String, Object> toJson() => {
    'version': 1,
    'n': _publicKey.modulus!.toRadixString(16),
    'e': _publicKey.publicExponent!.toRadixString(16),
    'd': _privateKey.privateExponent!.toRadixString(16),
    'p': _privateKey.p!.toRadixString(16),
    'q': _privateKey.q!.toRadixString(16),
    'certificateDer': base64Encode(_certificate),
  };

  factory ApkSigningIdentity.fromJson(Map<String, dynamic> value) {
    if (value['version'] != 1) {
      throw const FormatException('Unsupported APK signing identity');
    }
    BigInt number(String name) {
      final text = value[name];
      if (text is! String ||
          text.isEmpty ||
          text.length > 1024 ||
          !RegExp(r'^[0-9a-fA-F]+$').hasMatch(text)) {
        throw const FormatException('Invalid APK RSA key');
      }
      return BigInt.parse(text, radix: 16);
    }

    final n = number('n');
    final e = number('e');
    final d = number('d');
    final p = number('p');
    final q = number('q');
    final privateKey = _validatedRsaPrivateKey(n, e, d, p, q);
    final cert = value['certificateDer'];
    if (cert is! String || cert.length > 24000) {
      throw const FormatException('Invalid APK signing certificate');
    }
    final certificate = base64Decode(cert);
    final publicKey = RSAPublicKey(n, e);
    _validateCertificate(certificate, publicKey);
    return ApkSigningIdentity._(privateKey, publicKey, certificate);
  }
}

RSAPrivateKey _validatedRsaPrivateKey(
  BigInt n,
  BigInt e,
  BigInt d,
  BigInt p,
  BigInt q,
) {
  final halfBits = n.bitLength ~/ 2;
  if (n <= BigInt.zero ||
      n.bitLength < 2048 ||
      n.bitLength > 4096 ||
      e != BigInt.from(65537) ||
      d <= BigInt.one ||
      d >= n ||
      p <= BigInt.one ||
      q <= BigInt.one ||
      p == q ||
      !p.isOdd ||
      !q.isOdd ||
      p.bitLength < halfBits - 1 ||
      p.bitLength > halfBits + 2 ||
      q.bitLength < halfBits - 1 ||
      q.bitLength > halfBits + 2 ||
      p * q != n) {
    throw const FormatException('Invalid APK RSA parameters');
  }
  final p1 = p - BigInt.one;
  final q1 = q - BigInt.one;
  final phi = p1 * q1;
  final lambda = (p1 ~/ p1.gcd(q1)) * q1;
  if ((d * e) % lambda != BigInt.one) {
    throw const FormatException(
      'APK RSA private key does not match public key',
    );
  }
  // Web Crypto may choose d modulo Carmichael's lambda instead of phi.
  // Pointycastle derives its public exponent modulo phi in its constructor.
  // Normalize to the equivalent inverse modulo phi; CRT signatures are the
  // same because the two exponents agree modulo both p-1 and q-1.
  return RSAPrivateKey(n, e.modInverse(phi), p, q);
}

// Minimal strict DER reader, used to check that restored certificates belong to
// the restored public key before producing an APK with an inconsistent signer.
class _DerValue {
  final Uint8List bytes;
  final int tag;
  final int start;
  final int content;
  final int end;
  _DerValue(this.bytes, this.tag, this.start, this.content, this.end);
  Uint8List get encoded => Uint8List.sublistView(bytes, start, end);
  Uint8List get data => Uint8List.sublistView(bytes, content, end);
  List<_DerValue> children() {
    final result = <_DerValue>[];
    var p = content;
    while (p < end) {
      final child = _parseDer(bytes, p, end);
      result.add(child);
      p = child.end;
    }
    return result;
  }
}

_DerValue _parseDer(Uint8List bytes, int start, int limit) {
  if (start + 2 > limit) {
    throw const FormatException('Truncated signing certificate');
  }
  final tag = bytes[start];
  var p = start + 2;
  var length = bytes[start + 1];
  if (length >= 128) {
    final count = length & 127;
    if (count == 0 || count > 4 || p + count > limit || bytes[p] == 0) {
      throw const FormatException('Invalid certificate DER length');
    }
    length = 0;
    for (var i = 0; i < count; i++) {
      length = length * 256 + bytes[p++];
    }
    if (length < 128) {
      throw const FormatException('Non-canonical certificate DER');
    }
  }
  if (p + length > limit) {
    throw const FormatException('Truncated signing certificate');
  }
  return _DerValue(bytes, tag, start, p, p + length);
}

bool _equal(List<int> a, List<int> b) {
  if (a.length != b.length) return false;
  for (var p = 0; p < a.length; p++) {
    if (a[p] != b[p]) return false;
  }
  return true;
}

void _validateCertificate(Uint8List cert, RSAPublicKey key) {
  final root = _parseDer(cert, 0, cert.length);
  if (root.tag != 0x30 || root.end != cert.length) {
    throw const FormatException('Invalid X.509 certificate');
  }
  final fields = root.children();
  if (fields.length != 3 || fields[0].tag != 0x30 || fields[2].tag != 3) {
    throw const FormatException('Invalid X.509 certificate fields');
  }
  final tbs = fields[0].children();
  final spkiIndex = tbs.isNotEmpty && tbs[0].tag == 0xa0 ? 6 : 5;
  if (tbs.length <= spkiIndex ||
      !_equal(tbs[spkiIndex].encoded, _encodePublicKey(key))) {
    throw const FormatException('APK certificate and RSA key do not match');
  }
  if (!_equal(fields[1].encoded, _algorithm('1.2.840.113549.1.1.11')) ||
      fields[2].data.isEmpty ||
      fields[2].data[0] != 0) {
    throw const FormatException('Unsupported APK certificate signature');
  }
  final verifier = RSASigner(SHA256Digest(), '0609608648016503040201')
    ..init(false, PublicKeyParameter<RSAPublicKey>(key));
  if (!verifier.verifySignature(
    fields[0].encoded,
    RSASignature(Uint8List.sublistView(fields[2].data, 1)),
  )) {
    throw const FormatException('Invalid APK certificate signature');
  }
}

/// Android APK Signature Scheme v2 (RSA PKCS#1 v1.5 / SHA-256, algorithm 0x0103).
/// Three independently chunked sections are hashed according to the AOSP spec:
/// https://source.android.com/docs/security/features/apksigning/v2
/// Memory is bounded by one 1 MiB chunk and the ZIP central directory (<=64 MiB).
/// Existing signing blocks are replaced. Call only on a disposable output file.
Future<void> signApkV2(
  ApkFile apk,
  ApkSigningIdentity identity, {
  ApkProgress? onProgress,
  ApkCancellationCheck? isCancelled,
}) async {
  checkApkCancellation(isCancelled);
  final layout = await readApkZipLayout(apk);
  final blockOffset = layout.signingBlockOffset;
  final directory = await readApkExact(
    apk,
    layout.centralDirectoryOffset,
    layout.centralDirectorySize,
  );
  final digestEocd = Uint8List.fromList(layout.eocd);
  ByteData.sublistView(digestEocd).setUint32(16, blockOffset, Endian.little);
  final chunkCount =
      (blockOffset + _chunkSize - 1) ~/ _chunkSize +
      (directory.length + _chunkSize - 1) ~/ _chunkSize +
      (digestEocd.length + _chunkSize - 1) ~/ _chunkSize;
  final top = SHA256Digest()..update(Uint8List.fromList([0x5a]), 0, 1);
  final countBytes = _uint32(chunkCount);
  top.update(countBytes, 0, 4);
  var completed = 0;
  final total = blockOffset + directory.length + digestEocd.length;
  void hashChunk(Uint8List data) {
    final digest = SHA256Digest();
    final prefix = _join([
      [0xa5],
      _uint32(data.length),
    ]);
    digest.update(prefix, 0, prefix.length);
    digest.update(data, 0, data.length);
    final output = Uint8List(32);
    digest.doFinal(output, 0);
    top.update(output, 0, 32);
    completed += data.length;
    onProgress?.call(total == 0 ? 1 : completed / total, '计算 APK 签名摘要');
  }

  for (var offset = 0; offset < blockOffset; offset += _chunkSize) {
    checkApkCancellation(isCancelled);
    hashChunk(
      await readApkExact(apk, offset, min(_chunkSize, blockOffset - offset)),
    );
  }
  for (final section in [directory, digestEocd]) {
    for (var offset = 0; offset < section.length; offset += _chunkSize) {
      checkApkCancellation(isCancelled);
      hashChunk(
        Uint8List.sublistView(
          section,
          offset,
          min(offset + _chunkSize, section.length),
        ),
      );
    }
  }
  final contentDigest = Uint8List(32);
  top.doFinal(contentDigest, 0);
  final signedData = _join([
    _lp(_lp(_join([_uint32(_sha256RsaId), _lp(contentDigest)]))),
    _lp(_lp(identity._certificate)),
    _lp([]),
  ]);
  final signature = _rsaSign(signedData, identity._privateKey);
  final signer = _join([
    _lp(signedData),
    _lp(_lp(_join([_uint32(_sha256RsaId), _lp(signature)]))),
    _lp(identity._publicKeyEncoded),
  ]);
  final value = _lp(_lp(signer));
  final pair = _join([
    _uint64Small(4 + value.length),
    _uint32(0x7109871a),
    value,
  ]);
  final blockSize = pair.length + 24;
  final block = _join([
    _uint64Small(blockSize),
    pair,
    _uint64Small(blockSize),
    ascii.encode('APK Sig Block 42'),
  ]);
  final newCdOffset = blockOffset + block.length;
  final finalLength = newCdOffset + directory.length + digestEocd.length;
  if (finalLength >= 0xffffffff) {
    throw const FormatException('Signed APK would require ZIP64');
  }
  final finalEocd = Uint8List.fromList(digestEocd);
  ByteData.sublistView(finalEocd).setUint32(16, newCdOffset, Endian.little);
  checkApkCancellation(isCancelled);
  await apk.write(blockOffset, block);
  await apk.write(newCdOffset, directory);
  await apk.write(newCdOffset + directory.length, finalEocd);
  await apk.truncate(finalLength);
  await apk.flush();
  onProgress?.call(1, 'APK v2 签名完成');
}
