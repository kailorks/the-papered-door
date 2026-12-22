// Sixteen wallpapers hang in this house, four to a year. Every one you strip goes in the book.
import { printADrop } from '../paper/print-a-drop.js';
import { PAPERS, PAPER_COUNT } from '../house/which-papers-hang-here.js';
import { YEARS } from '../rules/the-four-papers.js';
import { keptPapers } from './what-is-kept.js';

const scraps = new Map();
function scrap(kind, layer) {
  if (!scraps.has(kind)) {
    const papers = []; papers[layer] = kind;
    const sheet = printADrop({ index: 1, papers, birds: [] }, 1, layer), c = document.createElement('canvas'); c.width = 240; c.height = 150;
    c.getContext('2d').drawImage(sheet.image, 60, 190, 400, 250, 0, 0, 240, 150); scraps.set(kind, c.toDataURL('image/jpeg', 0.85));
  }
  return scraps.get(kind);
}

export function sampleBook() {
  const kept = keptPapers();
  return `<div class="samples"><h3>Sample book <small>${kept.length} of ${PAPER_COUNT} wallpapers</small></h3><div>${PAPERS.map((year, layer) => `<figure><figcaption>${YEARS[layer]}</figcaption>${year.map((kind) => (kept.includes(kind) ? `<i style="background-image:url(${scrap(kind, layer)})"></i>` : '<i class="none"></i>')).join('')}</figure>`).join('')}</div></div>`;
}
