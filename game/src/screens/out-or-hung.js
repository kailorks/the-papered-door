// The four ways a room ends, and the whole chain laid out once you have closed it.
import { openScreen } from './open-and-shut.js';
import { clockFace } from './the-top-line.js';
import { sampleBook } from './the-sample-book.js';
import { chainOfClues } from './the-worksheet.js';
import { ENDINGS, HOW_MANY_ENDINGS } from '../rules/four-ways-it-ends.js';
import { ROOMS } from '../house/ninety-six-rooms.js';

export function outOrHung(session, { again, next, board, portraits, side }) {
  const out = session.over === 'out', [time, few, clean] = session.marks, { room, state } = session, end = ENDINGS[session.ending];
  const tally = [[clockFace(session.elapsed), session.untimed ? 'in the room' : `of ${room.minutes} minutes`], [state.moves, `moves, fewest ${session.par}`], [state.wrong, state.wrong === 1 ? 'wrong number' : 'wrong numbers'], [`${Math.round(session.pattern * 100)}%`, 'of you is paper']];
  openScreen(`end ${session.over} ${side}`, `<div class="board"><p class="which">Room ${room.number}, ending ${end.number} of ${HOW_MANY_ENDINGS}</p><h1>${end.title}</h1>
    <p class="lead">${end.words}</p>
    <div class="tally">${tally.map(([n, w]) => `<div><b>${n}</b>${w}</div>`).join('')}</div>
    ${out ? `<div class="marks3"><span class="${time ? 'on' : ''}">Before the paste set</span><span class="${few ? 'on' : ''}">${Math.ceil(session.par * 1.17)} moves or fewer</span><span class="${clean ? 'on' : ''}">Nothing guessed</span></div>` : ''}
    <div class="solved">${chainOfClues(session, portraits)}</div>
    ${sampleBook()}<nav>${out ? `<button data-go="next">Next room</button>` : ''}<button data-go="again">${out ? 'Again' : 'Strip it again'}</button><button data-go="board">Key board</button></nav></div>`,
  { again, board, next: () => next((room.index + 1) % ROOMS) });
}
