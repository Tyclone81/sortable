import test from 'node:test';
import assert from 'node:assert';
import { filterRows, parseQuery } from '../js/search.js';

const names = (rows, q, field) => filterRows(rows, q, field).map(r => r.name);

test('search is a case-insensitive substring match on name', () => {
  const rows = [{ name: 'b' }, { name: 'a' }, { name: 'c' }];
  assert.deepStrictEqual(names(rows, ' A '), ['a']);
});

test('operators: exclude, fuzzy, phrase', () => {
  const r = [{ name: 'Batman' }, { name: 'Iron Man' }, { name: 'Superman' }];
  assert.deepStrictEqual(names(r, 'man -bat'), ['Iron Man', 'Superman']);
  assert.deepStrictEqual(names(r, '~batmn'), ['Batman']);
  assert.deepStrictEqual(names(r, '"iron man"'), ['Iron Man']);
});

test('numeric operators skip missing values', () => {
  const r = [{ name: 'a', height: 200 }, { name: 'b', height: 100 }, { name: 'c', height: NaN }];
  assert.deepStrictEqual(names(r, 'height>150'), ['a']);
  assert.deepStrictEqual(names(r, 'height<=100'), ['b']);
  assert.deepStrictEqual(names(r, 'height=200'), ['a']);
  assert.deepStrictEqual(names(r, 'height!=200'), ['b']);
});

test('field selection', () => {
  const r = [{ name: 'x', race: 'Alien' }, { name: 'y', race: 'Human' }];
  assert.deepStrictEqual(names(r, 'alien', 'name'), []);
  assert.deepStrictEqual(names(r, 'alien', 'race'), ['x']);
  assert.deepStrictEqual(names(r, 'alien', 'all'), ['x']);
  assert.strictEqual(parseQuery('a -b ~c height>1').num.length, 1);
});
