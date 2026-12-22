// How you leave decides what you leave as. The paper takes a little of you every minute.
export const ENDINGS = {
  noticed: { number: 1, title: 'Out, and the birds turn to look', words: 'You guessed nothing and asked for nothing. Behind you every bird in the 1911 paper turns its head.' },
  out: { number: 2, title: 'Out, by the papered door', words: 'The wheels drop, the knob turns, and the room lets go of you.' },
  printed: { number: 3, title: 'Out, with the pattern on you', words: 'You are out. In a strong light there are roses on the backs of your hands, and they do not wash off.' },
  hung: { number: 4, title: 'You are in the pattern', words: 'The paste has set. In the top paper, by the trunk, there is a figure with a scraper in its hand.' },
};
export const HOW_MANY_ENDINGS = Object.keys(ENDINGS).length;

export function howItEnded({ over, pattern, hints, state }) {
  if (over !== 'out') return 'hung';
  if (pattern >= 0.75) return 'printed';
  return hints + state.wrong === 0 ? 'noticed' : 'out';
}
