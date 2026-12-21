// You clicked a thing. This decides what that means, given what is in your hand.
import { whatYouNotice } from './what-you-notice.js';
import { SLOW_WORKS } from '../rules/slow-works.js';
import { YEARS } from '../rules/the-four-papers.js';
import { THINGS, nameOf } from '../rules/things-you-can-carry.js';

export function doWhatYouAsked(game, offer) {
  const { session } = game, { state, room } = session, layer = state.shows[offer.drop], year = YEARS[layer];
  const look = () => { const words = whatYouNotice(offer, layer, state); game.think(words); session.note(`${offer.title}, ${year}`, words); };
  if (offer.needs && session.hand !== offer.needs) { look(); return; }
  switch (offer.act) {
    case 'take': game.perform(offer, 'take'); game.think(THINGS[offer.thing].say, 'good'); session.note(`${nameOf(offer.thing)}, ${year}`, THINGS[offer.thing].say); break;
    case 'leave': game.perform(offer, 'leave'); game.think(`${SLOW_WORKS[offer.on].leave} Now paste the paper back up.`, 'good'); session.note(`Left in ${year}`, SLOW_WORKS[offer.on].leave); break;
    case 'collect': game.perform(offer, 'take'); game.think(`${SLOW_WORKS[offer.on].done} ${nameOf(room.gives[offer.on])}.`, 'good'); session.note(`${offer.title}, ${year}`, SLOW_WORKS[offer.on].done); break;
    case 'read': game.perform(offer, 'read'); session.note(`${offer.title}, ${year}`, `${SLOW_WORKS[offer.on].done} ${room.code.join(', ')}.`); game.read(offer); break;
    case 'reread': game.read(offer); break;
    case 'unlock': { const got = game.perform(offer, 'unlock'); game.think(`The lid comes up. ${got.map(nameOf).join(' and ')}.`, 'good'); break; }
    case 'fit': game.perform(offer, 'drop'); game.think(`It fits. ${room.doorNeeds.every((t) => game.session.state.fitted.includes(t)) ? 'Now the wheels.' : 'It wants its other half.'}`, 'good'); break;
    case 'dial': game.goTo('safe', offer.drop); break;
    case 'wheels': game.goTo('door', offer.drop); break;
    default: look();
  }
}
