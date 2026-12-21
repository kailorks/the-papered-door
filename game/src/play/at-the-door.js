// Standing at the papered door: three wheels, three pictures, and the knob if you have one.
import { turnWheel, wheelsOpen, WHEEL_TOP } from '../locks/three-wheels-three-pictures.js';
import { pictureUrl } from '../look/little-pictures.js';
import { nameOf } from '../rules/things-you-can-carry.js';
import { play } from '../sound/paper-paste-and-brass.js';

export class AtTheDoor {
  constructor(game, drop) { Object.assign(this, { game, drop, which: 0, turns: game.wheelsAt.map((n) => n - 1), shown: game.wheelsAt.map((n) => n - 1), el: document.getElementById('closeup') }); this.draw(); this.el.onwheel = (e) => { e.preventDefault(); this.turn(this.which, e.deltaY > 0 ? 1 : -1); }; }

  get missing() { const { room, state } = this.game.session; return room.doorNeeds.filter((t) => !state.fitted.includes(t)); }
  turn(which, by) { this.which = which; this.turns[which] += by; this.game.wheelsAt = turnWheel(this.game.wheelsAt, which, by); play('tick'); play('drop'); this.draw(); }
  key(k) {
    if (k === 'ArrowLeft' || k === 'KeyA') this.which = (this.which + 2) % 3; else if (k === 'ArrowRight' || k === 'KeyD') this.which = (this.which + 1) % 3;
    else if (k === 'ArrowUp' || k === 'KeyW') return this.turn(this.which, 1), true; else if (k === 'ArrowDown' || k === 'KeyS') return this.turn(this.which, -1), true;
    else if (k === 'Enter' || k === 'Space') return this.tryIt(), true; else return false;
    this.draw(); return true;
  }
  tryIt() {
    if (this.done) return;
    if (this.missing.length) return void this.game.think(`It needs the ${this.missing.map((t) => nameOf(t).toLowerCase()).join(' and the ')} first.`, 'bad');
    if (wheelsOpen(this.game.wheelsAt, this.game.session.room)) { this.done = true; this.game.opened({ act: 'wheels', drop: this.drop }); } else this.game.wrongNumber('The knob turns on nothing. Every bird in the wall looks round. A minute gone.');
  }
  draw() {
    const { room, birds } = this.game.session, at = this.game.wheelsAt;
    this.el.className = 'open';
    this.el.innerHTML = `<div class="guide"><h2>The papered door</h2>Three wheels, each under a picture of something in this room. In 1911 one bird above that thing faces the wrong way. Count down from the ceiling.<br><br><kbd>←</kbd> <kbd>→</kbd> wheel, <kbd>↑</kbd> <kbd>↓</kbd> turn</div>
      <div class="side"><div class="card"><h3>Birds you have counted</h3><div class="trio">${room.wheels.map((w) => `<span>${birds[w.drop] ?? `<img src="${pictureUrl(w.fixture)}" alt="">`}</span>`).join('')}</div></div><button class="act">${this.missing.length ? 'No knob to turn' : 'Turn the knob'}</button><button class="back">Step back (Esc)</button></div>
      <div class="big">${at.map((n, i) => `<button data-w="${i}" data-by="-1">‹</button><span style="color:${i === this.which ? '#ffc35a' : 'inherit'}">${n}</span><button data-w="${i}" data-by="1">›</button>`).join('<small>&nbsp;</small>')}</div>`;
    this.el.querySelector('.act').onclick = () => this.tryIt(); this.el.querySelector('.back').onclick = () => this.game.stepBack();
    for (const b of this.el.querySelectorAll('[data-w]')) b.onclick = () => this.turn(+b.dataset.w, +b.dataset.by);
  }
  move(marks, dt) { this.shown = this.shown.map((s, i) => s + (this.turns[i] - s) * (1 - Math.exp(-dt * 14))); marks.wheels?.forEach((w, i) => (w.rotation.x = ((this.shown[i] / WHEEL_TOP) * Math.PI * 2) + Math.PI / WHEEL_TOP)); }
  leave() { this.el.className = ''; this.el.innerHTML = ''; this.el.onwheel = null; }
}
