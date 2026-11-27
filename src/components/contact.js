/* contact.js — the Gmail button copies the address and shows a short toast. */

export function initContact() {
  const btn = document.querySelector('[data-email]');
  btn?.addEventListener('click', async () => {
    const email = btn.dataset.email;
    if (await copy(email)) {
      toast(`Copied ${email}`);
    } else {
      // Copying is blocked in this browser: open the mail app instead.
      toast(`Opening mail to ${email}`);
      window.location.href = `mailto:${email}`;
    }
  });
}

/** Modern clipboard API first; the old textarea trick if that is blocked. */
async function copy(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.cssText = 'position:fixed;opacity:0;pointer-events:none';
    document.body.append(area);
    area.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch { ok = false; }
    area.remove();
    return ok;
  }
}

let timer;
export function toast(message) {
  const el = document.querySelector('.toast');
  el.textContent = message; // role="status" lets screen readers announce it
  el.classList.add('is-on');
  clearTimeout(timer);
  timer = setTimeout(() => el.classList.remove('is-on'), 2400);
}
