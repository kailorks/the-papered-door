// Standing at the safe: turn the dial with the mouse or the arrow keys, turn back to drop a number, pull the lever.
import { freshDial, turnDial, numbersIn, dialOpens } from '../locks/a-dial-that-remembers.js';
import { DIAL_MARKS } from '../house/three-numbers-for-the-safe.js';
import { play } from '../sound/paper-paste-and-brass.js';

export class AtTheSafe {
  constructor(game, drop) {
    Object.assign(this, { game, drop, dial: freshDial(), turned: 0, shown: 0, el: document.getElementById('closeup') });
    this.draw();
    this.el.onpointerdown = (e) => { if (e.target.closest('.guide, .side')) return; this.grip = { angle: this.angle(e), left: 0 }; this.el.setPointerCapture(e.pointerId); };
    this.el.onpointermove = (e) => { if (!this.grip) return; let by = this.angle(e) - this.grip.angle; if (by > Math.PI) by -= 2 * Math.PI; if (by < -Math.PI) by += 2 * Math.PI; this.grip.angle = this.angle(e); this.grip.left += (by / (2 * Math.PI)) * DIAL_MARKS; const whole = Math.trunc(this.grip.left); if (whole) { this.grip.left -= whole; this.turn(whole); } };
    this.el.onpointerup = () => (this.grip = null);
    this.el.onwheel = (e) => { e.preventDefault(); this.turn(e.deltaY > 0 ? 1 : -1); };
  }
  angle(e) { const c = this.game.dialOnScreen(this.drop), box = this.el.getBoundingClientRect(); return Math.atan2(e.clientY - box.top - c[1], e.clientX - box.left - c[0]); }

  turn(by) {
    for (let i = 0; i < Math.abs(by); i++) { const had = this.dial.dropped; this.dial = turnDial(this.dial, Math.sign(by)); if (this.dial.dropped !== had) play('drop'); }
    this.turned += by; play('tick'); this.draw();
  }
  key(k) {
    const by = { ArrowRight: 1, ArrowLeft: -1, KeyD: 1, KeyA: -1, ArrowUp: 5, ArrowDown: -5 }[k];
    if (by) this.turn(by); else if (k === 'Enter' || k === 'Space') this.pull(); else return false;
    return true;
  }
  pull() {
    if (this.done) return;
    if (dialOpens(this.dial, this.game.session.room.code)) { this.done = true; return void this.game.opened({ act: 'dial', drop: this.drop }); }
    this.lever = 1; this.dial = freshDial(); this.dial.at = ((this.turned % DIAL_MARKS) + DIAL_MARKS) % DIAL_MARKS; this.game.wrongNumber('The bolts stay where they are. The paste sets a minute sooner.'); this.draw();
  }
  draw() {
    const { room, state } = this.game.session, n = numbersIn(this.dial), cells = [0, 1, 2].map((i) => `<span class="${i === n.length - 1 ? 'now' : ''}">${n[i] ?? ''}</span>`);
    this.el.className = 'open';
    this.el.innerHTML = `<div class="guide"><h2>Miss Cope's safe</h2>Turn to the first number. Turn back the other way to drop it and go to the second. Back again for the third. Then pull.<br><br><kbd>←</kbd> <kbd>→</kbd> or drag the dial</div>
      <div class="side"><div class="card"><h3>In the lock</h3><div class="trio">${cells.join('')}</div></div><div class="card"><h3>What the ${{ clock: 'clock', window: 'bill', bracket: 'soot' }[room.teller]} says</h3><div class="trio">${(state.read.code ? room.code : ['?', '?', '?']).map((x) => `<span>${x}</span>`).join('')}</div></div><button class="act">Pull the lever</button><button class="back">Step back (Esc)</button></div>`;
    this.el.querySelector('.act').onclick = () => this.pull(); this.el.querySelector('.back').onclick = () => this.game.stepBack();
  }
  /** Eases the real dial round to where you have turned it. */
  move(marks, dt) {
    this.shown += (this.turned - this.shown) * (1 - Math.exp(-dt * 22));
    if (marks.dial) marks.dial.rotation.z = (-this.shown / DIAL_MARKS) * Math.PI * 2;
    if (marks.lever) { this.lever = Math.max(0, (this.lever ?? 0) - dt * 3); marks.lever.rotation.z = Math.sin(this.lever * Math.PI) * 0.5; }
  }
  leave() { this.el.className = ''; this.el.innerHTML = ''; this.el.onpointerdown = this.el.onpointermove = this.el.onpointerup = this.el.onwheel = null; }
}
