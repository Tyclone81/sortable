// Search logic (pure functions): query parsing, fuzzy matching and row filtering.
//
// Query syntax (space separated):
//   man   "iron man"   -villain   ~batmn   height>180   strength>=90   speed!=50
import { NUM_FIELDS, SEARCH_FIELDS } from './config.js';
import { isMissing } from './utils.js';

const NUM_RE = new RegExp(
  '^(' + NUM_FIELDS.join('|') + ')(>=|<=|!=|=|>|<)(\\d+(?:\\.\\d+)?)$', 'i');

const NUM_OPS = {
  '=': (a, b) => a === b, '!=': (a, b) => a !== b, '>': (a, b) => a > b,
  '<': (a, b) => a < b, '>=': (a, b) => a >= b, '<=': (a, b) => a <= b,
};

export function parseQuery(q) {
  const tokens = q.match(/"[^"]*"|\S+/g) || [];
  const out = { include: [], exclude: [], fuzzy: [], num: [] };
  tokens.forEach(t => {
    let m;
    if ((m = t.match(NUM_RE))) {
      const key = NUM_FIELDS.find(k => k.toLowerCase() === m[1].toLowerCase());
      out.num.push({ key, op: m[2], value: parseFloat(m[3]) });
    } else if (t[0] === '-' && t.length > 1) {
      out.exclude.push(t.slice(1).replace(/"/g, '').toLowerCase());
    } else if (t[0] === '~' && t.length > 1) {
      out.fuzzy.push(t.slice(1).replace(/"/g, '').toLowerCase());
    } else {
      const v = t.replace(/"/g, '').trim().toLowerCase();
      if (v) out.include.push(v);
    }
  });
  return out;
}

export function editDistance(a, b) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++)
      d[i][j] = Math.min(
        d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length][b.length];
}

export function fuzzyMatch(term, text) {
  if (text.includes(term)) return true;
  const max = Math.max(1, Math.floor(term.length / 4));
  return text.split(/[^a-z0-9]+/).some(w => w && editDistance(term, w) <= max);
}

function matchRow(row, p, keys) {
  const text = keys.filter(k => !isMissing(row[k])).map(k => String(row[k]).toLowerCase()).join(' | ');
  return p.include.every(t => text.includes(t)) &&
    !p.exclude.some(t => text.includes(t)) &&
    p.fuzzy.every(t => fuzzyMatch(t, text)) &&
    // numeric comparisons never match rows with a missing value
    p.num.every(n => !isMissing(row[n.key]) && NUM_OPS[n.op](row[n.key], n.value));
}

export function filterRows(rows, q, field = 'name') {
  const p = parseQuery(q);
  if (!p.include.length && !p.exclude.length && !p.fuzzy.length && !p.num.length) return rows;
  const keys = SEARCH_FIELDS[field] || SEARCH_FIELDS.name;
  return rows.filter(r => matchRow(r, p, keys));
}
