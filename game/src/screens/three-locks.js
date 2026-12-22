// The three locks between you and the landing, always in sight: what each one wants, and what you have for it.
import { pictureUrl } from '../look/little-pictures.js';

const PADLOCK = (open) => `<svg class="padlock" viewBox="0 0 26 30"><path d="${open ? 'M6 14V8a6 6 0 0 1 12-1.500' : 'M7 14V9a6 6 0 0 1 12 0v5'}" fill="none" stroke="currentColor" stroke-width="3.500"/><rect x="3" y="14" width="20" height="14" rx="2" fill="currentColor"/></svg>`;
const bits = (list) => `<span class="bits">${list.map((x) => `<i>${x}</i>`).join('')}</span>`;
const lock = (n, name, open, inside) => `<div class="lock${open ? ' open' : ''}"><em>${n}</em><b>${name} ${PADLOCK(open)}</b>${inside}</div>`;

export const locksOpen = ({ state }) => ['trunk', 'safe', 'door'].filter((k) => state.opened[k] !== undefined).length;

export function threeLocks(session) {
  const { room, state, birds = {} } = session, { opened } = state, known = state.shows[room.doorAt] === 0 || session.doorSeen;
  if (known) session.doorSeen = true;
  const wheels = room.wheels.map((w) => birds[w.drop] ?? `<img src="${pictureUrl(w.fixture, '#f6ecd2')}" alt="">`);
  return `<div class="locks">
    ${lock(1, 'Trunk', opened.trunk !== undefined, `<span class="wants">${opened.trunk !== undefined ? 'open' : state.pocket.includes('key') ? 'key in hand' : 'wants a key'}</span>`)}
    ${lock(2, 'Safe dial', opened.safe !== undefined, bits(state.read.code ? room.code : ['?', '?', '?']))}
    ${lock(3, 'Papered door', opened.door !== undefined, bits(known ? wheels : ['?', '?', '?']))}</div>`;
}
