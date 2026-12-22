import { openScreen, sheet } from './open-and-shut.js';

const RULES = [
  ['#2f6148', 'Tear it down', 'Drag down on any drop of wallpaper. That slice of the room goes back to the year the paper underneath was hung: 1987, 1962, 1938, 1911.'],
  ['#a04e4e', 'Leave it to the years', 'Hold a thing from your inventory and leave it in an old year. Then drag up to paste the paper back, and find out what time did with it. Too late, and somebody has tidied up.'],
  ['#d8942a', 'Match the years', 'Gas runs from the meter only through drops that show the same year. The pipe under the cornice glows as far as it has got.'],
  ['#7f8c9b', 'Read the walls', 'The trunk wants a key, the safe wants three numbers, and the door in the 1911 paper wants you to look at the birds.'],
];
const KEYS = [['← →', 'choose a drop'], ['↓', 'tear it down'], ['↑', 'paste it up'], ['Enter', 'take, use, look'], ['1 to 4', 'hold a thing'], ['N', 'notebook'], ['H', 'hint, once stalled'], ['M', 'sound'], ['Wheel', 'tear or paste'], ['Click', 'take, use, look'], ['Esc', 'step back'], ['K', 'key board']];
export function howItWorks(back) {
  openScreen('sheet', sheet('How it works', `<div class="rules">${RULES.map(([c, t, w]) => `<div style="--c:${c}"><b>${t}</b>${w}</div>`).join('')}</div><div class="controls">${KEYS.map(([k, w]) => `<span><kbd>${k}</kbd>${w}</span>`).join('')}</div>`), { close: back });
}
