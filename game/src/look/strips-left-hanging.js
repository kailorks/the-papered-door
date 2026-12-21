// What is left of the papers you tore: tongues still stuck under the cornice, and curls lying on the floor.
import * as THREE from '../../vendor/three.module.min.js';
import { chanceFrom } from '../rules/seeded-chance.js';
import { WALL_HIGH, DROP_WIDE, leftOf, faceOfWall } from './where-things-are.js';

/** A strip that hangs straight for a while and then rolls up on itself. */
export function curl(wide, straight, radius, turns, ragged, chance) {
  const across = 8, along = 34, at = [], uv = [], faces = [];
  const long = straight + radius * turns * Math.PI * 2, teeth = Array.from({ length: across + 1 }, () => chance.between(1 - ragged, 1));
  for (let j = 0; j <= along; j++) for (let i = 0; i <= across; i++) {
    const s = (j / along) * long * teeth[i], x = (i / across - 0.5) * wide;
    let y = -Math.min(s, straight), z = 0.004;
    if (s > straight) { const t = (s - straight) / radius, r = radius * (1 - 0.055 * t); y = -straight - Math.sin(t) * r; z = radius - Math.cos(t) * r; }
    at.push(x, y, z); uv.push(i / across, 1 - (s / WALL_HIGH));
  }
  for (let j = 0; j < along; j++) for (let i = 0; i < across; i++) { const a = j * (across + 1) + i, b = a + across + 1; faces.push(a, b, a + 1, b, b + 1, a + 1); }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(at, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(faces); g.computeVertexNormals();
  return g;
}

export function sheetOfPaper(geometry, texture) {
  const g = new THREE.Group();
  for (const [side, map, colour] of [[THREE.FrontSide, texture, '#ffffff'], [THREE.BackSide, null, '#d9cba9']]) {
    const m = new THREE.Mesh(geometry, new THREE.MeshStandardMaterial({ map, color: colour, side, roughness: 0.95 }));
    m.castShadow = side === THREE.FrontSide; m.receiveShadow = true;
    g.add(m);
  }
  return g;
}

/** Everything hanging off one drop when it is showing `layer`: a scrap of each newer paper. */
export function stripsLeftHanging(room, drop, layer, printed) {
  const all = new THREE.Group(), chance = chanceFrom(room.index * 7 + drop * 41 + layer);
  for (let newer = layer + 1; newer <= 3; newer++) {
    const paper = printed(drop, newer), k = newer - layer;
    const wide = chance.between(0.34, 0.62), side = (newer + drop) % 2 ? 1 : -1, tongue = sheetOfPaper(curl(wide, chance.between(0.12, 0.26), 0.05, chance.between(0.22, 0.4), 0.3, chance), paper);
    tongue.position.set(leftOf(drop) + (side < 0 ? wide / 2 + 0.05 + k * 0.1 : DROP_WIDE - wide / 2 - 0.05 - k * 0.1), WALL_HIGH - 0.03, faceOfWall(newer) + 0.1 + 0.012 * k);
    all.add(tongue);
    const roll = sheetOfPaper(curl(chance.between(0.45, 0.75), 0.2, chance.between(0.07, 0.1), 1.1, 0.2, chance), paper);
    roll.position.set(leftOf(drop) + chance.between(0.4, 1.1), 0.2, chance.between(1.35, 1.85)); roll.rotation.set(Math.PI / 2, 0, chance.between(-0.6, 0.6));
    all.add(roll);
  }
  return all;
}
