// Boards, lino, carpet, and boards again.
import { drawn, grain } from './drawn-on-a-canvas.js';
import { chanceFrom } from '../rules/seeded-chance.js';

const W = 420, H = 640;
function boards(c, chance, tones, gap) {
  for (let i = 0; i < 9; i++) {
    c.fillStyle = tones[chance.below(tones.length)]; c.fillRect((i * W) / 9, 0, W / 9, H);
    c.globalAlpha = 0.25; c.strokeStyle = gap;
    for (let k = 0; k < 5; k++) { const x = (i + chance.roll()) * (W / 9); c.beginPath(); c.moveTo(x, 0); c.bezierCurveTo(x + 6, H * 0.3, x - 6, H * 0.6, x + 3, H); c.stroke(); }
    c.globalAlpha = 1; c.fillStyle = gap; c.fillRect((i * W) / 9, 0, 2.5, H); c.fillRect((i * W) / 9, chance.roll() * H, W / 9, 2.5);
  }
}
const LAY = [
  (c, chance) => {
    boards(c, chance, ['#4a2c1b', '#56341f', '#3f2517'], '#1c0f08');
    c.fillStyle = '#6d2027'; c.fillRect(0, H * 0.36, W, H * 0.4); c.fillStyle = '#c99c4d'; for (const y of [0.385, 0.725]) c.fillRect(0, H * y, W, 7);
    for (let i = 0; i < 7; i++) { c.fillStyle = i % 2 ? '#c99c4d' : '#26423a'; c.save(); c.translate((i + 0.5) * (W / 7), H * 0.56); c.rotate(Math.PI / 4); c.fillRect(-17, -17, 34, 34); c.fillStyle = '#6d2027'; c.fillRect(-8, -8, 16, 16); c.restore(); }
  },
  (c) => { for (let i = 0; i < 6; i++) for (let j = 0; j < 10; j++) { c.fillStyle = (i + j) % 2 ? '#8d5f4a' : '#d0b894'; c.fillRect((i * W) / 6, (j * H) / 10, W / 6 + 1, H / 10 + 1); } },
  (c) => { c.fillStyle = '#7c3b1d'; c.fillRect(0, 0, W, H); for (let i = 0; i < 5; i++) for (let j = 0; j < 8; j++) for (const [r, k] of [[46, '#b8622a'], [33, '#e0a347'], [19, '#5c2a18']]) { c.fillStyle = k; c.beginPath(); c.arc((i + (j % 2) / 2) * (W / 4.5), j * (H / 7.5), r, 0, 7); c.fill(); } },
  (c, chance) => boards(c, chance, ['#7c7468', '#87806f', '#6f685e'], '#35302a'),
];

export function layTheFloor(drop, layer) {
  const chance = chanceFrom(drop * 31 + layer * 7 + 9);
  return drawn(W, H, (c) => { LAY[layer](c, chance); grain(c, W, H, chance, 1500, ['#000', '#fff'], [1, 3], 0.12); });
}
