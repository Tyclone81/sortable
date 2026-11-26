// Light / dark theme toggle. (index.html sets the initial theme before first paint.)
import { $ } from './utils.js';

export function initTheme() {
  const root = document.documentElement;
  const apply = t => {
    root.dataset.theme = t;
    $('theme-toggle').textContent = t === 'dark' ? '☀ Light' : '🌙 Dark';
  };
  $('theme-toggle').addEventListener('click', () => {
    const t = root.dataset.theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('theme', t);
    apply(t);
  });
  apply(root.dataset.theme || 'dark');
}
