// Pure-Dart regression for Web Crypto/Carmichael-lambda RSA JWK imports.
import 'dart:typed_data';

import 'package:c_editor/screens/apk_export/apk_signing.dart';
import 'package:crypto/crypto.dart';

import 'apk_core_smoke.dart' show MemoryApk, FixtureEntry, zip, check, rejects;

Future<void> main() async {
  final original = ApkSigningIdentity.generate();
  final json = original.toJson();
  BigInt key(String name) => BigInt.parse(json[name]! as String, radix: 16);
  final n = key('n'), e = key('e'), p = key('p'), q = key('q');
  final p1 = p - BigInt.one, q1 = q - BigInt.one;
  final phi = p1 * q1;
  final lambda = (p1 ~/ p1.gcd(q1)) * q1;
  var lambdaD = e.modInverse(lambda);
  if ((lambdaD * e) % phi == BigInt.one) lambdaD += lambda;
  check(
    lambdaD < n &&
        (lambdaD * e) % lambda == BigInt.one &&
        (lambdaD * e) % phi != BigInt.one,
    'Fixture private exponent is valid modulo lambda and not modulo phi',
  );
  final imported = ApkSigningIdentity.fromRsaParameters(
    n: n,
    e: e,
    d: lambdaD,
    p: p,
    q: q,
  );
  check(
    sha256.convert(imported.publicKeySpki).toString() ==
        sha256.convert(original.publicKeySpki).toString(),
    'Native RSA import retains public key',
  );
  check(imported.certificateDer.isNotEmpty, 'Native RSA import creates X.509');
  final saved = Map<String, dynamic>.from(json)
    ..['d'] = lambdaD.toRadixString(16);
  final restored = ApkSigningIdentity.fromJson(saved);
  check(
    restored.certificateSha256 == original.certificateSha256,
    'Existing backup schema accepts lambda private exponent and retains certificate',
  );
  final fixture = zip([
    FixtureEntry('x', Uint8List.fromList([1, 2, 3])),
  ]);
  final first = MemoryApk(Uint8List.fromList(fixture));
  final second = MemoryApk(Uint8List.fromList(fixture));
  await signApkV2(first, original);
  await signApkV2(second, restored);
  check(
    sha256.convert(first.bytes).toString() ==
        sha256.convert(second.bytes).toString(),
    'Lambda import produces identical valid RSA APK signature',
  );
  for (final invalid in <Map<String, BigInt>>[
    {'n': -n},
    {'n': n >> 1},
    {'n': n << 4096},
    {'e': BigInt.from(3)},
    {'d': BigInt.zero},
    {'d': -lambdaD},
    {'d': n},
    {'d': lambdaD + BigInt.one},
    {'p': -p},
    {'p': BigInt.one},
    {'p': p + BigInt.two},
    {'q': BigInt.zero},
    {'q': p},
  ]) {
    await rejects(
      () async => ApkSigningIdentity.fromRsaParameters(
        n: invalid['n'] ?? n,
        e: invalid['e'] ?? e,
        d: invalid['d'] ?? lambdaD,
        p: invalid['p'] ?? p,
        q: invalid['q'] ?? q,
      ),
      'Invalid native RSA parameter rejected',
    );
  }
  final roundTrip = ApkSigningIdentity.fromJson(imported.toJson());
  check(
    roundTrip.certificateSha256 == imported.certificateSha256,
    'Native identity retains unchanged JSON backup format',
  );
  // No private values or key material are logged or persisted.
  // ignore: avoid_print
  print('RSA Web Crypto parameter and lambda-backup smoke checks passed.');
}
