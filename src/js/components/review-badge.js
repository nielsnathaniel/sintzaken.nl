import { SITE } from '../data/site-config.js';

export function reviewBadge() {
  const { score, count, url } = SITE.reviews;
  if (!score || !count) return '';
  const inner = `<span class="stars" aria-hidden="true">★★★★★</span><span>${score} / 10 &middot; ${count} reviews</span>`;
  return url
    ? `<a class="review-badge" href="${url}" target="_blank" rel="noopener">${inner}</a>`
    : `<span class="review-badge">${inner}</span>`;
}
