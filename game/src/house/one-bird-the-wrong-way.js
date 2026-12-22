// In the 1911 paper every bird faces the window but one in each drop. How far down it sits is what the door asks.
import { SLOW_WORKS, isSlowWork } from '../rules/slow-works.js';

export const BIRD_ROWS = 5;
export const BIRDS_ACROSS = 3;

export function wrongWayBird(fixture, chance) {
  const work = isSlowWork(fixture) ? SLOW_WORKS[fixture] : { rows: 2 };
  return { row: 1 + chance.below(work.rows), across: work.sides ? chance.pick([0, 2]) : Math.min(1, chance.below(BIRDS_ACROSS)) }; // never by the right-hand seam, where a torn edge would hide it
}
