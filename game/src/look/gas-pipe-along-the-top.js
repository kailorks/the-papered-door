// The gas pipe under the cornice. It lights up as far as the gas has got, so you can see where the years stop matching.
import { DROP_WIDE, PIPE_HIGH, leftOf, middleOf, faceOfWall } from './where-things-are.js';

export function gasPipe(b, room, drop, layer, lit) {
  const x = middleOf(drop), z = faceOfWall(layer) + 0.085, brass = lit ? '#ffd27a' : '#6d5a38';
  const how = lit ? { glow: '#ff9a2e', glowing: 1.5, rough: 0.4 } : { metal: 0.6, rough: 0.45 };
  b.rod(0.021, 0.021, DROP_WIDE, brass, x, PIPE_HIGH, z, { ...how, turn: [0, 0, Math.PI / 2] });
  for (const dx of [-0.55, 0.55]) b.box(0.05, 0.075, 0.09, '#59472b', x + dx, PIPE_HIGH, z - 0.03, { metal: 0.5 });
  if (drop !== room.meter) return;
  const s = drop === 0 ? -1 : 1, mx = x + s * 0.64;
  b.rod(0.018, 0.018, PIPE_HIGH - 0.4, brass, mx, PIPE_HIGH / 2 + 0.2, z, how);
  b.box(0.17, 0.26, 0.15, '#7b2f22', mx, 0.38, z + 0.05, { soft: 0.02, rough: 0.5 });
  b.rod(0.058, 0.058, 0.02, '#efe6cc', mx, 0.42, z + 0.13, { turn: [Math.PI / 2, 0, 0], glow: lit ? '#ffb347' : '#000000', glowing: lit ? 0.5 : 0 });
}
