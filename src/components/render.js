/* ==========================================================================
   render.js — turns the content in data.js into HTML, one function per
   section. No behaviour lives here; the other components attach to it.
   ========================================================================== */

import { site, skills, interests, experience } from '../data.js';
import { $, esc } from '../utils/dom.js';
import { icons, skillIcons, brandIcons } from './icons.js';

export function renderAll() {
  renderHeader();
  renderHero();
  renderSkills();
  renderAbout();
  renderExperience();
  renderFooter();
}

/** "Satoshi Lab (Next Tech Lab)" → "SL": a typographic badge instead of a logo image. */
const monogram = (org) =>
  org
    .replace(/\(.*?\)/g, '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('');

function renderExperience() {
  $('.experience').innerHTML = `
    <div class="container">
      ${heading('experience', 'experience-title')}
      <ol class="xp">
        ${experience
          .map((x) => {
            const current = /present/i.test(x.end);
            return `
          <li class="xp__item${current ? ' is-current' : ''}">
            ${
              x.logo
                ? `<span class="xp__badge xp__badge--logo"><img src="${esc(x.logo)}" alt="${esc(x.org)} logo" width="60" height="60" loading="lazy" decoding="async" /></span>`
                : `<span class="xp__badge" aria-hidden="true">${esc(monogram(x.org))}</span>`
            }
            <div class="xp__body">
              <h3 class="xp__title">${esc(x.role)} <span class="xp__at">@</span> ${esc(x.org)}</h3>
              ${x.location ? `<p class="xp__meta">${esc(x.location)}</p>` : ''}
              ${x.text ? `<p class="xp__text">${esc(x.text)}</p>` : ''}
            </div>
            <p class="xp__date">
              ${current ? '<span class="xp__now"><i aria-hidden="true"></i>Current</span>' : ''}
              <span>${esc(x.start)} – ${esc(x.end)}</span>
            </p>
          </li>`;
          })
          .join('')}
      </ol>
    </div>`;
}

/** Section headings are written like a path in the terminal: "~/skills".
    The word rises into view when the section scrolls in (see reveal.js). */
const heading = (word, id) =>
  `<h2 class="heading" id="${id}" data-reveal><span class="heading__inner"><span class="heading__path" aria-hidden="true">~/</span>${esc(word)}</span></h2>`;

function renderHeader() {
  $('.site-header').innerHTML = `
    <div class="container">
      <a class="brand" href="#top" aria-label="${esc(site.name)}, back to top">${icons.mark}<span>${esc(site.handle)}</span></a>
      <nav class="nav" aria-label="Main">
        <a href="#skills">Skills</a>
        <a href="#about">About</a>
        <a href="#experience">Experience</a>
      </nav>
      <div class="header-actions">
        <button class="icon-btn theme-toggle" type="button" aria-label="Switch colour theme">
          <span class="theme-icon theme-icon--moon">${icons.moon}</span><span class="theme-icon theme-icon--sun">${icons.sun}</span>
        </button>
        ${site.resume ? `<a class="btn btn--solid" href="${esc(site.resume)}" download>Resume ${icons.download}</a>` : ''}
      </div>
    </div>`;
}

function renderHero() {
  $('.hero').innerHTML = `
    <div class="container hero__grid">
      <div>
        <h1 class="hero__title">
          <span class="line hero__hello"><span>Hello, I'm</span></span>
          <span class="line"><span><span data-decrypt>${esc(site.name)}</span><span class="caret" aria-hidden="true"></span></span></span>
        </h1>
        <p class="hero__role">${esc(site.role)}</p>
        <p class="hero__intro">${esc(site.intro)}</p>
        <ul class="socials" aria-label="Find me online">
          ${site.links
            .map(
              (l) => `
            <li><a class="social-sq" href="${esc(l.url)}" target="_blank" rel="noopener" aria-label="${esc(l.label)} (opens in a new tab)" data-tip="${esc(l.label)}">${brandIcons[l.icon] || icons.arrowUpRight}</a></li>`
            )
            .join('')}
          ${
            site.email
              ? `<li><button class="social-sq" type="button" data-email="${esc(site.email)}" aria-label="Copy email address ${esc(site.email)}" data-tip="Copy email">${brandIcons.gmail}</button></li>`
              : ''
          }
        </ul>
      </div>

      <div class="terminal" data-terminal>
        <div class="terminal__bar" aria-hidden="true"><i></i><i></i><i></i><span class="terminal__title">${esc(site.handle)}@portfolio: ~</span></div>
        <div class="terminal__body">
          <div class="terminal__out" role="log" aria-live="polite" aria-label="Terminal output"></div>
          <form class="terminal__form" autocomplete="off" hidden>
            <label class="visually-hidden" for="term-input">Type a terminal command, for example help</label>
            <span class="terminal__prompt" aria-hidden="true"></span>
            <input class="terminal__input" id="term-input" type="text" spellcheck="false" autocapitalize="off" enterkeyhint="send" />
          </form>
        </div>
      </div>
    </div>
    <div class="container hero__meta">
      <span>Based in <b>${esc(site.location)}</b></span>
      <span>Local time <b class="clock" data-clock>--:--</b></span>
    </div>`;
}

function renderSkills() {
  $('.skills').innerHTML = `
    <div class="container">
      ${heading('skills', 'skills-title')}
      <ul class="skills__grid" data-reveal aria-label="Skills">
        ${skills
          .map(
            (s, i) => `
          <li class="skill" style="--i:${i}">
            ${skillIcons[s.icon] || ''}
            <span class="skill__name">${esc(s.name)}</span>
            <span class="skill__file" aria-hidden="true">${esc(s.file || '')}</span>
          </li>`
          )
          .join('')}
      </ul>
    </div>`;
}

function renderAbout() {
  $('.about').innerHTML = `
    <div class="container">
      ${heading('about', 'about-title')}
      <div class="about__grid">
        <div class="about__text">
          <p class="about__lead">I'm <strong>${esc(site.name)}</strong>, passionate about full-stack development and cybersecurity. I build systems from the ground up, explore their weaknesses, and work to make them more secure because understanding how things break is the first step to building them better.</p>
        </div>
        <div class="about__text">
          <div class="now" data-reveal>
            <div class="now__bar"><span class="now__cmd">ps --now</span><span class="now__comment"># where my time goes</span></div>
            <div class="now__head" aria-hidden="true"><span>STATUS</span><span>PROCESS</span><span>PATH</span></div>
            <ul aria-label="Where my time goes right now">
              ${interests
                .map(
                  (x, i) => `
                <li class="now__row" style="--i:${i}">
                  <span class="now__state"><i aria-hidden="true"></i><span class="now__state-label">running</span></span>
                  <span class="now__name">${esc(x)}</span>
                  <span class="now__path" aria-hidden="true">~/${esc(x.toLowerCase().replace(/[^a-z0-9]+/g, '-'))}</span>
                </li>`
                )
                .join('')}
            </ul>
          </div>
        </div>
      </div>
    </div>`;
}

function renderFooter() {
  $('.site-footer').innerHTML = `
    <div class="container">
      <span>© ${new Date().getFullYear()} ${esc(site.name)}</span>
      <span>${esc(site.location)} <span class="clock" data-clock>--:--</span></span>
      <a href="#top">Back to top</a>
    </div>`;
}
