// A sash window. Its view changes with the paper; anything left on the sill bleaches.
import { drawn } from '../drawn-on-a-canvas.js';
import { SKIRTING, CLOTH } from '../colours-of-each-year.js';

const views = [];
function view(layer) {
  return (views[layer] ??= drawn(320, 380, (c, w, h) => {
    const sky = c.createLinearGradient(0, 0, 0, h), [a, z] = [['#7fb4c9', '#f6e3ae'], ['#e58a5c', '#f7cf8d'], ['#8ec7de', '#fdf0c4'], ['#7a4433', '#7a4433']][layer]; sky.addColorStop(0, a); sky.addColorStop(1, z); c.fillStyle = sky; c.fillRect(0, 0, w, h);
    if (layer === 3) { for (let j = 0; j < 14; j++) for (let i = -1; i < 6; i++) { c.fillStyle = ['#8a4c38', '#7a4030', '#955642'][(i * 7 + j * 3 + 20) % 3]; c.fillRect(i * 62 + (j % 2) * 31 + 2, j * 28 + 2, 58, 24); } return; }
    c.fillStyle = '#fff6d2'; c.beginPath(); c.arc(230, 86, 34, 0, 7); c.fill();
    c.fillStyle = ['#48663f', '#5a4436', '#6b7d86'][layer];
    if (layer === 0) for (let i = 0; i < 7; i++) { c.beginPath(); c.arc(i * 55, 330 - (i % 2) * 22, 52, 0, 7); c.fill(); }
    if (layer === 1) { c.beginPath(); c.moveTo(0, 300); for (let i = 0; i < 5; i++) { c.lineTo(i * 70 + 35, 236); c.lineTo(i * 70 + 70, 290); } c.lineTo(w, h); c.lineTo(0, h); c.fill(); }
    if (layer === 2) for (let i = 0; i < 4; i++) { c.fillStyle = '#6b7d86'; c.fillRect(i * 84 + 6, 150 + (i % 2) * 60, 66, 260); c.fillStyle = '#f7e29a'; for (let k = 0; k < 15; k++) c.fillRect(i * 84 + 14 + (k % 3) * 19, 164 + (i % 2) * 60 + Math.floor(k / 3) * 30, 11, 15); }
  }));
}
const bill = (code, bleached) => drawn(300, 220, (c) => {
  c.fillStyle = bleached ? '#fbf6e6' : '#e6d29a'; c.fillRect(0, 0, 300, 220);
  c.textAlign = 'center'; c.fillStyle = bleached ? 'rgba(180,120,90,.16)' : '#b1331f'; c.font = '700 34px "Young Serif", serif'; c.fillText('RACES TODAY', 150, 42);
  c.fillStyle = bleached ? 'rgba(90,80,60,.13)' : '#4b402b'; for (let i = 0; i < 13; i++) c.fillRect(24, 60 + i * 12, 250 - ((i * 37) % 60), 5);
  c.fillStyle = bleached ? '#17130f' : 'rgba(35,28,20,.62)'; c.font = `700 ${bleached ? 74 : 40}px "Young Serif", serif`; code.forEach((n, i) => c.fillText(n, 54 + i * 96, bleached ? 158 : 150));
});

export function window_(b, { layer, far, code }) {
  const trim = SKIRTING[layer], y = 1.22, w = 0.82, h = 0.94;
  b.flat(w, h, '#ffffff', 0, y, 0.01, { map: view(layer), glow: '#ffffff', glowing: layer === 3 ? 0 : 0.55, shadow: false, rough: 1 });
  for (const s of [-1, 1]) { b.box(0.07, h + 0.1, 0.09, trim, s * (w / 2 + 0.02), y, 0.05); b.box(w + 0.1, 0.07, 0.09, trim, 0, y + s * (h / 2 + 0.01), 0.05); } b.box(w, 0.045, 0.06, trim, 0, y + 0.02, 0.05); b.box(0.03, h, 0.05, trim, 0, y, 0.045); b.box(w + 0.26, 0.05, 0.24, trim, 0, y - h / 2 - 0.05, 0.12);
  if (layer < 3) for (const s of [-1, 1]) for (let i = 0; i < 3; i++) b.rod(0.035, 0.05, h + 0.1, CLOTH[layer], s * (w / 2 + 0.05 + i * 0.045), y - 0.02, 0.13 + (i % 2) * 0.03, { rough: 1, sides: 10 });
  if (layer < 3) b.group.userData.flame = [0, y, 0.25, ['#ffe2a0', '#ffb27a', '#e4f0ff'][layer], 2.6];
  if (far !== 'untouched') b.flat(0.52, 0.38, '#ffffff', 0, y - h / 2 + 0.17, 0.2, { map: bill(code, far !== 'begun'), turn: [-0.2, 0, 0], both: true, glow: far === 'begun' ? '#000000' : '#ffffff', glowing: far === 'begun' ? 0 : 0.18 });
  b.box(0.8, 0.4, 0.34, ['#5b3422', '#8d5b45', '#c9662c', '#7f786c'][layer], 0, 0.22, 0.36, { soft: 0.05 }); b.box(0.78, 0.09, 0.36, CLOTH[layer], 0, 0.45, 0.37, { soft: 0.04, rough: 1 });
}
