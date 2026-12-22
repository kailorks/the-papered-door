// Wall, floor, skirting and cornice for one drop in one year: the slice you uncover.
import { DROP_WIDE, OVERHANG, WALL_HIGH, FLOOR_DEEP, leftOf, middleOf, faceOfWall } from './where-things-are.js';
import { SKIRTING } from './colours-of-each-year.js';
import { layTheFloor } from './floors-of-four-years.js';
import { printADrop, groundOf } from '../paper/print-a-drop.js';

export function oneDropOfTheRoom(b, room, drop, layer) {
  const wide = DROP_WIDE + 2 * OVERHANG, x = middleOf(drop), z = faceOfWall(layer), sheetPaint = { rough: 0.96, shadow: false };
  const paper = printADrop(room, drop, layer);
  const sheet = b.flat(wide, WALL_HIGH, '#ffffff', x, WALL_HIGH / 2, z, { ...sheetPaint, map: paper, sheet: 'wall' });
  b.flat(wide, FLOOR_DEEP, '#ffffff', x, faceOfWall(layer) * 0.6, FLOOR_DEEP / 2 - 0.05, { rough: layer === 2 ? 1 : 0.6, map: layTheFloor(drop, layer), sheet: 'floor', turn: [-Math.PI / 2, 0, 0], shadow: false });
  const trim = SKIRTING[layer], high = [0.24, 0.17, 0.12, 0.12][layer];
  b.box(DROP_WIDE, high, 0.035, trim, x, high / 2, z + 0.02, { soft: 0.008, rough: 0.5 });
  if (layer < 2) b.box(DROP_WIDE, 0.05, 0.06, trim, x, high, z + 0.02, { soft: 0.012, rough: 0.5 });
  b.box(DROP_WIDE, 0.13, 0.12, ['#8f8263', '#d6c9a6', '#e6dfcb', '#b9bab6'][layer], x, WALL_HIGH + 0.03, z + 0.06, { soft: 0.03 });
  if (drop === 0 || drop === 5) {
    const s = drop ? 1 : -1;
    b.flat(FLOOR_DEEP + 0.5, WALL_HIGH, groundOf(layer, room.papers[layer]), s * 4.5, WALL_HIGH / 2, FLOOR_DEEP / 2, { rough: 1, turn: [0, (-s * Math.PI) / 2, 0], shadow: false });
  }
  b.flat(DROP_WIDE, FLOOR_DEEP, ['#776e58', '#a49c86', '#b5afa0', '#7f8386'][layer], x, WALL_HIGH + 0.09, FLOOR_DEEP / 2, { rough: 1, turn: [Math.PI / 2, 0, 0], shadow: false });
  return { paper, sheet, left: leftOf(drop) };
}
