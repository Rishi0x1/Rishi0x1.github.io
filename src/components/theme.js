/* ==========================================================================
   theme.js — light/dark toggle.

   The animation: the new theme spreads out of the toggle button as an ink
   splat until it covers the screen, while the button's icon spins over.

   Why there's no flicker:
   • The splat's start state (size 0) is defined in CSS keyframes, so the very
     first frame of the transition is already masked. (Starting it from JS on
     `ready` left one frame where the new theme showed in full: the flicker.)
   • All CSS transitions are switched off for the instant the colours change,
     so buttons and links don't fade between themes on their own.

   Browsers with the View Transitions API (Chrome, Edge, Safari 18+) get the
   ink splat. Others get a circular wipe from an overlay. With reduced motion,
   the theme simply switches.
   ========================================================================== */

const root = document.documentElement;
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
let busy = false;

export function initTheme() {
  const btn = document.querySelector('.theme-toggle');
  updateLabel(btn);

  btn.addEventListener('click', () => {
    if (busy) return; // ignore double-clicks mid-animation
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';

    const r = btn.getBoundingClientRect();
    const x = r.left + r.width / 2;
    const y = r.top + r.height / 2;
    const reach = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));

    if (reduced() || document.hidden) return applyTheme(next, btn);
    if (document.startViewTransition) return inkSplat(next, btn, x, y, reach);
    return circleWipe(next, btn, x, y, reach);
  });

  // Follow the OS light/dark setting live, until the visitor picks a theme themselves.
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    if (savedTheme()) return;
    applyTheme(e.matches ? 'dark' : 'light', btn, { remember: false });
  });
}

function savedTheme() {
  try { return localStorage.getItem('theme'); } catch { return null; }
}

/** View Transitions path: the CSS keyframes in base.css do the animation. */
function inkSplat(next, btn, x, y, reach) {
  busy = true;
  root.style.setProperty('--vt-x', `${x}px`);
  root.style.setProperty('--vt-y', `${y}px`);
  root.style.setProperty('--vt-size', `${reach * 2.6}px`); // the splat fills ~80% of its box
  root.classList.add('is-theming');
  let applied = false;
  let done = false;
  const finish = () => {
    if (done) return;
    done = true;
    root.classList.remove('is-theming');
    busy = false;
  };
  const t = document.startViewTransition(() => {
    applied = true;
    applyTheme(next, btn);
  });
  t.ready.catch(() => {}); // a skipped transition is fine: the theme still changes
  t.finished.finally(finish);
  // Safety net: if the browser never starts the transition (e.g. the tab isn't
  // being drawn), switch the theme anyway so the toggle never gets stuck.
  setTimeout(() => {
    if (applied) return;
    t.skipTransition?.();
    applyTheme(next, btn);
    finish();
  }, 1500);
  // And if the animation never reports that it ended, unlock the toggle anyway.
  setTimeout(finish, 2000);
}

/** Fallback: an overlay in the new background colour grows from the button. */
function circleWipe(next, btn, x, y, reach) {
  busy = true;
  const overlay = document.createElement('div');
  overlay.className = 'theme-wipe';
  overlay.style.background = next === 'dark' ? '#17181b' : '#f4f4f2';
  document.body.append(overlay);
  const grow = overlay.animate(
    { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${reach}px at ${x}px ${y}px)`] },
    { duration: 650, easing: 'cubic-bezier(0.65, 0, 0.35, 1)', fill: 'forwards' }
  );
  grow.onfinish = () => {
    applyTheme(next, btn);
    overlay.animate({ opacity: [1, 0] }, { duration: 220, fill: 'forwards' }).onfinish = () => {
      overlay.remove();
      busy = false;
    };
  };
}

function applyTheme(next, btn, { remember = true } = {}) {
  root.classList.add('no-transitions');
  root.dataset.theme = next;
  if (remember) {
    try { localStorage.setItem('theme', next); } catch { /* private mode: just don't remember */ }
  }
  document.querySelector('meta[name="theme-color"]').content = next === 'dark' ? '#17181b' : '#f4f4f2';
  updateLabel(btn);
  btn.classList.remove('is-spinning');
  void btn.offsetWidth; // restart the icon animation
  btn.classList.add('is-spinning');
  // Re-enable transitions once the new colours have painted. (A timer, not
  // requestAnimationFrame, so it also clears in a background tab.)
  void root.offsetWidth;
  setTimeout(() => root.classList.remove('no-transitions'), 60);
}

function updateLabel(btn) {
  btn.setAttribute('aria-label', root.dataset.theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
}
