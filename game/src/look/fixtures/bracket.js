// A gas bracket. Lit and left it blackens the wall for years, all but the place where somebody wrote with a greasy finger.
import { drawn } from '../drawn-on-a-canvas.js';
import { CLOTH, WOOD } from '../colours-of-each-year.js';
import { chanceFrom } from '../../rules/seeded-chance.js';

const soot = (code) => drawn(460, 440, (c, w, h) => {
  const chance = chanceFrom(code[0] * 3 + code[2]);
  for (let i = 0; i < 330; i++) { const t = chance.roll(), x = w / 2 + (chance.roll() - 0.5) * w * (0.35 + 0.62 * t), y = h - t * h * 0.96, r = 26 + 40 * t, g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, 'rgba(9,7,6,.5)'); g.addColorStop(1, 'rgba(14,11,10,0)'); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); }
  c.globalCompositeOperation = 'destination-in'; const fade = c.createRadialGradient(w / 2, h * 0.56, h * 0.2, w / 2, h * 0.5, h * 0.52); fade.addColorStop(0, '#000'); fade.addColorStop(0.72, 'rgba(0,0,0,.92)'); fade.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = fade; c.fillRect(0, 0, w, h); c.globalCompositeOperation = 'source-over';
  c.fillStyle = '#fff0c0'; c.font = '700 124px "Young Serif", serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
  code.forEach((n, i) => { c.save(); c.translate(82 + i * 148, 206 + (i % 2) * 20); c.rotate((i - 1) * 0.07); c.fillText(n, 0, 0); c.restore(); });
});

export function bracket(b, { layer, far, code }) {
  const brass = { metal: 0.6, rough: 0.35 }, y = 1.3;
  if (far === 'done') b.flat(1.18, 1.12, '#ffffff', 0, 2.04, 0.012, { map: soot(code), clear: 0.98, shadow: false, rough: 1 });
  if (layer < 2) {
    b.rod(0.055, 0.055, 0.03, '#b98d45', 0, y, 0.02, { ...brass, turn: [Math.PI / 2, 0, 0] }); b.pipe([[0, y, 0.03], [0, y - 0.05, 0.14], [0, y + 0.02, 0.26], [0, y + 0.1, 0.27]], 0.014, '#b98d45', brass); b.rod(0.05, 0.02, 0.04, '#b98d45', 0, y + 0.12, 0.27, brass);
    const lit = far === 'begun';
    if (lit) { b.ball(0.05, '#fff3cf', 0, y + 0.2, 0.27, { scale: [0.8, 1.3, 0.8], glow: '#ffc65c', glowing: 3, shadow: false }); b.group.userData.flame = [0, y + 0.2, 0.4]; }
    b.turned([[0.05, 0], [0.12, 0.05], [0.13, 0.13], [0.08, 0.22]], '#f3ead6', 0, y + 0.12, 0.27, { clear: lit ? 0.5 : 0.36, both: true, rough: 0.1, shadow: false });
  } else { b.box(0.16, 0.1, 0.04, layer === 2 ? '#e8e0cd' : '#b5b1a8', 0, y, 0.02); b.turned([[0.13, 0], [0.08, 0.17]], layer === 2 ? '#e58a3c' : '#a9a69f', 0, y + 0.06, 0.16, { both: true, glow: layer === 2 ? '#ff9c3a' : null, glowing: 0.95, shadow: false }); if (layer === 2) b.group.userData.flame = [0, y - 0.12, 0.3, '#ff9a3c', 1.3]; b.pipe([[0, y, 0.03], [0, y, 0.16], [0, y + 0.08, 0.16]], 0.01, '#c9c6ba', brass); }
  const k = CLOTH[layer], w = WOOD[layer]; b.box(0.76, 0.16, 0.6, k, 0, 0.36, 0.46, { soft: 0.05, rough: 1 }); b.box(0.76, 0.62, 0.15, k, 0, 0.68, 0.2, { soft: 0.06, rough: 1, turn: [-0.12, 0, 0] }); for (const s of [-1, 1]) { b.box(0.13, 0.34, 0.58, k, s * 0.4, 0.45, 0.46, { soft: 0.05, rough: 1 }); for (const z of [0.24, 0.7]) b.rod(0.025, 0.018, 0.28, w, s * 0.36, 0.14, z); }
}
