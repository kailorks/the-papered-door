// A tin trunk that arrived with Miss Cope in 1938 and never left. One keyhole.
import { WOOD } from '../colours-of-each-year.js';
import { drawn } from '../drawn-on-a-canvas.js';

const cards = [];
const calendar = (layer) => (cards[layer] ??= drawn(200, 260, (c) => {
  c.fillStyle = ['#e9dcb8', '#e8d3b2', '#f7efdb', '#d5d5cf'][layer]; c.fillRect(0, 0, 200, 260); c.fillStyle = ['#7c2630', '#6d7a57', '#c25a24', '#6d7d8d'][layer]; c.fillRect(0, 0, 200, 64);
  c.fillStyle = '#fff6e0'; c.font = '700 50px "Young Serif", serif'; c.textAlign = 'center'; c.fillText([1911, 1938, 1962, 1987][layer], 100, 50); c.fillStyle = '#3b3026'; for (let i = 0; i < 28; i++) c.fillRect(20 + (i % 7) * 24, 88 + Math.floor(i / 7) * 40, 14, 16);
}));

export function trunk(b, { layer, state }) {
  b.box(0.36, 0.46, 0.012, '#3a2c20', -0.38, 1.62, 0.01, { soft: 0.004 }); b.flat(0.33, 0.43, '#ffffff', -0.38, 1.62, 0.02, { map: calendar(layer), shadow: false });
  if (layer === 0) {
    b.rod(0.52, 0.52, 0.012, '#7c2630', 0, 0.008, 0.62, { rough: 1 }); b.rod(0.36, 0.36, 0.014, '#c99c4d', 0, 0.01, 0.62, { rough: 1 }); b.rod(0.21, 0.21, 0.016, '#26423a', 0, 0.012, 0.62, { rough: 1 });
    b.rod(0.11, 0.09, 0.5, '#8a5a34', -0.42, 0.25, 0.2, { open: true, both: true }); for (const [x, r, k] of [[-0.45, 0.1, '#1d1a1a'], [-0.38, -0.09, '#33413a']]) { b.rod(0.03, 0.012, 0.72, k, x, 0.46, 0.2, { turn: [0, 0, r] }); b.ring(0.045, 0.012, '#5b3422', x - r * 0.5, 0.85, 0.2, { arc: Math.PI }); }
    b.box(0.42, 0.04, 0.4, WOOD[0], 0.22, 0.45, 0.3); for (const x of [0.04, 0.4]) { for (const z of [0.13, 0.47]) b.box(0.035, 0.45, 0.035, WOOD[0], x, 0.22, z); b.box(0.035, 0.52, 0.035, WOOD[0], x, 0.7, 0.13); } for (const y of [0.65, 0.8, 0.93]) b.box(0.36, 0.06, 0.02, WOOD[0], 0.22, y, 0.13); return;
  }
  const tin = ['', '#2f5d78', '#386a66', '#7a4a2e'][layer], how = { metal: 0.25, rough: layer === 3 ? 1 : 0.45 }, strap = layer === 3 ? '#59331f' : '#c79a45', opened = state.opened.trunk !== undefined && layer >= state.opened.trunk;
  b.box(1.06, 0.46, 0.54, tin, 0, 0.25, 0.44, { ...how, soft: 0.02 }); for (const s of [-1, 1]) for (const z of [0.18, 0.7]) b.box(0.07, 0.48, 0.05, strap, s * 0.5, 0.25, z, { metal: 0.5, rough: 0.4 }); for (const x of [-0.27, 0.27]) b.box(0.055, 0.47, 0.56, '#4a2f1d', x, 0.25, 0.44);
  const lid = b.inside(0, 0.485, 0.17); lid.group.rotation.x = opened ? -1.75 : 0; lid.box(1.09, 0.15, 0.57, tin, 0, 0.08, 0.27, { ...how, soft: 0.05 }); for (const x of [-0.27, 0.27]) lid.box(0.055, 0.165, 0.59, '#4a2f1d', x, 0.08, 0.27, { soft: 0.04 });
  if (opened) b.box(0.98, 0.02, 0.46, '#120d0a', 0, 0.476, 0.44, { rough: 1 });
  b.box(0.2, 0.23, 0.02, strap, 0, 0.35, 0.722, { metal: 0.55, rough: 0.35 }); b.rod(0.03, 0.03, 0.012, '#120d0a', 0, 0.375, 0.735, { turn: [Math.PI / 2, 0, 0] }); b.box(0.022, 0.08, 0.012, '#120d0a', 0, 0.33, 0.735); b.group.userData.lid = lid.group;
}
