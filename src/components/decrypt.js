/* ==========================================================================
   decrypt.js — the hero's one signature moment.
   On load, each letter of the name cycles through "hacker" glyphs and then
   locks into place, left to right, like a cipher being cracked.

   • Each letter's box is fixed to its final width first, so the line never
     jiggles while random glyphs (which are wider or narrower) flash by.
   • Screen readers get the real name straight away (aria-label); the
     animated letters are hidden from them.
   • With reduced motion, nothing animates.
   ========================================================================== */

const GLYPHS = '01<>/\\{}[]#$%&*+=?!~^ABCDEFXZ';

export function decryptName() {
  const el = document.querySelector('[data-decrypt]');
  if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const text = el.textContent;
  el.setAttribute('aria-label', text);
  el.textContent = '';
  // Non-breaking spaces, so a space keeps its width inside an inline-block.
  const NBSP = ' ';
  const chars = [...text].map((c) => (c === ' ' ? NBSP : c));

  // One span per letter, each locked to its final width.
  const letters = chars.map((ch) => {
    const span = document.createElement('span');
    span.className = 'decrypt__char';
    span.setAttribute('aria-hidden', 'true');
    span.textContent = ch;
    el.append(span);
    return span;
  });
  letters.forEach((span) => (span.style.width = `${span.getBoundingClientRect().width}px`));

  const duration = 1100; // ms until the last letter locks
  const start = performance.now();
  const lockAt = letters.map((_, i) => 180 + (i / letters.length) * (duration - 180));

  const frame = (now) => {
    const t = now - start;
    let pending = false;
    letters.forEach((span, i) => {
      const ch = chars[i];
      if (ch === NBSP || t >= lockAt[i]) {
        if (span.textContent !== ch) {
          span.textContent = ch;
          span.classList.remove('is-scrambling');
        }
      } else {
        pending = true;
        span.classList.add('is-scrambling');
        // Change glyph roughly every other frame, so it reads as flicker, not noise.
        if (Math.random() < 0.55) span.textContent = GLYPHS[(Math.random() * GLYPHS.length) | 0];
      }
    });
    if (pending) requestAnimationFrame(frame);
    else letters.forEach((s) => (s.style.width = '')); // release fixed widths
  };
  requestAnimationFrame(frame);
}
