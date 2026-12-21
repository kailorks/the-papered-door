// Small canvases turned into textures: numbers, labels, floors and wallpaper are all drawn here in the browser.
import * as THREE from '../../vendor/three.module.min.js';

export function drawn(w, h, draw, { smooth = 8 } = {}) {
  const canvas = document.createElement('canvas');
  canvas.width = w; canvas.height = h;
  draw(canvas.getContext('2d'), w, h);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = smooth;
  return texture;
}

/** Speckle a canvas so nothing in the house is a flat colour. */
export function grain(c, w, h, chance, count, colours, size = [1, 2.4], alpha = 0.18) {
  c.save();
  for (let i = 0; i < count; i++) {
    c.globalAlpha = alpha * chance.roll();
    c.fillStyle = colours[i % colours.length];
    const s = chance.between(...size);
    c.fillRect(chance.roll() * w, chance.roll() * h, s, s * chance.between(0.6, 1.8));
  }
  c.restore();
}

/** A damp stain: an uneven bloom with a darker tide mark at its edge. */
export function stain(c, x, y, r, colour, alpha) {
  const edge = (k) => { c.beginPath(); for (let i = 0; i <= 48; i++) { const t = (i / 48) * Math.PI * 2, R = r * k * (1 + 0.16 * Math.sin(t * 2 + x) + 0.1 * Math.sin(t * 5 + y) + 0.05 * Math.sin(t * 11 + r)); c.lineTo(x + Math.cos(t) * R, y + Math.sin(t) * R * 1.35); } c.closePath(); };
  c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = c.strokeStyle = colour;
  for (const k of [1, 0.93, 0.84, 0.7, 0.5]) { c.globalAlpha = alpha * 0.32; edge(k); c.fill(); }
  c.globalAlpha = alpha * 0.55; c.lineWidth = 2.5; edge(1); c.stroke(); c.restore();
}
