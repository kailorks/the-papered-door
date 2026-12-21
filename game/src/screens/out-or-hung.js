// The two ways a room ends.
import { openScreen } from './open-and-shut.js';
import { clockFace } from './the-top-line.js';
import { OUT, HUNG } from '../play/story-of-the-house.js';
import { SLOW_WORKS } from '../rules/slow-works.js';
import { YEARS } from '../rules/the-four-papers.js';
import { nameOf } from '../rules/things-you-can-carry.js';
import { ROOMS } from '../house/ninety-six-rooms.js';

/** What the room was hiding, in the order the years let go of it. */
function whatTimeDid({ room, state }) {
  return Object.entries(state.left).map(([w, from]) => {
    const work = SLOW_WORKS[w], got = work.code ? `three numbers: ${room.code.join(', ')}` : `the ${nameOf(room.gives[w]).toLowerCase()}`;
    return `<div><b>${YEARS[from]}</b><span>${work.leave} By ${YEARS[from + work.after]}: ${got}.</span></div>`;
  }).join('') + `<div><b>1911</b><span>The birds that faced the wrong way: ${room.wheels.map((x) => x.row).join(', ')} down from the ceiling.</span></div>`;
}

/** A scrap of each paper you stripped, with its year. */
function fourPapers(room, printed) {
  return `<div class="papers">${YEARS.map((year, layer) => { const from = printed(layer), c = document.createElement('canvas'); c.width = 300; c.height = 190; c.getContext('2d').drawImage(from, 40, 130, 500, 316, 0, 0, 300, 190); return `<figure style="background-image:url(${c.toDataURL('image/jpeg', 0.85)})"><figcaption>${year}</figcaption></figure>`; }).join('')}</div>`;
}

export function outOrHung(session, { again, next, board, printed }) {
  const out = session.over === 'out', [time, few, clean] = session.marks, { room, state } = session;
  const tally = [[clockFace(session.elapsed), session.untimed ? 'in the room' : `of ${room.minutes} minutes`], [state.moves, `moves, fewest ${session.par}`], [state.wrong, state.wrong === 1 ? 'wrong number' : 'wrong numbers'], [`${Math.round(session.pattern * 100)}%`, 'of you was pattern']];
  openScreen(`end ${session.over}`, `<div class="board"><h1>${out ? 'Out, by the papered door' : 'You are in the pattern'}</h1>
    <p class="lead">${out ? OUT[room.index % OUT.length] : HUNG[room.index % HUNG.length]}</p>
    <div class="tally">${tally.map(([n, w]) => `<div><b>${n}</b>${w}</div>`).join('')}</div>
    ${out ? `<div class="marks3"><span class="${time ? 'on' : ''}">Out before the paste set</span><span class="${few ? 'on' : ''}">No more than ${Math.ceil(session.par * 1.17)} moves</span><span class="${clean ? 'on' : ''}">Nothing guessed, nothing asked</span></div><div class="chain">${whatTimeDid(session)}</div>` : ''}
    ${fourPapers(room, printed)}<nav>${out ? `<button data-go="next">Next room</button>` : ''}<button data-go="again">${out ? 'Again' : 'Strip it again'}</button><button data-go="board">Key board</button></nav></div>`,
  { again, board, next: () => next((room.index + 1) % ROOMS) });
}
