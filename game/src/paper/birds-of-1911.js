// The oldest paper: arsenic green, brambles, and birds that all face the window. All but one in each drop.
const SPECIES = {
  wren: { body: [30, 20], tail: [[-24, -4], [-40, -34], [-28, -36], [-14, -12]], wing: 1, head: 12, legs: true },
  swallow: { body: [30, 13], tail: [[-24, -2], [-58, -16], [-40, 0], [-58, 14], [-24, 6]], wing: 1.7, head: 11, legs: false },
  heron: { body: [30, 14], tail: [[-22, -4], [-46, 2], [-44, 10], [-20, 10]], wing: 1.15, head: 9, legs: true, neck: 20 },
  magpie: { body: [28, 16], tail: [[-20, -5], [-62, 14], [-60, 24], [-16, 9]], wing: 1.1, head: 12, legs: true, pied: true },
};

export const GROUNDS = {
  wren: { ground: '#2f6148', leaf: '#4c8a5c', dark: '#173b2c', bird: '#f0e2b4', wing: '#c9a25a', beak: '#d8482f' },
  swallow: { ground: '#24584f', leaf: '#3f8271', dark: '#113832', bird: '#f2e6c4', wing: '#7fa7a0', beak: '#dd5230' },
  heron: { ground: '#3a5f3a', leaf: '#62904f', dark: '#1d3a20', bird: '#efe3bd', wing: '#a9b48a', beak: '#dc7a2b' },
  magpie: { ground: '#2b5a55', leaf: '#4e867a', dark: '#14322f', bird: '#f4ead0', wing: '#16302e', beak: '#d8482f' },
};

export function bird(c, kind, ink, x, y, size, facing, watching = false) {
  const s = SPECIES[kind];
  c.save();
  c.translate(x, y);
  c.scale((size / 100) * facing, size / 100);
  c.lineJoin = 'round';
  c.strokeStyle = ink.dark; c.lineWidth = 5;
  if (s.legs) { c.beginPath(); c.moveTo(-2, 14); c.lineTo(-4, 32); c.moveTo(8, 14); c.lineTo(8, 32); c.stroke(); }
  c.fillStyle = s.pied ? ink.wing : ink.bird;
  c.beginPath(); s.tail.forEach((p, i) => (i ? c.lineTo(...p) : c.moveTo(...p))); c.closePath(); c.stroke(); c.fill();
  const hx = s.neck ? 34 : 24, hy = s.neck ? -24 : -15;
  if (s.neck) { c.strokeStyle = ink.dark; c.lineWidth = 15; c.beginPath(); c.moveTo(18, -4); c.quadraticCurveTo(38, -8, hx, hy); c.stroke(); c.strokeStyle = ink.bird; c.lineWidth = 9; c.stroke(); c.strokeStyle = ink.dark; c.lineWidth = 5; }
  c.fillStyle = ink.bird;
  c.beginPath(); c.ellipse(0, 0, s.body[0], s.body[1], -0.18, 0, 7); c.stroke(); c.fill();
  c.fillStyle = ink.beak;
  c.beginPath(); c.moveTo(hx + s.head * 0.6, hy - 6); c.lineTo(hx + s.head + (s.neck ? 26 : 17), hy + 1); c.lineTo(hx + s.head * 0.6, hy + 7); c.closePath(); c.stroke(); c.fill();
  c.fillStyle = s.pied ? ink.wing : ink.bird;
  c.beginPath(); c.arc(hx, hy, s.head, 0, 7); c.stroke(); c.fill();
  if (watching) { // its head has come round, and both eyes are on you
    for (const dx of [-7, 8]) { c.fillStyle = '#fffbe6'; c.beginPath(); c.arc(hx + dx, hy - 2, 8.6, 0, 7); c.fill(); c.fillStyle = '#120a08'; c.beginPath(); c.arc(hx + dx, hy - 2, 3.9, 0, 7); c.fill(); }
  } else { c.fillStyle = s.pied ? ink.bird : ink.dark; c.beginPath(); c.arc(hx + 4, hy - 2, 3, 0, 7); c.fill(); }
  c.fillStyle = ink.wing;
  c.beginPath(); c.moveTo(10, -8); c.quadraticCurveTo(-8 * s.wing, -26 * s.wing, -30 * s.wing, -14 * s.wing); c.quadraticCurveTo(-18, 8, 6, 6); c.closePath(); c.lineWidth = 3; c.stroke(); c.fill();
  c.restore();
}

function leaf(c, x, y, long, angle, colour) {
  c.save(); c.translate(x, y); c.rotate(angle); c.fillStyle = colour;
  c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(long * 0.45, -long * 0.34, long, 0); c.quadraticCurveTo(long * 0.45, long * 0.34, 0, 0); c.fill();
  c.restore();
}

/** One row of bramble under one row of birds, continuous from drop to drop. */
export function bramble(c, ink, px, worldX, wide, y) {
  c.strokeStyle = ink.leaf; c.lineWidth = px * 0.012;
  const wave = (wx) => y + Math.sin(wx * Math.PI * 4) * px * 0.03;
  c.beginPath();
  for (let i = 0; i <= 60; i++) { const wx = worldX + (wide * i) / 60; c.lineTo((wx - worldX) * px, wave(wx)); }
  c.stroke();
  for (let k = Math.floor(worldX / 0.125) - 1; k * 0.125 < worldX + wide + 0.2; k++) {
    const wx = k * 0.125, up = k % 2 ? -1 : 1, X = (wx - worldX) * px;
    leaf(c, X, wave(wx), px * 0.095, up * 0.9, k % 3 ? ink.leaf : ink.dark);
    if (k % 4 === 0) { c.fillStyle = ink.beak; c.beginPath(); c.arc(X + px * 0.03, wave(wx) - up * px * 0.035, px * 0.013, 0, 7); c.fill(); }
  }
}
