// Loading / error / empty-state message line.
import { $ } from './utils.js';

export function setStatus(text, isError = false) {
  const el = $('status');
  el.className = isError ? 'error' : '';
  el.textContent = text;
  return el;
}

export function showLoadError(err, onRetry) {
  const el = setStatus('Failed to load data (' + err.message + '). ', true);
  const retry = document.createElement('button');
  retry.type = 'button';
  retry.textContent = 'Retry';
  retry.addEventListener('click', onRetry);
  el.appendChild(retry);
}
