// The wall safe, put in by the bookmaker of 1938. Before it there was a painting; by 1987 it is a lump of rust.
import { drawn, grain } from '../drawn-on-a-canvas.js';
import { WOOD } from '../colours-of-each-year.js';
import { DIAL_MARKS } from '../../house/three-numbers-for-the-safe.js';
import { chanceFrom } from '../../rules/seeded-chance.js';

let dialCard = null, horse = null;
const dialFace = () => (dialCard ??= drawn(768, 768, (c) => {
  c.fillStyle = '#060607'; c.beginPath(); c.arc(384, 384, 384, 0, 7); c.fill(); c.fillStyle = '#f2ecda'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = '700 64px "Archivo Narrow", sans-serif';
  for (let i = 0; i < DIAL_MARKS; i++) { const a = (-i / DIAL_MARKS) * Math.PI * 2; c.save(); c.translate(384, 384); c.rotate(a); c.fillRect(i % 5 ? -3 : -5, -376, i % 5 ? 6 : 10, i % 5 ? 30 : 50); if (i % 5 === 0) c.fillText(i, 0, -286); c.restore(); }
}));
const painting = () => (horse ??= drawn(420, 330, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#8d8a62'); g.addColorStop(0.55, '#c2a463'); g.addColorStop(0.56, '#4a4a2a'); g.addColorStop(1, '#2d2c1a'); c.fillStyle = g; c.fillRect(0, 0, w, h);
  c.fillStyle = '#2a1a12'; c.beginPath(); c.ellipse(210, 180, 82, 38, 0, 0, 7); c.fill(); for (const x of [146, 168, 250, 272]) c.fillRect(x, 196, 13, 82); c.beginPath(); c.moveTo(262, 170); c.lineTo(304, 96); c.lineTo(350, 122); c.lineTo(340, 140); c.lineTo(312, 134); c.lineTo(288, 196); c.fill(); c.beginPath(); c.moveTo(130, 166); c.quadraticCurveTo(96, 190, 104, 250); c.lineTo(118, 246); c.quadraticCurveTo(116, 200, 142, 188); c.fill();
  grain(c, w, h, chanceFrom(4), 900, ['#000', '#fff'], [1, 3], 0.2);
}));

const BIG = 1.24;
/** Where the middle of the dial is, from the foot of the wall. */
export const DIAL_AT = { x: -0.05 * BIG, y: 1.43 + 0.02 * BIG };

export function safe(room, { layer, state }) {
  let b = room; const opened = state.opened.safe !== undefined && layer >= state.opened.safe;
  b.box(0.78, 0.05, 0.36, WOOD[layer], 0, 0.62, 0.24); for (const s of [-1, 1]) b.box(0.05, 0.6, 0.3, WOOD[layer], s * 0.33, 0.3, 0.22);
  [() => { b.turned([[0, 0], [0.07, 0], [0.1, 0.09], [0.04, 0.2], [0.055, 0.24]], '#5f7f8f', -0.22, 0.645, 0.24, { rough: 0.2, both: true }); b.box(0.2, 0.05, 0.15, '#7c2630', 0.15, 0.67, 0.24); },
    () => { b.box(0.36, 0.25, 0.17, '#6b3f26', -0.1, 0.77, 0.22, { soft: 0.05 }); b.rod(0.07, 0.07, 0.01, '#e0c48c', -0.17, 0.78, 0.31, { turn: [Math.PI / 2, 0, 0], glow: '#ffb45c', glowing: 0.6 }); b.rod(0.05, 0.06, 0.1, '#ded3b8', 0.24, 0.69, 0.26); },
    () => { b.box(0.44, 0.31, 0.26, '#d8d2c1', -0.06, 0.8, 0.22, { soft: 0.04 }); b.box(0.29, 0.22, 0.02, '#7fa0a0', -0.1, 0.8, 0.355, { soft: 0.008, glow: '#9ec8c8', glowing: 0.5 }); for (const k of [0.84, 0.76]) b.rod(0.018, 0.018, 0.02, '#c25a24', 0.115, k, 0.355, { turn: [Math.PI / 2, 0, 0] }); },
    () => { b.box(0.26, 0.3, 0.24, '#a58b63', 0.1, 0.79, 0.24); b.box(0.12, 0.02, 0.25, '#cbbd97', 0.1, 0.945, 0.24); }][layer]();
  const y = 0; b = room.inside(0, 1.43, 0); b.group.scale.set(BIG, BIG, 1.1);
  if (layer === 0) { b.box(0.86, 0.7, 0.05, '#b08a3f', 0, y + 0.02, 0.03, { metal: 0.4, soft: 0.022 }); b.flat(0.72, 0.56, '#ffffff', 0, y + 0.02, 0.062, { map: painting(), shadow: false }); return; }
  const steel = ['', '#57636a', '#59706d', '#7d4a2c'][layer], how = { metal: layer === 3 ? 0.1 : 0.45, rough: layer === 3 ? 1 : 0.42 };
  b.box(0.88, 0.82, 0.07, layer === 3 ? '#5f3a24' : '#2f373b', 0, y, 0.035, { ...how, soft: 0.02 });
  if (opened) {
    b.box(0.68, 0.62, 0.02, '#0b0b0c', 0, y, 0.066, { rough: 1 }); b.box(0.68, 0.02, 0.05, '#3c464b', 0, y - 0.05, 0.08, how);
    const leaf = b.inside(-0.36, y, 0.08); leaf.group.rotation.y = -1.9; leaf.box(0.72, 0.66, 0.08, steel, 0.36, 0, 0, how); leaf.rod(0.17, 0.17, 0.05, '#17181a', 0.36, 0.05, 0.06, { turn: [Math.PI / 2, 0, 0] }); return;
  }
  b.box(0.72, 0.66, 0.06, steel, 0, y, 0.085, { ...how, soft: 0.016 }); for (const [dx, dy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) b.ball(0.017, '#1f2528', dx * 0.31, y + dy * 0.28, 0.117, { metal: 0.6 }); for (const s of [-1, 1]) b.rod(0.022, 0.022, 0.14, '#2f373b', -0.38, y + s * 0.2, 0.1, how);
  if (layer === 3) { b.rod(0.05, 0.05, 0.04, '#4a2817', -0.03, y + 0.03, 0.12, { turn: [Math.PI / 2, 0, 0], rough: 1 }); return; }
  b.rod(0.232, 0.24, 0.02, '#c79a45', -0.05, y + 0.02, 0.122, { turn: [Math.PI / 2, 0, 0], metal: 0.6, rough: 0.35, sides: 80 });
  const dial = b.inside(-0.05, y + 0.02, 0.14); dial.rod(0.212, 0.218, 0.026, '#17181a', 0, 0, 0, { turn: [Math.PI / 2, 0, 0], rough: 0.4, sides: 80 }); dial.flat(0.415, 0.415, '#ffffff', 0, 0, 0.0145, { map: dialFace(), clear: 0.999, shadow: false, rough: 0.95 }); dial.rod(0.075, 0.088, 0.05, '#c9ced0', 0, 0, 0.036, { turn: [Math.PI / 2, 0, 0], metal: 0.75, rough: 0.28, sides: 40 }); dial.box(0.02, 0.1, 0.02, '#17181a', 0, 0.02, 0.062);
  b.cutout([[-0.022, 0.05], [0.022, 0.05], [0, 0]], 0.012, '#ff4b2b', -0.05, y + 0.228, 0.14, { glow: '#ff3b1b', glowing: 0.8 });
  const lever = b.inside(0.26, y + 0.02, 0.14); lever.rod(0.035, 0.035, 0.04, '#c9ced0', 0, 0, 0, { turn: [Math.PI / 2, 0, 0], metal: 0.7, rough: 0.3 }); lever.box(0.03, 0.2, 0.025, '#c9ced0', 0, -0.07, 0.025, { metal: 0.7, rough: 0.3 });
  Object.assign(room.group.userData, { dial: dial.group, lever: lever.group });
}
