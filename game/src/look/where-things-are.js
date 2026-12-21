// The room in metres. x runs along the wall, y up, z out towards you. Every drop is one and a half metres wide.
import { DROPS } from '../rules/the-four-papers.js';

export const DROP_WIDE = 1.5;
export const WALL_HIGH = 3.1;
export const FLOOR_DEEP = 2.7;
export const OVERHANG = 0.12; // how far a sheet is cut wider than its drop, so a torn edge has something to tear
export const PAPER_THICK = 0.022; // each older paper sits this much further back

export const leftOf = (drop) => (drop - DROPS / 2) * DROP_WIDE;
export const middleOf = (drop) => leftOf(drop) + DROP_WIDE / 2;
export const faceOfWall = (layer) => (layer - 3) * PAPER_THICK;

export const BIRD_TOP = 2.56;
export const BIRD_STEP = 0.335;
export const birdAt = (row, across) => ({ x: 0.25 + across * 0.5, y: BIRD_TOP - (row - 1) * BIRD_STEP });
export const PIPE_HIGH = 2.86;
