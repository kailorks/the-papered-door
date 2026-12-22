// Everything that fits in your pockets: what it is called, and what you think when you hold it.
export const THINGS = {
  moths: { name: 'Box of moths', say: 'A matchbox that ticks. Clothes moths, alive and hungry.' },
  acorn: { name: 'Acorn', say: 'Green and heavy. It wants earth and a few decades.' },
  biscuit: { name: 'Ship biscuit', say: 'Too hard for you. Mice have more patience.' },
  tap: { name: 'Tap handle', say: 'A brass tap handle. It has never once turned off properly.' },
  vinegar: { name: 'Jar of vinegar', say: 'Sharp enough to strip brass, if it is given the years.' },
  winder: { name: 'Clock key', say: 'Winds an eight-day clock. After that it is on its own.' },
  bill: { name: 'Racing bill', say: 'Cheap ink, but three numbers are gone over in Indian ink.' },
  mantle: { name: 'Gas mantle', say: 'A little sock of ash. Lit and left, it will smoke for years.' },
  key: { name: 'Trunk key', say: 'Flat steel, stamped T.C.' },
  knob: { name: 'Door knob', say: 'White china, with a square hole where a spindle goes.' },
  spindle: { name: 'Spindle', say: 'A square iron bar. A door knob is no use without one.' },
};

export const nameOf = (thing) => THINGS[thing]?.name ?? thing;
