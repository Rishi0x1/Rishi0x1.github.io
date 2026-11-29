# Rishi Kumar Sah — Portfolio

**Live:** https://rishi0x1.github.io/portfolio/

![Portfolio preview](public/preview.gif)

My personal portfolio, built with Vite and vanilla JavaScript. It's styled like a technical drawing:
graphite in dark mode, soft paper-grey in light mode, fine ink lines, HUD corner brackets, and a
single amber accent for anything interactive.

## Features

- **Ink-splat theme toggle**: switching light/dark spreads the new theme from the click point like spilled ink (View Transitions API + a generated blob mask), with no flicker on load.
- **Interactive terminal** in the hero: types an intro, then accepts commands (`help`, `contact`, …).
- **Decrypting name** animation on load.
- **Grid spotlight** that lights up around the cursor.
- Scroll-spy navigation, scroll reveals, copy-to-clipboard email, live local time.
- **Accessible**: respects "reduce motion", always-visible keyboard focus, 44px minimum touch targets.

## Tech

Vite · Vanilla JS (ES modules) · CSS custom properties · View Transitions API · GitHub Actions → GitHub Pages
Fonts: Chakra Petch, Barlow and IBM Plex Mono (SIL Open Font License), via Fontsource.

## Run locally

Requires Node.js 20+.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in /dist
```

## Project structure

```
src/
  main.js              Entry point
  data.js              All site content (projects, skills, links)
  styles/              tokens.css (design system), base.css, sections.css
  components/          terminal, decrypt, spotlight, theme toggle, scrollspy, reveal, contact, clock, …
  utils/inkBlob.js     Generates the ink-splat shape for the theme transition
```

Deployed automatically to GitHub Pages on every push to `main` (`.github/workflows/deploy.yml`).
