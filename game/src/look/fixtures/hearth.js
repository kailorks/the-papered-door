// A fireplace with a crack beside the grate, and something shining at the back of the crack, further in than a finger.
import { hold } from '../things-you-hold.js';

function mouse(b, x, z, turn) {
  const m = b.inside(x, 0.045, z); m.group.rotation.y = turn;
  m.ball(0.05, '#8d8378', 0, 0, 0, { scale: [1.5, 0.95, 0.9] }); m.ball(0.032, '#8d8378', 0.075, 0.012, 0, { scale: [1.3, 1, 1] }); for (const s of [-1, 1]) m.ball(0.017, '#d9a59b', 0.066, 0.043, s * 0.02, { scale: [0.4, 1, 1] }); m.ball(0.007, '#100c0a', 0.105, 0.02, 0.02); m.pipe([[-0.07, 0, 0], [-0.13, -0.02, 0.03], [-0.2, -0.03, -0.02]], 0.006, '#c89a8d');
}

export function hearth(b, { layer, far, gives }) {
  const stone = ['#2c2a2a', '#b98f72', '#d8cfb9', '#a8a69f'][layer];
  for (const s of [-1, 1]) b.box(0.17, 0.98, 0.2, stone, s * 0.44 - 0.1, 0.49, 0.1); b.box(0.71, 0.24, 0.2, stone, -0.1, 0.87, 0.1); b.box(1.2, 0.06, 0.32, stone, -0.1, 1.02, 0.14, { soft: 0.018 }); b.box(1.15, 0.035, 0.6, ['#50443c', '#7d5a48', '#8f8776', '#77736b'][layer], -0.1, 0.018, 0.4);
  b.box(0.71, 0.76, 0.02, '#0f0b0a', -0.1, 0.38, 0.02);
  if (layer === 0) { for (let i = 0; i < 6; i++) b.rod(0.011, 0.011, 0.26, '#1c1a1a', -0.33 + i * 0.092, 0.2, 0.22, { metal: 0.6 }); for (let i = 0; i < 9; i++) b.ball(0.06, i % 3 ? '#241a16' : '#ff6a1c', -0.32 + (i % 5) * 0.11, 0.17 + (i > 4 ? 0.07 : 0), 0.13, i % 3 ? {} : { glow: '#ff5a10', glowing: 2.2 }); b.box(0.6, 0.02, 0.2, '#1c1a1a', -0.1, 0.09, 0.14); }
  if (layer === 1) { b.box(0.5, 0.46, 0.16, '#6b4a3a', -0.1, 0.27, 0.16); for (let i = 0; i < 4; i++) b.box(0.08, 0.3, 0.03, '#f1d7b0', -0.265 + i * 0.11, 0.28, 0.25, { glow: '#ff8a3a', glowing: 0.7 }); }
  if (layer === 2) { b.box(0.7, 0.75, 0.03, '#c9a469', -0.1, 0.38, 0.13); b.box(0.52, 0.3, 0.14, '#b9b7ad', -0.1, 0.2, 0.26, { metal: 0.5 }); for (const y of [0.16, 0.24]) b.rod(0.014, 0.014, 0.44, '#ff7a30', -0.1, y, 0.34, { turn: [0, 0, Math.PI / 2], glow: '#ff5516', glowing: 2 }); }
  if (layer === 3) { b.box(0.72, 0.76, 0.03, '#9a978e', -0.1, 0.38, 0.15); b.box(0.2, 0.1, 0.02, '#6f6d66', -0.1, 0.5, 0.17); }
  if (layer < 3) b.group.userData.flame = [-0.1, 0.3, 0.2, ['#ff6a22', '#ff8a3a', '#ff5a20'][layer], [5, 2.6, 3][layer]];
  const clockLike = [['#b98d45', 0.09], ['#7c2630', 0.07], ['#d6672b', 0.08], ['#8d9296', 0.06]][layer]; b.rod(clockLike[1] * 0.7, clockLike[1], 0.17, clockLike[0], -0.5, 1.13, 0.15); b.box(0.12, 0.16, 0.02, '#c9b27a', 0.2, 1.13, 0.12, { turn: [-0.15, 0, 0] });
  // the crack, low down on the right
  const x = 0.6, open = far === 'done' || far === 'emptied';
  if (far === 'gone') { for (let i = 0; i < 6; i++) b.box(0.13, 0.062, 0.03, i % 2 ? '#a4563f' : '#91472f', x - 0.07 + (i % 2) * 0.14, 0.05 + Math.floor(i / 2) * 0.072, 0.035); return; }
  b.cutout(open ? [[-0.13, 0], [0.13, 0], [0.12, 0.16], [0.03, 0.25], [-0.06, 0.2], [-0.13, 0.12]] : [[-0.035, 0], [0.05, 0], [0.025, 0.15], [0.035, 0.27], [-0.01, 0.16]], 0.005, '#070504', x, 0.02, 0.045, { shadow: false, rough: 1 });
  if (!open) b.ball(0.012, '#ffe9a8', x + 0.005, 0.07, 0.055, { glow: '#ffe08a', glowing: 1.2, shadow: false });
  if (far === 'begun') { b.box(0.09, 0.02, 0.07, '#d9ab63', x, 0.03, 0.14, { turn: [0, 0.4, 0] }); mouse(b, x + 0.02, 0.36, 2.2); }
  if (open) { for (let i = 0; i < 9; i++) b.ball(0.012, '#c99a58', x - 0.2 + ((i * 37) % 40) / 100, 0.012, 0.18 + ((i * 53) % 40) / 100); mouse(b, x - 0.24, 0.62, 0.6); mouse(b, x + 0.06, 0.17, 2.8); }
  if (far === 'done') hold(b, gives, x - 0.12, 0.02, 0.86, 1.7, 0.2);
}
