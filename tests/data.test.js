import test from 'node:test';
import assert from 'node:assert';
import { parseHeight, parseWeight, normalize } from '../js/data.js';
import { isMissing } from '../js/utils.js';

test('parsers convert units and treat zero as missing', () => {
  assert.strictEqual(parseHeight('203 cm'), 203);
  assert.strictEqual(parseHeight('1.5 meters'), 150);
  assert.strictEqual(parseWeight('441 kg'), 441);
  assert.strictEqual(parseWeight('90,000 tons'), 90000000);
  assert.ok(Number.isNaN(parseWeight('-')));
  assert.ok(Number.isNaN(parseWeight('0 kg')));
});

test('isMissing', () => {
  [null, undefined, '', '-', NaN].forEach(v => assert.ok(isMissing(v)));
  assert.ok(!isMissing(0));
});

test('normalize handles short height array', () => {
  const r = normalize({ name: 'X', appearance: { height: ['-'], weight: ['1 lb', '1 kg'] }, biography: {}, powerstats: {} });
  assert.ok(isMissing(r.height));
  assert.strictEqual(r.weight, 1);
});
