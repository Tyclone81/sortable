// Table view: header, body rows and cells. Knows nothing about sorting or searching rules.
import { isMissing } from './utils.js';
import { state, visibleCols } from './state.js';
import { $ } from './utils.js';

/** (Re)build the header. `onSort(col)` is called when a header is clicked. */
export function buildHead(onSort) {
  const tr = $('head-row');
  tr.replaceChildren();
  visibleCols().forEach(col => {
    const th = document.createElement('th');
    th.scope = 'col';
    th.dataset.key = col.key;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = col.label;
    btn.addEventListener('click', () => onSort(col));
    th.appendChild(btn);
    tr.appendChild(th);
  });
}

function buildCell(col, row) {
  const td = document.createElement('td');
  if (col.type === 'icon') {
    const img = document.createElement('img');
    img.loading = 'lazy';
    img.alt = row.name || 'hero';
    if (row.icon) img.src = row.icon;
    td.appendChild(img);
    return td;
  }
  const v = row[col.key];
  if (isMissing(v)) { td.textContent = '—'; td.className = 'missing'; return td; }
  if (col.key === 'height') td.textContent = row.heightText;
  else if (col.key === 'weight') td.textContent = row.weightText;
  else if (col.type === 'alignment') {
    const s = document.createElement('span');
    s.className = 'badge ' + v;
    s.textContent = v;
    td.appendChild(s);
  } else td.textContent = v;
  if (col.type === 'num') td.classList.add('num');
  return td;
}

/** Render the given rows. `onOpen(row)` is called on click / Enter. */
export function renderRows(rows, onOpen) {
  const cols = visibleCols();
  $('heroes').querySelector('tbody').replaceChildren(...rows.map(r => {
    const tr = document.createElement('tr');
    tr.tabIndex = 0;
    tr.title = 'Click for the full profile';
    cols.forEach(c => tr.appendChild(buildCell(c, r)));
    tr.addEventListener('click', () => onOpen(r));
    tr.addEventListener('keydown', e => { if (e.key === 'Enter') onOpen(r); });
    return tr;
  }));
}

/** Show the ▲ / ▼ marker on the sorted column via aria-sort. */
export function updateSortIndicators() {
  document.querySelectorAll('#head-row th').forEach(th => {
    if (th.dataset.key === state.sortKey)
      th.setAttribute('aria-sort', state.dir === 'asc' ? 'ascending' : 'descending');
    else th.removeAttribute('aria-sort');
  });
}
