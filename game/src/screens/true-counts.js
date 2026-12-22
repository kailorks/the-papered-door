// The numbers on the title and the worksheet, counted from the game itself.
import { ROOMS } from '../house/ninety-six-rooms.js';
import { PAPER_COUNT } from '../house/which-papers-hang-here.js';
import { SLOW_WORKS } from '../rules/slow-works.js';
import { THINGS } from '../rules/things-you-can-carry.js';
import { HOW_MANY_ENDINGS } from '../rules/four-ways-it-ends.js';

export const COUNTS = [
  [ROOMS, 'rooms'], [ROOMS * 3, 'locks'], [PAPER_COUNT, 'wallpapers'], [Object.keys(SLOW_WORKS).length, 'slow works'], [Object.keys(THINGS).length, 'things to carry'], [HOW_MANY_ENDINGS, 'endings'],
];
export const countsLine = () => COUNTS.map(([n, what]) => `<b>${n}</b> ${what}`).join('<i>·</i>') + '<i>·</i>every room proven to have a way out';
