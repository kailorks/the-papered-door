// The one rule, what you are after, and how much of you is wallpaper.
import { whatYouAreAfter } from '../play/what-you-are-after.js';
import { threeLocks } from './three-locks.js';

export const clockFace = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const FIGURE = 'M12 1a5 6 0 0 1 2.6 11.200c5 1 6.400 4 6.400 8.800l1 15h-3.200l-1.300-11 .3 16 .7 21h-4.500l-2-21-2 21h-4.500l.7-21 .3-16-1.300 11h-3.200l1-15c0-4.800 1.400-7.800 6.400-8.800a5 6 0 0 1 2.600-11.200z';

export function topLine(el, session) {
  const p = session.pattern, late = session.left < 300 && !session.untimed;
  el.innerHTML = `<div class="where"><div class="motto">Tear the wallpaper. <em>Under it, it is still 1911.</em></div><p class="after"><b>The Papered Door, room ${session.room.number}</b>${whatYouAreAfter(session)}</p></div>
    ${threeLocks(session)}
    <div class="clock${late ? ' late' : ''}"><b>${session.untimed ? 'No clock' : clockFace(session.left)}</b>
      <svg viewBox="0 0 24 64"><path d="${FIGURE}" fill="#4a3d31"/><clipPath id="risen"><rect x="0" y="${64 - 62 * p}" width="24" height="64"/></clipPath><path d="${FIGURE}" fill="${late ? '#ff6a45' : '#ffc35a'}" clip-path="url(#risen)"/></svg>
      <span>${session.untimed ? 'the paste stays wet' : `you are ${Math.round(p * 100)}% paper`}</span></div>`;
}
