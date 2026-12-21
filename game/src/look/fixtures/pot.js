// A clay pot with something baked into its foot. Only an oak is strong enough to open it, and only if it has decades.
import { chanceFrom } from '../../rules/seeded-chance.js';
import { hold } from '../things-you-hold.js';

function oak(b, high, spread, leaves) {
  const chance = chanceFrom(5), bark = '#5d4a33';
  b.pipe([[0, 0.5, 0.36], [0.03, 0.5 + high * 0.3, 0.36], [-0.03, 0.5 + high * 0.62, 0.36], [0.02, 0.5 + high, 0.36]], 0.028 + spread * 0.03, bark);
  for (let i = 0; i < leaves; i++) {
    const t = chance.between(0.35, 1), a = chance.between(0, 6.3), r = spread * chance.between(0.25, 1) * (1.15 - t * 0.5), x = Math.cos(a) * r, y = 0.5 + high * t + chance.between(-0.05, 0.1), z = 0.36 + Math.sin(a) * r * 0.6;
    if (i % 7 === 0) b.pipe([[0, 0.5 + high * t * 0.8, 0.36], [x * 0.5, y - 0.03, (z + 0.36) / 2], [x, y, z]], 0.011, bark);
    b.ball(0.055, ['#6d9a3d', '#557f33', '#88ab47', '#456d2c'][i % 4], x, y, z, { scale: [1.25, 0.5, 0.9], turn: [a, a * 2, a] });
  }
}

export function pot(b, { layer, far, gives }) {
  const clay = ['#b4583a', '#bd6a48', '#c9b79a', '#93705e'][layer], split = far === 'done' || far === 'emptied';
  if (far === 'gone') { b.rod(0.27, 0.27, 0.006, '#4b3a2c', 0, 0.004, 0.42, { shadow: false }); b.box(0.3, 0.5, 0.3, '#c9bfa6', 0.1, 0.25, 0.36); return; }
  b.box(0.62, 0.05, 0.52, ['#4c2c1c', '#c3b48f', '#33635f', '#7c7365'][layer], 0, 0.13, 0.38); for (const x of [-0.26, 0.26]) for (const z of [0.18, 0.58]) b.box(0.045, 0.12, 0.045, '#33231a', x, 0.06, z);
  const side = [[0.17, 0], [0.24, 0.17], [0.29, 0.34], [0.31, 0.35], [0.31, 0.4], [0.27, 0.4]];
  if (!split) {
    b.turned(side, clay, 0, 0.155, 0.38, { both: true }); b.rod(0.27, 0.27, 0.03, '#2c2018', 0, 0.52, 0.38); b.ring(0.265, 0.012, '#8d4229', 0, 0.36, 0.38, { turn: [Math.PI / 2, 0, 0] });
  } else {
    b.turned([[0, 0], [0.16, 0], [0.22, 0.17], [0.25, 0.36], [0, 0.38]], '#2f2219', 0, 0.155, 0.38);
    for (const [x, r, t] of [[-0.24, 0.35, 2.2], [0.27, -0.42, -0.5]]) { const half = b.inside(x, 0.16, 0.4); half.group.rotation.set(0.05, t, r); half.cutout([[-0.16, 0], [0.13, 0], [0.24, 0.2], [0.12, 0.33], [0.03, 0.27], [-0.05, 0.38], [-0.24, 0.36]], 0.03, clay, 0, 0, 0); }
    for (const [x, z] of [[-0.35, 0.75], [0.12, 0.88], [0.4, 0.7]]) b.cutout([[0, 0], [0.09, 0.02], [0.05, 0.08]], 0.02, clay, x, 0.01, z, { turn: [-1.4, 0, x * 3] });
    for (const a of [-0.9, -0.3, 0.35, 0.95]) b.pipe([[Math.sin(a) * 0.1, 0.5, 0.42], [Math.sin(a) * 0.27, 0.36, 0.6], [Math.sin(a) * 0.34, 0.06, 0.68]], 0.02, '#6d563b');
  }
  if (far === 'begun') { b.rod(0.007, 0.007, 0.1, '#7fa64a', 0, 0.58, 0.38); b.ball(0.03, '#88ab47', 0.03, 0.63, 0.38, { scale: [1.4, 0.5, 0.8] }); }
  if (far === 'working') oak(b, 0.75, 0.24, 34);
  if (split) oak(b, 1.75, 0.6, 150);
  if (far === 'done') hold(b, gives, 0.02, 0.02, 0.92, 1.7, 0.4);
}
