// The marks you have earned, kept in this browser.
const SHELF = 'the-papered-door/marks';
let marks = {};
try { marks = JSON.parse(localStorage.getItem(SHELF)) ?? {}; } catch { marks = {}; }

export const marksFor = (i) => marks[i] ?? [false, false, false];
export const roomsLeft = () => Object.values(marks).filter((m) => m[0]).length;
export const marksEarned = () => Object.values(marks).flat().filter(Boolean).length;
export function keepMarks(i, now) {
  marks[i] = marksFor(i).map((had, k) => had || now[k]);
  try { localStorage.setItem(SHELF, JSON.stringify(marks)); } catch { /* private window: nothing is kept */ }
}
const BOOK = 'the-papered-door/papers';
let papers = [];
try { papers = JSON.parse(localStorage.getItem(BOOK)) ?? []; } catch { papers = []; }
export const keptPapers = () => papers;
/** Puts the wallpapers you stripped in the sample book. */
export function keepPapers(kinds) {
  papers = [...new Set([...papers, ...kinds])];
  try { localStorage.setItem(BOOK, JSON.stringify(papers)); } catch { /* private window: nothing is kept */ }
}
/** The next room nobody has got out of yet. */
export const nextRoom = (total) => { for (let i = 0; i < total; i++) if (!marksFor(i)[0]) return i; return 0; };
