/* ==========================================================================
   icons.js — hand-drawn line-art SVG icons. They use currentColor, so they
   follow the text colour in both themes and when a tile inverts on hover.
   ========================================================================== */

const svg = (body, sw = 1.6) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${body}</svg>`;

export const icons = {
  // Brand mark (same as the favicon): an "R" followed by a block cursor.
  mark: `<svg viewBox="0 0 32 32" aria-hidden="true" focusable="false"><rect width="32" height="32" rx="6" fill="currentColor"/><path d="M8.5 24V8h5.75a4.25 4.25 0 0 1 0 8.5H8.5M13.5 16.5 18.5 24" fill="none" stroke="var(--bg)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><rect x="21" y="20.5" width="5" height="3.5" rx="0.6" fill="var(--accent)"/></svg>`,
  moon: svg('<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z"/>'),
  sun: svg('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'),
  download: svg('<path d="M12 4v11M7 10.5l5 5 5-5M5 20h14"/>', 1.8),
  copy: svg('<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>', 1.8),
  mail: svg('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 6 8.5 7 8.5-7"/>'),
  arrowUpRight: svg('<path d="M7 17 17 7M8 7h9v9"/>', 1.8),
  github: svg('<path d="M9 19c-4 1.3-4-2-5.6-2.5M14.6 21v-3.4a3 3 0 0 0-.8-2.2c2.7-.3 5.5-1.3 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.3 4.3 0 0 0-.1-3.2s-1-.3-3.3 1.3a11.4 11.4 0 0 0-6 0C6.6 2.7 5.6 3 5.6 3a4.3 4.3 0 0 0-.1 3.2 4.6 4.6 0 0 0-1.3 3.2c0 4.6 2.8 5.7 5.5 6a3 3 0 0 0-.8 2.2V21"/>'),
  linkedin: svg('<rect x="3" y="3" width="18" height="18" rx="2.5"/><path d="M7.5 10.5V17M7.5 7.2v.1M11.5 17v-6.5M11.5 13.2c0-1.6 1.2-2.7 2.6-2.7s2.4 1 2.4 2.7V17"/>'),
  // X (Twitter): the two crossing strokes of the X mark.
  twitter: svg('<path d="M4 4l6.6 8.8L4.3 20M20 4l-6.4 7.2M4.5 4H9l10.5 16H15Z"/>'),
  instagram: svg('<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r=".6" fill="currentColor"/>'),
};

/* Solid brand glyphs for the square social buttons in the hero. */
const solid = (body) => `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">${body}</svg>`;
export const brandIcons = {
  github: solid('<path d="M12 .5A11.5 11.5 0 0 0 .5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.69 1.25 3.35.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12 11.5 11.5 0 0 0 12 .5Z"/>'),
  linkedin: solid('<path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4V21H3ZM9.5 9.75h3.83v1.54h.05c.53-1 1.84-2.06 3.79-2.06 4.05 0 4.8 2.67 4.8 6.13V21h-4v-5.07c0-1.21-.02-2.77-1.69-2.77-1.69 0-1.95 1.32-1.95 2.68V21h-4Z"/>'),
  twitter: solid('<path d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.66l-5.21-6.82-5.97 6.82H1.68l7.73-8.84L1.25 2.25h6.83l4.71 6.23Zm-1.16 17.52h1.83L7.08 4.13H5.12Z"/>'),
  gmail: solid('<path d="M3.5 4.5h17A1.5 1.5 0 0 1 22 6v12a1.5 1.5 0 0 1-1.5 1.5H18V9.3l-6 4.5-6-4.5v10.2H3.5A1.5 1.5 0 0 1 2 18V6a1.5 1.5 0 0 1 1.5-1.5Zm.6 1.5L12 12l7.9-6Z" fill-rule="evenodd"/>'),
};

/* Skill icons, drawn in the same line-art style. */
export const skillIcons = {
  c: svg('<path d="M12 2.5 20.5 7.3v9.4L12 21.5 3.5 16.7V7.3Z"/><path d="M14.8 9.4a3.6 3.6 0 1 0 0 5.2"/>'),
  java: svg('<path d="M5 11h11v4a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5Z"/><path d="M16 12.2h1.3a2.2 2.2 0 0 1 0 4.4H15.6M8.5 3.5c-1 1.2 1 2 0 3.3M11.5 3c-1.2 1.4 1.2 2.4 0 4"/><path d="M4 22h14"/>'),
  python: svg('<path d="M12 3c-4.5 0-4.3 2-4.3 2V8h4.5v1H6s-3-.3-3 4.4S5.6 18 5.6 18H7.5v-2.3s-.1-2.7 2.6-2.7h4.5s2.5 0 2.5-2.4V5.4S17.5 3 12 3Z"/><path d="M12 21c4.5 0 4.3-2 4.3-2V16h-4.5v-1H18s3 .3 3-4.4S18.4 6 18.4 6"/><circle cx="9.6" cy="5.5" r=".5" fill="currentColor"/><circle cx="14.4" cy="18.5" r=".5" fill="currentColor"/>'),
  linux: svg('<path d="M12 2.5c-2.4 0-3.6 2-3.6 4.6 0 1.6-.6 2.8-1.7 4.3C5.3 13.3 4.5 15.4 5 17.5M12 2.5c2.4 0 3.6 2 3.6 4.6 0 1.6.6 2.8 1.7 4.3 1.4 1.9 2.2 4 1.7 6.1"/><path d="M9.5 13.5c-.6 1.3-.6 3 .3 4.2M14.5 13.5c.6 1.3.6 3-.3 4.2"/><circle cx="10.5" cy="7" r=".5" fill="currentColor"/><circle cx="13.5" cy="7" r=".5" fill="currentColor"/><path d="M11 8.8h2l-1 1.1Z"/><path d="M4 19.5c1.5-1.4 3.2-1.6 4.8-.4.9.7 1 1.9.2 2.4H5.5M20 19.5c-1.5-1.4-3.2-1.6-4.8-.4-.9.7-1 1.9-.2 2.4h3.5"/>'),
  html: svg('<path d="M4 3h16l-1.5 16L12 21l-6.5-2Z"/><path d="M15.5 7.5h-7l.4 4h6.2l-.5 4.3-2.6.9-2.6-.9-.2-1.8"/>'),
  css: svg('<path d="M4 3h16l-1.5 16L12 21l-6.5-2Z"/><path d="M10 8.5c-1.2 0-1.5.6-1.5 1.5v.6c0 .7-.4 1-1 1 .6 0 1 .3 1 1v.6c0 .9.3 1.5 1.5 1.5M14 8.5c1.2 0 1.5.6 1.5 1.5v.6c0 .7.4 1 1 1-.6 0-1 .3-1 1v.6c0 .9-.3 1.5-1.5 1.5"/>'),
  bash: svg('<rect x="2.5" y="4" width="19" height="16" rx="2"/><path d="M2.5 8h19M6.5 12l3 2.5-3 2.5M12 17h5"/>'),
  sql: svg('<ellipse cx="12" cy="5.5" rx="7.5" ry="2.8"/><path d="M4.5 5.5v13c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8v-13M4.5 12c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8"/>'),
  git: svg('<circle cx="6.5" cy="5.5" r="2.2"/><circle cx="6.5" cy="18.5" r="2.2"/><circle cx="17.5" cy="9" r="2.2"/><path d="M6.5 7.7v8.6M17.5 11.2c0 3.5-4 3.6-9.4 6"/>'),
  js: svg('<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M11 10v5.2c0 1.6-1.9 2.2-3 1M18 10.6c-.4-.6-1-.9-1.8-.9-1 0-1.8.6-1.8 1.4 0 2 3.8 1.2 3.8 3.4 0 .9-.8 1.6-2 1.6-.9 0-1.7-.4-2.1-1.1"/>'),
};
