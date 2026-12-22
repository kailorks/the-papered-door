// One drop in one year, whole: the shell, the thing that stands there, whatever is lying about, the pipe, and you.
import * as THREE from '../../vendor/three.module.min.js';
import { carpenter } from './carpenter.js';
import { yearUniforms } from './torn-and-lit-by-year.js';
import { oneDropOfTheRoom } from './one-drop-of-the-room.js';
import { gasPipe } from './gas-pipe-along-the-top.js';
import { youInThePattern } from './you-in-the-pattern.js';
import { chalkRoundTheBird } from './chalk-round-the-bird.js';
import { hold } from './things-you-hold.js';
import { BUILDERS } from './fixtures/what-each-is-built-by.js';
import { middleOf, faceOfWall } from './where-things-are.js';
import { printADrop } from '../paper/print-a-drop.js';
import { isSlowWork, howFar } from '../rules/slow-works.js';
import { litRun, hasGas } from '../rules/gas-needs-one-year.js';

const THEY_NOTICE = 0.75; // how much of you is paper before the birds look round
export const LYING_AT = [0.42, 0.012, 1.12]; // where a loose thing lies, from the middle of its drop

export class Slice {
  constructor(room, drop, layer) {
    Object.assign(this, { room, drop, layer, uniforms: yearUniforms(drop, layer), group: new THREE.Group(), marks: {} });
    this.bench = carpenter(this.uniforms);
    this.shell = new THREE.Group(); this.group.add(this.shell);
    Object.assign(this, oneDropOfTheRoom(this.bench(this.shell), room, drop, layer));
    this.looksLike = '';
  }

  /** Late on, and when you leave, every bird in the 1911 paper has turned its head. The one the wrong way round still is. */
  birdsWatch(now) {
    if (this.layer !== 0 || now === !!this.watching) return;
    this.watching = now; this.sheet.material.map = now ? (this.stare ??= printADrop(this.room, this.drop, 0, true)) : this.paper;
  }

  /** Rebuilds what changed. Returns true when something did. */
  show(state, { wheelsAt = [1, 1, 1], pattern = 0, birds = {}, out = false } = {}) {
    this.birdsWatch(pattern >= THEY_NOTICE || out);
    const { room, drop, layer } = this, fixture = room.bays[drop];
    const far = isSlowWork(fixture) ? howFar(state, fixture, layer) : '';
    const run = litRun(room, state.shows), lit = state.shows[drop] === layer && run.includes(drop);
    const lying = room.lying.filter((l) => l.drop === drop && l.layer === layer && !state.taken.includes(l.thing));
    const now = JSON.stringify([far, lit, lying.length, state.opened, state.fitted, Math.round(pattern * 25), layer === 0 && birds[drop]]);
    if (now === this.looksLike) return false;
    this.looksLike = now;
    if (this.inside) this.group.remove(this.inside);
    this.inside = new THREE.Group(); this.group.add(this.inside);
    const b = this.bench(this.inside), stand = b.inside(middleOf(drop), 0, faceOfWall(layer));
    BUILDERS[fixture](stand, { layer, far, state, room, wheelsAt, lit, code: room.code, gives: room.gives[fixture] });
    this.marks = stand.group.userData; this.stand = stand.group; this.loose = null;
    if (hasGas(layer)) gasPipe(b, room, drop, layer, lit);
    youInThePattern(b, room, drop, layer, pattern);
    if (layer === 0) chalkRoundTheBird(b, drop, birds[drop] && room.birds[drop]);
    for (const l of lying) this.loose = hold(b, l.thing, middleOf(drop) + LYING_AT[0], LYING_AT[1], LYING_AT[2], 1.7, 0.4);
    return true;
  }
}
