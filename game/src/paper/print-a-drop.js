// Prints one drop of one paper. The pattern is laid out from the corner of the room, not the drop, so two drops hung in
// the same year join up along the seam.
import { drawn, grain, stain } from '../look/drawn-on-a-canvas.js';
import { chanceFrom } from '../rules/seeded-chance.js';
import { WALL_HIGH, DROP_WIDE, OVERHANG, birdAt, BIRD_STEP } from '../look/where-things-are.js';
import { bird, bramble, GROUNDS } from './birds-of-1911.js';
import { FLOWERS, INKS as FLOWER_INKS } from './flowers-of-1938.js';
import { SHAPES, INKS as SHAPE_INKS } from './shapes-of-1962.js';
import { PLAIN, INKS as PLAIN_INKS } from './nothing-much-of-1987.js';

const PX = 340; // pixels to a metre
const WIDE = DROP_WIDE + 2 * OVERHANG;

function printBirds(c, kind, drop, odd, watching) {
  const ink = GROUNDS[kind], x0 = drop * DROP_WIDE - OVERHANG;
  for (let row = 0; row <= 8; row++) bramble(c, ink, PX, x0, WIDE, (WALL_HIGH - birdAt(row, 0).y + 0.135) * PX);
  for (let row = 0; row <= 8; row++) for (let k = -1; k <= 3; k++) {
    const at = birdAt(row, k), wrong = odd && row === odd.row && k === odd.across;
    bird(c, kind, ink, (at.x + OVERHANG) * PX, (WALL_HIGH - at.y) * PX, PX * 0.31, wrong ? -1 : 1, watching);
  }
}

function printRepeat(c, h, motif, ink, drop, step = BIRD_STEP) {
  for (let row = 0; row * step < WALL_HIGH + step; row++) for (let k = -1; k <= 3; k++) motif(c, ink, PX, (0.25 + k * 0.5 + OVERHANG) * PX, (row * step + 0.1) * PX, k + drop * 3, row);
}

function yearsOfUse(c, w, h, layer, chance) {
  grain(c, w, h, chance, 2600, ['#000', '#fff', '#3a2a18'], [1, 2.6], 0.13);
  const top = c.createLinearGradient(0, 0, 0, h);
  top.addColorStop(0, 'rgba(60,40,15,.42)'); top.addColorStop(0.16, 'rgba(60,40,15,.06)'); top.addColorStop(0.72, 'rgba(0,0,0,0)'); top.addColorStop(1, 'rgba(25,18,10,.5)');
  c.fillStyle = top; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 3; i++) stain(c, chance.roll() * w, chance.between(0.05, 0.95) * h, chance.between(24, 95), layer === 3 ? '#9c9a86' : '#a98f63', chance.between(0.12, 0.34));
  c.fillStyle = 'rgba(0,0,0,.2)'; c.fillRect(OVERHANG * PX - 1, 0, 2, h); c.fillRect(w - OVERHANG * PX - 1, 0, 2, h);
}

export function printADrop(room, drop, layer, watching = false) {
  const kind = room.papers[layer], chance = chanceFrom(room.index * 97 + drop * 13 + layer * 5 + 3);
  return drawn(Math.round(WIDE * PX), Math.round(WALL_HIGH * PX), (c, w, h) => {
    const inks = [GROUNDS, FLOWER_INKS, SHAPE_INKS, PLAIN_INKS][layer][kind];
    c.fillStyle = inks.ground; c.fillRect(0, 0, w, h);
    if (layer === 0) printBirds(c, kind, drop, room.birds[drop], watching);
    if (layer === 1) printRepeat(c, h, FLOWERS[kind], inks, drop, 0.4);
    if (layer === 2) printRepeat(c, h, SHAPES[kind], inks, drop, kind === 'kite' ? 0.6 : 0.44);
    if (layer === 3) PLAIN[kind](c, inks, PX, w, h, chance, drop * DROP_WIDE - OVERHANG);
    yearsOfUse(c, w, h, layer, chance);
  });
}
export const groundOf = (layer, kind) => [GROUNDS, FLOWER_INKS, SHAPE_INKS, PLAIN_INKS][layer][kind].ground;
