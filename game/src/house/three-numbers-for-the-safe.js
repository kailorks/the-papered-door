// The safe's three numbers, in the shape the thing that tells you them could really show.
export const DIAL_MARKS = 40;

export function numbersToldBy(teller, chance) {
  for (;;) {
    const code = teller === 'clock'
      ? [1 + chance.below(12), 5 * (1 + chance.below(7)), 1 + chance.below(31)]
      : [1 + chance.below(39), 1 + chance.below(39), 1 + chance.below(39)];
    if (Math.abs(code[0] - code[1]) > 2 && Math.abs(code[1] - code[2]) > 2) return code;
  }
}
