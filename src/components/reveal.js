/* ==========================================================================
   reveal.js — adds .is-in to [data-reveal] elements the first time they
   scroll into view. CSS does the actual animation (each heading rises out of
   a mask). One IntersectionObserver, no scroll listeners,
   so it costs nothing while scrolling.
   ========================================================================== */

export function initReveal() {
  const items = document.querySelectorAll('[data-reveal]');
  if (!('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-in'));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      });
    },
    { rootMargin: '0px 0px -20% 0px' }
  );
  items.forEach((el) => io.observe(el));
}
