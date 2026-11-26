// "Columns" menu: show / hide table columns (remembered in localStorage).
import { COLUMNS } from './config.js';
import { saveHiddenCols, state, visibleCols } from './state.js';
import { $ } from './utils.js';

/** `onChange()` runs after a column is toggled so the table can be rebuilt. */
export function buildColumnMenu(onChange) {
  const box = $('col-list');
  COLUMNS.forEach(col => {
    const label = document.createElement('label');
    const cb = document.createElement('input');
    cb.type = 'checkbox';
    cb.checked = !state.hidden.has(col.key);
    cb.addEventListener('change', () => {
      if (cb.checked) state.hidden.delete(col.key);
      else if (visibleCols().length > 1) state.hidden.add(col.key);
      else cb.checked = true; // always keep at least one column
      saveHiddenCols();
      onChange();
    });
    label.append(cb, ' ' + col.label);
    box.appendChild(label);
  });
}
