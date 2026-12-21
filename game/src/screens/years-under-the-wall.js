// One cell under each drop: which year it is showing, what stands there, and the two buttons that change it.
import { YEARS, everyDrop } from '../rules/the-four-papers.js';
import { canTear, canPaste } from '../rules/tear-and-paste.js';
import { whatStandsIn } from '../rules/what-can-be-done-here.js';
import { groundOf } from '../paper/print-a-drop.js';

const SAYS = { begun: 'left here', working: 'not ready yet', done: '<span class="ready">ready now</span>', gone: 'too late here', emptied: 'taken' };

export function yearsUnderTheWall(el, session, now, onPull) {
  const { room, state } = session, read = (o) => o.act === 'reread';
  el.innerHTML = everyDrop.map((d) => {
    const layer = state.shows[d], offer = whatStandsIn(room, state, d), loose = room.lying.some((l) => l.drop === d && l.layer === layer && !state.taken.includes(l.thing));
    const says = (read(offer) ? 'read' : SAYS[offer.far]) ?? (loose ? '<span class="ready">on the floor</span>' : { late: 'too new', gas: 'no gas here' }[offer.why] ?? '');
    return `<div class="drop${d === now ? ' now' : ''}" style="--tint:${groundOf(layer, room.papers[layer])}" data-drop="${d}">
      <span class="year">${YEARS[layer]}</span><span class="what"><b>${offer.title}</b>${says}</span>
      <span class="pull"><button data-by="paste" title="Paste it up (one paper newer)" ${canPaste(state, d) ? '' : 'disabled'}>▲</button><button data-by="tear" title="Tear it down (one paper older)" ${canTear(state, d) ? '' : 'disabled'}>▼</button></span></div>`;
  }).join('');
  el.onclick = (e) => { const b = e.target.closest('button'), d = e.target.closest('.drop'); if (d) onPull(+d.dataset.drop, b?.dataset.by); };
}
