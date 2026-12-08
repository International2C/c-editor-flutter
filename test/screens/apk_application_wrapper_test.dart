import 'dart:typed_data';

import 'package:crypto/crypto.dart' as crypto;
import 'package:flutter_test/flutter_test.dart';

import 'package:c_editor/screens/apk_export/apk_build.dart';
import 'package:c_editor/screens/apk_export/apk_dex_apklib.dart';
import 'package:c_editor/screens/apk_export/apk_signing.dart';
import 'package:c_editor/screens/export/export_engine_base.dart';

import '../apk_core_smoke.dart' show FixtureEntry, MemoryApk, zip;
import 'apk_manifest_test.dart' show applicationManifestFixture;

void main() {
  test('MiApplication lifecycle forwards with install(this)', () {
    final fixture = _wrapperFixture();
    final before = Uint8List.fromList(fixture.bytes);
    final info = _inspect(fixture.bytes)!;
    expect(info.className, _name(_mi));
    expect(info.superClassName, _name(_tw));
    expect(info.isTransparent, isTrue);
    expect(info.usesMultiDex, isTrue);
    expect(info.rejectionReason, isNull);

    for (final name in ['<init>', 'onCreate', 'onTerminate']) {
      expect(fixture.units(name), [
        name == '<init>' ? 0x1070 : 0x106f,
        fixture.methodIndex(_tw, name),
        0,
        0x000e,
      ]);
    }
    final attach = fixture.codeOffsets['attachBaseContext']!;
    final view = ByteData.sublistView(fixture.bytes);
    expect(view.getUint16(attach, Endian.little), 2);
    expect(view.getUint16(attach + 2, Endian.little), 2);
    expect(view.getUint16(attach + 4, Endian.little), 2);
    expect(view.getUint16(attach + 6, Endian.little), 0);
    expect(fixture.units('attachBaseContext'), [
      0x206f,
      fixture.methodIndex(_tw, 'attachBaseContext', [_context]),
      0x0010,
      0x1071,
      fixture.methodIndex(_multidex, 'install', [_context]),
      0,
      0x000e,
    ]);
    expect(fixture.bytes, before);
  });

  test('wrapper recognition follows structure across relocated DEX tables', () {
    final hashes = <String>{}, methodIndexes = <int>{}, typeIndexes = <int>{};
    final codeOffsets = <int>{}, stringIndexes = <int>{};
    for (var revision = 0; revision < 5; revision++) {
      final owner = 'Lvendor/channel/BootstrapApplication$revision;';
      final fixture = _wrapperFixture(
        owner: owner,
        revision: revision,
        version: ['035', '037', '038', '039', '040'][revision],
      );
      final info = _inspect(fixture.bytes, owner: owner)!;
      expect(info.isTransparent, isTrue);
      expect(info.className, _name(owner));
      expect(info.superClassName, _name(_tw));
      expect(info.rejectionReason, isNull);
      hashes.add(crypto.sha256.convert(fixture.bytes).toString());
      methodIndexes.add(fixture.methodIndex(owner, '<init>'));
      typeIndexes.add(fixture.typeIndexes[owner]!);
      stringIndexes.add(fixture.stringIndexes[owner]!);
      codeOffsets.add(fixture.codeOffsets['<init>']!);
    }
    expect(hashes, hasLength(5));
    expect(methodIndexes, hasLength(5));
    expect(typeIndexes, hasLength(5));
    expect(stringIndexes, hasLength(5));
    expect(codeOffsets, hasLength(5));
  });

  test(
    'constructor-only and superclass-only lifecycle wrappers are accepted',
    () {
      for (final fixture in [
        _wrapperFixture(lifecycle: false, attach: false),
        _wrapperFixture(multidexReceiver: null),
        _wrapperFixture(allCallbacks: true, multidexReceiver: null),
        _wrapperFixture(allCallbacks: true, rangeInvokes: true),
      ]) {
        final info = _inspect(fixture.bytes)!;
        expect(info.isTransparent, isTrue);
        expect(info.rejectionReason, isNull);
      }
      expect(
        _inspect(_wrapperFixture(multidexReceiver: null).bytes)!.usesMultiDex,
        isFalse,
      );
    },
  );

  test('API 24+ caller contract permits install(this) and install(base)', () {
    // This inspector records the redundant AndroidX install operation. The APK
    // export pipeline enforces API 24+ before replacing the wrapper; this is not
    // a claim of behavior equivalence on legacy multidex runtimes.
    for (final receiver in [0, 1]) {
      for (final range in [false, true]) {
        final info = _inspect(
          _wrapperFixture(
            multidexReceiver: receiver,
            rangeInvokes: range,
          ).bytes,
        )!;
        expect(info.isTransparent, isTrue);
        expect(info.usesMultiDex, isTrue);
        expect(info.rejectionReason, isNull);
      }
    }
  });

  test('custom behavior and unsupported method metadata fail closed', () {
    for (final defect in [
      'wrongReceiver',
      'wrongInvoke',
      'wrongSuperMethod',
      'extraInitialization',
      'fields',
      'interfaces',
      'clinit',
      'native',
      'abstractMethod',
      'abstractClass',
      'unknownCallback',
      'tries',
      'wrongRegisters',
      'wrongIns',
      'wrongOuts',
      'wrongInstallTarget',
      'wrongInstallArity',
      'wrongConstructorFlags',
      'missingConstructor',
      'missingSuperclass',
    ]) {
      final bytes = _wrapperFixture(defect: defect).bytes;
      final before = Uint8List.fromList(bytes);
      final info = _inspect(bytes)!;
      expect(info.isTransparent, isFalse, reason: defect);
      expect(info.rejectionReason, isNotNull, reason: defect);
      expect(bytes, before, reason: defect);
    }
  });

  test('a type or method reference alone is no Application definition', () {
    final fixture = _wrapperFixture(defineWrapper: false);
    expect(_inspect(fixture.bytes), isNull);
    expect(_inspect(fixture.bytes, owner: 'Lmissing/Application;'), isNull);
  });

  test('duplicate class definitions are controlled invalid APK failures', () {
    final fixture = _wrapperFixture();
    final view = ByteData.sublistView(fixture.bytes);
    // Replace the unrelated SDK class's identity with the wrapper identity.
    view.setUint32(
      fixture.classOffsets[_sdk]!,
      fixture.typeIndexes[_mi]!,
      Endian.little,
    );
    // Clear its class_data so duplicate identity is the sole defect.
    view.setUint32(fixture.classOffsets[_sdk]! + 24, 0, Endian.little);
    _digests(fixture.bytes);
    _expectInvalid(fixture.bytes);
  });

  test('corrupt DEX metadata fails through the controlled APK error', () {
    final mutations = <void Function(_Fixture)>[
      (f) => f.bytes.last ^= 1,
      (f) {
        ByteData.sublistView(f.bytes).setUint32(92, 0xfffffff0, Endian.little);
        _digests(f.bytes);
      },
      (f) {
        ByteData.sublistView(f.bytes).setUint32(
          f.codeOffsets['<init>']! + 8,
          f.bytes.length + 4,
          Endian.little,
        );
        _digests(f.bytes);
      },
      (f) {
        ByteData.sublistView(
          f.bytes,
        ).setUint32(f.codeOffsets['<init>']! + 12, 0xffffffff, Endian.little);
        _digests(f.bytes);
      },
      (f) {
        f.bytes.setRange(
          f.classDataOffsets[_mi]!,
          f.classDataOffsets[_mi]! + 5,
          [0xff, 0xff, 0xff, 0xff, 0x7f],
        );
        _digests(f.bytes);
      },
    ];
    for (final mutate in mutations) {
      final fixture = _wrapperFixture();
      mutate(fixture);
      _expectInvalid(fixture.bytes);
    }
    for (final bytes in [Uint8List(0), Uint8List(111)]) {
      _expectInvalid(bytes);
    }
  });

  test(
    'unused wrapper types and verified wrapper definitions are harmless',
    () {
      final fixture = _wrapperFixture(dependency: 'unusedType');
      final before = Uint8List.fromList(fixture.bytes);
      expect(_inspect(fixture.bytes)!.isTransparent, isTrue);
      expect(_dependencies(fixture.bytes), isFalse);
      // Including the superclass name also excludes references inside the
      // validated forwarding wrapper, including its own superclass invokes.
      expect(
        hasApkApplicationWrapperDependencies(
          fixture.bytes,
          applicationNames: {_name(_mi), _name(_tw)},
        ),
        isFalse,
      );
      expect(
        hasApkApplicationWrapperDependencies(
          fixture.bytes,
          applicationNames: {},
        ),
        isFalse,
      );
      expect(fixture.bytes, before);
    },
  );

  test('external type instructions preserve wrapper identity dependencies', () {
    for (final dependency in [
      'cast',
      'instanceOf',
      'constClass',
      'allocation',
      'array',
      'filledArray',
    ]) {
      final bytes = _wrapperFixture(dependency: dependency).bytes;
      expect(_inspect(bytes)!.isTransparent, isTrue, reason: dependency);
      expect(_dependencies(bytes), isTrue, reason: dependency);
    }
  });

  test(
    'external class, field, method and handle dependencies are rejected',
    () {
      for (final dependency in [
        'superclass',
        'fieldType',
        'methodParameter',
        'methodReturn',
        'methodInvoke',
        'handle',
      ]) {
        final bytes = _wrapperFixture(
          dependency: dependency,
          version: '038',
        ).bytes;
        final before = Uint8List.fromList(bytes);
        expect(_inspect(bytes)!.isTransparent, isTrue, reason: dependency);
        expect(_dependencies(bytes), isTrue, reason: dependency);
        expect(bytes, before, reason: dependency);
      }
      expect(
        _dependencies(
          _wrapperFixture(dependency: 'unrelatedHandle', version: '038').bytes,
        ),
        isFalse,
      );
    },
  );

  group('production Application compatibility gate', () {
    late ApkSigningIdentity identity;
    setUpAll(() {
      identity = ApkSigningIdentity.generate();
    });

    Future<void> checkGate(
      List<Uint8List> dexFiles, {
      bool accepted = true,
      bool includeCertificate = true,
      String application = _mi,
      int minSdk = 24,
    }) async {
      final source = MemoryApk(
        zip([
          FixtureEntry(
            'AndroidManifest.xml',
            applicationManifestFixture(
              application: _name(application),
              minSdk: minSdk,
            ),
          ),
          FixtureEntry('assets/dynamic.rsb.smf', Uint8List.fromList([0])),
          FixtureEntry('lib/arm64-v8a/libSrc.so', Uint8List.fromList([0])),
          if (includeCertificate)
            FixtureEntry(
              'META-INF/TEST.RSA',
              Uint8List.fromList([9, 1, 2, 3, 9]),
            ),
          for (var i = 0; i < dexFiles.length; i++)
            FixtureEntry(
              i == 0 ? 'classes.dex' : 'classes${i + 1}.dex',
              dexFiles[i],
            ),
        ]),
      );
      final before = Uint8List.fromList(source.bytes);
      final output = MemoryApk();
      var gameCodeChecked = false;
      final phases = <String>[];
      final build = buildLevelTestApk(
        source,
        output,
        levels: {'egypt1.rton': Uint8List(0)},
        payload: ApkHookPayload(
          dex: Uint8List.fromList([1]),
          arm32: Uint8List.fromList([2]),
          arm64: Uint8List.fromList([3]),
          originalCertificate: Uint8List.fromList([1, 2, 3]),
        ),
        identity: identity,
        gameCodePatcherForTesting: (_, _) async {
          gameCodeChecked = true;
          return <String, Uint8List>{};
        },
        onProgress: (_, phase) {
          phases.add(phase);
          if (phase == 'unpackingRsb') throw const _ResourcePhaseReached();
        },
      );
      await expectLater(
        build,
        accepted
            ? throwsA(isA<_ResourcePhaseReached>())
            : throwsA(
                isA<ApkExportException>().having(
                  (e) => e.code,
                  'code',
                  'unsupportedApk',
                ),
              ),
      );
      expect(gameCodeChecked, accepted);
      expect(phases.contains('unpackingRsb'), accepted);
      expect(output.bytes, isEmpty);
      expect(source.bytes, before);
    }

    test(
      'MiApplication reaches resources with TwApplication in classes2.dex',
      () async {
        await checkGate([_wrapperFixture().bytes, _baseDex()]);
      },
    );

    test(
      'a complete arbitrary wrapper chain spans three DEX entries',
      () async {
        const outer = 'Lvendor/OuterApplication;';
        const middle = 'Lvendor/MiddleApplication;';
        await checkGate([
          _wrapperFixture(owner: outer, superclass: middle).bytes,
          _baseDex(owner: middle, superclass: _tw),
          _baseDex(),
        ], application: outer);
      },
    );

    test(
      'missing base, cyclic chain and duplicate definitions stop before resources',
      () async {
        await checkGate([_wrapperFixture().bytes], accepted: false);
        const middle = 'Lvendor/MiddleApplication;';
        await checkGate([
          _wrapperFixture(superclass: middle).bytes,
          _baseDex(owner: middle, superclass: _mi),
        ], accepted: false);
        await checkGate([
          _wrapperFixture().bytes,
          _baseDex(owner: _mi, superclass: _tw),
          _baseDex(),
        ], accepted: false);
      },
    );

    test(
      'MiApplication still requires the original certificate material',
      () async {
        await checkGate(
          [_wrapperFixture().bytes, _baseDex()],
          accepted: false,
          includeCertificate: false,
        );
      },
    );

    test(
      'MultiDex wrappers require the API 24+ native multidex gate',
      () async {
        for (final receiver in [0, 1]) {
          await checkGate(
            [_wrapperFixture(multidexReceiver: receiver).bytes, _baseDex()],
            accepted: false,
            minSdk: 23,
          );
        }
      },
    );
  });
}

class _ResourcePhaseReached {
  const _ResourcePhaseReached();
}

const _mi = 'Lcom/talkweb/twOfflineSdk/MiApplication;';
const _tw = 'Lcom/talkweb/securitypay/TwApplication;';
const _context = 'Landroid/content/Context;';
const _configuration = 'Landroid/content/res/Configuration;';
const _object = 'Ljava/lang/Object;';
const _multidex = 'Landroidx/multidex/MultiDex;';
const _sdk = 'La/channel/sdk/Bridge;';
const _external = 'Lexample/Consumer;';

String _name(String descriptor) =>
    descriptor.substring(1, descriptor.length - 1).replaceAll('/', '.');

ApkApplicationClassInspection? _inspect(
  Uint8List bytes, {
  String owner = _mi,
}) => inspectApkApplicationWrapper(bytes, applicationName: _name(owner));

bool _dependencies(Uint8List bytes) =>
    hasApkApplicationWrapperDependencies(bytes, applicationNames: {_name(_mi)});

void _expectInvalid(Uint8List bytes) {
  final error = throwsA(
    isA<ApkExportException>().having((e) => e.code, 'code', 'invalidApk'),
  );
  expect(() => _inspect(bytes), error);
  expect(() => _dependencies(bytes), error);
}

class _Method {
  const _Method(
    this.owner,
    this.name, [
    this.parameters = const [],
    this.returns = 'V',
  ]);
  final String owner, name, returns;
  final List<String> parameters;
  String get prototype => '(${parameters.join()})$returns';
  String get key => '$owner->$name$prototype';
  String get shorty => [
    returns,
    ...parameters,
  ].map((type) => type.length == 1 ? type : 'L').join();
}

class _Field {
  const _Field(this.owner, this.name, this.type);
  final String owner, name, type;
  String get key => '$owner->$name:$type';
}

class _Definition {
  const _Definition(
    this.method,
    this.body, {
    this.flags = 1,
    this.direct = false,
    this.registers = 1,
    this.ins = 1,
    this.outs = 1,
    this.hasCode = true,
    this.tries = false,
  });
  final _Method method;
  final List<int> Function(_Pool) body;
  final int flags, registers, ins, outs;
  final bool direct, hasCode, tries;
}

class _Class {
  const _Class(
    this.name,
    this.superclass,
    this.methods, {
    this.flags = 1,
    this.interfaces = const [],
    this.fields = const [],
  });
  final String name;
  final String? superclass;
  final List<_Definition> methods;
  final int flags;
  final List<String> interfaces;
  final List<_Field> fields;
}

class _Pool {
  const _Pool(this.types, this.methods);
  final Map<String, int> types, methods;

  List<int> invoke(
    int opcode,
    _Method method,
    List<int> registers,
    bool range,
  ) {
    if (range) {
      return [
        opcode + 6 | registers.length << 8,
        methods[method.key]!,
        registers.first,
      ];
    }
    var packed = 0;
    for (var i = 0; i < registers.length; i++) {
      packed |= registers[i] << (4 * i);
    }
    return [opcode | registers.length << 12, methods[method.key]!, packed];
  }
}

class _Fixture {
  const _Fixture(
    this.bytes,
    this.codeOffsets,
    this.classOffsets,
    this.classDataOffsets,
    this.methodIndexes,
    this.typeIndexes,
    this.stringIndexes,
  );
  final Uint8List bytes;
  final Map<String, int> codeOffsets, classOffsets, classDataOffsets;
  final Map<String, int> methodIndexes, typeIndexes, stringIndexes;

  int methodIndex(
    String owner,
    String name, [
    List<String> parameters = const [],
  ]) => methodIndexes[_Method(owner, name, parameters).key]!;

  List<int> units(String name) {
    final view = ByteData.sublistView(bytes), at = codeOffsets[name]!;
    return [
      for (var i = 0; i < view.getUint32(at + 12, Endian.little); i++)
        view.getUint16(at + 16 + i * 2, Endian.little),
    ];
  }
}

/// These small, owned classic DEX files contain no game code or game assets.
_Fixture _wrapperFixture({
  String owner = _mi,
  String superclass = _tw,
  int revision = 0,
  String version = '037',
  bool lifecycle = true,
  bool allCallbacks = false,
  bool attach = true,
  int? multidexReceiver = 0,
  bool rangeInvokes = false,
  bool defineWrapper = true,
  String? defect,
  String? dependency,
}) {
  final callbacks = <(String, List<String>)>[
    if (lifecycle) ...[
      ('onCreate', []),
      ('onTerminate', []),
      if (allCallbacks) ...[
        ('onLowMemory', []),
        ('onTrimMemory', ['I']),
        ('onConfigurationChanged', [_configuration]),
      ],
    ],
    if (attach) ('attachBaseContext', [_context]),
    if (defect == 'unknownCallback') ('onInitialize', []),
  ];
  final references = <_Method>[];
  final definitions = <_Definition>[];
  const install = _Method(_multidex, 'install', [_context]);
  const wrongInstall = _Method(_sdk, 'install', [_context]);
  references.addAll([install, wrongInstall]);
  final constructor = _Method(owner, '<init>');
  final superConstructor = _Method(superclass, '<init>');
  references.addAll([constructor, superConstructor]);
  if (defect != 'missingConstructor') {
    definitions.add(
      _Definition(
        constructor,
        (pool) => [
          if (defect == 'extraInitialization') 0x0012,
          ...pool.invoke(0x70, superConstructor, [0], rangeInvokes),
          0x000e,
        ],
        flags: defect == 'wrongConstructorFlags' ? 1 : 0x10001,
        direct: true,
      ),
    );
  }
  for (final (name, parameters) in callbacks) {
    final method = _Method(owner, name, parameters);
    final superclassMethod = _Method(superclass, name, parameters);
    references.addAll([method, superclassMethod]);
    final incoming = parameters.length + 1;
    final isAttach = name == 'attachBaseContext';
    final isCreate = name == 'onCreate';
    definitions.add(
      _Definition(
        method,
        (pool) => [
          ...pool.invoke(
            isCreate && defect == 'wrongInvoke' ? 0x6e : 0x6f,
            isCreate && defect == 'wrongSuperMethod'
                ? method
                : superclassMethod,
            isAttach && defect == 'wrongReceiver'
                ? [1, 0]
                : List.generate(incoming, (i) => i),
            rangeInvokes,
          ),
          if (isAttach && multidexReceiver != null)
            ...pool.invoke(
              0x71,
              defect == 'wrongInstallTarget' ? wrongInstall : install,
              defect == 'wrongInstallArity' ? [0, 1] : [multidexReceiver],
              rangeInvokes,
            ),
          0x000e,
        ],
        flags: isCreate && defect == 'native'
            ? 0x101
            : isCreate && defect == 'abstractMethod'
            ? 0x401
            : isAttach
            ? 4
            : 1,
        registers: isCreate && defect == 'wrongRegisters' ? 2 : incoming,
        ins: isCreate && defect == 'wrongIns' ? 0 : incoming,
        outs: isCreate && defect == 'wrongOuts' ? 0 : incoming,
        hasCode: !(isCreate && {'native', 'abstractMethod'}.contains(defect)),
        tries: isCreate && defect == 'tries',
      ),
    );
  }
  if (defect == 'clinit') {
    definitions.add(
      _Definition(
        _Method(owner, '<clinit>'),
        (_) => [0x000e],
        flags: 0x10008,
        direct: true,
        registers: 0,
        ins: 0,
        outs: 0,
      ),
    );
  }
  final sdkMethods = [
    for (var i = 0; i <= revision; i++) _Method(_sdk, 'revision$i'),
  ];
  final externalFields = <_Field>[
    if (dependency == 'fieldType') _Field(_external, 'application', owner),
  ];
  if (dependency == 'methodParameter') {
    references.add(_Method(_external, 'consume', [owner]));
  }
  if (dependency == 'methodReturn') {
    references.add(_Method(_external, 'application', [], owner));
  }
  final observer = _Definition(
    const _Method(_external, 'observe'),
    (pool) => [
      0x0012, // Initialize v0 to zero/null before instructions that read it.
      if (dependency == 'cast') ...[0x001f, pool.types[owner]!],
      if (dependency == 'instanceOf') ...[0x0020, pool.types[owner]!],
      if (dependency == 'constClass') ...[0x001c, pool.types[owner]!],
      if (dependency == 'allocation') ...[0x0022, pool.types[owner]!],
      if (dependency == 'array') ...[0x0023, pool.types['[$owner']!],
      if (dependency == 'filledArray') ...[0x0024, pool.types['[$owner']!, 0],
      if (dependency == 'methodInvoke')
        ...pool.invoke(0x6e, _Method(owner, 'onCreate'), [0], false),
      0x000e,
    ],
    flags: 9,
    direct: true,
    registers: 1,
    ins: 0,
    outs: 1,
  );
  final classes = <_Class>[
    _Class(_sdk, _object, [
      for (final method in sdkMethods)
        _Definition(
          method,
          (_) => [...List.filled(revision, 0), 0x000e],
          flags: 9,
          direct: true,
          registers: 0,
          ins: 0,
          outs: 0,
        ),
    ]),
    if (defineWrapper)
      _Class(
        owner,
        defect == 'missingSuperclass' ? null : superclass,
        definitions,
        flags: defect == 'abstractClass' ? 0x401 : 1,
        interfaces: defect == 'interfaces' ? ['Lexample/Marker;'] : [],
        fields: defect == 'fields' ? [_Field(owner, 'state', 'I')] : [],
      ),
    _Class(_external, dependency == 'superclass' ? owner : _object, [
      observer,
    ], fields: externalFields),
  ];
  references.addAll([
    for (final classDef in classes)
      for (final definition in classDef.methods) definition.method,
  ]);
  return _buildDex(
    classes,
    references,
    owner: owner,
    version: version,
    revision: revision,
    extraTypes: [
      owner,
      '[$owner',
      for (var i = 0; i < revision; i++) 'La/channel/sdk/Marker$i;',
    ],
    handle: dependency == 'handle'
        ? (6, constructor)
        : dependency == 'unrelatedHandle'
        ? (4, sdkMethods.first)
        : null,
  );
}

Uint8List _baseDex({
  String owner = _tw,
  String superclass = 'Landroid/app/Application;',
}) {
  final constructor = _Method(owner, '<init>');
  final superConstructor = _Method(superclass, '<init>');
  return _buildDex(
    [
      _Class(owner, superclass, [
        _Definition(
          constructor,
          (pool) => [
            ...pool.invoke(0x70, superConstructor, [0], false),
            0x000e,
          ],
          flags: 0x10001,
          direct: true,
        ),
      ]),
    ],
    [constructor, superConstructor],
    owner: owner,
    version: '037',
    revision: 0,
    extraTypes: [],
  ).bytes;
}

_Fixture _buildDex(
  List<_Class> classes,
  List<_Method> references, {
  required String owner,
  required String version,
  required int revision,
  required List<String> extraTypes,
  (int, _Method)? handle,
}) {
  final methods = <String, _Method>{
    for (final m in references) m.key: m,
  }.values.toList();
  final fields = [for (final c in classes) ...c.fields];
  final types = <String>{
    ...extraTypes,
    for (final c in classes) ...[
      c.name,
      if (c.superclass != null) c.superclass!,
      ...c.interfaces,
    ],
    for (final m in methods) ...[m.owner, m.returns, ...m.parameters],
    for (final f in fields) ...[f.owner, f.type],
  }.toList()..sort();
  final strings = <String>{
    ...types,
    for (final m in methods) ...[m.name, m.shorty],
    for (final f in fields) f.name,
    for (var i = 0; i < revision; i++) 'A channel revision $i',
  }.toList()..sort();
  final stringIndexes = {
    for (var i = 0; i < strings.length; i++) strings[i]: i,
  };
  final typeIndexes = {for (var i = 0; i < types.length; i++) types[i]: i};
  final protos =
      <String, _Method>{
        for (final m in methods) m.prototype: m,
      }.values.toList()..sort((a, b) {
        var order = typeIndexes[a.returns]!.compareTo(typeIndexes[b.returns]!);
        if (order != 0) return order;
        for (
          var i = 0;
          i < a.parameters.length && i < b.parameters.length;
          i++
        ) {
          order = typeIndexes[a.parameters[i]]!.compareTo(
            typeIndexes[b.parameters[i]]!,
          );
          if (order != 0) return order;
        }
        return a.parameters.length.compareTo(b.parameters.length);
      });
  final protoIndexes = {
    for (var i = 0; i < protos.length; i++) protos[i].prototype: i,
  };
  methods.sort((a, b) {
    var order = typeIndexes[a.owner]!.compareTo(typeIndexes[b.owner]!);
    if (order != 0) return order;
    order = stringIndexes[a.name]!.compareTo(stringIndexes[b.name]!);
    return order != 0
        ? order
        : protoIndexes[a.prototype]!.compareTo(protoIndexes[b.prototype]!);
  });
  fields.sort((a, b) {
    var order = typeIndexes[a.owner]!.compareTo(typeIndexes[b.owner]!);
    if (order != 0) return order;
    order = stringIndexes[a.name]!.compareTo(stringIndexes[b.name]!);
    return order != 0
        ? order
        : typeIndexes[a.type]!.compareTo(typeIndexes[b.type]!);
  });
  classes.sort((a, b) => typeIndexes[a.name]!.compareTo(typeIndexes[b.name]!));
  final methodIndexes = {
    for (var i = 0; i < methods.length; i++) methods[i].key: i,
  };
  final fieldIndexes = {
    for (var i = 0; i < fields.length; i++) fields[i].key: i,
  };
  final pool = _Pool(typeIndexes, methodIndexes);
  const stringIds = 112;
  final typeIds = stringIds + strings.length * 4;
  final protoIds = typeIds + types.length * 4;
  final fieldIds = protoIds + protos.length * 12;
  final methodIds = fieldIds + fields.length * 8;
  final classDefs = methodIds + methods.length * 8;
  final dataOffset = classDefs + classes.length * 32;
  final data = List<int>.filled(dataOffset, 0, growable: true);
  void align() {
    while (data.length % 4 != 0) {
      data.add(0);
    }
  }

  void append16(int value) => data.addAll([value & 255, value >> 8 & 255]);
  void append32(int value) => data.addAll([
    value & 255,
    value >> 8 & 255,
    value >> 16 & 255,
    value >> 24 & 255,
  ]);
  final stringOffsets = <int>[];
  for (final string in strings) {
    stringOffsets.add(data.length);
    data.addAll([..._uleb(string.length), ...string.codeUnits, 0]);
  }
  align();
  final typeLists = <String, int>{};
  void typeList(String key, List<String> values) {
    typeLists[key] = data.length;
    append32(values.length);
    for (final value in values) {
      append16(typeIndexes[value]!);
    }
    align();
  }

  for (final proto in protos.where((p) => p.parameters.isNotEmpty)) {
    typeList(proto.prototype, proto.parameters);
  }
  for (final c in classes.where((c) => c.interfaces.isNotEmpty)) {
    typeList(c.name, c.interfaces);
  }
  data.addAll(List.filled(revision * 20, 0));
  align();
  final allCodeOffsets = <String, int>{};
  final headers = <(int, _Definition, int)>[];
  for (final c in classes) {
    for (final definition in c.methods.where((d) => d.hasCode)) {
      align();
      final at = data.length;
      allCodeOffsets[definition.method.key] = at;
      final units = definition.body(pool);
      headers.add((at, definition, units.length));
      data.addAll(List.filled(16, 0));
      for (final unit in units) {
        append16(unit);
      }
      if (definition.tries) {
        if (units.length.isOdd) append16(0);
        append32(0);
        append16(3);
        append16(1);
        data.addAll([1, 0, 3]); // One catch-all handler at return-void.
      }
    }
  }
  final classDataOffsets = <String, int>{};
  for (final c in classes) {
    classDataOffsets[c.name] = data.length;
    final direct = c.methods.where((m) => m.direct).toList();
    final virtual = c.methods.where((m) => !m.direct).toList();
    data.addAll([
      0,
      ..._uleb(c.fields.length),
      ..._uleb(direct.length),
      ..._uleb(virtual.length),
    ]);
    var previousField = 0;
    final classFields = c.fields.toList()
      ..sort((a, b) => fieldIndexes[a.key]!.compareTo(fieldIndexes[b.key]!));
    for (final field in classFields) {
      final index = fieldIndexes[field.key]!;
      data.addAll([..._uleb(index - previousField), 1]);
      previousField = index;
    }
    for (final group in [direct, virtual]) {
      group.sort(
        (a, b) => methodIndexes[a.method.key]!.compareTo(
          methodIndexes[b.method.key]!,
        ),
      );
      var previous = 0;
      for (final definition in group) {
        final index = methodIndexes[definition.method.key]!;
        data.addAll([
          ..._uleb(index - previous),
          ..._uleb(definition.flags),
          ..._uleb(
            definition.hasCode ? allCodeOffsets[definition.method.key]! : 0,
          ),
        ]);
        previous = index;
      }
    }
  }
  align();
  int? handleAt;
  if (handle != null) {
    handleAt = data.length;
    append16(handle.$1);
    append16(0);
    append16(methodIndexes[handle.$2.key]!);
    append16(0);
  }
  final mapAt = data.length;
  final entries = <(int, int, int)>[
    (0, 1, 0),
    (1, strings.length, stringIds),
    (2, types.length, typeIds),
    (3, protos.length, protoIds),
    if (fields.isNotEmpty) (4, fields.length, fieldIds),
    (5, methods.length, methodIds),
    (6, classes.length, classDefs),
    (0x2002, strings.length, stringOffsets.first),
    if (typeLists.isNotEmpty)
      (0x1001, typeLists.length, typeLists.values.first),
    (0x2001, headers.length, headers.first.$1),
    (0x2000, classes.length, classDataOffsets.values.first),
    if (handleAt != null) (8, 1, handleAt),
    (0x1000, 1, mapAt),
  ];
  data.addAll(List.filled(4 + entries.length * 12, 0));
  final bytes = Uint8List.fromList(data), view = ByteData.sublistView(bytes);
  void u32(int at, int value) => view.setUint32(at, value, Endian.little);
  void u16(int at, int value) => view.setUint16(at, value, Endian.little);
  bytes.setRange(0, 8, [...'dex\n$version'.codeUnits, 0]);
  for (final entry in <int, int>{
    32: bytes.length,
    36: 112,
    40: 0x12345678,
    52: mapAt,
    56: strings.length,
    60: stringIds,
    64: types.length,
    68: typeIds,
    72: protos.length,
    76: protoIds,
    80: fields.length,
    84: fields.isEmpty ? 0 : fieldIds,
    88: methods.length,
    92: methodIds,
    96: classes.length,
    100: classDefs,
    104: bytes.length - dataOffset,
    108: dataOffset,
  }.entries) {
    u32(entry.key, entry.value);
  }
  for (var i = 0; i < strings.length; i++) {
    u32(stringIds + i * 4, stringOffsets[i]);
  }
  for (var i = 0; i < types.length; i++) {
    u32(typeIds + i * 4, stringIndexes[types[i]]!);
  }
  for (var i = 0; i < protos.length; i++) {
    final proto = protos[i], at = protoIds + i * 12;
    u32(at, stringIndexes[proto.shorty]!);
    u32(at + 4, typeIndexes[proto.returns]!);
    u32(at + 8, typeLists[proto.prototype] ?? 0);
  }
  for (var i = 0; i < fields.length; i++) {
    final field = fields[i], at = fieldIds + i * 8;
    u16(at, typeIndexes[field.owner]!);
    u16(at + 2, typeIndexes[field.type]!);
    u32(at + 4, stringIndexes[field.name]!);
  }
  for (var i = 0; i < methods.length; i++) {
    final method = methods[i], at = methodIds + i * 8;
    u16(at, typeIndexes[method.owner]!);
    u16(at + 2, protoIndexes[method.prototype]!);
    u32(at + 4, stringIndexes[method.name]!);
  }
  final classOffsets = <String, int>{};
  for (var i = 0; i < classes.length; i++) {
    final c = classes[i], at = classDefs + i * 32;
    classOffsets[c.name] = at;
    u32(at, typeIndexes[c.name]!);
    u32(at + 4, c.flags);
    u32(at + 8, c.superclass == null ? 0xffffffff : typeIndexes[c.superclass]!);
    u32(at + 12, typeLists[c.name] ?? 0);
    u32(at + 16, 0xffffffff);
    u32(at + 24, classDataOffsets[c.name]!);
  }
  for (final (at, definition, units) in headers) {
    u16(at, definition.registers);
    u16(at + 2, definition.ins);
    u16(at + 4, definition.outs);
    u16(at + 6, definition.tries ? 1 : 0);
    u32(at + 12, units);
  }
  u32(mapAt, entries.length);
  for (var i = 0; i < entries.length; i++) {
    final entry = entries[i], at = mapAt + 4 + i * 12;
    u16(at, entry.$1);
    u32(at + 4, entry.$2);
    u32(at + 8, entry.$3);
  }
  _digests(bytes);
  return _Fixture(
    bytes,
    {
      for (final definition
          in classes.where((c) => c.name == owner).expand((c) => c.methods))
        if (definition.hasCode)
          definition.method.name: allCodeOffsets[definition.method.key]!,
    },
    classOffsets,
    classDataOffsets,
    methodIndexes,
    typeIndexes,
    stringIndexes,
  );
}

List<int> _uleb(int value) {
  final bytes = <int>[];
  do {
    final byte = value & 127;
    value >>= 7;
    bytes.add(byte | (value == 0 ? 0 : 128));
  } while (value != 0);
  return bytes;
}

void _digests(Uint8List bytes) {
  bytes.setRange(
    12,
    32,
    crypto.sha1.convert(Uint8List.sublistView(bytes, 32)).bytes,
  );
  var a = 1, b = 0;
  for (var i = 12; i < bytes.length; i++) {
    a = (a + bytes[i]) % 65521;
    b = (b + a) % 65521;
  }
  ByteData.sublistView(bytes).setUint32(8, b * 65536 + a, Endian.little);
}
