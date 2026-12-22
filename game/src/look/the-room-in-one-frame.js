// The stage: camera, lamps, and the six slices side by side, each at whatever year its drop is showing.
import * as THREE from '../../vendor/three.module.min.js';
import { Slice } from './a-slice-in-its-year.js';
import { stripsLeftHanging } from './strips-left-hanging.js';
import { TearingSheet } from './the-sheet-coming-down.js';
import { GlowAndGrain } from './glow-and-grain.js';
import { middleOf } from './where-things-are.js';
import { everyDrop } from '../rules/the-four-papers.js';

export class Stage {
  constructor(canvas) {
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true });
    this.renderer.shadowMap.enabled = true; this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping; this.renderer.toneMappingExposure = 1.08;
    this.scene = new THREE.Scene(); this.scene.background = new THREE.Color('#0c0a09');
    this.camera = new THREE.PerspectiveCamera(30, 2, 0.1, 40);
    this.home = { from: new THREE.Vector3(0, 1.78, 7.9), at: new THREE.Vector3(0, 1.2, 0) };
    this.eye = { from: this.home.from.clone(), at: this.home.at.clone() }; this.goal = this.home; this.sway = { x: 0, y: 0 };
    this.lamps(); this.last = new GlowAndGrain(this.renderer);
    this.slices = new Map(); this.hanging = [];
  }

  lamps() {
    this.scene.add(new THREE.HemisphereLight('#8fa9b0', '#2a1a10', 0.36));
    const work = new THREE.SpotLight('#ffd79c', 245, 26, 0.68, 1, 1.75); // your work lamp, on its stand to the left
    work.position.set(-3.6, 3.9, 6.9); work.target.position.set(0.3, 1.0, 0); work.castShadow = true; work.shadow.mapSize.set(2048, 2048); work.shadow.bias = -0.0006; work.shadow.normalBias = 0.02; work.shadow.radius = 5;
    const back = new THREE.DirectionalLight('#5f86a8', 0.4); back.position.set(5, 3.5, 5);
    const corner = new THREE.PointLight('#ffc98a', 5, 5.5, 1.5); corner.position.set(-4.2, 2.0, 2.3); this.scene.add(corner); // spill from the lamp's back
    this.flames = [0, 1, 2, 3].map(() => { const f = new THREE.PointLight('#ffb04a', 0, 5, 1.6); this.scene.add(f); return f; });
    this.scene.add(work, work.target, back);
  }

  hang(room, state, how) {
    for (const s of this.slices.values()) this.throwOut(s.group);
    this.slices.clear(); this.room = room; this.state = state; this.how = how ?? {};
    for (const h of this.hanging) this.throwOut(h);
    this.hanging = everyDrop.map(() => null); this.tearing = [];
    for (const d of everyDrop) { this.scene.add(this.slice(d, state.shows[d]).group); this.rehang(d); }
    this.settle();
  }

  /** Takes a thing out of the room and gives its memory back, so an evening of rooms does not fill the machine. */
  throwOut(group) {
    this.scene.remove(group);
    group?.traverse((o) => { o.geometry?.dispose(); if (o.material) { o.material.map?.dispose(); o.material.dispose(); } });
  }

  slice(drop, layer) {
    const mark = drop * 4 + layer;
    if (!this.slices.has(mark)) this.slices.set(mark, new Slice(this.room, drop, layer));
    return this.slices.get(mark);
  }

  rehang(drop) {
    if (this.hanging[drop]) this.scene.remove(this.hanging[drop]);
    this.hanging[drop] = stripsLeftHanging(this.room, drop, this.state.shows[drop], (d, l) => this.slice(d, l).paper);
    this.scene.add(this.hanging[drop]);
  }

  /** Bring every visible slice up to date with the state, and work out which edges are torn. */
  settle(state = this.state, how = this.how) {
    this.state = state; this.how = how;
    let flame = 0;
    for (const f of this.flames) f.intensity = 0;
    for (const d of everyDrop) {
      const s = this.slice(d, state.shows[d]), left = state.shows[d - 1] ?? s.layer, right = state.shows[d + 1] ?? s.layer;
      s.show(state, how);
      s.uniforms.uRagged.value.set(left < s.layer ? 1 : 0, right < s.layer ? 1 : 0); s.uniforms.uUnder.value.set(left > s.layer ? 1 : 0, right > s.layer ? 1 : 0);
      if (s.marks.flame && flame < this.flames.length) { const f = this.flames[flame++], [x, y, z, colour = '#ffb04a', bright = 4.5] = s.marks.flame; f.position.set(middleOf(d) + x, y, z + 0.3); f.color.set(colour); f.intensity = bright; }
    }
  }

  /** Tear or paste: the old slice is cut away along a line running down (or up) the wall while the new one shows behind it. */
  change(drop, from, to, state, done) {
    this.state = state;
    const going = this.slice(drop, from), coming = this.slice(drop, to);
    coming.show(state, this.how); this.scene.add(coming.group, going.group);
    this.tearing.push(new TearingSheet({ stage: this, drop, going, coming, down: to < from, done }));
  }

  look(at) { this.goal = at ?? this.home; }
  /** Still gliding from one place to another: what is under the mouse is about to be somewhere else. */
  gliding() { return this.eye.from.distanceTo(this.goal.from) > 0.6; }

  fit(w, h, dpr = Math.min(1.5, devicePixelRatio)) {
    this.renderer.setPixelRatio(dpr); this.renderer.setSize(w, h, false); this.last.fit(Math.round(w * dpr), Math.round(h * dpr));
    this.camera.aspect = w / h;
    // always the whole wall: hold the width of the room, whatever the shape of the window
    const wide = 9.35, dist = this.home.from.z; this.camera.fov = Math.min(44, (2 * Math.atan(wide / this.camera.aspect / 2 / dist) * 180) / Math.PI);
    this.camera.updateProjectionMatrix();
  }

  draw(dt) {
    const k = 1 - Math.exp(-dt * 6);
    this.eye.from.lerp(this.goal.from, k); this.eye.at.lerp(this.goal.at, k);
    const near = this.goal === this.home ? 1 : 0.18;
    this.camera.position.set(this.eye.from.x + this.sway.x * 0.35 * near, this.eye.from.y - this.sway.y * 0.18 * near, this.eye.from.z); this.camera.lookAt(this.eye.at);
    this.tearing = this.tearing.filter((t) => t.step(dt));
    this.last.dread = this.how?.pattern ?? 0; this.last.close = this.goal === this.home ? 0 : 1;
    this.last.draw(this.scene, this.camera);
  }

  /** Where a point in the room falls on the screen, in canvas pixels. */
  onScreen(x, y, z) { const v = new THREE.Vector3(x, y, z).project(this.camera), c = this.renderer.domElement; return [((v.x + 1) / 2) * c.clientWidth, ((1 - v.y) / 2) * c.clientHeight]; }
}
