// Pagination maths and the pager UI.
import { $ } from './utils.js';

/** Work out the page window. Returns the clamped page, page count and slice bounds. */
export function paginate(total, page, pageSize) {
  const size = pageSize === 'all' ? Math.max(total, 1) : pageSize;
  const pages = Math.max(1, Math.ceil(total / size));
  const current = Math.min(Math.max(page, 1), pages);
  const start = (current - 1) * size;
  return { page: current, pages, start, end: start + size };
}

export function renderPager(page, pages, total) {
  $('page-info').textContent = `Page ${page} of ${pages} · ${total} results`;
  $('prev').disabled = page <= 1;
  $('next').disabled = page >= pages;
}
