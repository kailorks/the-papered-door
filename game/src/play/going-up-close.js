// Moving your head towards a thing, the label on whatever you are pointing at, and reading numbers off the wall.
import * as THREE from '../../vendor/three.module.min.js';
import { middleOf, leftOf } from '../look/where-things-are.js';
import { LYING_AT } from '../look/a-slice-in-its-year.js';

const at = (drop, dx, y, z, lookY = y) => ({ from: new THREE.Vector3(middleOf(drop) + dx, y + 0.06, z), at: new THREE.Vector3(middleOf(drop) + dx, lookY, 0) });
export const standingAt = (kind, drop) => ({ safe: () => at(drop, 0.0, 1.43, 2.02), door: () => at(drop, drop > 2 ? -0.42 : 0.42, 1.5, 3.05), out: () => at(drop, drop > 2 ? -1.32 : 1.32, 1.42, 4.7), hung: () => at(drop, drop > 2 ? -0.75 : 1.4, 1.42, 4.2), read: () => at(drop, 0, 1.5, 3.1), hearth: () => at(drop, 0.3, 0.6, 2.4) })[kind]();

const TAG_HIGH = { wardrobe: 1.72, pot: 1.0, hearth: 1.12, sink: 1.3, crock: 1.2, clock: 1.72, window: 1.74, bracket: 1.68, safe: 2.02, trunk: 0.68, door: 2.2 };
export function showTag(game, offer) {
  const tags = document.getElementById('tags'), mark = offer ? `${offer.on}|${offer.words}|${offer.drop}|${offer.thing}` : '';
  if (mark === game.tagged && offer) return;
  game.tagged = mark;
  if (!offer) return void (tags.innerHTML = '');
  const loose = offer.on === 'lying', [x, y] = game.stage.onScreen(middleOf(offer.drop) + (loose ? LYING_AT[0] : 0), loose ? 0.42 : TAG_HIGH[offer.on], loose ? LYING_AT[2] : 0.3);
  const wide = tags.clientWidth, useful = offer.act !== 'look' && offer.act !== 'reread';
  tags.innerHTML = `<div class="tag${useful ? ' do' : ''}" style="left:${Math.max(90, Math.min(wide - 90, x))}px;top:${Math.max(34, y - 8)}px">${offer.act === 'look' ? `${offer.title}${offer.words === 'Look' ? '' : `: ${offer.words.toLowerCase()}`}` : offer.words}</div>`;
  const tag = tags.firstChild, half = tag.offsetWidth / 2 + 8; // a long label by the wall stays in the room
  tag.style.left = `${Math.max(half, Math.min(wide - half, x))}px`;
}

export function readWhatIsLeft(game, offer) {
  const el = document.getElementById('closeup');
  showTag(game, null); game.reading = 1; game.stage.look(standingAt('read', offer.drop));
  el.className = 'open'; el.innerHTML = `<div class="big"><small>${{ clock: 'hour, minute, day', window: 'only the Indian ink is left', bracket: 'written in grease' }[offer.on]}</small>${game.session.room.code.join(' · ')}<small>click to step back</small></div>`;
  setTimeout(() => (el.onclick = () => { el.onclick = null; if (game.reading) game.stepBack(); }), 350);
}
export const ringAround = (game, drop, x, y, r) => { const [a, b] = game.stage.onScreen(leftOf(drop) + x, y, 0); return `<div class="ring" style="left:${a}px;top:${b}px;width:${r}px;height:${r}px"></div>`; };
