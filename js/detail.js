// Hero profile card (a <dialog>). Pure view code: it receives a row and draws it.
import { STATS } from './config.js';
import { $, cap, isMissing } from './utils.js';

const show = v =>
  isMissing(v) ? '—'
    : Array.isArray(v) ? v.filter(x => !isMissing(x)).join(', ') || '—'
    : v;

function el(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text !== undefined) e.textContent = text;
  return e;
}

export function openDetail(row) {
  const h = row.raw, dlg = $('detail'), body = $('detail-body');
  const a = h.appearance || {}, b = h.biography || {}, w = h.work || {}, c = h.connections || {};
  body.replaceChildren();

  // Villain half of the backdrop for "bad" characters, hero half for everyone else.
  dlg.className = b.alignment === 'bad' ? 'side-villain' : 'side-hero';

  const portrait = el('img');
  portrait.alt = h.name;
  portrait.src = (h.images && (h.images.lg || h.images.md || h.images.sm || h.images.xs)) || '';
  const titles = el('div');
  titles.append(el('h2', '', h.name), el('p', 'muted', show(b.fullName)));
  const top = el('div', 'detail-top');
  top.append(portrait, titles);
  body.appendChild(top);

  const stats = el('div', 'stats');
  STATS.forEach(s => {
    const v = h.powerstats ? h.powerstats[s] : null;
    const bar = el('div', 'bar');
    const fill = el('span');
    fill.style.width = (typeof v === 'number' ? Math.min(v, 100) : 0) + '%';
    bar.appendChild(fill);
    const line = el('div', 'stat');
    line.append(el('b', '', cap(s)), bar, el('i', '', show(v)));
    stats.appendChild(line);
  });
  body.appendChild(stats);

  const dl = el('dl');
  const add = (k, v) => dl.append(el('dt', '', k), el('dd', '', show(v)));
  add('Race', a.race); add('Gender', a.gender); add('Height', a.height); add('Weight', a.weight);
  add('Eyes', a.eyeColor); add('Hair', a.hairColor);
  add('Alter egos', b.alterEgos); add('Aliases', b.aliases); add('Born', b.placeOfBirth);
  add('First appearance', b.firstAppearance); add('Publisher', b.publisher); add('Alignment', b.alignment);
  add('Occupation', w.occupation); add('Base', w.base);
  add('Groups', c.groupAffiliation); add('Relatives', c.relatives);
  body.appendChild(dl);

  if (!dlg.open) dlg.showModal();
}

/** Wire the close button, backdrop click and Esc. `onClose()` runs whenever the card closes. */
export function initDetail(onClose) {
  const dlg = $('detail');
  dlg.addEventListener('close', onClose);
  $('detail-close').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
}
