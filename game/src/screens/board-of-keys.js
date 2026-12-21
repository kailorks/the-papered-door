import { openScreen, sheet } from './open-and-shut.js';
import { FLOORS, ROOMS_A_FLOOR, FLOOR_NAMES, numberOnTheDoor } from '../house/ninety-six-rooms.js';
import { marksFor } from './what-is-kept.js';

const key = (i) => { const m = marksFor(i); return `<button data-go="room" data-room="${i}" class="${m[0] ? 'out' : ''}">${numberOnTheDoor(i)}<div class="dots">${m.map((on) => `<i class="${on ? 'on' : ''}"></i>`).join('')}</div></button>`; };
export function boardOfKeys({ enter, back }) {
  const floors = Array.from({ length: FLOORS }, (_, f) => `<div class="floor"><span>${FLOOR_NAMES[f]}</span>${Array.from({ length: ROOMS_A_FLOOR }, (_, r) => key(f * ROOMS_A_FLOOR + r)).join('')}</div>`);
  openScreen('sheet', sheet('Mrs Pell\'s key board', `<div class="keys">${floors.join('')}</div>`), { close: back, room: (b) => enter(+b.dataset.room) });
}
