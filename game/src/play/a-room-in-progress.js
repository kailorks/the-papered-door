// One visit to one room: the state the rules work on, what is in your hand, the clock, and what you have worked out.
import { dealARoom } from '../house/deal-a-room.js';
import { doIt, walkIn } from '../rules/do-it.js';
import { canTear, canPaste } from '../rules/tear-and-paste.js';
import { closesALink } from './the-chain-of-clues.js';
import { howItEnded } from '../rules/four-ways-it-ends.js';
import { FEWEST_MOVES } from '../house/fewest-moves-for-each-room.js';

export class RoomInProgress {
  constructor(index, { untimed = false } = {}) {
    this.room = dealARoom(index); this.state = walkIn(); this.untimed = untimed;
    this.seen = this.state.shows.map(() => false); this.hand = null; this.elapsed = 0; this.quiet = 0; this.hints = 0; this.hintsNow = 0;
    this.par = FEWEST_MOVES[index]; this.over = null; this.diary = []; this.linked = [];
  }

  get left() { return Math.max(0, this.room.minutes * 60 - this.elapsed); }
  /** How much of you is in the wallpaper, 0 to 1. */
  get pattern() { return this.untimed ? 0 : Math.min(1, this.elapsed / (this.room.minutes * 60)); }

  tick(dt) {
    if (this.over) return;
    this.elapsed += dt; this.quiet += dt;
    if (!this.untimed && this.left <= 0) this.over = 'hung';
  }

  can(deed) { return deed.act === 'tear' ? canTear(this.state, deed.drop) : deed.act === 'paste' ? canPaste(this.state, deed.drop) : true; }

  /** Does a deed by the rules. Returns the things that came into your pocket. */
  do(deed) {
    const before = this.state;
    this.state = doIt(this.room, before, deed);
    if (this.state === before) return null;
    this.state.shows.forEach((layer, d) => { if (layer === 0) this.seen[d] = true; });
    if (closesALink(deed, this.room.bays[deed.drop])) this.linked.push(this.room.bays[deed.drop]);
    const got = this.state.pocket.filter((t) => !before.pocket.includes(t));
    if (this.hand && !this.state.pocket.includes(this.hand)) this.hand = null;
    if (got.length) this.hand = got[0];
    if (deed.act !== 'tear' && deed.act !== 'paste') { this.quiet = 0; this.hintsNow = 0; }
    if (this.state.opened.door !== undefined) this.over = 'out';
    return got;
  }

  get ending() { return howItEnded(this); }
  note(kind, words) { if (!this.diary.some((d) => d.words === words)) this.diary.push({ kind, words }); }
  /** One mark each: out in time, in as few moves as it can be done (give or take a sixth), and with nothing guessed or asked. */
  get marks() { return this.over === 'out' ? [true, this.state.moves <= Math.ceil(this.par * 1.17), this.state.wrong + this.hints === 0] : [false, false, false]; }
}
