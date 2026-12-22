// Sets the running game to a moment worth photographing. Everything here is reached by playing deeds through the rules.
import { stepsOnwards, walk, shortestWayOut } from '../house/shortest-way-out.js';
import { SCENES } from './scenes.js';

/** Plays the room by its shortest way out until `stop` says so. */
export function playUntil(game, stop) {
  const { session } = game;
  for (const deed of shortestWayOut(session.room, session.state)) { if (stop(session, deed)) break; session.do(deed); }
}
/** Tears and pastes to a wall you ask for, by the same rules a player has. */
export function showYears(game, shows) {
  const { session } = game;
  shows.forEach((want, drop) => { while (session.state.shows[drop] !== want) session.do({ act: session.state.shows[drop] > want ? 'tear' : 'paste', drop }); });
}
export { stepsOnwards, walk };

export async function setUp(game, name, q) {
  document.body.classList.add('still'); // nothing half faded in a photograph
  await SCENES[name](game, q);
  game.stage.eye.from.copy(game.stage.goal.from); game.stage.eye.at.copy(game.stage.goal.at);
  for (let i = 0; i < 4; i++) game.stage.draw(0);
  game.numbers.stick();
  document.body.dataset.ready = 'yes';
}
