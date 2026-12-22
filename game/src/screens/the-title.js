import { openScreen } from './open-and-shut.js';
import { countsLine } from './true-counts.js';
import { nextRoom, roomsLeft, marksEarned } from './what-is-kept.js';
import { ROOMS, numberOnTheDoor, todaysRoom } from '../house/ninety-six-rooms.js';
import { OPENING } from '../play/story-of-the-house.js';

export function theTitle({ enter, board, rules, resume }) {
  const next = nextRoom(ROOMS), today = todaysRoom();
  openScreen('title', `<div class="board"><h1>The Papered Door</h1>
    <p class="lead">Tear the wallpaper. Under it, it is still 1911.</p>
    <p class="small">${OPENING[1]} ${OPENING[2]}</p>
    <nav>${resume ? `<button data-go="resume">Back to room ${resume.number} <small>as you left it</small></button>` : ''}<button data-go="enter">Room ${numberOnTheDoor(next)} <small>${roomsLeft() ? 'carry on' : 'start here'}</small></button>
    <button data-go="board">Ninety-six rooms <small>${roomsLeft()} done, ${marksEarned()} marks</small></button>
    <button data-go="today">Today's room <small>${numberOnTheDoor(today)}</small></button>
    <button data-go="slow">No clock <small>the paste stays wet</small></button>
    <button data-go="rules">How it works</button></nav>
    <p class="foot">${countsLine()}</p></div>`,
  { resume: () => resume.go(), enter: () => enter(next), today: () => enter(today), slow: () => enter(next, { untimed: true }), board, rules });
}
