// A glass pickling jar with a green lump at the bottom. Verdigris: there is brass or steel inside it, whatever it is.
import { WOOD, WOOD_DARK, CLOTH } from '../colours-of-each-year.js';
import { hold } from '../things-you-hold.js';

export function crock(b, { layer, far, gives }) {
  b.box(1.0, 0.05, 0.46, WOOD[layer], 0, 0.66, 0.28); b.box(0.9, 0.12, 0.4, WOOD_DARK[layer], 0, 0.58, 0.28); for (const x of [-0.43, 0.43]) for (const z of [0.1, 0.46]) b.box(0.05, 0.62, 0.05, WOOD[layer], x, 0.31, z);
  b.box(0.7, 0.012, 0.44, CLOTH[layer], -0.05, 0.692, 0.29, { rough: 1 });
  for (const [x, r, h, k] of [[0.38, 0.055, 0.17, '#93a07a'], [0.27, 0.04, 0.12, '#a9672f']]) { b.rod(r, r, h, k, x, 0.69 + h / 2, 0.2, { clear: 0.8, rough: 0.15 }); b.rod(r * 0.8, r * 0.8, 0.03, '#4c3a28', x, 0.7 + h, 0.2); }
  if (far === 'gone') { b.ring(0.14, 0.004, '#3b2b1c', -0.12, 0.7, 0.3, { turn: [Math.PI / 2, 0, 0] }); return; }
  const full = far !== 'untouched', clean = far === 'done' || far === 'emptied';
  if (full && far !== 'emptied') b.rod(0.165, 0.165, 0.3, clean ? '#4f9a6b' : '#b98f3c', -0.12, 0.86, 0.3, { clear: 0.42, rough: 0.05, shadow: false });
  b.rod(0.18, 0.18, 0.44, '#cfe3dc', -0.12, 0.92, 0.3, { clear: 0.24, rough: 0.04, open: true, both: true, shadow: false }); b.ring(0.18, 0.012, '#dfeee8', -0.12, 1.14, 0.3, { turn: [Math.PI / 2, 0, 0], clear: 0.7 }); b.rod(0.18, 0.18, 0.02, '#b6cfc6', -0.12, 0.71, 0.3, { clear: 0.7 });
  if (!clean) for (const [x, y, z, r] of [[0, 0, 0, 0.085], [0.06, 0.02, 0.03, 0.06], [-0.06, 0.01, 0.03, 0.055], [0.01, 0.07, 0, 0.055]]) b.ball(r, r > 0.06 ? '#3f9a7c' : '#58b592', -0.12 + x, 0.8 + y, 0.3 + z, { rough: 1 });
  if (far === 'done') hold(b, gives, -0.12, 0.73, 0.31, 1.25, 0.4);
}
