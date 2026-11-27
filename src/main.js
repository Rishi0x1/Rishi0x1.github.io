/* ==========================================================================
   main.js — the entry point. Start reading here.
   1. Render the HTML from data.js.
   2. Attach the small interactive pieces.
   3. Add .is-loaded to <html>, which plays the one intro animation (CSS).
   There's no animation library: everything is CSS transitions plus a few
   lines of JavaScript, which keeps the site light and smooth.
   ========================================================================== */

import '@fontsource/chakra-petch/latin-600.css';
import '@fontsource/chakra-petch/latin-700.css';
import '@fontsource/barlow/latin-400.css';
import '@fontsource/barlow/latin-500.css';
import '@fontsource/barlow/latin-600.css';
import '@fontsource/ibm-plex-mono/latin-400.css';
import '@fontsource/ibm-plex-mono/latin-500.css';

import './styles/tokens.css';
import './styles/base.css';
import './styles/sections.css';

import { renderAll } from './components/render.js';
import { installInkBlob } from './utils/inkBlob.js';
import { initTheme } from './components/theme.js';
import { initClocks } from './components/clock.js';
import { initTerminal } from './components/terminal.js';
import { initReveal } from './components/reveal.js';
import { initContact } from './components/contact.js';
import { decryptName } from './components/decrypt.js';
import { initSpotlight } from './components/spotlight.js';
import { initScrollSpy } from './components/scrollspy.js';
import { initSkillsStrip } from './components/skillsStrip.js';

installInkBlob();
renderAll();
initTheme();
initClocks();
initContact();
initReveal();
initSpotlight();
initScrollSpy();
initSkillsStrip();

// Start the intro once fonts are ready, so lines don't jump when the font swaps in.
// The timeout is a safety net: the headline must never stay hidden.
let started = false;
const startIntro = () => {
  if (started) return;
  started = true;
  document.documentElement.classList.add('is-loaded');
  decryptName();
  initTerminal();
};
document.fonts.ready.then(() => requestAnimationFrame(startIntro));
setTimeout(startIntro, 1200);
