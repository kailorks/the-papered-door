// A stone sink with a tap that has lost its handle. Give it one and it will drip until the wall gives up.
import { METAL } from '../colours-of-each-year.js';
import { hold } from '../things-you-hold.js';

export function sink(b, { layer, far, gives }) {
  const metal = METAL[layer], shine = { metal: 0.65, rough: 0.32 }, white = ['#e9e2cf', '#efe9da', '#f4f1e8', '#c9c5ba'][layer];
  b.box(0.86, 0.24, 0.5, white, -0.12, 0.76, 0.27, { soft: 0.04, rough: 0.25 }); b.box(0.72, 0.03, 0.36, '#6d6a62', -0.12, 0.878, 0.28, { rough: 0.3 });
  for (const s of [-1, 1]) b.box(0.09, 0.64, 0.34, ['#6b3b2b', '#c4b48d', '#3d7a76', '#8a8173'][layer], s * 0.32 - 0.12, 0.32, 0.22);
  b.pipe([[-0.12, 0.64, 0.25], [-0.12, 0.4, 0.25], [-0.02, 0.32, 0.22], [0.08, 0.42, 0.14], [0.08, 0.5, 0.03]], 0.028, metal, shine);
  if (layer < 3) for (let i = 0; i < 5; i++) b.box(0.165, 0.165, 0.012, ['#d6c79c', '#8fa58c', '#f0c667', '#fff'][layer], -0.46 + i * 0.172, 1.0, 0.012, { rough: 0.25, soft: 0.004 });
  b.pipe([[-0.12, 1.12, 0.02], [-0.12, 1.12, 0.17], [-0.12, 1.09, 0.24], [-0.12, 1.02, 0.25]], 0.022, metal, shine); b.rod(0.02, 0.024, 0.06, metal, -0.12, 1.16, 0.11, shine);
  const on = far !== 'untouched' && far !== 'gone';
  if (on) { for (const r of [0, Math.PI / 2]) b.rod(0.011, 0.011, 0.15, '#e0b356', -0.12, 1.2, 0.11, { turn: [0, r, Math.PI / 2], ...shine }); b.ball(0.014, '#bfe4ee', -0.12, 0.96, 0.25, { scale: [0.8, 1.5, 0.8], rough: 0.05, glow: '#7fc4d8', glowing: 0.4 }); }
  if (far === 'begun') b.ball(0.15, '#3b3a2c', 0.5, 0.9, 0.0, { scale: [1, 1.5, 0.06], clear: 0.45, shadow: false });
  if (far === 'gone') b.box(0.4, 0.5, 0.012, '#d9d2c0', 0.53, 0.76, 0.012, { soft: 0.004 });
  if (far === 'done' || far === 'emptied') {
    b.cutout([[-0.2, -0.24], [0.06, -0.3], [0.2, -0.16], [0.18, 0.12], [0.08, 0.3], [-0.1, 0.26], [-0.21, 0.08]], 0.004, '#d8ccb0', 0.52, 0.84, 0.008); b.cutout([[-0.15, -0.18], [0.05, -0.23], [0.15, -0.12], [0.14, 0.09], [0.05, 0.23], [-0.08, 0.2], [-0.16, 0.05]], 0.003, '#0d0907', 0.52, 0.84, 0.02, { rough: 1 });
    for (let i = 0; i < 4; i++) b.box(0.11, 0.05, 0.03, i % 2 ? '#a4563f' : '#8b412b', 0.44 + (i % 2) * 0.14, 0.7 + i * 0.06, 0.03);
    for (let i = 0; i < 9; i++) b.box(0.06 + (i % 3) * 0.03, 0.035, 0.06, i % 3 ? '#d8ccb0' : '#a4563f', 0.3 + ((i * 29) % 45) / 100, 0.02 + (i % 4 === 0 ? 0.03 : 0), 0.2 + ((i * 41) % 50) / 100, { turn: [i, i * 2, i * 0.4] });
  }
  if (far === 'done') hold(b, gives, 0.52, 0.68, 0.1, 1.35, 0.3);
}
