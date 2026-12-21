// A small model of everything you can carry, about a hand across. The same model lies in the room and sits in your tray.
export const TOOLS = {
  scraper(b) { b.cutout([[-0.09, 0], [0.09, 0], [0.045, 0.12], [-0.045, 0.12]], 0.008, '#cdd3d4', 0, 0, 0, { metal: 0.7, rough: 0.3 }); b.rod(0.022, 0.028, 0.15, '#a4452c', 0, 0.2, 0.004); b.rod(0.024, 0.024, 0.02, '#c79a45', 0, 0.125, 0.004, { metal: 0.6 }); },
  brush(b) { b.box(0.21, 0.09, 0.04, '#e8dcbd', 0, 0.045, 0, { rough: 1 }); b.box(0.22, 0.04, 0.05, '#c79a45', 0, 0.105, 0, { metal: 0.5 }); b.cutout([[-0.1, 0], [0.1, 0], [0.025, 0.06], [0.022, 0.15], [-0.022, 0.15], [-0.025, 0.06]], 0.03, '#7b4a2a', 0, 0.12, -0.015); },
};
export const HOLDABLE = {
  moths(b) {
    b.box(0.2, 0.055, 0.13, '#c7452e', 0, 0.03, 0, { soft: 0.006 }); b.box(0.17, 0.035, 0.11, '#e6d5ab', 0.06, 0.035, 0, { soft: 0.004 }); b.box(0.12, 0.004, 0.08, '#f1e4c2', -0.02, 0.06, 0);
    for (const [x, y, z, r] of [[0.02, 0.14, 0.02, 0.5], [0.12, 0.19, -0.03, -0.4], [-0.08, 0.2, 0, 0.2]]) { const m = b.inside(x, y, z); m.group.rotation.set(0.5, r, r); for (const s of [-1, 1]) m.cutout([[0, 0], [s * 0.055, 0.03], [s * 0.045, -0.025]], 0.002, '#e8d9b0', 0, 0, 0, { both: true }); m.ball(0.009, '#7c6748'); }
  },
  acorn(b) { b.ball(0.075, '#7ea43c', 0, 0.085, 0, { scale: [0.85, 1.15, 0.85], rough: 0.35 }); b.ball(0.075, '#6a4726', 0, 0.128, 0, { scale: [1, 0.62, 1] }); b.rod(0.008, 0.011, 0.05, '#6a4726', 0, 0.19, 0, { turn: [0, 0, 0.3] }); },
  biscuit(b) { b.rod(0.1, 0.1, 0.035, '#d9ab63', 0, 0.075, 0, { turn: [1.2, 0, 0.2], sides: 12 }); for (const [x, y] of [[0, 0], [0.04, 0.03], [-0.04, 0.03], [0.04, -0.03], [-0.04, -0.03]]) b.ball(0.009, '#7f5526', x, 0.08 + y, 0.03 - y * 0.4); },
  tap(b) { b.rod(0.024, 0.03, 0.07, '#cf9f45', 0, 0.05, 0, { metal: 0.7, rough: 0.3 }); for (const r of [0, Math.PI / 2]) b.rod(0.015, 0.015, 0.2, '#e0b356', 0, 0.1, 0, { turn: [0, r, Math.PI / 2], metal: 0.7, rough: 0.3 }); for (const [x, z] of [[0.1, 0], [-0.1, 0], [0, 0.1], [0, -0.1]]) b.ball(0.025, '#e0b356', x, 0.1, z, { metal: 0.7, rough: 0.3 }); b.ball(0.028, '#f1ead6', 0, 0.12, 0); },
  vinegar(b) { b.rod(0.065, 0.07, 0.15, '#a8b06a', 0, 0.08, 0, { clear: 0.72, rough: 0.1 }); b.rod(0.055, 0.06, 0.1, '#b5702a', 0, 0.06, 0, { rough: 0.3 }); b.rod(0.03, 0.045, 0.045, '#a8b06a', 0, 0.175, 0, { clear: 0.72, rough: 0.1 }); b.rod(0.03, 0.026, 0.05, '#a27a4b', 0, 0.21, 0); b.box(0.085, 0.06, 0.01, '#efe3c0', 0, 0.09, 0.064); },
  winder(b) { b.rod(0.014, 0.014, 0.13, '#c79a45', 0, 0.09, 0, { metal: 0.7, rough: 0.3 }); for (const s of [-1, 1]) b.ring(0.042, 0.013, '#e0b356', s * 0.046, 0.18, 0, { metal: 0.7, rough: 0.3 }); b.box(0.034, 0.034, 0.034, '#c79a45', 0, 0.03, 0, { metal: 0.7 }); },
  bill(b) { b.box(0.17, 0.23, 0.008, '#eadcb0', 0, 0.12, 0, { turn: [-0.25, 0.1, 0.05], soft: 0.002 }); b.box(0.13, 0.03, 0.01, '#c23a26', 0, 0.2, -0.018, { turn: [-0.25, 0.1, 0.05], soft: 0.002 }); for (let i = 0; i < 4; i++) b.box(0.12, 0.012, 0.01, '#4a4335', 0, 0.16 - i * 0.032, -0.006 + i * 0.008, { turn: [-0.25, 0.1, 0.05], soft: 0.002 }); },
  mantle(b) { b.turned([[0.03, 0], [0.055, 0.03], [0.06, 0.09], [0.04, 0.15], [0.012, 0.18]], '#fbf4de', 0, 0.03, 0, { glow: '#ffdf9a', glowing: 0.5, both: true }); b.ring(0.034, 0.008, '#c79a45', 0, 0.03, 0, { turn: [Math.PI / 2, 0, 0], metal: 0.6 }); b.rod(0.004, 0.004, 0.06, '#c79a45', 0, 0.23, 0); },
  key(b) { b.ring(0.05, 0.014, '#d8d4c6', 0, 0.19, 0, { metal: 0.7, rough: 0.28 }); b.rod(0.013, 0.013, 0.14, '#d8d4c6', 0, 0.08, 0, { metal: 0.7, rough: 0.28 }); b.box(0.06, 0.022, 0.014, '#d8d4c6', 0.035, 0.03, 0, { metal: 0.7, soft: 0.003 }); b.box(0.045, 0.022, 0.014, '#d8d4c6', 0.028, 0.065, 0, { metal: 0.7, soft: 0.003 }); },
  knob(b) { b.ball(0.088, '#f7f3e8', 0, 0.13, 0, { rough: 0.15 }); b.rod(0.034, 0.045, 0.05, '#c79a45', 0, 0.035, 0, { metal: 0.7, rough: 0.3 }); b.rod(0.062, 0.062, 0.014, '#c79a45', 0, 0.01, 0, { metal: 0.7, rough: 0.3 }); b.ring(0.05, 0.006, '#3b6fa0', 0, 0.15, 0.045, { turn: [-0.3, 0, 0] }); },
  spindle(b) { b.box(0.03, 0.24, 0.03, '#9aa0a3', 0, 0.12, 0, { turn: [0, 0.5, 0.5], metal: 0.8, rough: 0.35, soft: 0.003 }); for (const s of [-1, 1]) b.box(0.034, 0.012, 0.034, '#55595c', -s * 0.045, 0.12 + s * 0.08, 0, { turn: [0, 0.5, 0.5], metal: 0.8, soft: 0.002 }); },
};
export function hold(b, thing, x, y, z, big = 1, turn = 0) {
  const at = b.inside(x, y, z);
  at.group.scale.setScalar(big); at.group.rotation.y = turn;
  HOLDABLE[thing](at);
  at.group.userData.thing = thing;
  return at.group;
}
