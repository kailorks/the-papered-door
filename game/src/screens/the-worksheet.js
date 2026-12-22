// The trestle table under the wall: what you have found, and how it all hangs together.
import { nameOf } from '../rules/things-you-can-carry.js';
import { pictureUrl } from '../look/little-pictures.js';
import { stallLeft } from '../play/a-hint-when-the-room-stalls.js';
import { theChain } from '../play/the-chain-of-clues.js';

const SLOTS = 4, INK = '#f6ecd2';

function apron({ state, hand, fresh }, portraits) {
  const isNew = (t) => fresh?.things.includes(t) && performance.now() < fresh.until;
  const slots = Array.from({ length: SLOTS }, (_, i) => {
    const t = state.pocket[i];
    return t ? `<button class="slot${t === hand ? ' held' : ''}${isNew(t) ? ' new' : ''}" data-thing="${t}"><kbd>${i + 1}</kbd><img src="${portraits[t]}" alt="">${nameOf(t)}</button>` : '<div class="slot empty"></div>';
  });
  return `<section class="apron"><h3>Inventory <small>${hand ? `holding the ${nameOf(hand).toLowerCase()}` : 'click a thing to hold it'}</small></h3><div class="tray">${slots.join('')}</div></section>`;
}

const NUMBERS = (code) => `<em class="nums">${code.join(' ')}</em>`;
function card(l, { room }, portraits) {
  if (l.state === 'gap') return '<div class="link gap"><span class="pair">?</span><b>not found yet</b></div>';
  if (l.place === 'door') return `<div class="link last ${l.state}"><span class="pair"><img src="${pictureUrl('door', INK)}" alt=""></span><b>${l.state === 'closed' ? 'Out' : 'The way out'}</b><small>${l.state === 'closed' ? '1911' : 'ask the birds'}</small></div>`;
  const used = l.used === 'dial' ? `<img src="${pictureUrl('safe', INK)}" alt="">` : `<img src="${portraits[l.used]}" alt="">`;
  const gave = l.state === 'waiting' ? '<i class="q">?</i>' : l.gave === 'numbers' ? NUMBERS(room.code) : l.gave.slice(0, 2).map((t) => `<img src="${portraits[t]}" alt="">`).join('');
  return `<div class="link ${l.state}${l.lock ? ' lock' : ''}${l.gave.length === 2 && l.state === 'closed' ? ' two' : ''}${l.gave === 'numbers' ? ' nu' : ''}"><span class="pair">${used}<i class="to">›</i>${gave}</span><b>${l.title}</b><small>${l.lock ? `opened in ${l.when}` : l.when}</small></div>`;
}
export function chainOfClues(session, portraits) {
  const links = theChain(session), closed = links.filter((l) => l.state === 'closed').length;
  return `<section class="how"><h3>Chain of clues <small><b>${closed}</b> of ${links.length} links</small></h3><div class="chainlinks" style="--n:${links.length}">${links.map((l) => card(l, session, portraits)).join('')}</div></section>`;
}

const hintWords = (wait) => (wait ? `hint sleeps, ${wait}s` : 'The room has stalled: hint (H)');
export function worksheet(el, session, portraits, { onHold, onHint }) {
  const wait = Math.ceil(stallLeft(session));
  el.innerHTML = `${apron(session, portraits)}${chainOfClues(session, portraits)}<button id="hint" class="${wait ? '' : 'ready'}">${hintWords(wait)}</button>`;
  el.onclick = (e) => { const slot = e.target.closest('[data-thing]'); if (slot) onHold(slot.dataset.thing); if (e.target.closest('#hint')) onHint(); };
}
export function hintLine(session) {
  const b = document.getElementById('hint'), wait = Math.ceil(stallLeft(session));
  if (b) { b.className = wait ? '' : 'ready'; b.textContent = hintWords(wait); }
}
