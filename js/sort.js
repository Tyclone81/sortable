// Sorting logic (pure functions).
import { isMissing } from './utils.js';

/** Missing values always sort last, regardless of direction. */
export function compare(a, b, key, type, dir) {
  const x = a[key], y = b[key];
  const mx = isMissing(x), my = isMissing(y);
  if (mx || my) return mx === my ? 0 : mx ? 1 : -1;
  const c = type === 'num'
    ? x - y
    : String(x).localeCompare(String(y), undefined, { sensitivity: 'base', numeric: true });
  return dir === 'asc' ? c : -c;
}

/** Stable sort: equal values keep their original order. */
export function sortRows(rows, key, type, dir) {
  return rows
    .map((r, i) => [r, i])
    .sort((p, q) => compare(p[0], q[0], key, type, dir) || p[1] - q[1])
    .map(p => p[0]);
}
