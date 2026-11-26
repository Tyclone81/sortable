// URL persistence: the current view is mirrored in the query string so it can be shared.
import { COLUMNS, DEFAULT_PAGE_SIZE, PAGE_SIZES, SEARCH_FIELDS } from './config.js';
import { state } from './state.js';

export function readUrl() {
  const p = new URLSearchParams(location.search);
  if (p.has('q')) state.query = p.get('q');
  if (SEARCH_FIELDS[p.get('field')]) state.field = p.get('field');
  if (COLUMNS.some(c => c.key === p.get('sort'))) state.sortKey = p.get('sort');
  if (p.get('dir') === 'desc') state.dir = 'desc';
  if (PAGE_SIZES.map(String).includes(p.get('size'))) state.pageSize = Number(p.get('size'));
  else if (p.get('size') === 'all') state.pageSize = 'all';
  if (p.has('hero')) state.hero = parseInt(p.get('hero'), 10);
  const pg = parseInt(p.get('page'), 10);
  if (pg > 0) state.page = pg;
}

export function writeUrl() {
  const p = new URLSearchParams();
  if (state.query) p.set('q', state.query);
  if (state.field !== 'name') p.set('field', state.field);
  if (state.sortKey !== 'name') p.set('sort', state.sortKey);
  if (state.dir !== 'asc') p.set('dir', state.dir);
  if (state.pageSize !== DEFAULT_PAGE_SIZE) p.set('size', state.pageSize);
  if (state.page !== 1) p.set('page', state.page);
  if (state.hero) p.set('hero', state.hero);
  const qs = p.toString();
  history.replaceState(null, '', qs ? '?' + qs : location.pathname);
}
