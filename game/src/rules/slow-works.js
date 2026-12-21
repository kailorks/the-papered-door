// The slow works: things time will do for you if you leave it something to do them with.
//   needs   what you leave there          after   how many papers later it is done
//   first   the oldest paper it stands in  code    true when what it leaves you is a number to read, not a thing to take
//   rows    how far down the birds show above it (the furniture hides the rest); sides: only its outer birds show
export const SLOW_WORKS = {
  wardrobe: {
    title: 'Wardrobe', needs: 'moths', after: 1, rows: 3,
    leave: 'You open the matchbox inside the coat.',
    done: 'The moths have been through the coat. Something fell out of the lining.',
    ledger: ['moths let in', 'coat eaten open', 'swept up'],
  },
  pot: {
    title: 'Oak pot', needs: 'acorn', after: 2, rows: 4,
    leave: 'You press the acorn into the earth.',
    done: 'The oak has split the pot. Something was baked into the clay.',
    ledger: ['acorn planted', 'oak splits pot', 'cleared away'],
  },
  hearth: {
    title: 'Hearth', needs: 'biscuit', after: 1, rows: 4,
    leave: 'You push the biscuit into the crack by the grate.',
    done: 'Mice have opened the crack and dragged out what was behind it.',
    ledger: ['biscuit left', 'mice drag it out', 'bricked up'],
  },
  sink: {
    title: 'Sink', needs: 'tap', after: 1, rows: 4,
    leave: 'You fit the handle. The tap begins to drip on the plaster.',
    done: 'The damp has brought the plaster down. There was a hole behind it.',
    ledger: ['tap left on', 'plaster falls', 'made good'],
  },
  crock: {
    title: 'Pickling jar', needs: 'vinegar', after: 1, rows: 4,
    leave: 'You pour the vinegar over the green lump in the jar.',
    done: 'The vinegar has eaten the green away. It was never a lump.',
    ledger: ['vinegar poured', 'green eaten off', 'thrown out'],
  },
  clock: {
    title: 'Wall clock', needs: 'winder', after: 1, rows: 3, code: true,
    leave: 'You wind it full. It will run eight days and then stop for good.',
    done: 'It ran down and nobody wound it again. Hour, minute, day.',
    ledger: ['clock wound', 'stopped at a time', 'still stopped'],
  },
  window: {
    title: 'Window', needs: 'bill', after: 1, rows: 3, code: true, sides: true,
    leave: 'You stand the racing bill on the sill, in the sun.',
    done: 'The sun has bleached the bill. Only the Indian ink is left.',
    ledger: ['bill in the sun', 'bleached bare', 'still there'],
  },
  bracket: {
    title: 'Gas bracket', needs: 'mantle', after: 1, rows: 4, code: true, gas: true, sides: true,
    leave: 'You fit the mantle and light it. It smokes.',
    done: 'Years of soot, except where a greasy finger once wrote.',
    ledger: ['gas left lit', 'soot shows it', 'still black'],
  },
};

export const TAKES = Object.keys(SLOW_WORKS).filter((w) => !SLOW_WORKS[w].code);
export const TELLS = Object.keys(SLOW_WORKS).filter((w) => SLOW_WORKS[w].code);
export const isSlowWork = (fixture) => fixture in SLOW_WORKS;

/** Where a slow work has got to in a given paper: untouched, begun, working, done, gone. */
export function howFar(state, fixture, layer) {
  const work = SLOW_WORKS[fixture], from = state.left[fixture];
  if (from === undefined) return 'untouched';
  if (layer < from) return 'untouched';
  if (layer === from) return 'begun';
  if (layer < from + work.after) return 'working';
  if (work.code) return 'done';
  if (layer > from + work.after) return 'gone';
  return state.collected[fixture] ? 'emptied' : 'done';
}
