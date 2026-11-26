import test from 'node:test';
import assert from 'node:assert';
import { sortRows } from '../js/sort.js';

const rows = [
  { name: 'b', race: null, height: 10 },
  { name: 'a', race: 'Human', height: NaN },
  { name: 'c', race: 'Alien', height: 30 },
];
const names = (key, type, dir) => sortRows(rows, key, type, dir).map(r => r.name);

test('missing last in both directions (text)', () => {
  assert.deepStrictEqual(names('race', 'text', 'asc'), ['c', 'a', 'b']);
  assert.deepStrictEqual(names('race', 'text', 'desc'), ['a', 'c', 'b']);
});

test('numeric sort with missing last', () => {
  assert.deepStrictEqual(names('height', 'num', 'asc'), ['b', 'c', 'a']);
  assert.deepStrictEqual(names('height', 'num', 'desc'), ['c', 'b', 'a']);
});

test('numbers sort numerically, not alphabetically', () => {
  const r = [{ n: 9 }, { n: 100 }, { n: 20 }];
  assert.deepStrictEqual(sortRows(r, 'n', 'num', 'asc').map(x => x.n), [9, 20, 100]);
});
