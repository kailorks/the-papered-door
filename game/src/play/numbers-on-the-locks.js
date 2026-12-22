// A round paper label on each lock you can see, with the same number the lock has along the top, and a note pinned by the
// three numbers once you have read them: they were on the wall all the time.
import { YEARS } from '../rules/the-four-papers.js';
import { howFar } from '../rules/slow-works.js';
import { middleOf } from '../look/where-things-are.js';

const STUCK = [
  ['trunk', 1, (layer) => layer > 0, 0.36, 0.33, 0.74], ['safe', 2, (layer) => layer > 0, -0.4, 1.84, 0.12], ['door', 3, (layer) => layer === 0, -0.33, 2.02, 0.12],
];
const NOTE_HIGH = { bracket: 2.6, clock: 2.0, window: 2.0 };

export class NumbersOnTheLocks {
  constructor(game) { this.game = game; this.el = document.getElementById('locktags'); this.labels = STUCK.map(([, n]) => { const i = document.createElement('i'); i.textContent = n; this.el.append(i); return i; }); this.pinned = document.createElement('b'); this.el.append(this.pinned); }
  /** Follows the view, which sways a little as you look about. */
  stick() {
    const { game } = this, { session, stage } = game, hidden = !session || session.over || game.near || game.reading;
    STUCK.forEach(([lock, , shows, dx, y, z], i) => {
      const label = this.labels[i], drop = session?.room.bays.indexOf(lock);
      if (hidden || !shows(session.state.shows[drop]) || game.tearingNow.has(drop)) { label.style.display = 'none'; return; }
      const [a, b] = stage.onScreen(middleOf(drop) + dx, y, z);
      label.style.display = ''; label.style.left = `${a}px`; label.style.top = `${b}px`; label.className = session.state.opened[lock] !== undefined ? 'open' : '';
    });
    this.pin(hidden);
  }
  pin(hidden) {
    const { session, stage, tearingNow } = this.game, { pinned } = this, clue = session?.room.teller, drop = session?.room.bays.indexOf(clue);
    if (hidden || !session.state.read.code || tearingNow.has(drop) || howFar(session.state, clue, session.state.shows[drop]) !== 'done') { pinned.style.display = 'none'; return; }
    const [x, y] = stage.onScreen(middleOf(drop), NOTE_HIGH[clue], 0.05);
    pinned.style.display = ''; pinned.style.left = `${x}px`; pinned.style.top = `${y}px`; pinned.textContent = `in plain sight since ${YEARS[session.state.left[clue]]}`;
  }
}
