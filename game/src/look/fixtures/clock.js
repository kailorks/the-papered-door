// An eight-day wall clock. Wound once and left, it stops at an hour, a minute and a day of the month: three numbers.
import { drawn } from '../drawn-on-a-canvas.js';
import { WOOD, WOOD_DARK } from '../colours-of-each-year.js';

let face = null;
const clockFace = () => (face ??= drawn(512, 512, (c) => {
  c.fillStyle = '#f3ead0'; c.beginPath(); c.arc(256, 256, 256, 0, 7); c.fill();
  c.strokeStyle = '#2b2119'; c.lineWidth = 6; c.beginPath(); c.arc(256, 256, 236, 0, 7); c.stroke();
  c.fillStyle = '#2b2119'; c.font = '700 66px "Young Serif", serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
  for (let i = 1; i <= 12; i++) { const a = (i / 12) * Math.PI * 2; c.fillText(String(i), 256 + Math.sin(a) * 182, 260 - Math.cos(a) * 182); }
  for (let i = 0; i < 60; i++) { const a = (i / 60) * Math.PI * 2; c.save(); c.translate(256 + Math.sin(a) * 226, 256 - Math.cos(a) * 226); c.rotate(a); c.fillRect(-2, -7, i % 5 ? 3 : 7, 14); c.restore(); }
}));
const dayCard = (day) => drawn(160, 120, (c) => { c.fillStyle = '#fffaf0'; c.fillRect(0, 0, 160, 120); c.strokeStyle = '#8b2c1f'; c.lineWidth = 10; c.strokeRect(0, 0, 160, 120); c.fillStyle = '#8b2c1f'; c.font = '700 92px "Young Serif", serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(day, 80, 66); });

export function clock(b, { layer, far, code }) {
  const w = WOOD[layer], d = WOOD_DARK[layer], y = 1.27;
  b.rod(0.4, 0.42, 0.13, w, 0, y, 0.07, { turn: [Math.PI / 2, Math.PI / 8, 0], sides: 8 }); b.box(0.42, 0.52, 0.13, w, 0, 0.72, 0.07); b.box(0.3, 0.38, 0.02, '#17100c', 0, 0.72, 0.14); b.box(0.46, 0.05, 0.16, d, 0, 0.45, 0.08);
  b.ring(0.335, 0.022, '#c79a45', 0, y, 0.145, { metal: 0.6, rough: 0.35 });
  const dial = b.flat(0.66, 0.66, '#ffffff', 0, y, 0.142, { map: clockFace(), rough: 0.6, shadow: false }); dial.geometry = dial.geometry.clone();
  const stopped = far === 'done', [h, m, day] = code, turned = stopped ? [((h % 12) + m / 60) / 12, m / 60] : far === 'untouched' ? [0.48, 0.52] : [0.23, 0.9];
  const hand = (long, thick, turn, z) => { const g = b.inside(0, y, z); g.group.rotation.z = -turn * Math.PI * 2; g.box(thick, long, 0.012, '#1c1410', 0, long / 2 - 0.03, 0, { soft: 0.003 }); return g.group; };
  const hands = [hand(0.18, 0.034, turned[0], 0.155), hand(0.27, 0.02, turned[1], 0.17)]; b.ball(0.022, '#c79a45', 0, y, 0.175, { metal: 0.6 });
  b.flat(0.19, 0.14, '#ffffff', 0, 0.76, 0.153, { map: dayCard(stopped ? day : '–'), shadow: false });
  const swing = b.inside(0, 0.92, 0.145); swing.rod(0.007, 0.007, 0.26, '#c79a45', 0, -0.13, 0, { metal: 0.6 }); swing.rod(0.045, 0.045, 0.012, '#e0b356', 0, -0.32, 0, { turn: [Math.PI / 2, 0, 0], metal: 0.6, rough: 0.3 }); swing.group.visible = !stopped;
  if (far === 'begun') { b.group.userData.ticking = { hands, swing: swing.group }; }
  // a low chair under it, so the drop is not bare
  b.box(0.44, 0.05, 0.4, w, 0, 0.36, 0.42); for (const x of [-0.18, 0.18]) for (const z of [0.26, 0.58]) b.box(0.035, 0.35, 0.035, d, x, 0.175, z);
}
