// A figure in the wallpaper, no more than a trick of the print at first. It is you, and it gets clearer.
import { drawn } from './drawn-on-a-canvas.js';
import { middleOf, faceOfWall } from './where-things-are.js';

let printed = null;
function figure() {
  return (printed ??= drawn(360, 900, (c) => {
    c.save();
    c.beginPath();
    c.ellipse(180, 98, 46, 58, 0, 0, 7); // head
    c.moveTo(152, 150); c.lineTo(208, 150); c.quadraticCurveTo(282, 176, 288, 260); c.lineTo(302, 470); c.lineTo(272, 474); c.lineTo(252, 300); c.lineTo(250, 520); c.lineTo(262, 880); c.lineTo(196, 880); c.lineTo(181, 560); c.lineTo(166, 880); c.lineTo(98, 880); c.lineTo(110, 520); c.lineTo(108, 300); c.lineTo(88, 474); c.lineTo(58, 470); c.lineTo(72, 260); c.quadraticCurveTo(78, 176, 152, 150);
    c.clip();
    c.fillStyle = 'rgba(7,5,9,.74)'; c.fillRect(0, 0, 360, 900);
    c.fillStyle = 'rgba(0,0,0,.8)';
    for (let y = 0; y < 900; y += 15) for (let x = (y / 15) % 2 ? 0 : 7; x < 360; x += 14) { c.beginPath(); c.ellipse(x, y, 4.6, 6.2, 0.5, 0, 7); c.fill(); }
    c.fillStyle = '#fff3cf'; c.beginPath(); c.ellipse(162, 94, 8, 11, 0, 0, 7); c.fill(); c.beginPath(); c.ellipse(198, 94, 8, 11, 0, 0, 7); c.fill();
    c.restore();
  }));
}
/** The drop you are turning up in: wherever the trunk stands, since nothing tall is in front of it. */
export const whereYouAreTurningUp = (room) => room.bays.indexOf('trunk');

export function youInThePattern(b, room, drop, layer, howMuch) {
  if (drop !== whereYouAreTurningUp(room) || howMuch <= 0.02) return;
  b.flat(0.72, 1.8, '#ffffff', middleOf(drop) + 0.32, 1.42, faceOfWall(layer) + 0.012, { map: figure(), clear: Math.min(0.96, howMuch * 1.15), shadow: false, rough: 1, glow: '#ffffff', glowing: 0.12 });
}
