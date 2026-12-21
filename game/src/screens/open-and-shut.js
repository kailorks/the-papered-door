// Puts a card over the room, and takes it away.
const el = () => document.getElementById('screen');
let leave = null;
export function openScreen(kind, html, presses = {}, onLeave = null) {
  const s = el();
  s.className = `open ${kind}`; s.innerHTML = html; leave = onLeave;
  s.onclick = (e) => { const b = e.target.closest('[data-go]'); if (b) presses[b.dataset.go]?.(b); };
  s.querySelector('nav button, .close')?.focus({ preventScroll: true });
}
export function shutScreen() { const s = el(); s.className = ''; s.innerHTML = ''; const l = leave; leave = null; l?.(); }
export const screenOpen = () => el().classList.contains('open');
export const sheet = (title, body) => `<div class="page"><button class="close" data-go="close">Close (Esc)</button><h2>${title}</h2>${body}</div>`;
