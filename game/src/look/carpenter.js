// Builds things out of simple solids, painted for one drop in one year.
import * as THREE from '../../vendor/three.module.min.js';
import { tornAndLit } from './torn-and-lit-by-year.js';

const shapes = new Map();
const keep = (name, make) => { if (!shapes.has(name)) shapes.set(name, make()); return shapes.get(name); };

function softBox(w, h, d, r) {
  return keep(`box${w}|${h}|${d}|${r}`, () => {
    const x = w / 2 - r, y = h / 2 - r, s = new THREE.Shape();
    s.moveTo(-x, -y); s.lineTo(x, -y); s.lineTo(x, y); s.lineTo(-x, y); s.closePath();
    const g = new THREE.ExtrudeGeometry(s, { depth: Math.max(0.001, d - 2 * r), bevelEnabled: true, bevelSize: r, bevelThickness: r, bevelSegments: 2, curveSegments: 2 });
    g.translate(0, 0, -Math.max(0.001, d - 2 * r) / 2);
    return g;
  });
}

/** uniforms: the year this carpenter works in, or null for things that belong to no year (what you carry). */
export function carpenter(uniforms) {
  const paints = new Map();
  const paint = (colour, { rough = 0.72, metal = 0, map = null, glow = null, glowing = 1, clear = 1, sheet = '', both = false, bump = null } = {}) => {
    const mark = [colour, rough, metal, map?.uuid, glow, glowing, clear, sheet, both].join('|');
    if (paints.has(mark)) return paints.get(mark);
    const m = new THREE.MeshStandardMaterial({ color: colour, roughness: rough, metalness: metal, map, transparent: clear < 1, opacity: clear, side: both ? THREE.DoubleSide : THREE.FrontSide });
    if (glow !== null) { m.emissive.set(glow); m.emissiveIntensity = glowing; if (map) m.emissiveMap = map; }
    if (bump) { m.bumpMap = bump; m.bumpScale = 1.2; }
    if (uniforms) tornAndLit(m, uniforms, sheet);
    paints.set(mark, m);
    return m;
  };
  function bench(group = new THREE.Group()) {
    const put = (geometry, colour, x, y, z, how = {}) => {
      const mesh = new THREE.Mesh(geometry, colour?.isMaterial ? colour : paint(colour, how));
      mesh.position.set(x, y, z);
      if (how.turn) mesh.rotation.set(...how.turn);
      if (how.scale) mesh.scale.set(...how.scale);
      mesh.castShadow = how.shadow !== false; mesh.receiveShadow = true;
      group.add(mesh);
      return mesh;
    };
    return {
      group, paint,
      box: (w, h, d, colour, x = 0, y = 0, z = 0, how = {}) => put(softBox(w, h, d, Math.min(how.soft ?? 0.012, w / 3, h / 3, d / 3)), colour, x, y, z, how),
      rod: (r1, r2, h, colour, x = 0, y = 0, z = 0, how = {}) => put(keep(`rod${r1}|${r2}|${h}|${how.sides}|${how.open}`, () => new THREE.CylinderGeometry(r1, r2, h, how.sides ?? 28, 1, !!how.open)), colour, x, y, z, how),
      ball: (r, colour, x = 0, y = 0, z = 0, how = {}) => put(keep(`ball${r}`, () => new THREE.SphereGeometry(r, 24, 16)), colour, x, y, z, how),
      ring: (r, thick, colour, x = 0, y = 0, z = 0, how = {}) => put(keep(`ring${r}|${thick}|${how.arc}`, () => new THREE.TorusGeometry(r, thick, 10, 36, how.arc ?? Math.PI * 2)), colour, x, y, z, how),
      turned: (profile, colour, x = 0, y = 0, z = 0, how = {}) => put(new THREE.LatheGeometry(profile.map((p) => new THREE.Vector2(...p)), 32), colour, x, y, z, how),
      pipe: (points, r, colour, how = {}) => put(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)), false, 'catmullrom', how.bend ?? 0.5), points.length * 7, r, 9), colour, 0, 0, 0, how),
      flat: (w, h, colour, x = 0, y = 0, z = 0, how = {}) => put(new THREE.PlaneGeometry(w, h, how.cuts ?? 1, how.cuts ?? 1), colour, x, y, z, how),
      cutout: (outline, thick, colour, x = 0, y = 0, z = 0, how = {}) => {
        const s = new THREE.Shape(outline.map((p) => new THREE.Vector2(...p)));
        return put(new THREE.ExtrudeGeometry(s, { depth: thick, bevelEnabled: true, bevelSize: 0.005, bevelThickness: 0.005, bevelSegments: 1 }), colour, x, y, z, how);
      },
      inside: (x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); group.add(g); return bench(g); },
    };
  }
  return bench;
}
