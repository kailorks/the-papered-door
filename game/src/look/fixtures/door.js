// The way out. Whoever had the room in 1938 nailed it up and papered it over; after that nobody knew it was there.
import { drawn } from '../drawn-on-a-canvas.js';
import { drawPicture } from '../little-pictures.js';

const ghosts = [];
/** The door's shape under the paper: a hair of shadow round a frame. It is there from the first second. */
const ghost = (layer) => (ghosts[layer] ??= drawn(300, 600, (c) => {
  c.lineJoin = 'round';
  for (const [w, a] of [[16, 0.07], [9, 0.14], [3, 0.42]]) { c.strokeStyle = `rgba(20,14,10,${a * [0, 1.5, 1.15, 0.95][layer]})`; c.lineWidth = w; c.strokeRect(24, 22, 252, 600); c.strokeRect(66, 70, 168, 200); c.strokeRect(66, 330, 168, 210); }
  c.strokeStyle = 'rgba(255,250,235,.34)'; c.lineWidth = 2; c.strokeRect(27, 25, 252, 600); c.strokeRect(69, 73, 168, 200); c.strokeRect(69, 333, 168, 210);
}));
// a drum lies on its side, so its numerals are printed lying down
const drum = () => drawn(768, 128, (c) => {
  c.fillStyle = '#f4ead0'; c.fillRect(0, 0, 768, 128); c.font = '700 116px "Young Serif", serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
  for (let i = 0; i < 6; i++) { c.fillStyle = '#1d1511'; c.save(); c.translate(i * 128 + 64, 64); c.rotate(Math.PI / 2); c.fillText(i + 1, 0, 8); c.restore(); c.fillStyle = '#a4895a'; c.fillRect(i * 128 - 3, 0, 6, 128); }
});
let numerals = null, landing = null;
/** Beyond the door: a landing with a lamp on, a banister, and the paper still fresh. */
const theLanding = () => (landing ??= drawn(320, 680, (c, w, h) => {
  c.fillStyle = '#f2c873'; c.fillRect(0, 0, w, h); const g = c.createRadialGradient(170, 210, 10, 170, 230, 330); g.addColorStop(0, '#fffbe4'); g.addColorStop(0.4, '#ffe3a0'); g.addColorStop(1, '#b9742f'); c.fillStyle = g; c.fillRect(0, 0, w, h);
  c.fillStyle = '#7a3f22'; c.beginPath(); c.moveTo(0, h); c.lineTo(70, 470); c.lineTo(260, 470); c.lineTo(w, h); c.fill(); c.fillStyle = '#8f2a2a'; c.beginPath(); c.moveTo(80, h); c.lineTo(132, 470); c.lineTo(202, 470); c.lineTo(250, h); c.fill();
  c.strokeStyle = '#4a2414'; c.lineWidth = 7; for (let i = 0; i < 9; i++) { c.beginPath(); c.moveTo(200 + i * 14, 470 + i * 9); c.lineTo(200 + i * 14, 372 + i * 3); c.stroke(); } c.lineWidth = 14; c.beginPath(); c.moveTo(190, 370); c.lineTo(w, 398); c.stroke(); c.fillStyle = '#5a2c18'; c.fillRect(186, 340, 20, 134);
  c.fillStyle = '#fffbe4'; c.beginPath(); c.arc(170, 196, 24, 0, 7); c.fill(); c.strokeStyle = '#6b431f'; c.lineWidth = 5; c.beginPath(); c.moveTo(170, 0); c.lineTo(170, 172); c.stroke();
}));
const plate = (wheels) => drawn(640, 200, (c) => { c.fillStyle = '#d6a94e'; c.fillRect(0, 0, 640, 200); wheels.forEach((w, i) => drawPicture(c, w.fixture, 38 + i * 208, 14, 148, '#2b1a0e')); c.fillStyle = '#2b1a0e'; c.font = '700 25px "Archivo Narrow", sans-serif'; c.textAlign = 'center'; c.fillText('COUNT DOWN FROM THE CEILING', 320, 188); });

/** How far a drum has to turn to show a numeral. */
export const drumTurn = (n) => ((n - 1) / 6) * Math.PI * 2 + Math.PI / 6;

export function door(b, { layer, state, room, wheelsAt, lit }) {
  if (layer > 0) {
    b.flat(1.12, 2.24, '#ffffff', 0, 1.12, 0.01, { map: ghost(layer), clear: 0.99, shadow: false, rough: 1 });
    if (layer === 1) { for (const [y, r] of [[1.95, 0.05], [1.1, -0.06], [0.42, 0.04]]) { b.box(1.3, 0.13, 0.03, '#8d6b45', 0, y, 0.03, { turn: [0, 0, r] }); for (const s of [-1, 1]) b.ball(0.013, '#2a211a', s * 0.58, y + s * r * 0.58, 0.05); } }
    if (layer === 2) { b.box(0.86, 0.07, 0.03, '#3d7a76', 0, 1.75, 0.03); for (const x of [-0.3, 0, 0.3]) b.pipe([[x, 1.75, 0.04], [x, 1.7, 0.1], [x, 1.68, 0.13], [x, 1.73, 0.15]], 0.011, '#c9c6ba', { metal: 0.6 }); b.cutout([[-0.13, 0], [0.13, 0], [0.2, -0.62], [-0.2, -0.62]], 0.05, '#c25a24', 0.3, 1.71, 0.09); b.box(0.62, 0.4, 0.3, '#3d7a76', -0.18, 0.2, 0.32); }
    if (layer === 3) { b.box(0.44, 0.34, 0.36, '#a58b63', 0.3, 0.17, 0.42); b.box(0.36, 0.26, 0.3, '#b59c74', 0.27, 0.47, 0.42, { turn: [0, 0.2, 0] }); }
    return;
  }
  const ox = '#6f1f22', deep = '#4b1416', open = state.opened.door !== undefined, trim = '#2c1a12';
  for (const s of [-1, 1]) b.box(0.13, 2.3, 0.1, trim, s * 0.58, 1.15, 0.05); b.box(1.42, 0.17, 0.13, trim, 0, 2.32, 0.06);
  if (open) b.flat(1.04, 2.2, '#ffffff', 0, 1.1, 0.014, { map: theLanding(), glow: '#ffffff', glowing: 1.15, shadow: false });
  const leaf = b.inside(-0.51, 0, 0.05); leaf.group.rotation.y = open ? -1.25 : 0;
  leaf.box(1.02, 2.2, 0.06, ox, 0.51, 1.11, 0, { rough: 0.45 }); for (const [x, y, w, h] of [[0.28, 1.92, 0.36, 0.42], [0.74, 1.92, 0.36, 0.42], [0.28, 0.46, 0.36, 0.7], [0.74, 0.46, 0.36, 0.7]]) { leaf.box(w, h, 0.02, deep, x, y, 0.032, { rough: 0.45 }); leaf.box(w - 0.09, h - 0.09, 0.025, ox, x, y, 0.04, { rough: 0.45 }); }
  leaf.box(0.94, 0.62, 0.03, '#d6a94e', 0.51, 1.27, 0.045, { metal: 0.45, rough: 0.35, soft: 0.02 }); leaf.flat(0.9, 0.28, '#ffffff', 0.51, 1.4, 0.0625, { map: plate(room.wheels), shadow: false, rough: 0.5 });
  const wheels = room.wheels.map((w, i) => { const x = 0.51 + (i - 1) * 0.29; leaf.box(0.23, 0.22, 0.02, '#3b2514', x, 1.11, 0.055); const at = leaf.inside(x, 1.11, 0.04); at.rod(0.12, 0.12, 0.19, '#ffffff', 0, 0, 0, { map: (numerals ??= drum()), turn: [0, 0, Math.PI / 2], sides: 48, rough: 0.5 }); at.group.rotation.x = drumTurn(wheelsAt[i]); return at.group; });
  const has = (t) => state.fitted.includes(t); leaf.rod(0.05, 0.05, 0.014, '#d6a94e', 0.92, 0.88, 0.04, { turn: [Math.PI / 2, 0, 0], metal: 0.6 }); leaf.box(0.024, 0.024, 0.02, '#0f0a07', 0.92, 0.88, 0.045);
  if (has('spindle') || (has('knob') && !room.doorNeeds.includes('spindle'))) leaf.box(0.022, 0.022, 0.12, '#9aa0a3', 0.92, 0.88, 0.1, { metal: 0.7 }); if (has('knob')) leaf.ball(0.062, '#f7f3e8', 0.92, 0.88, 0.15, { rough: 0.15 });
  b.pipe([[0.0, 2.8, 0.06], [0.0, 2.66, 0.12], [0.0, 2.58, 0.2]], 0.014, '#b98d45', { metal: 0.6 }); b.turned([[0.03, 0], [0.09, 0.06], [0.1, 0.15], [0.05, 0.2]], '#f3ead6', 0, 2.42, 0.22, { clear: lit ? 0.6 : 0.4, both: true, rough: 0.1, shadow: false });
  if (lit) { b.ball(0.045, '#fff3cf', 0, 2.51, 0.22, { glow: '#ffc65c', glowing: 3.2, shadow: false }); b.group.userData.flame = [0, 2.4, 0.75]; }
  if (open) b.group.userData.flame = [0.1, 1.3, 0.7, '#ffcf7a', 9];
  Object.assign(b.group.userData, { wheels, leaf: leaf.group });
}
