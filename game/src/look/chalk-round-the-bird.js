// Once you have found the bird that faces the wrong way you ring it in chalk, with its number, so you need not count again.
import { drawn } from './drawn-on-a-canvas.js';
import { leftOf, birdAt } from './where-things-are.js';

const rings = new Map();
const ring = (n, left) => { const mark = `${n}${left}`; if (!rings.has(mark)) rings.set(mark, drawn(256, 200, (c) => {
  if (left) c.translate(48, 0);
  c.strokeStyle = '#fffdf2'; c.lineCap = 'round';
  for (const [w, k] of [[9, 0], [5, 3]]) { c.lineWidth = w; c.beginPath(); for (let i = 0; i <= 50; i++) { const t = -0.6 + (i / 50) * 6.75; c.lineTo(104 + Math.cos(t) * (88 + k - i * 0.12), 104 + Math.sin(t) * (74 + k + Math.sin(t * 3) * 3)); } c.stroke(); }
  c.fillStyle = '#fffdf2'; c.font = '700 84px "Archivo Narrow", sans-serif'; c.fillText(n, left ? -44 : 206, 62);
})); return rings.get(mark); };

export function chalkRoundTheBird(b, drop, found) {
  if (!found) return;
  const at = birdAt(found.row, found.across), left = found.across === 2; // no room for the number past the seam
  b.flat(0.5, 0.39, '#ffffff', leftOf(drop) + at.x + (left ? -0.045 : 0.05), at.y - 0.005, -0.055, { map: ring(found.row, left), clear: 0.98, shadow: false, glow: '#ffffff', glowing: 0.35, rough: 1 });
}
