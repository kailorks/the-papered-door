// The Papered Door. You tear wallpaper, and the room behind it is still in the year that paper was hung.
import { whatCanBeDoneHere } from './rules/what-can-be-done-here.js';
import { litRun } from './rules/gas-needs-one-year.js';
import { DROPS, YEARS } from './rules/the-four-papers.js';
import { setsSooner } from './locks/a-wrong-number-costs-a-minute.js';
import { freshWheels } from './locks/three-wheels-three-pictures.js';
import { ROOMS } from './house/ninety-six-rooms.js';
import { RoomInProgress } from './play/a-room-in-progress.js';
import { PointingAtTheWall } from './play/pointing-at-the-wall.js';
import { keysOnTheKeyboard } from './play/keys-on-the-keyboard.js';
import { doWhatYouAsked } from './play/do-what-you-asked.js';
import { AtTheSafe } from './play/at-the-safe.js';
import { AtTheDoor } from './play/at-the-door.js';
import { standingAt, showTag, readWhatIsLeft } from './play/going-up-close.js';
import { hintFor, stallLeft } from './play/a-hint-when-the-room-stalls.js';
import { TURNING } from './play/story-of-the-house.js';
import { PAPER_SAYS } from './play/what-you-notice.js';
import { Stage } from './look/the-room-in-one-frame.js';
import { portraitsOfThings } from './look/portraits-of-things.js';
import { DIAL_AT } from './look/fixtures/safe.js';
import { middleOf } from './look/where-things-are.js';
import { NumbersOnTheLocks } from './play/numbers-on-the-locks.js';
import { topLine } from './screens/the-top-line.js';
import { yearsUnderTheWall } from './screens/years-under-the-wall.js';
import { worksheet, hintLine } from './screens/the-worksheet.js';
import { countsLine } from './screens/true-counts.js';
import { shutScreen, screenOpen } from './screens/open-and-shut.js';
import { theTitle } from './screens/the-title.js';
import { boardOfKeys } from './screens/board-of-keys.js';
import { howItWorks } from './screens/how-it-works.js';
import { theNotebook } from './screens/the-notebook.js';
import { outOrHung } from './screens/out-or-hung.js';
import { keepMarks, keepPapers, nextRoom } from './screens/what-is-kept.js';
import { wakeTheSound, toggleSound, play, humAt } from './sound/paper-paste-and-brass.js';

const $ = (id) => document.getElementById(id);

export class Game {
  constructor() {
    this.stage = new Stage($('room')); this.portraits = portraitsOfThings(); this.now = null; this.near = null; this.reading = 0; this.playing = false; this.tearingNow = new Set();
    $('counts').innerHTML = countsLine(); this.numbers = new NumbersOnTheLocks(this);
    this.pointing = new PointingAtTheWall($('room'), this); keysOnTheKeyboard(this);
    addEventListener('resize', () => this.fit()); addEventListener('pointerdown', wakeTheSound); addEventListener('keydown', wakeTheSound);
    this.fit();
  }
  fit() { const s = $('stage'); this.stage.fit(s.clientWidth, s.clientHeight); if (this.session) this.stage.draw(0); }

  // ---- going in and out of rooms
  open(index, how) {
    document.body.classList.remove('ended'); this.leaveTheLock(); this.reading = 0; this.now = null; this.tearingNow.clear(); this.wheelsAt = freshWheels();
    this.session = new RoomInProgress(index, how); this.session.birds = {};
    this.stage.look(null); this.stage.hang(this.session.room, this.session.state, this.dress()); this.refresh();
  }
  enter(index, how) { shutScreen(); this.open(index, how); this.playing = true; this.think(index === 0 ? 'The paper is not quite flat here and there. Pull a drop down with the mouse and see what is under it.' : PAPER_SAYS[3]); }
  title() { this.playing = false; this.stage.look(null); const back = () => this.title(); theTitle({ enter: (i, how) => this.enter(i, how), board: () => boardOfKeys({ enter: (i) => this.enter(i), back }), rules: () => howItWorks(back), resume: this.unfinished() }); }
  /** A room you stepped out of keeps its place, and its clock waits. */
  unfinished() { const s = this.session; return s && !s.over && s.state.moves ? { number: s.room.number, go: () => { shutScreen(); this.playing = true; } } : null; }
  dress() { return { wheelsAt: this.wheelsAt, pattern: this.session.pattern, birds: this.session.birds, out: this.session.over === 'out' }; }

  // ---- what you can do to the wall
  pull(drop, by) {
    if (!by) return this.choose(drop);
    const { session } = this;
    this.choose(drop);
    if (this.tearingNow.has(drop) || !session.can({ act: by, drop })) { if (!this.tearingNow.has(drop)) this.think(by === 'tear' ? 'That is bare 1911. There is nothing under it but wall.' : 'That is the top paper already.'); return; }
    const from = session.state.shows[drop], gasWas = litRun(session.room, session.state.shows).length;
    session.do({ act: by, drop }); this.tearingNow.add(drop); play(by);
    this.stage.change(drop, from, session.state.shows[drop], session.state, () => {
      this.tearingNow.delete(drop);
      const gasNow = litRun(session.room, session.state.shows);
      if (gasNow.length > gasWas) play('gas');
      this.refresh(); this.whatShows(drop);
    });
    this.refresh();
  }
  /** Says something when a drop turns up something worth noticing. */
  whatShows(drop) {
    const { room, state } = this.session, [stands, loose] = whatCanBeDoneHere(room, state, drop);
    if (loose) this.think(`${YEARS[state.shows[drop]]}. ${loose.title} on the floor.`, 'good'); else if (stands.far === 'done' && !this.session.state.collected[stands.on]) this.think(`${YEARS[state.shows[drop]]}. Time has been at work here.`, 'good'); else this.think(PAPER_SAYS[state.shows[drop]]);
  }
  touch(at) {
    if (at.drop === null) return;
    this.choose(at.drop);
    if (at.bird) { this.session.birds[at.drop] = at.bird; play('read'); this.stage.settle(this.session.state, this.dress()); this.think(`This one faces the other way. Number ${at.bird} down from the ceiling.`, 'good'); this.session.note('1911', `The bird facing the wrong way over drop ${at.drop + 1} is number ${at.bird} down.`); return void this.refresh(); }
    if (at.offer) doWhatYouAsked(this, at.offer); else play('look');
  }
  useWhatIsHere() { const offers = whatCanBeDoneHere(this.session.room, this.session.state, this.now ?? 0); doWhatYouAsked(this, offers[1] ?? offers[0]); }
  /** Does it, by the rules, and shows it. */
  perform(deed, sound) { const got = this.session.do(deed); this.session.fresh = { things: got ?? [], until: performance.now() + 300 }; play(sound); this.stage.settle(this.session.state, this.dress()); this.refresh(); return got; }

  // ---- hands, eyes and thoughts
  choose(drop) { this.now = Math.max(0, Math.min(DROPS - 1, drop)); this.refresh(); showTag(this, whatCanBeDoneHere(this.session.room, this.session.state, this.now).at(-1)); }
  pointAt(at) { showTag(this, at?.offer ?? null); }
  hold(thing) { this.session.hand = this.session.hand === thing ? null : thing; play('look'); this.refresh(); }
  holdSlot(i) { const t = this.session.state.pocket[i]; if (t) this.hold(t); }
  think(words, mood = '') { const t = $('thought'); t.textContent = words; t.className = `on ${mood}`; clearTimeout(this.forget); if (!document.body.classList.contains('still')) this.forget = setTimeout(() => (t.className = mood), 5200); }

  // ---- close to a lock
  goTo(kind, drop) { showTag(this, null); $('thought').className = ''; document.body.classList.add('near'); this.near = kind === 'safe' ? new AtTheSafe(this, drop) : new AtTheDoor(this, drop); this.stage.look(standingAt(kind, drop)); this.fit(); play('look'); }
  dialOnScreen(drop) { return this.stage.onScreen(middleOf(drop) + DIAL_AT.x, DIAL_AT.y, 0.12); }
  wrongNumber(words) { setsSooner(this.session); play('wrong'); this.think(words, 'bad'); this.refresh(); }
  opened(deed) {
    this.perform(deed, deed.act === 'dial' ? 'unlock' : 'out');
    if (deed.act === 'dial') { this.think(`It opens. ${this.session.room.holds.safe.length > 1 ? 'Two things' : 'One thing'} inside.`, 'good'); setTimeout(() => this.stepBack(), 1300); return; }
    this.leaveTheLock(); this.swing = 0; this.stage.look(standingAt('out', deed.drop));
  }
  leaveTheLock() { this.near?.leave(); this.near = null; document.body.classList.remove('near'); this.fit(); }
  read(offer) { readWhatIsLeft(this, offer); }
  stepBack() {
    if (this.reading) { this.reading = 0; $('closeup').className = ''; $('closeup').innerHTML = ''; this.stage.look(null); return; }
    if (this.near) { this.leaveTheLock(); this.stage.look(null); this.stage.settle(this.session.state, this.dress()); return; }
    if (screenOpen()) return document.querySelector('.close')?.click();
    if (this.playing) this.title();
  }

  // ---- help
  hint() { const s = this.session; if (stallLeft(s) > 0) return this.think(`Not yet. The room has not stalled: ${Math.ceil(stallLeft(s))} seconds.`); this.think(hintFor(s)); s.hints++; s.hintsNow++; this.refresh(); }
  notebook() { theNotebook(this.session); }
  keys() { this.playing = false; boardOfKeys({ enter: (i) => this.enter(i), back: () => { shutScreen(); this.playing = true; } }); }
  sound() { this.think(toggleSound() ? 'Sound off.' : 'Sound on.'); }

  refresh() {
    const { session } = this;
    topLine($('top'), session);
    yearsUnderTheWall($('years'), session, this.now, (d, by) => this.playing && !this.near && this.pull(d, by));
    worksheet($('worksheet'), session, this.portraits, { onHold: (t) => this.hold(t), onHint: () => this.hint() });
    if (this.near && !this.near.done) this.near.draw();
  }

  frame(dt) {
    const { session, stage } = this;
    if (this.playing && !screenOpen() && !session.over) {
      session.tick(dt); this.second = (this.second ?? 0) + dt;
      if (this.second > 0.5) { this.second = 0; topLine($('top'), session); hintLine(session); humAt(session.pattern); this.turning(); if (Math.abs(session.pattern - (this.inked ?? 0)) > 0.04) { this.inked = session.pattern; stage.settle(session.state, this.dress()); } }
      if (session.over === 'hung') { play('hung'); this.leaveTheLock(); this.finish(1200); }
    }
    if (this.near) this.near.move(stage.slice(this.near.drop, session.state.shows[this.near.drop]).marks, dt);
    if (this.swing !== undefined) { this.swing = Math.min(1, this.swing + dt / 1.5); const leaf = stage.slice(session.room.doorAt, 0).marks.leaf; if (leaf) leaf.rotation.y = -1.25 * (1 - (1 - this.swing) ** 3); if (this.swing === 1) { this.swing = undefined; this.finish(500); } }
    for (const s of stage.slices.values()) if (s.marks.ticking) { const t = performance.now() / 1000; s.marks.ticking.swing.rotation.z = Math.sin(t * 5) * 0.16; s.marks.ticking.hands[1].rotation.z = -t * 0.12; s.marks.ticking.hands[0].rotation.z = -t * 0.01; }
    stage.draw(dt); this.numbers.stick();
  }
  /** You notice yourself in the wallpaper, a quarter at a time. */
  turning() { const quarter = Math.floor(this.session.pattern * 4); if (quarter > (this.session.quarter ?? 0)) { this.session.quarter = quarter; if (TURNING[quarter - 1]) this.think(TURNING[quarter - 1], 'bad'); } }
  /** The last thing you see: the door you left by, or the drop with you in it. */
  lookBackAt() { const { room, over } = this.session; return over === 'out' ? room.doorAt : room.bays.indexOf('trunk'); }
  finish(after) {
    this.stage.look(standingAt(this.session.over, this.lookBackAt()));
    this.playing = false; document.body.classList.add('ended'); this.fit(); keepMarks(this.session.room.index, this.session.marks); keepPapers(this.session.room.papers.filter((kind, layer) => layer >= Math.min(...this.session.state.shows)));
    const { index } = this.session.room, how = { untimed: this.session.untimed };
    setTimeout(() => { if (this.session.over) outOrHung(this.session, { portraits: this.portraits, side: this.lookBackAt() > 2 ? 'left' : 'right', again: () => this.enter(index, how), next: (i) => this.enter(i, how), board: () => boardOfKeys({ enter: (i) => this.enter(i), back: () => this.title() }) }); }, after);
  }
}

await Promise.all(['24px "Young Serif"', '600 16px "Archivo Narrow"', '700 16px "Archivo Narrow"'].map((f) => document.fonts.load(f)));
const game = new Game(), shot = new URLSearchParams(location.search).get('shot');
window.game = game;
if (shot) (await import('./photo/four-moments.js')).setUp(game, shot, new URLSearchParams(location.search));
else {
  game.open(nextRoom(ROOMS)); game.title();
  let last = performance.now();
  const loop = (t) => { game.frame(Math.min(0.05, (t - last) / 1000)); last = t; requestAnimationFrame(loop); };
  requestAnimationFrame(loop);
  document.body.dataset.ready = 'yes';
}
