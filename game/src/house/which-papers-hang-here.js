// Sixteen wallpapers, four to a year. Each room hangs one from each.
export const PAPERS = [
  ['wren', 'swallow', 'heron', 'magpie'],
  ['cabbage-rose', 'trellis', 'fern', 'ribbon'],
  ['sputnik', 'half-moon', 'kite', 'bubble'],
  ['woodchip', 'pinstripe', 'dapple', 'grid'],
];
export const PAPER_COUNT = PAPERS.flat().length;

export function papersFor(i, chance) {
  return PAPERS.map((year, layer) => year[(i + layer * chance.below(4)) % 4]);
}
