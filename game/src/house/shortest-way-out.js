// Finds the fewest moves out of a room from wherever you are, using only the rules in rules/. It sets each room's par,
// proves each room can be left, and is what the hints read.
import { whatStandsIn } from '../rules/what-can-be-done-here.js';
import { doIt } from '../rules/do-it.js';
import { SLOW_WORKS, isSlowWork } from '../rules/slow-works.js';
import { dropsBetween } from '../rules/gas-needs-one-year.js';
import { TOP } from '../rules/the-four-papers.js';

const runAt = (room, drop, layer) => dropsBetween(room.meter, drop).map((d) => [d, layer]);

/** Every next step that gets anywhere, each with the drops it needs showing which paper. */
export function stepsOnwards(room, state, seen) {
  const steps = [], want = (deed, ...needs) => steps.push({ deed, needs });
  for (const l of room.lying) if (!state.taken.includes(l.thing)) want({ act: 'take', drop: l.drop, thing: l.thing }, [l.drop, l.layer]);
  room.bays.forEach((fixture, drop) => {
    if (isSlowWork(fixture)) {
      const work = SLOW_WORKS[fixture], from = state.left[fixture];
      if (from === undefined && state.pocket.includes(work.needs)) {
        for (let layer = 0; layer + work.after <= TOP && !(work.gas && layer > 1); layer++) want({ act: 'leave', drop, needs: work.needs }, ...(work.gas ? runAt(room, drop, layer) : [[drop, layer]]));
      } else if (from !== undefined && work.code && !state.read.code) {
        for (let layer = from + work.after; layer <= TOP; layer++) want({ act: 'read', drop }, [drop, layer]);
      } else if (from !== undefined && !work.code && !state.collected[fixture]) want({ act: 'collect', drop }, [drop, from + work.after]);
    }
    if (fixture === 'trunk' && state.opened.trunk === undefined && state.pocket.includes('key')) for (const layer of [1, 2]) want({ act: 'unlock', drop, needs: 'key' }, [drop, layer]);
    if (fixture === 'safe' && state.opened.safe === undefined && state.read.code) for (const layer of [1, 2]) want({ act: 'dial', drop }, [drop, layer]);
    if (fixture === 'door') {
      const next = room.doorNeeds.find((t) => !state.fitted.includes(t));
      if (next && state.pocket.includes(next)) want({ act: 'fit', drop, needs: next }, [drop, 0]);
      if (!next) want({ act: 'wheels', drop }, ...runAt(room, drop, 0), ...room.wheels.filter((w) => !seen[w.drop]).map((w) => [w.drop, 0]));
    }
  });
  return steps;
}

/** Does the tearing and pasting a step needs, then the step. Remembers which drops have ever shown 1911. */
export function walk(room, state, seen, step) {
  const deeds = [], see = [...seen];
  for (const [drop, layer] of step.needs) {
    while (state.shows[drop] !== layer) {
      const deed = { act: state.shows[drop] > layer ? 'tear' : 'paste', drop };
      state = doIt(room, state, deed);
      deeds.push(deed);
      if (state.shows[drop] === 0) see[drop] = true;
    }
  }
  const offered = whatStandsIn(room, state, step.deed.drop);
  if (step.deed.act !== 'take' && offered.act !== step.deed.act) return null; // the rules say no
  deeds.push(step.deed);
  return { state: doIt(room, state, step.deed), seen: see, deeds };
}

export function shortestWayOut(room, start, startSeen) {
  const seen0 = startSeen ?? start.shows.map((l) => l === 0);
  const rows = [[{ state: start, seen: seen0, deeds: [] }]], been = new Set();
  for (let cost = 0; cost < 200; cost++) {
    for (const here of rows[cost] ?? []) {
      if (here.state.opened.door !== undefined) return here.deeds;
      const { moves, wrong, ...rest } = here.state, mark = JSON.stringify([rest, here.seen]);
      if (been.has(mark)) continue;
      been.add(mark);
      for (const step of stepsOnwards(room, here.state, here.seen)) {
        const next = walk(room, here.state, here.seen, step);
        if (next) (rows[cost + next.deeds.length] ??= []).push({ ...next, deeds: [...here.deeds, ...next.deeds] });
      }
    }
    rows[cost] = null;
  }
  return null;
}
