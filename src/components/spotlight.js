/* ==========================================================================
   spotlight.js — the hero's graph-paper grid lights up around the mouse.
   It only sets two CSS variables (--mx, --my); a masked layer in
   sections.css (.hero::after) does the drawing. Mouse/trackpad only, and at
   most one update per frame, so it costs almost nothing.
   ========================================================================== */

export function initSpotlight() {
  const hero = document.querySelector('.hero');
  if (!hero || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  let frame = 0;
  let x = 0;
  let y = 0;
  hero.addEventListener('pointermove', (e) => {
    const r = hero.getBoundingClientRect();
    x = e.clientX - r.left;
    y = e.clientY - r.top;
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      hero.style.setProperty('--mx', `${x}px`);
      hero.style.setProperty('--my', `${y}px`);
      hero.classList.add('is-lit');
    });
  });
  hero.addEventListener('pointerleave', () => hero.classList.remove('is-lit'));
}
