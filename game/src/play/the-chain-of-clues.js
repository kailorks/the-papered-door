// The room as you have worked it out: what you used, where, and what that gave you, in the order it came.
// Every room is one chain. Each link hands you the next, and the last one is only birds.
import { SLOW_WORKS, isSlowWork, howFar } from '../rules/slow-works.js';
import { YEARS } from '../rules/the-four-papers.js';

const LOCKS = { trunk: { title: 'Trunk', by: 'key' }, safe: { title: 'Safe', by: 'dial' } };

/** The places in this room that hand you something. A slow work nobody hid anything in is only there for its birds. */
export const placesThatMatter = (room) => room.bays.filter((f) => f !== 'door' && (LOCKS[f] || f === room.teller || room.gives[f]));

function link(session, place) {
  const { room, state } = session;
  if (LOCKS[place]) return { place, lock: true, title: LOCKS[place].title, used: LOCKS[place].by, gave: room.holds[place], when: `${YEARS[state.opened[place]]}` };
  const work = SLOW_WORKS[place], from = state.left[place];
  return { place, title: work.title, used: work.needs, gave: work.code ? 'numbers' : [room.gives[place]], when: `${YEARS[from]} → ${YEARS[from + work.after]}` };
}

/** Links you have closed, then what is still growing old, then the gaps, and the door at the end. */
export function theChain(session) {
  const { room, state, linked } = session, places = placesThatMatter(room);
  const closed = linked.map((p) => ({ ...link(session, p), state: 'closed' }));
  const waiting = places.filter((p) => !linked.includes(p) && state.left[p] !== undefined).map((p) => ({ ...link(session, p), state: 'waiting', ready: howFar(state, p, state.shows[room.bays.indexOf(p)]) === 'done' }));
  const gaps = Array.from({ length: places.length - closed.length - waiting.length }, () => ({ state: 'gap' }));
  return [...closed, ...waiting, ...gaps, { place: 'door', lock: true, title: 'Papered door', state: state.opened.door !== undefined ? 'closed' : 'door' }];
}
export const linksClosed = (session) => theChain(session).filter((l) => l.state === 'closed').length;

/** True when this deed closes a link of the chain. */
export const closesALink = (deed, fixture) => ['collect', 'read', 'unlock', 'dial'].includes(deed.act) && (isSlowWork(fixture) || !!LOCKS[fixture]);
