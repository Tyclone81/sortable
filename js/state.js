// The single source of truth for what the user is looking at.
import { COLUMNS, DEFAULT_PAGE_SIZE } from './config.js';

export const state = {
  rows: [],
  query: '',
  field: 'name',
  sortKey: 'name',
  dir: 'asc',
  pageSize: DEFAULT_PAGE_SIZE,
  page: 1,
  hero: null, // id of the open profile card
  hidden: new Set(JSON.parse(localStorage.getItem('hiddenCols') || '[]')),
};

export const visibleCols = () => COLUMNS.filter(c => !state.hidden.has(c.key));

export const saveHiddenCols = () =>
  localStorage.setItem('hiddenCols', JSON.stringify([...state.hidden]));
