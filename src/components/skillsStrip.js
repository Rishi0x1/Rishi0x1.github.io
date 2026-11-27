/* ==========================================================================
   skillsStrip.js — on phones the skills are a sideways-swipeable strip whose
   right edge fades out as a hint that there's more. Once you've swiped to the
   end there is nothing more, so the fade is removed (.is-end) and the last
   tile shows in full.
   ========================================================================== */

export function initSkillsStrip() {
  const strip = document.querySelector('.skills__grid');
  if (!strip) return;
  const update = () => {
    const atEnd = strip.scrollLeft + strip.clientWidth >= strip.scrollWidth - 4;
    strip.classList.toggle('is-end', atEnd);
  };
  strip.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update, { passive: true });
  update();
}
