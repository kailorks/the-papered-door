// The safe's dial. A number goes in when you turn back the other way; the third goes in when you pull the lever.
import { DIAL_MARKS } from '../house/three-numbers-for-the-safe.js';

export const freshDial = () => ({ at: 0, way: 0, dropped: [] });

export function turnDial(dial, by) {
  const way = Math.sign(by);
  if (!way) return dial;
  const back = dial.way && way !== dial.way;
  const dropped = back ? [...dial.dropped, dial.at].slice(-2) : dial.dropped;
  return { at: (((dial.at + by) % DIAL_MARKS) + DIAL_MARKS) % DIAL_MARKS, way, dropped };
}
export const numbersIn = (dial) => [...dial.dropped, dial.at];
export const dialOpens = (dial, code) => numbersIn(dial).length === 3 && numbersIn(dial).every((n, i) => n === code[i]);
