// The four photographs, and a few more for looking at while building.
import { playUntil, showYears } from './four-moments.js';
import { whatCanBeDoneHere } from '../rules/what-can-be-done-here.js';
import { TURNING } from '../play/story-of-the-house.js';
import { dealARoom } from '../house/deal-a-room.js';
import { keepPapers } from '../screens/what-is-kept.js';
import { showTag } from '../play/going-up-close.js';

const settle = (game) => { game.stage.settle(game.session.state, game.dress()); game.stage.hang(game.session.room, game.session.state, game.dress()); game.refresh(); game.stage.draw(0); };
const asked = (q, name, otherwise) => (q.has(name) ? Number(q.get(name)) : otherwise);

/** Notes the odd bird in these drops, as a click on it would. */
const count = (game, drops) => drops.forEach((d) => (game.session.birds[d] = game.session.room.birds[d].row));

export const SCENES = {
  /** one key in hand, one lock to go before the door, and four minutes of you left */
  cover(game, q) {
    game.open(77); game.playing = true;
    playUntil(game, (s, deed) => deed.act === 'dial'); showYears(game, [3, 0, 2, 3, 2, 3]); game.session.do({ act: 'dial', drop: 2 });
    showYears(game, [...(q.get('shows') ?? '201320')].map(Number)); count(game, [1]);
    game.session.hand = 'key'; game.session.elapsed = game.session.room.minutes * 60 - asked(q, 'left', 252); game.now = 0; settle(game);
    showTag(game, whatCanBeDoneHere(game.session.room, game.session.state, 0).at(-1)); game.think(TURNING[2], 'bad');
  },
  /** the numbers are on the wall, and the dial is in front of you */
  dial(game) {
    game.open(77); game.playing = true; playUntil(game, (s, deed) => deed.act === 'dial'); showYears(game, [1, 0, 2, 3, 2, 0]); game.session.elapsed = 760; settle(game);
    game.goTo('safe', 2); const [a, b] = game.session.room.code; game.near.turn(a); game.near.turn(b - a - 40); game.near.turn(9); game.near.move(game.stage.slice(2, 2).marks, 9);
  },
  /** every drop torn back to 1911: the gas gets to the door, and the birds can be counted */
  birds(game) {
    game.open(77); game.playing = true; playUntil(game, (s, deed) => deed.act === 'wheels'); showYears(game, [0, 0, 0, 0, 0, 0]); count(game, game.session.room.wheels.map((w) => w.drop));
    game.wheelsAt = game.session.room.wheels.map((w) => w.row); game.session.elapsed = 1120; game.now = 5; settle(game); showTag(game, whatCanBeDoneHere(game.session.room, game.session.state, 5)[0]); game.goTo('door', 5); game.near.move(game.stage.slice(5, 0).marks, 9);
  },


  /** any room, played to its nth deed, showing any years: ?shot=any&room=40&deeds=12&shows=012301&t=600 */
  any(game, q) {
    game.open(asked(q, 'room', 0)); game.playing = true;
    let n = asked(q, 'deeds', 0); playUntil(game, () => n-- <= 0);
    if (q.has('left')) for (const [k, v] of Object.entries(JSON.parse(q.get('left')))) game.session.state = { ...game.session.state, left: { ...game.session.state.left, [k]: v } };
    if (q.has('shows')) showYears(game, [...q.get('shows')].map(Number));
    game.session.elapsed = asked(q, 't', 420); settle(game);
    if (q.has('near')) { game.goTo(q.get('near'), game.session.room.bays.indexOf(q.get('near'))); }
    if (q.has('tag')) showTag(game, whatCanBeDoneHere(game.session.room, game.session.state, asked(q, 'tag', 0)).at(-1));
  },
  title(game) { game.open(5); showYears(game, [0, 1, 2, 3, 0, 1]); settle(game); game.title(); },
  keys(game) { game.open(5); settle(game); game.keys(); },
  rules(game) { game.open(5); settle(game); game.title(); document.querySelector('[data-go=rules]').click(); },
  end(game, q) { game.open(asked(q, 'room', 40)); playUntil(game, () => false); const { wheels } = game.session.room; count(game, wheels.map((w) => w.drop)); game.wheelsAt = wheels.map((w) => w.row); game.session.elapsed = 803; for (const i of [0, 5, 14, 33, 50, 61]) keepPapers(dealARoom(i).papers); settle(game); game.finish(0); return new Promise((ok) => setTimeout(ok, 60)); },
  hung(game, q) { game.open(asked(q, 'room', 40)); showYears(game, [3, 2, 3, 3, 1, 2]); game.session.elapsed = 9999; game.session.over = 'hung'; settle(game); game.finish(0); return new Promise((ok) => setTimeout(ok, 60)); },
};
