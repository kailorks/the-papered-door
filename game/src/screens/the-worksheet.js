// The trestle table: what is in your apron, what you have left to the years, and the three locks.
import { YEARS } from '../rules/the-four-papers.js';
import { SLOW_WORKS } from '../rules/slow-works.js';
import { nameOf } from '../rules/things-you-can-carry.js';
import { pictureUrl } from '../look/little-pictures.js';
import { stallLeft } from '../play/a-hint-when-the-room-stalls.js';

const SLOTS = 4;
const TOOLS = [['scraper', 'tear', 'Scraper'], ['brush', 'paste', 'Brush']]; // yours, and always there: they work on the drop you have chosen

function apron({ state, hand }, portraits) {
  const slots = Array.from({ length: SLOTS }, (_, i) => {
    const t = state.pocket[i];
    return t ? `<button class="slot${t === hand ? ' held' : ''}" data-thing="${t}"><kbd>${i + 1}</kbd><img src="${portraits[t]}" alt="">${nameOf(t)}</button>` : '<div class="slot empty"></div>';
  });
  slots.unshift(...TOOLS.map(([t, by, name]) => `<button class="slot tool" data-tool="${by}"><img src="${portraits[t]}" alt="">${name}</button>`));
  return `<section><h3>In your apron <small>${hand ? `in hand: ${nameOf(hand).toLowerCase()}` : 'click a thing to hold it'}</small></h3><div class="tray">${slots.join('')}</div></section>`;
}

/** One line for each thing you have left: the four years, and what each of them makes of it. */
function ledger({ state }, portraits) {
  const lines = Object.entries(state.left).slice(-2).map(([w, from]) => {
    const work = SLOW_WORKS[w], [begun, ripe, over] = work.ledger;
    const cells = YEARS.map((year, i) => { const k = i - from; const [mark, says] = k < 0 ? ['', ''] : k === 0 ? ['left', begun] : k < work.after ? ['left', 'at work'] : k === work.after ? ['ripe', state.collected[w] || (work.code && state.read.code) ? `✓ ${ripe}` : ripe] : ['over', over]; return `<div class="cell ${mark}"><b>${year}</b> ${says}</div>`; });
    return `<div class="line"><img src="${portraits[work.needs]}" alt=""><div class="track">${cells.join('')}</div></div>`;
  });
  return `<section><h3>Left to the years</h3><div class="ledger">${lines.join('') || '<p class="none">What you leave in an old year grows old with the room. Leave it, then paste the paper back up and see what time did.</p>'}</div></section>`;
}

function locks(session) {
  const { room, state, birds } = session, open = state.opened, bits = (list) => `<div class="bits">${list.map((x) => `<span class="bit">${x}</span>`).join('')}</div>`;
  const missing = room.doorNeeds.filter((t) => !state.fitted.includes(t));
  const wheels = room.wheels.map((w) => birds[w.drop] ?? `<img src="${pictureUrl(w.fixture)}" alt="">`), doorKnown = state.shows[room.doorAt] === 0 || session.doorSeen;
  const card = (name, key, inside, under) => `<div class="lock${open[key] !== undefined ? ' open' : ''}"><b>${name}</b>${inside}<div class="under">${under}</div></div>`;
  const wait = Math.ceil(stallLeft(session));
  return `<section><h3>Three locks</h3><button id="hint" class="${wait ? '' : 'ready'}">${wait ? `hint if the room stalls, ${wait}s` : 'The room has stalled: hint (H)'}</button><div class="locks">
    ${card('Trunk', 'trunk', bits([open.trunk !== undefined ? 'open' : 'keyhole']).replace('class="bit"', 'class="bit" style="font-size:17px"'), open.trunk !== undefined ? 'unlocked' : 'wants a key')}
    ${card('Safe dial', 'safe', bits(state.read.code ? room.code : ['?', '?', '?']), open.safe !== undefined ? 'opened' : state.read.code ? 'numbers known' : 'three numbers')}
    ${card('Papered door', 'door', bits(doorKnown ? wheels : ['?', '?', '?']), !doorKnown ? 'where is it?' : missing.length ? `needs ${missing.map((t) => (t === 'knob' ? 'knob' : t)).join(', ')}` : 'count the birds')}
  </div></section>`;
}

export function worksheet(el, session, portraits, { onHold, onHint, onTool }) {
  el.innerHTML = apron(session, portraits) + ledger(session, portraits) + locks(session);
  el.onclick = (e) => { const slot = e.target.closest('[data-thing]'), tool = e.target.closest('[data-tool]'); if (tool) onTool(tool.dataset.tool); if (slot) onHold(slot.dataset.thing); if (e.target.closest('#hint')) onHint(); };
}
export function hintLine(session) {
  const b = document.getElementById('hint'), wait = Math.ceil(stallLeft(session));
  if (b) { b.className = wait ? '' : 'ready'; b.textContent = wait ? `hint if the room stalls, ${wait}s` : 'The room has stalled: hint (H)'; }
}
