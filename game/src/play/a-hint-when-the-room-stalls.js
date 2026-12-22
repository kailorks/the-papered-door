// The room only helps when you have got nowhere for a while, and then a little at a time: where, when, what.
import { stepsOnwards, walk } from '../house/shortest-way-out.js';
import { YEARS } from '../rules/the-four-papers.js';
import { SLOW_WORKS, isSlowWork } from '../rules/slow-works.js';
import { nameOf } from '../rules/things-you-can-carry.js';

export const STALL = 40; // seconds of getting nowhere before the first hint, then a third of that for the next
export const stallLeft = (session) => Math.max(0, (session.hintsNow ? STALL + session.hintsNow * 14 : STALL) - session.quiet);

const called = { safe: 'the safe', trunk: 'the trunk', door: 'the papered door' };
const theThing = (room, drop) => called[room.bays[drop]] ?? `the ${SLOW_WORKS[room.bays[drop]].title.toLowerCase()}`;

/** The nearest thing worth doing, found with the same search that proved the room. */
export function nearestStep(session) {
  const { room, state, seen } = session;
  const ways = stepsOnwards(room, state, seen).map((step) => ({ step, after: walk(room, state, seen, step) })).filter((w) => w.after);
  return ways.sort((a, b) => a.after.deeds.length - b.after.deeds.length)[0]?.step ?? null;
}

export function hintFor(session, tier = session.hintsNow) {
  const step = nearestStep(session);
  if (!step) return 'Look again at what you left, and in which year.';
  const { room } = session, { act, drop, thing, needs } = step.deed, year = YEARS[step.needs.find(([d]) => d === drop)[1]], what = theThing(room, drop), k = Math.min(2, tier);
  return {
    take: () => [`Something is lying about in front of ${what}, in another year.`, `Tear or paste the paper at ${what} until it says ${year}.`, `Take the ${nameOf(thing).toLowerCase()} from the floor by ${what} in ${year}.`],
    leave: () => [`One thing in your inventory wants years, not strength.`, `It belongs at ${what}. Leave it early enough that later papers can show what became of it.`, `Set ${what} to ${year}, leave the ${nameOf(needs).toLowerCase()} there, then paste the paper back up.`],
    collect: () => [`Time has finished with something you left.`, `Paste the paper at ${what} forward and watch what the years did.`, `Take what is there at ${what} in ${year}. Any later and it has been cleared away.`],
    read: () => [`Something you left has a number to tell you.`, `Paste the paper forward at ${what}.`, `Read ${what} in ${year}: three numbers, in the order they stand.`],
    unlock: () => ['You have a key. The trunk has a keyhole.', 'In 1987 the trunk is one lump of rust.', `Use the key on the trunk in ${year}.`],
    dial: () => ['You know three numbers, and something here has a dial.', 'In 1987 the safe is rusted. It was not always.', `Dial ${room.code.join(', ')} on the safe in ${year}, turning back the other way after each.`],
    fit: () => ['The door is under the oldest paper.', 'Tear the paper off the door until it says 1911.', `Fit the ${nameOf(needs).toLowerCase()} to the papered door.`],
    wheels: () => ['The wheels stand under pictures of things in this room. What was behind those things in 1911?', 'In each drop one bird faces the wrong way. Count down from the ceiling. Gas only runs through drops in the same year.', `Show 1911 from the meter to the door, then set the wheels to ${room.wheels.map((w) => w.row).join(', ')}.`],
  }[act]()[k];
}
export const whereToLook = (session) => { const s = nearestStep(session); return s && { drop: s.deed.drop, layer: s.needs.find(([d]) => d === s.deed.drop)[1], act: s.deed.act, slow: isSlowWork(session.room.bays[s.deed.drop]) }; };
