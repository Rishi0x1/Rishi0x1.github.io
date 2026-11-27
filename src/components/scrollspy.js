/* ==========================================================================
   scrollspy.js — the menu shows which section you're reading: its link gets
   an underline and aria-current, so screen readers announce it too.
   A section counts as "current" when it crosses the middle of the screen.
   ========================================================================== */

export function initScrollSpy() {
  const links = [...document.querySelectorAll('.nav a[href^="#"]')];
  const sections = links.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  if (!sections.length || !('IntersectionObserver' in window)) return;

  const setCurrent = (id) =>
    links.forEach((a) => {
      if (a.getAttribute('href') === `#${id}`) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) setCurrent(e.target.id);
      });
    },
    { rootMargin: '-45% 0px -54% 0px' } // a thin band across the middle of the screen
  );
  sections.forEach((s) => io.observe(s));

  // Back in the hero: nothing is current.
  const hero = document.querySelector('.hero');
  if (hero) {
    new IntersectionObserver(([e]) => e.isIntersecting && setCurrent(null), { rootMargin: '-45% 0px -54% 0px' }).observe(hero);
  }
}
