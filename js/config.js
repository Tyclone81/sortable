// Static configuration: data source, column definitions and searchable fields.
import { cap } from './utils.js';

export const API_URL = 'https://rawcdn.githack.com/akabab/superhero-api/0.2.0/api/all.json';

export const STATS = ['intelligence', 'strength', 'speed', 'durability', 'power', 'combat'];

export const PAGE_SIZES = [10, 20, 50, 100];
export const DEFAULT_PAGE_SIZE = 20;

// type: 'text' | 'num' | 'icon' | 'alignment'
export const COLUMNS = [
  { key: 'icon', label: 'Icon', type: 'icon', sortKey: 'name' },
  { key: 'name', label: 'Name', type: 'text' },
  { key: 'fullName', label: 'Full Name', type: 'text' },
  ...STATS.map(s => ({ key: s, label: cap(s), type: 'num' })),
  { key: 'race', label: 'Race', type: 'text' },
  { key: 'gender', label: 'Gender', type: 'text' },
  { key: 'height', label: 'Height', type: 'num' },
  { key: 'weight', label: 'Weight', type: 'num' },
  { key: 'placeOfBirth', label: 'Place of Birth', type: 'text' },
  { key: 'alignment', label: 'Alignment', type: 'alignment' },
];

// Fields the free-text search can look at.
export const TEXT_FIELDS = ['name', 'fullName', 'race', 'gender', 'placeOfBirth', 'alignment'];
export const SEARCH_FIELDS = Object.fromEntries([
  ...TEXT_FIELDS.map(k => [k, [k]]),
  ['all', TEXT_FIELDS],
]);

// Fields numeric operators (height>180) can compare.
export const NUM_FIELDS = [...STATS, 'height', 'weight'];
