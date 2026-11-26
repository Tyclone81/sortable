// Data layer: fetching the API and turning raw records into flat, sortable rows.
import { API_URL, STATS } from './config.js';

export async function fetchHeroes() {
  const res = await fetch(API_URL);
  if (!res.ok) throw new Error('HTTP ' + res.status);
  return (await res.json()).map(normalize);
}

// Parse "203 cm" / "1.5 meters" -> cm ; "441 kg" / "90,000 tons" -> kg
function parseMeasure(text, units) {
  if (typeof text !== 'string') return NaN;
  const m = text.replace(/,/g, '').trim().match(/^(\d+(?:\.\d+)?)\s*([a-z]+)$/i);
  if (!m) return NaN;
  const factor = units[m[2].toLowerCase()];
  return factor === undefined ? NaN : parseFloat(m[1]) * factor;
}

// The dataset uses "0 cm" / "0 kg" as a placeholder for unknown, so 0 counts as missing.
const positive = n => (n > 0 ? n : NaN);
export const parseHeight = t => positive(parseMeasure(t, { cm: 1, meters: 100, m: 100 }));
export const parseWeight = t => positive(parseMeasure(t, { kg: 1, tons: 1000, ton: 1000 }));

/** Flatten one API record into the row shape used by the table. */
export function normalize(h) {
  const a = h.appearance || {}, b = h.biography || {}, p = h.powerstats || {};
  const hText = (a.height || [])[1], wText = (a.weight || [])[1];
  const row = {
    raw: h, // untouched record, used by the profile card
    icon: h.images && h.images.xs,
    name: h.name,
    fullName: b.fullName,
    race: a.race,
    gender: a.gender,
    height: parseHeight(hText),
    heightText: hText,
    weight: parseWeight(wText),
    weightText: wText,
    placeOfBirth: b.placeOfBirth,
    alignment: b.alignment,
  };
  STATS.forEach(s => { row[s] = typeof p[s] === 'number' ? p[s] : NaN; });
  return row;
}
