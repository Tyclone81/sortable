// Tiny helpers shared by every module. No DOM, no state.

/** A value counts as "missing" if it is null/undefined, blank, "-" or NaN. */
export const isMissing = v =>
  v == null ||
  (typeof v === 'string' && (v.trim() === '' || v.trim() === '-')) ||
  (typeof v === 'number' && Number.isNaN(v));

export const cap = s => s[0].toUpperCase() + s.slice(1);

/** Shorthand for document.getElementById. */
export const $ = id => document.getElementById(id);
