// The numbers on the title and the worksheet, counted from the game itself.
import { ROOMS } from '../house/ninety-six-rooms.js';
import { PAPER_COUNT } from '../house/which-papers-hang-here.js';
import { SLOW_WORKS } from '../rules/slow-works.js';
import { THINGS } from '../rules/things-you-can-carry.js';
import { PLANS } from '../house/six-ways-it-was-hidden.js';

export const COUNTS = [
  [ROOMS, 'rooms'], [ROOMS * 3, 'locks'], [PAPER_COUNT, 'wallpapers'], [Object.keys(SLOW_WORKS).length, 'slow works'], [Object.keys(THINGS).length, 'things to carry'], [Object.keys(PLANS).length, 'ways it was hidden'],
];
export const countsLine = () => COUNTS.map(([n, what]) => `<b>${n}</b> ${what}`).join('<i>·</i>') + '<i>·</i>every room proven to have a way out';
