/* ==========================================================================
   terminal.js — the hero's interactive terminal.
   On load it types two commands once (it never loops). After that visitors
   can type their own: help, whoami, about, skills, socials, contact,
   resume, theme, date, ls, clear.
   Output is built with textContent, never innerHTML, so typed input can't
   inject HTML.
   ========================================================================== */

import { site, skills, interests, experience } from '../data.js';

const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

export function initTerminal() {
  const root = document.querySelector('[data-terminal]');
  if (!root) return;
  const body = root.querySelector('.terminal__body');
  const out = root.querySelector('.terminal__out');
  const form = root.querySelector('.terminal__form');
  const input = root.querySelector('.terminal__input');
  const history = [];
  let historyIndex = 0;

  // --- output helpers ------------------------------------------------------
  const line = (text = '', cls = '') => {
    const p = document.createElement('p');
    if (cls) p.className = cls;
    p.textContent = text;
    out.append(p);
    body.scrollTop = body.scrollHeight;
    return p;
  };
  const link = (label, url) => {
    const p = document.createElement('p');
    const a = document.createElement('a');
    a.href = url;
    a.textContent = label;
    if (url.startsWith('http')) { a.target = '_blank'; a.rel = 'noopener'; }
    p.append(a);
    out.append(p);
    body.scrollTop = body.scrollHeight; // keep the newest output in view
  };

  // --- commands ------------------------------------------------------------
  const commands = {
    help: () => {
      line('Available commands:', 'dim');
      [
        ['whoami', 'who is this'],
        ['about', 'the short version'],
        ['skills', 'what I work with'],
        ['experience', 'where I work'],
        ['socials', 'where to find me'],
        ['contact', 'how to reach me'],
        ['resume', 'download my resume'],
        ['theme', 'toggle light / dark'],
        ['clear', 'clear the screen'],
      ].forEach(([c, d]) => line(`  ${c.padEnd(11)} ${d}`));
    },
    whoami: () => line(`${site.name} — Building Systems. Breaking Barriers. Exploring Cybersecurity.`),
    about: () => {
      line(site.intro);
      line(`Into: ${interests.join(', ').toLowerCase()}.`, 'dim');
    },
    skills: () => line(skills.map((s) => s.name).join(', ')),
    experience: () => experience.forEach((x) => line(`${x.role} @ ${x.org}  (${x.start} – ${x.end})`)),
    socials: () => site.links.forEach((l) => link(`${l.label.toLowerCase()}  ${l.url.replace('https://', '')}`, l.url)),
    contact: () => {
      if (site.email) link(site.email, `mailto:${site.email}`);
      else line('Email coming soon. Try `socials` for now.', 'dim');
    },
    resume: () => {
      if (!site.resume) return line('Resume coming soon.', 'dim');
      line('Downloading resume…');
      const a = document.createElement('a');
      a.href = site.resume;
      a.download = '';
      a.click();
    },
    theme: () => {
      document.querySelector('.theme-toggle')?.click();
      line('Theme switched.', 'dim');
    },
    date: () => line(new Date().toString()),
    ls: () => line('about.txt  skills.txt  socials.txt'),
    sudo: () => line('Nice try. This incident will be reported.'),
    clear: () => (out.textContent = ''),
    'cat about.txt': () => commands.about(),
    'cat skills.txt': () => commands.skills(),
    'cat socials.txt': () => commands.socials(),
  };

  const run = (raw) => {
    const cmd = raw.trim().replace(/\s+/g, ' ');
    if (!cmd) return;
    const key = cmd.toLowerCase();
    // Exact match first ("cat about.txt"), then the first word ("help me" → help).
    const first = key.split(' ')[0];
    const fn = commands[key] || (first !== 'cat' ? commands[first] : null);
    if (fn) fn();
    else if (first === 'cat') line(`cat: ${cmd.slice(4)}: No such file. Try ls.`, 'dim');
    else line(`command not found: ${cmd}. Type help for the list.`, 'dim');
  };

  // --- input ---------------------------------------------------------------
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const value = input.value;
    input.value = '';
    line(value, 'cmd');
    if (value.trim()) history.push(value);
    historyIndex = history.length;
    run(value);
  });
  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowUp' && historyIndex > 0) input.value = history[--historyIndex];
    else if (e.key === 'ArrowDown') input.value = history[++historyIndex] ?? ((historyIndex = history.length), '');
    else return;
    e.preventDefault();
  });
  // Clicking anywhere in the terminal focuses the prompt (unless selecting text or clicking a link).
  // On touch screens only a tap on the prompt line itself focuses it, so the
  // phone keyboard doesn't pop up while someone is just scrolling past.
  body.addEventListener('click', (e) => {
    const touch = matchMedia('(pointer: coarse)').matches;
    if (touch && !e.target.closest('.terminal__form')) return;
    if (!e.target.closest('a') && !getSelection().toString()) input.focus({ preventScroll: true });
  });

  // --- intro: type two commands, once --------------------------------------
  const typeCommand = async (text) => {
    const p = line('', 'cmd');
    if (reduced()) { p.textContent = text; return; }
    for (const ch of text) {
      p.textContent += ch;
      await wait(45 + Math.random() * 45);
    }
    await wait(250);
  };

  (async () => {
    await wait(reduced() ? 0 : 700);
    await typeCommand('whoami');
    commands.whoami();
    await wait(reduced() ? 0 : 350);
    await typeCommand('skills');
    commands.skills();
    line('');
    line('Type help to look around.', 'dim');
    form.hidden = false;
  })();
}

const wait = (ms) => new Promise((r) => setTimeout(r, ms));
