// Takes a small portrait of each thing you can carry, from the same model that lies in the room.
import * as THREE from '../../vendor/three.module.min.js';
import { carpenter } from './carpenter.js';
import { HOLDABLE, TOOLS } from './things-you-hold.js';

export function portraitsOfThings(size = 176) {
  const canvas = document.createElement('canvas'), renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, preserveDrawingBuffer: true });
  renderer.setSize(size, size, false); renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.25;
  const eye = new THREE.PerspectiveCamera(24, 1, 0.01, 10), out = {}, bench = carpenter(null);
  for (const [thing, build] of Object.entries({ ...TOOLS, ...HOLDABLE })) {
    const scene = new THREE.Scene(), b = bench(), sun = new THREE.DirectionalLight('#fff1d6', 3.4), box = new THREE.Box3(), middle = new THREE.Vector3(), big = new THREE.Vector3();
    build(b); b.group.rotation.y = 0.45; sun.position.set(-1, 2, 2); scene.add(b.group, sun, new THREE.HemisphereLight('#ffffff', '#8a6f52', 1.5));
    box.setFromObject(b.group).getCenter(middle); box.getSize(big);
    eye.position.copy(middle).add(new THREE.Vector3(0, 0.12, 1).multiplyScalar(Math.max(big.x, big.y) * 2.75)); eye.lookAt(middle);
    renderer.render(scene, eye); out[thing] = canvas.toDataURL();
  }
  renderer.dispose(); renderer.forceContextLoss();
  return out;
}
