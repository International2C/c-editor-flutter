import 'package:c_editor/data/placement_json_preserver.dart';
import 'package:flutter_test/flutter_test.dart';

void main() {
  test('merges nested placement coordinates without merging array indexes', () {
    final item = Object();
    final original = <String, dynamic>{
      'UnknownModuleOption': {'enabled': true},
      'Placements': [
        {
          'Location': {
            'x': 0,
            'y': 1,
            'UnknownLocationOption': {
              'offsets': [4, 5],
            },
          },
          'Position': {'mX': 2, 'mY': 3, 'UnknownPositionOption': 8},
          'Types': ['old', 'obsolete'],
        },
      ],
    };
    final preserver = PlacementJsonPreserver<Object>(
      moduleJson: original,
      items: [item],
      fieldName: 'Placements',
      itemFields: {'Location', 'Position', 'Types'},
    );
    final encoded = preserver.encode(
      moduleJson: {},
      items: [item],
      itemJson: (_) => {
        'Location': {'x': 6, 'y': 7},
        'Position': {'mX': 8, 'mY': 9},
        'Types': ['new'],
      },
    );
    expect(encoded, {
      'UnknownModuleOption': {'enabled': true},
      'Placements': [
        {
          'Location': {
            'x': 6,
            'y': 7,
            'UnknownLocationOption': {
              'offsets': [4, 5],
            },
          },
          'Position': {'mX': 8, 'mY': 9, 'UnknownPositionOption': 8},
          'Types': ['new'],
        },
      ],
    });
    expect((original['Placements'] as List).single['Location']['x'], 0);
  });

  test(
    'copies metadata independently and follows items when order changes',
    () {
      final first = Object();
      final second = Object();
      final copy = Object();
      final preserver = PlacementJsonPreserver<Object>(
        moduleJson: {
          'Placements': [
            {
              'GridX': 0,
              'Metadata': {
                'flags': [1, 2],
              },
            },
            {
              'GridX': 1,
              'Metadata': {
                'flags': [3],
              },
            },
          ],
        },
        items: [first, second],
        fieldName: 'Placements',
        itemFields: {'GridX'},
      );
      preserver.copyExtras(first, copy);
      final encoded = preserver.encode(
        moduleJson: {},
        items: [second, copy, first],
        itemJson: (item) => {'GridX': identical(item, second) ? 5 : 6},
      );
      final items = encoded['Placements'] as List;
      expect(items[0]['Metadata'], {
        'flags': [3],
      });
      expect(items[1]['Metadata'], {
        'flags': [1, 2],
      });
      expect(items[2]['Metadata'], {
        'flags': [1, 2],
      });
      (items[1]['Metadata']['flags'] as List).add(9);
      expect(items[2]['Metadata'], {
        'flags': [1, 2],
      });
      expect(preserver.encodeItem(copy, {}), {
        'Metadata': {
          'flags': [1, 2],
        },
      });
    },
  );
}
