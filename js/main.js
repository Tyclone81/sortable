// Entry point: wires state, logic and views together. Contains no business logic itself.
import { COLUMNS } from './config.js';
import { fetchHeroes } from './data.js';
import { filterRows } from './search.js';
import { sortRows } from './sort.js';
import { state } from './state.js';
import { readUrl, writeUrl } from './url.js';
import { initTheme } from './theme.js';
import { buildHead, renderRows, updateSortIndicators } from './table.js';
import { paginate, renderPager } from './pagination.js';
import { buildColumnMenu } from './columns.js';
import { initDetail, openDetail } from './detail.js';
import { setStatus, showLoadError } from './status.js';
import { $ } from './utils.js';

/** Filter + sort the full dataset according to the current state. */
function currentRows() {
  const col = COLUMNS.find(c => c.key === state.sortKey);
  return sortRows(filterRows(state.rows, state.query, state.field), state.sortKey, col.type, state.dir);
}

function render() {
  const sorted = currentRows();
  const win = paginate(sorted.length, state.page, state.pageSize);
  state.page = win.page;

  renderRows(sorted.slice(win.start, win.end), showDetail);
  updateSortIndicators();
  renderPager(win.page, win.pages, sorted.length);
  setStatus(sorted.length ? '' : 'No heroes match your search.');
  writeUrl();
}

function showDetail(row) {
  state.hero = row.raw.id;
  openDetail(row);
  writeUrl();
}

function onSort(col) {
  const key = col.sortKey || col.key;
  if (state.sortKey === key) state.dir = state.dir === 'asc' ? 'desc' : 'asc';
  else { state.sortKey = key; state.dir = 'asc'; }
  state.page = 1;
  render();
}

function rebuildTable() {
  buildHead(onSort);
  render();
}

async function load() {
  setStatus('Loading…');
  try {
    state.rows = await fetchHeroes();
    render();
    const linked = state.hero && state.rows.find(r => r.raw.id === state.hero);
    if (linked) openDetail(linked); else state.hero = null;
  } catch (err) {
    showLoadError(err, load);
  }
}

function bindControls() {
  $('search').addEventListener('input', e => { state.query = e.target.value; state.page = 1; render(); });
  $('search-field').addEventListener('change', e => { state.field = e.target.value; state.page = 1; render(); });
  $('page-size').addEventListener('change', e => {
    state.pageSize = e.target.value === 'all' ? 'all' : Number(e.target.value);
    state.page = 1;
    render();
  });
  $('prev').addEventListener('click', () => { state.page--; render(); });
  $('next').addEventListener('click', () => { state.page++; render(); });
}

// ---- boot ----
initTheme();
readUrl();
$('search').value = state.query;
$('search-field').value = state.field;
$('page-size').value = String(state.pageSize);
buildHead(onSort);
buildColumnMenu(rebuildTable);
initDetail(() => { state.hero = null; writeUrl(); });
bindControls();
load();
