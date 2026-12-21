// Half a second of tearing. The cut runs down the slice; a sheet of the old paper rolls off ahead of it.
import { curl, sheetOfPaper } from './strips-left-hanging.js';
import { chanceFrom } from '../rules/seeded-chance.js';
import { WALL_HIGH, DROP_WIDE, middleOf } from './where-things-are.js';

const LONG = 0.62; // seconds, ceiling to floor
const ease = (t) => t * t * (3 - 2 * t);

export class TearingSheet {
  constructor({ stage, drop, going, coming, down, done }) {
    Object.assign(this, { stage, drop, going, coming, down, done, t: 0 });
    // the newer paper is always the one being cut; tearing takes the cut down, pasting brings it back up
    this.newer = down ? going : coming; this.older = down ? coming : going;
    this.sheet = sheetOfPaper(curl(DROP_WIDE * 0.98, 0.1, 0.2, 0.72, 0.14, chanceFrom(drop + 3)), this.newer.paper);
    this.sheet.rotation.x = Math.PI; // the roll stands on the cut and falls towards you
    this.sheet.position.set(middleOf(drop), 0, 0.72);
    stage.scene.add(this.sheet);
    this.step(0);
  }

  step(dt) {
    this.t = Math.min(1, this.t + dt / LONG);
    const gone = ease(this.down ? this.t : 1 - this.t), line = WALL_HIGH + 0.25 - gone * (WALL_HIGH + 0.5);
    this.newer.uniforms.uSide.value = -1; this.newer.uniforms.uCut.value = line;
    this.older.uniforms.uSide.value = 1; this.older.uniforms.uCut.value = line;
    this.sheet.position.y = line - 0.1; this.sheet.rotation.z = Math.sin(this.t * 9 + this.drop) * 0.05;
    if (this.t < 1) return true;
    for (const s of [this.newer, this.older]) { s.uniforms.uSide.value = 1; s.uniforms.uCut.value = -9; }
    this.stage.scene.remove(this.sheet, this.going.group);
    this.stage.rehang(this.drop); this.stage.settle();
    this.done?.();
    return false;
  }
}
