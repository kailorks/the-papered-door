import { openScreen, shutScreen, sheet } from './open-and-shut.js';
import { OPENING } from '../play/story-of-the-house.js';

export function theNotebook(session) {
  const notes = session.diary.length ? session.diary : OPENING.map((words, i) => ({ kind: ['Tuesday', 'After', 'The rule', 'So'][i], words }));
  openScreen('sheet', sheet(`Notebook, room ${session.room.number}`, `<div class="notes">${notes.map((n) => `<p><b>${n.kind}</b> ${n.words}</p>`).join('')}</div>`), { close: shutScreen });
}
