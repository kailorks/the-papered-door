// The second paper: blowsy flowers on a tired pink, chosen to make a cold room look warm.
export const INKS = {
  'cabbage-rose': { ground: '#c79a86', a: '#a04e4e', b: '#d9a08c', c: '#6f7a4e', d: '#7d3239' },
  trellis: { ground: '#c8a78c', a: '#8d5a3e', b: '#b5564f', c: '#76804f', d: '#6b3f2c' },
  fern: { ground: '#bf9187', a: '#7b5c55', b: '#e3bfa4', c: '#8b6f4a', d: '#5d3b3a' },
  ribbon: { ground: '#cda39c', a: '#8a4a61', b: '#e8c7b5', c: '#75784f', d: '#65314a' },
};

function rose(c, x, y, r, ink) {
  for (const [k, colour] of [[1, ink.d], [0.86, ink.a], [0.62, ink.b], [0.42, ink.a], [0.22, ink.d]]) {
    c.fillStyle = colour;
    c.beginPath();
    for (let i = 0; i <= 40; i++) { const t = (i / 40) * Math.PI * 2, R = r * k * (1 + 0.12 * Math.sin(t * 5 + k * 6)); c.lineTo(x + Math.cos(t) * R, y + Math.sin(t) * R * 0.94); }
    c.fill();
  }
}
function leafPair(c, x, y, r, ink) {
  c.fillStyle = ink.c;
  for (const s of [-1, 1]) { c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + s * r * 1.1, y - r * 0.9, x + s * r * 1.9, y + r * 0.2); c.quadraticCurveTo(x + s * r, y + r * 0.7, x, y); c.fill(); }
}

export const FLOWERS = {
  'cabbage-rose'(c, ink, px, X, Y, k, row) { const x = X + (row % 2 ? px * 0.25 : 0); leafPair(c, x, Y, px * 0.085, ink); rose(c, x, Y, px * 0.1, ink); c.fillStyle = ink.b; c.beginPath(); c.arc(x + px * 0.25, Y, px * 0.02, 0, 7); c.fill(); },
  trellis(c, ink, px, X, Y) {
    c.strokeStyle = ink.a; c.lineWidth = px * 0.014;
    c.beginPath(); c.moveTo(X - px * 0.25, Y - px * 0.2); c.lineTo(X + px * 0.25, Y + px * 0.2); c.moveTo(X + px * 0.25, Y - px * 0.2); c.lineTo(X - px * 0.25, Y + px * 0.2); c.stroke();
    leafPair(c, X, Y, px * 0.05, ink); rose(c, X, Y, px * 0.055, { ...ink, a: ink.b, b: '#e9c3ab' });
  },
  fern(c, ink, px, X, Y, k, row) {
    const x = X + (row % 2 ? px * 0.25 : 0);
    c.strokeStyle = ink.d; c.lineWidth = px * 0.008; c.fillStyle = ink.a;
    c.beginPath(); c.moveTo(x, Y + px * 0.16); c.quadraticCurveTo(x + px * 0.05, Y, x, Y - px * 0.16); c.stroke();
    for (let i = 0; i < 9; i++) for (const s of [-1, 1]) { const t = i / 9, y = Y + px * (0.14 - t * 0.28), l = px * 0.1 * Math.sin(0.35 + t * 2.6); c.beginPath(); c.ellipse(x + s * l * 0.55, y - l * 0.25, l * 0.55, px * 0.011, -s * 0.5, 0, 7); c.fill(); }
  },
  ribbon(c, ink, px, X, Y, k, row) {
    c.fillStyle = ink.b; c.fillRect(X - px * 0.25, Y - px * 0.21, px * 0.05, px * 0.44); c.fillStyle = ink.a; c.fillRect(X - px * 0.235, Y - px * 0.21, px * 0.012, px * 0.44);
    if (row % 2) { leafPair(c, X + px * 0.02, Y, px * 0.05, ink); for (const [dx, dy] of [[0, -0.04], [-0.04, 0.02], [0.05, 0.02]]) rose(c, X + px * (0.02 + dx), Y + px * dy, px * 0.045, ink); }
  },
};
