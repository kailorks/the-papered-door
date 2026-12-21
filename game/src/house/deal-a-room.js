// Lays out one room from its number: what stands in each drop, who hid what where, and which papers hang on the walls.
import { chanceFrom } from '../rules/seeded-chance.js';
import { SLOW_WORKS, TAKES, TELLS } from '../rules/slow-works.js';
import { DROPS } from '../rules/the-four-papers.js';
import { PLANS } from './six-ways-it-was-hidden.js';
import { numbersToldBy } from './three-numbers-for-the-safe.js';
import { wrongWayBird } from './one-bird-the-wrong-way.js';
import { floorOf, numberOnTheDoor, FLOOR_NAMES } from './ninety-six-rooms.js';
import { papersFor } from './which-papers-hang-here.js';

function planFor(i, chance) {
  if (i === 0) return PLANS.oneThing;
  const open = Object.values(PLANS).filter((p) => p.floor <= floorOf(i) && (floorOf(i) < 3 || p.floor > 1 || p.gives.a));
  return chance.pick(open);
}

function placeTheFurniture(chance, works) {
  const doorAt = chance.pick([0, 5, 5, 0, 4, 1]), rest = chance.shuffled([...works, 'safe', 'trunk']);
  const bays = [];
  for (let d = 0; d < DROPS; d++) bays.push(d === doorAt ? 'door' : rest.pop());
  return { bays, doorAt, meter: doorAt < 3 ? DROPS - 1 : 0 };
}

export function dealARoom(i) {
  const chance = chanceFrom(7001 + i * 131), plan = planFor(i, chance);
  const [a, b] = chance.shuffled(TAKES), t = chance.pick(TELLS), role = { a, b, t };
  const { bays, doorAt, meter } = placeTheFurniture(chance, [a, b, t]);
  // a letter in a plan means "what that slow work needs"; anything else is the thing itself
  const thing = (x) => (role[x] ? SLOW_WORKS[role[x]].needs : x);
  const gives = Object.fromEntries(Object.entries(plan.gives).map(([w, x]) => [role[w], thing(x)]));
  const lying = plan.lying.map((x) => {
    const away = bays.map((f, d) => d).filter((d) => bays[d] !== role[x] && d !== doorAt);
    return { thing: thing(x), drop: chance.pick(away), layer: i === 0 ? 2 : chance.below(3) };
  });
  if (lying.length === 2 && lying[0].drop === lying[1].drop) lying[1].drop = bays.findIndex((f, d) => d !== lying[0].drop && f !== role[plan.lying[1]] && d !== doorAt);
  const birds = bays.map((f) => wrongWayBird(f, chance));
  const wheels = chance.shuffled([a, b, t]).map((fixture) => ({ fixture, drop: bays.indexOf(fixture), row: birds[bays.indexOf(fixture)].row }));
  return {
    index: i, number: numberOnTheDoor(i), floor: FLOOR_NAMES[floorOf(i) - 1],
    bays, doorAt, meter, lying, gives, birds, wheels,
    teller: t, code: numbersToldBy(t, chance),
    holds: { trunk: plan.trunk.map(thing), safe: plan.safe.map(thing) },
    doorNeeds: plan.door, papers: papersFor(i, chance),
    minutes: 18 + Math.min(8, floorOf(i)),
  };
}
