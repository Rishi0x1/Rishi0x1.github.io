# Rishi Kumar Sah — Portfolio

A personal portfolio built with Vite and plain JavaScript, styled like a technical drawing:
graphite in dark mode and soft paper-grey in light mode, fine ink lines, HUD corner brackets, and a
single amber accent for anything interactive or live. Headings use Chakra Petch,
body text Barlow, and the terminal IBM Plex Mono. The hero has an interactive terminal, your name
"decrypts" on load, and the grid lights up around the mouse.

## Run it on your computer

You need [Node.js](https://nodejs.org) 20 or newer.

```bash
npm install      # once, downloads the libraries
npm run dev      # starts the site at http://localhost:5173 and reloads as you edit
npm run build    # makes the final site in /dist
npm run preview  # serves /dist so you can check the final build
```

## Update your content

**Everything you write lives in [`src/data.js`](src/data.js).** Edit that one file; you never need to touch
the rest. Search it for `TODO` to find what's still missing:

- `email`: the mail button in the hero copies it, and the terminal's `contact` command shows it.
- `links`: your socials, shown as square buttons in the hero. `icon` must match a name in `brandIcons` (icons.js).
- `resume`: put `resume.pdf` in `/public`, then set `resume: 'resume.pdf'`. A Resume button appears in the header.
- `location`: shown under the hero and in the footer.
- `intro`: the paragraph under your name.
- `skills`: each skill needs an `icon` name that exists in `src/components/icons.js` (`skillIcons`),
  and a `file` name shown on its tile.

## How the code is organised

```
index.html                 The page shell. Sections are empty here and filled from data.js.
public/                    Files copied as-is: favicon, resume, images.
src/
  main.js                  Entry point. Start reading here.
  data.js                  All your content.
  styles/
    tokens.css             Design system: colours for light/dark, fonts, sizes, spacing, timings.
    base.css               Reset, buttons, section headings, header, footer, toast.
    sections.css           Hero + terminal + social buttons, skills, about.
  components/
    render.js              Turns data.js into HTML.
    icons.js               Hand-drawn line-art SVG icons.
    terminal.js            The hero terminal: types an intro once, then takes commands.
    decrypt.js             Your name "decrypts" letter by letter on load.
    spotlight.js           The hero grid lights up around the mouse.
    scrollspy.js           Underlines the menu link for the section you're reading.
    skillsStrip.js         On phones, removes the right-edge fade once the skills strip is swiped to the end.
    reveal.js              Headings rise into view as you scroll to them.
    theme.js               Light/dark toggle: ink-splat transition, flicker-free.
    contact.js             Copy-email button and the toast message.
    clock.js               Live local time.
  utils/
    dom.js                 Small DOM helpers.
    inkBlob.js             Draws the ink-splat shape used by the theme transition.
```

### Changing things

- **Colours, sizes, spacing**: edit the variables in `src/styles/tokens.css`.
- **Terminal commands**: add an entry to the `commands` object in `src/components/terminal.js`.
- **Raised panels**: any section with the class `band-invert` becomes a slightly raised panel (see `tokens.css`).
- **Accessibility**: with "reduce motion" on in your OS, the intro and reveals show their final state at once.
  Keyboard focus is always visible, and every button and link is at least 44px tall.

## Publish on GitHub Pages (free)

1. Create a repository on GitHub, e.g. `portfolio` (or `Rishi0x1.github.io` to make it your main address).
2. Push this folder to its `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Portfolio"
   git branch -M main
   git remote add origin https://github.com/Rishi0x1/portfolio.git
   git push -u origin main
   ```
3. On GitHub: **Settings → Pages → Source: GitHub Actions**.
4. Every push to `main` now rebuilds the site (see `.github/workflows/deploy.yml`). It appears at
   `https://rishi0x1.github.io/portfolio/`, or `https://rishi0x1.github.io/` for the special repo name.

## Credits

Fonts: Chakra Petch, Barlow and IBM Plex Mono (SIL Open Font License), bundled via Fontsource.
