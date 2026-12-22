// One line saying what you are after now. It names the problem you already know you have, never the answer.
import { SLOW_WORKS, isSlowWork, howFar } from '../rules/slow-works.js';
import { nameOf } from '../rules/things-you-can-carry.js';

const wantsYears = (thing) => Object.values(SLOW_WORKS).some((w) => w.needs === thing);

export function whatYouAreAfter({ room, state, hand }) {
  const has = (t) => state.pocket.includes(t), growing = room.bays.some((f, d) => isSlowWork(f) && state.left[f] !== undefined && !state.collected[f] && !(SLOW_WORKS[f].code && state.read.code) && howFar(state, f, state.shows[d]) !== 'done');
  if (has('key') && state.opened.trunk === undefined) return 'A key, and a trunk that was not always rust.';
  if (state.read.code && state.opened.safe === undefined) return `${room.code.join(', ')}. Three numbers want a dial.`;
  const slow = [hand, ...state.pocket].find((t) => t && has(t) && wantsYears(t));
  if (slow) return `${nameOf(slow)}: it wants years. Where?`;
  if (growing) return 'It is growing old. Paste forward and see.';
  if (room.doorNeeds.some(has)) return 'A piece of a door. So there is a door.';
  if (room.doorNeeds.every((t) => state.fitted.includes(t))) return 'The door wants three numbers. Ask the birds.';
  return 'Tear a drop. Something lies in another year.';
}
