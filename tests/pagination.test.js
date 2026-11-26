import test from 'node:test';
import assert from 'node:assert';
import { paginate } from '../js/pagination.js';

test('paginate windows and clamps', () => {
  assert.deepStrictEqual(paginate(563, 1, 20), { page: 1, pages: 29, start: 0, end: 20 });
  assert.strictEqual(paginate(563, 99, 20).page, 29);
  assert.strictEqual(paginate(563, 0, 20).page, 1);
});

test('"all" shows everything on one page, even with no results', () => {
  assert.deepStrictEqual(paginate(563, 3, 'all'), { page: 1, pages: 1, start: 0, end: 563 });
  assert.strictEqual(paginate(0, 1, 'all').pages, 1);
});
