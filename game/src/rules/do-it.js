// Doing a thing: every rule of the room as one function from a state to the next state. Nothing here draws or beeps.
import { DROPS, TOP } from './the-four-papers.js';
import { tear, paste, canTear, canPaste } from './tear-and-paste.js';

export const walkIn = () => ({
  shows: Array(DROPS).fill(TOP), pocket: [], taken: [], left: {}, collected: {}, opened: {}, read: {}, fitted: [], moves: 0, wrong: 0,
});

const without = (list, thing) => list.filter((t) => t !== thing);
const pocketed = (state, ...things) => [...state.pocket, ...things.filter(Boolean)];

export function doIt(room, state, deed) {
  const step = { ...state, moves: state.moves + 1 }, layer = state.shows[deed.drop], fixture = room.bays[deed.drop];
  switch (deed.act) {
    case 'tear': return canTear(state, deed.drop) ? tear(state, deed.drop) : state;
    case 'paste': return canPaste(state, deed.drop) ? paste(state, deed.drop) : state;
    case 'take': return { ...step, pocket: pocketed(state, deed.thing), taken: [...state.taken, deed.thing] };
    case 'leave': return { ...step, pocket: without(state.pocket, deed.needs), left: { ...state.left, [fixture]: layer } };
    case 'collect': return { ...step, pocket: pocketed(state, room.gives[fixture]), collected: { ...state.collected, [fixture]: true } };
    case 'read': return { ...step, read: { ...state.read, code: true } };
    case 'unlock': return { ...step, pocket: pocketed({ pocket: without(state.pocket, 'key') }, ...room.holds.trunk), opened: { ...state.opened, trunk: layer } };
    case 'dial': return { ...step, pocket: pocketed(state, ...room.holds.safe), opened: { ...state.opened, safe: layer } };
    case 'fit': return { ...step, pocket: without(state.pocket, deed.needs), fitted: [...state.fitted, deed.needs] };
    case 'wheels': return room.doorNeeds.every((t) => state.fitted.includes(t)) ? { ...step, opened: { ...state.opened, door: 0 } } : state;
    default: return state;
  }
}
