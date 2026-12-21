// The top paper: landlord's stock, chosen by nobody. Its job is to look as if there is nothing underneath.
export const INKS = {
  woodchip: { ground: '#aeb6ba', a: '#c6ccce', b: '#8f999f' },
  pinstripe: { ground: '#a9b3bd', a: '#7f8c9b', b: '#cfd5da' },
  dapple: { ground: '#b7b3ad', a: '#a19fa3', b: '#cfcbc4' },
  grid: { ground: '#adb7b4', a: '#8d9b9a', b: '#c9d1ce' },
};
export const PLAIN = {
  woodchip(c, ink, px, w, h, chance) { for (let i = 0; i < 2600; i++) { c.save(); c.translate(chance.roll() * w, chance.roll() * h); c.rotate(chance.roll() * 3.14); c.fillStyle = i % 2 ? ink.a : ink.b; c.globalAlpha = 0.6; c.fillRect(0, 0, px * 0.02, px * 0.005); c.restore(); } },
  pinstripe(c, ink, px, w, h, chance, worldX) { for (let k = Math.floor(worldX / 0.075); k * 0.075 < worldX + w / px; k++) { const x = (k * 0.075 - worldX) * px; c.fillStyle = k % 4 ? ink.a : ink.b; c.globalAlpha = 0.8; c.fillRect(x, 0, px * (k % 4 ? 0.007 : 0.02), h); } c.globalAlpha = 1; },
  dapple(c, ink, px, w, h, chance) { for (let i = 0; i < 700; i++) { c.fillStyle = i % 2 ? ink.a : ink.b; c.globalAlpha = 0.3; c.beginPath(); c.arc(chance.roll() * w, chance.roll() * h, px * chance.between(0.01, 0.05), 0, 7); c.fill(); } c.globalAlpha = 1; },
  grid(c, ink, px, w, h, chance, worldX) { c.strokeStyle = ink.a; c.lineWidth = px * 0.006; for (let k = Math.floor(worldX / 0.1); k * 0.1 < worldX + w / px; k++) { const x = (k * 0.1 - worldX) * px; c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); } for (let y = 0; y < h; y += px * 0.1) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); } c.fillStyle = ink.b; for (let k = Math.floor(worldX / 0.1); k * 0.1 < worldX + w / px; k++) for (let j = 0; j * 0.1 * px < h; j++) if ((k + j) % 3 === 0) c.fillRect((k * 0.1 - worldX) * px + 3, j * 0.1 * px + 3, px * 0.1 - 6, px * 0.1 - 6); },
};
