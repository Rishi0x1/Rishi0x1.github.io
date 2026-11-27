/* Small DOM helpers used everywhere. */

export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

/** Escape text before putting it inside an HTML template string. */
export const esc = (value = '') =>
  String(value).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

/** True on devices with a precise pointer (mouse / trackpad). */
export const hasFinePointer = () => matchMedia('(hover: hover) and (pointer: fine)').matches;
