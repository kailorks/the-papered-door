// A wardrobe with a dead man's coat in it. Moths get into the coat; what was sewn into the lining falls out.
import { WOOD, WOOD_DARK } from '../colours-of-each-year.js';
import { hold } from '../things-you-hold.js';

function coat(b, eaten) {
  const wool = '#38486b', edge = [[-0.05, 0], [0.05, 0], [0.2, -0.07], [0.27, -0.62], [0.2, -0.64], [0.15, -0.28], [0.17, -0.98], [-0.17, -0.98], [-0.15, -0.28], [-0.2, -0.64], [-0.27, -0.62], [-0.2, -0.07]];
  const ragged = eaten ? edge.flatMap(([x, y], i) => (i === 6 ? [[0.17, -0.7], [0.12, -0.9], [0.07, -0.66], [0.03, -0.88], [-0.03, -0.62], [-0.09, -0.86], [-0.13, -0.6]] : i === 7 ? [[-0.17, -0.74]] : [[x, y]])) : edge;
  b.cutout(ragged, 0.09, wool, 0, 1.5, 0.12, { rough: 1 });
  b.cutout([[-0.05, 0], [0, -0.26], [0.05, 0]], 0.02, '#e8dcc0', 0, 1.49, 0.22); b.cutout([[-0.1, 0.0], [-0.02, -0.3], [-0.05, 0.02]], 0.02, '#27334f', 0, 1.49, 0.235); b.cutout([[0.1, 0.0], [0.02, -0.3], [0.05, 0.02]], 0.02, '#27334f', 0, 1.49, 0.235);
  for (const y of [1.12, 0.98, 0.84]) if (!eaten || y > 1) b.ball(0.014, '#d5a848', 0.02, y, 0.235, { metal: 0.6 });
  if (eaten) for (const [x, y, r] of [[-0.1, 1.2, 0.035], [0.12, 1.08, 0.045], [-0.06, 0.96, 0.04], [0.06, 1.3, 0.025], [-0.21, 1.02, 0.026], [0.13, 1.33, 0.02]]) b.ball(r, '#120d0a', x, y, 0.215, { scale: [1, 1.2, 0.12], shadow: false });
}

export function wardrobe(b, { layer, far, gives }) {
  const w = WOOD[layer], d = WOOD_DARK[layer];
  b.box(1.02, 0.09, 0.52, d, 0, 0.05, 0.28); b.box(1.06, 0.07, 0.56, d, 0, 1.68, 0.28, { soft: 0.02 });
  b.box(0.98, 1.58, 0.03, '#1f1510', 0, 0.87, 0.05); for (const s of [-1, 1]) b.box(0.045, 1.58, 0.48, w, s * 0.47, 0.87, 0.28);
  b.rod(0.012, 0.012, 0.92, '#b08b4a', 0, 1.56, 0.26, { turn: [0, 0, Math.PI / 2], metal: 0.6 });
  for (const s of [-1, 1]) { const door = b.inside(s * 0.49, 0.87, 0.52); door.group.rotation.y = s * (s < 0 ? -1.95 : 1.75) * -1; door.box(0.46, 1.54, 0.035, w, -s * 0.23, 0, 0); door.box(0.3, 0.6, 0.02, d, -s * 0.23, 0.36, 0.02); door.box(0.3, 0.6, 0.02, d, -s * 0.23, -0.36, 0.02); }
  if (far !== 'gone' && far !== 'emptied') coat(b, far === 'done');
  else if (far === 'emptied') coat(b, true);
  if (far === 'gone') b.pipe([[-0.14, 1.36, 0.26], [0, 1.47, 0.26], [0.14, 1.36, 0.26], [-0.14, 1.36, 0.26]], 0.007, '#b9b2a0', { metal: 0.5, bend: 0.1 });
  if (far === 'begun' || far === 'working') for (const [x, y] of [[0.24, 1.3], [-0.27, 1.12], [0.1, 0.72], [0.32, 0.86]]) for (const s of [-1, 1]) b.cutout([[0, 0], [s * 0.045, 0.03], [s * 0.035, -0.02]], 0.002, '#efe0b6', x, y, 0.36, { both: true });
  if (far === 'done') hold(b, gives, 0.02, 0.1, 0.42, 1.7, 0.3);
}
