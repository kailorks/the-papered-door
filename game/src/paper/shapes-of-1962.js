// The third paper: loud, cheerful and slightly too close.
export const INKS = {
  sputnik: { ground: '#d8942a', a: '#8b3a1c', b: '#f3dc9f', c: '#2f5f5c', d: '#c25a1f' },
  'half-moon': { ground: '#cf7a2a', a: '#7a2f1b', b: '#f0c667', c: '#e9a13c', d: '#5a2b20' },
  kite: { ground: '#d3a137', a: '#9c4a22', b: '#f1e0a8', c: '#3f6b5c', d: '#b86a1f' },
  bubble: { ground: '#c98a35', a: '#93431f', b: '#efd08a', c: '#e07a2a', d: '#5f3a1d' },
};
export const SHAPES = {
  sputnik(c, ink, px, X, Y, k, row) {
    const big = (k + row) % 2, r = px * (big ? 0.17 : 0.1);
    c.strokeStyle = big ? ink.a : ink.c; c.lineWidth = px * 0.011;
    for (let i = 0; i < 8; i++) { const t = (i / 8) * Math.PI + (big ? 0.2 : 0); c.beginPath(); c.moveTo(X - Math.cos(t) * r, Y - Math.sin(t) * r); c.lineTo(X + Math.cos(t) * r, Y + Math.sin(t) * r); c.stroke(); c.fillStyle = i % 2 ? ink.b : ink.a; for (const s of [-1, 1]) { c.beginPath(); c.arc(X + s * Math.cos(t) * r, Y + s * Math.sin(t) * r, px * 0.016, 0, 7); c.fill(); } }
    c.fillStyle = ink.b; c.beginPath(); c.arc(X, Y, r * 0.26, 0, 7); c.fill();
  },
  'half-moon'(c, ink, px, X, Y, k, row) {
    for (const [r, colour] of [[0.24, ink.a], [0.185, ink.b], [0.13, ink.c], [0.07, ink.d]]) { c.fillStyle = colour; c.beginPath(); c.arc(X, Y + px * 0.16, px * r, Math.PI, 0); c.fill(); }
  },
  kite(c, ink, px, X, Y, k, row) {
    const x = X + (row % 2 ? px * 0.25 : 0), one = (w, h, colour) => { c.fillStyle = colour; c.beginPath(); c.moveTo(x, Y - h); c.lineTo(x + w, Y); c.lineTo(x, Y + h); c.lineTo(x - w, Y); c.fill(); };
    one(px * 0.2, px * 0.3, (k + row) % 2 ? ink.a : ink.c); one(px * 0.13, px * 0.2, ink.b); one(px * 0.07, px * 0.11, ink.d);
  },
  bubble(c, ink, px, X, Y, k, row) {
    const x = X + (row % 2 ? px * 0.25 : 0);
    for (const [r, colour] of [[0.21, ink.a], [0.165, ink.c], [0.115, ink.b], [0.055, ink.d]]) { c.fillStyle = colour; c.beginPath(); c.ellipse(x, Y, px * r, px * r * 0.84, 0, 0, 7); c.fill(); }
  },
};
