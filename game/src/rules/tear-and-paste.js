// The two things you can do to a drop of wallpaper.
import { OLDEST, TOP } from './the-four-papers.js';

export const canTear = (state, drop) => state.shows[drop] > OLDEST;
export const canPaste = (state, drop) => state.shows[drop] < TOP;

const showing = (state, drop, by) => ({ ...state, moves: state.moves + 1, shows: state.shows.map((l, i) => (i === drop ? l + by : l)) });
/** Tear a drop down: that slice of the room goes back to the paper before. */
export const tear = (state, drop) => showing(state, drop, -1);
/** Paste it up again: that slice comes forward one paper, with whatever you left there grown old. */
export const paste = (state, drop) => showing(state, drop, +1);
