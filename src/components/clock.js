/* clock.js — every [data-clock] element shows the live time in site.timezone. */

import { site } from '../data.js';

export function initClocks() {
  const clocks = document.querySelectorAll('[data-clock]');
  const fmt = new Intl.DateTimeFormat('en-GB', {
    timeZone: site.timezone,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });
  const zone = new Intl.DateTimeFormat('en-GB', { timeZone: site.timezone, timeZoneName: 'short' })
    .formatToParts(new Date())
    .find((p) => p.type === 'timeZoneName')?.value;

  const tick = () => {
    const t = fmt.format(new Date());
    clocks.forEach((c) => (c.textContent = `${t} ${zone ?? ''}`.trim()));
  };
  tick();
  setInterval(tick, 1000);
}
