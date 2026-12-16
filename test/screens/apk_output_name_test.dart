import 'dart:convert';

import 'package:c_editor/screens/apk_export/apk_output_name.dart';
import 'package:flutter_test/flutter_test.dart';

void main() {
  test('keeps original name after the test marker and optional number', () {
    const source = 'zwdzjs2xqf_4.3.2_20261127_030944_dc41c.apk';
    expect(
      apkTestOutputName(source),
      'level_test_zwdzjs2xqf_4.3.2_20261127_030944_dc41c.apk',
    );
    expect(
      apkTestOutputName(source, index: 1),
      'level_test_1_zwdzjs2xqf_4.3.2_20261127_030944_dc41c.apk',
    );
    expect(
      apkTestOutputName(r'D:\安装包\原版.APK', index: 2),
      'level_test_2_原版.apk',
    );
  });

  test(
    'skips existing files, case variants and active partial reservations',
    () {
      expect(nextApkTestOutputName('原版.apk', const []), 'level_test_原版.apk');
      expect(
        nextApkTestOutputName('原版.apk', [
          'LEVEL_TEST_原版.APK',
          'level_test_1_原版.apk.partial',
          'level_test_2_原版.apk',
        ]),
        'level_test_3_原版.apk',
      );
    },
  );

  test('keeps complete Unicode characters and room for the partial suffix', () {
    final name = apkTestOutputName('${'🌴关卡' * 100}.apk', index: 12);
    expect(name, startsWith('level_test_12_'));
    expect(name, endsWith('.apk'));
    expect(utf8.encode('$name.partial').length, lessThanOrEqualTo(255));
    expect(name.contains('\uFFFD'), isFalse);
    expect(apkTestOutputName('?.apk'), 'level_test__.apk');
    expect(() => apkTestOutputName('a.apk', index: -1), throwsArgumentError);
  });
}
