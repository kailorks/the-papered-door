// The one list of what a drop offers you right now. The pointer, the keyboard, the hints and the proving bot all read it.
import { SLOW_WORKS, isSlowWork, howFar } from './slow-works.js';
import { gasReaches } from './gas-needs-one-year.js';
import { TOP, yearOf } from './the-four-papers.js';
import { nameOf } from './things-you-can-carry.js';

const holds = (state, thing) => state.pocket.includes(thing);

function slowWork(room, state, drop, fixture) {
  const work = SLOW_WORKS[fixture], layer = state.shows[drop], far = howFar(state, fixture, layer);
  const base = { drop, on: fixture, title: work.title, far };
  if (far === 'done' && !work.code) return { ...base, act: 'collect', words: `Take the ${nameOf(room.gives[fixture]).toLowerCase()}` };
  if (far === 'done') return { ...base, act: state.read.code ? 'reread' : 'read', words: state.read.code ? 'Read it again' : 'Read what is left' };
  if (state.left[fixture] !== undefined) return { ...base, act: 'look', words: far === 'begun' ? 'Leave it to the years' : 'Look' };
  if (!holds(state, work.needs)) return { ...base, act: 'look', words: 'Look' };
  if (layer + work.after > TOP) return { ...base, act: 'look', words: 'Too late in the day', why: 'late' };
  if (work.gas && !gasReaches(room, state.shows, drop)) return { ...base, act: 'look', words: 'No gas here', why: 'gas' };
  return { ...base, act: 'leave', needs: work.needs, words: `Leave the ${nameOf(work.needs).toLowerCase()} here, in ${yearOf(layer)}` };
}

function trunk(room, state, drop) {
  const layer = state.shows[drop], base = { drop, on: 'trunk', title: 'Tin trunk' };
  if (layer === 0) return { ...base, title: 'Rag rug', act: 'look', words: 'Look' };
  if (state.opened.trunk !== undefined) return { ...base, act: 'look', words: layer >= state.opened.trunk ? 'Empty now' : 'Still locked in this year' };
  if (layer === 3) return { ...base, act: 'look', words: 'Rusted solid' };
  return holds(state, 'key') ? { ...base, act: 'unlock', needs: 'key', words: 'Unlock the trunk' } : { ...base, act: 'look', words: 'Locked' };
}

function safe(room, state, drop) {
  const layer = state.shows[drop], base = { drop, on: 'safe', title: 'Wall safe' };
  if (layer === 0) return { ...base, title: 'Painting', act: 'look', words: 'Look' };
  if (state.opened.safe !== undefined) return { ...base, act: 'look', words: layer >= state.opened.safe ? 'Empty now' : 'Still shut in this year' };
  return layer === 3 ? { ...base, act: 'look', words: 'Rusted solid' } : { ...base, act: 'dial', words: 'Turn the dial' };
}

function door(room, state, drop) {
  const layer = state.shows[drop], base = { drop, on: 'door', title: 'Papered door' };
  if (layer > 0) return { ...base, act: 'look', words: 'Look' };
  const missing = room.doorNeeds.filter((t) => !state.fitted.includes(t)), next = missing.find((t) => holds(state, t));
  if (next) return { ...base, act: 'fit', needs: next, words: `Fit the ${nameOf(next).toLowerCase()}` };
  if (!gasReaches(room, state.shows, drop)) return { ...base, act: 'look', words: 'Too dark to read the wheels', why: 'gas' };
  return { ...base, act: 'wheels', words: missing.length ? 'Look at the wheels' : 'Turn the wheels' };
}

export function whatStandsIn(room, state, drop) {
  const fixture = room.bays[drop];
  if (isSlowWork(fixture)) return slowWork(room, state, drop, fixture);
  return { trunk, safe, door }[fixture](room, state, drop);
}

/** Everything in a drop, the fixture first, then anything lying about in the year it is showing. */
export function whatCanBeDoneHere(room, state, drop) {
  const lying = room.lying
    .filter((l) => l.drop === drop && l.layer === state.shows[drop] && !state.taken.includes(l.thing))
    .map((l) => ({ drop, on: 'lying', thing: l.thing, title: nameOf(l.thing), act: 'take', words: `Take the ${nameOf(l.thing).toLowerCase()}` }));
  return [whatStandsIn(room, state, drop), ...lying];
}
