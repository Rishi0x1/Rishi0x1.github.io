/* ==========================================================================
   inkBlob.js — draws one irregular ink-splat shape as an SVG and stores it in
   the CSS variable --ink-blob. CSS then uses it as a mask: grow the mask, and
   content appears as if ink were spreading. Used by the theme-change transition.
   ========================================================================== */

export function installInkBlob(seed = 7) {
  // Simple seeded random, so the blob looks the same on every visit.
  let s = seed;
  const rand = () => ((s = (s * 16807) % 2147483647) / 2147483647);

  const points = 22;
  const pts = [];
  for (let i = 0; i < points; i++) {
    const angle = (i / points) * Math.PI * 2;
    // Mostly round, with a few long "splatter" spikes.
    const spike = rand() > 0.8 ? 0.2 + rand() * 0.18 : 0;
    const r = 38 + rand() * 8 + spike * 40;
    pts.push([50 + Math.cos(angle) * r, 50 + Math.sin(angle) * r]);
  }

  // Smooth curve through the points (midpoint quadratic Béziers).
  const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  let d = `M${mid(pts[points - 1], pts[0]).join(' ')}`;
  for (let i = 0; i < points; i++) {
    const p = pts[i];
    const m = mid(p, pts[(i + 1) % points]);
    d += ` Q${p[0].toFixed(2)} ${p[1].toFixed(2)} ${m[0].toFixed(2)} ${m[1].toFixed(2)}`;
  }

  // A few satellite droplets around the edge.
  let drops = '';
  for (let i = 0; i < 6; i++) {
    const a = rand() * Math.PI * 2;
    const r = 47 + rand() * 4;
    drops += `<circle cx="${(50 + Math.cos(a) * r).toFixed(1)}" cy="${(50 + Math.sin(a) * r).toFixed(1)}" r="${(1 + rand() * 2).toFixed(1)}"/>`;
  }

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><path d="${d}Z"/>${drops}</svg>`;
  const url = `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
  document.documentElement.style.setProperty('--ink-blob', url);
  return url;
}
