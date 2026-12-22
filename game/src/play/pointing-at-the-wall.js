// The mouse. Press on a drop and pull down to tear it, push up to paste it; click a thing to use it.
import * as THREE from '../../vendor/three.module.min.js';
import { whatCanBeDoneHere } from '../rules/what-can-be-done-here.js';
import { leftOf, DROP_WIDE, WALL_HIGH, birdAt } from '../look/where-things-are.js';

const ray = new THREE.Raycaster(), PULL = 46; // pixels of pull that count as meaning it

export class PointingAtTheWall {
  constructor(canvas, game) {
    Object.assign(this, { canvas, game, held: null });
    canvas.addEventListener('pointerdown', (e) => { if (!game.playing || game.stage.gliding()) return; canvas.setPointerCapture(e.pointerId); this.held = { ...this.under(e), x: e.clientX, y: e.clientY, pulled: false }; });
    canvas.addEventListener('pointermove', (e) => this.move(e));
    canvas.addEventListener('pointerup', () => { const h = this.held; this.held = null; if (h && !h.pulled && game.playing) game.touch(h); });
    canvas.addEventListener('pointerleave', () => !this.held && game.pointAt(null));
    canvas.addEventListener('wheel', (e) => { if (!game.playing || this.resting || game.stage.gliding()) return; e.preventDefault(); this.resting = setTimeout(() => (this.resting = 0), 420); const u = this.under(e); if (u.drop !== null) game.pull(u.drop, e.deltaY > 0 ? 'tear' : 'paste'); }, { passive: false });
  }

  move(e) {
    const { game, held } = this, box = this.canvas.getBoundingClientRect();
    game.stage.sway.x = ((e.clientX - box.left) / box.width) * 2 - 1; game.stage.sway.y = ((e.clientY - box.top) / box.height) * 2 - 1;
    if (!game.playing) return;
    if (held && !held.pulled && Math.abs(e.clientY - held.y) > PULL) { held.pulled = true; if (held.drop !== null) game.pull(held.drop, e.clientY > held.y ? 'tear' : 'paste'); }
    if (!held) { const u = this.under(e); game.pointAt(u); this.canvas.classList.toggle('on', !!u.offer); }
  }

  /** What is under the pointer: which drop, which thing in it, and whether it is the bird that faces the wrong way. */
  under(e) {
    const { stage, session } = this.game, box = this.canvas.getBoundingClientRect();
    ray.setFromCamera(new THREE.Vector2(((e.clientX - box.left) / box.width) * 2 - 1, 1 - ((e.clientY - box.top) / box.height) * 2), stage.camera);
    for (let d = 0; d < 6; d++) {
      const s = stage.slice(d, session.state.shows[d]), offers = whatCanBeDoneHere(session.room, session.state, d);
      if (s.loose && ray.intersectObject(s.loose, true).length) return { drop: d, offer: offers[1] };
    }
    let best = null;
    for (let d = 0; d < 6; d++) {
      const s = stage.slice(d, session.state.shows[d]), hit = s.stand && ray.intersectObject(s.stand, true)[0];
      if (hit && (!best || hit.distance < best.far)) best = { far: hit.distance, drop: d };
    }
    if (best) return { drop: best.drop, offer: whatCanBeDoneHere(session.room, session.state, best.drop)[0] };
    const at = ray.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0, 0, 1), 0), new THREE.Vector3());
    const drop = at && Math.abs(at.x) < 4.5 && at.y < WALL_HIGH + 0.2 ? Math.floor((at.x + 4.5) / DROP_WIDE) : null;
    if (drop !== null && session.state.shows[drop] === 0) { const odd = session.room.birds[drop], b = birdAt(odd.row, odd.across); if (Math.hypot(at.x - leftOf(drop) - b.x, at.y - b.y) < 0.17) return { drop, offer: null, bird: odd.row }; }
    return { drop, offer: null };
  }
}
