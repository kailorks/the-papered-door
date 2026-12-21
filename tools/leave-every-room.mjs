// Walks out of all ninety-six rooms by the rules alone and writes each room's par into the game.
//   node tools/leave-every-room.mjs
import { writeFileSync } from 'node:fs';
import { dealARoom } from '../game/src/house/deal-a-room.js';
import { ROOMS } from '../game/src/house/ninety-six-rooms.js';
import { shortestWayOut } from '../game/src/house/shortest-way-out.js';
import { walkIn } from '../game/src/rules/do-it.js';

const pars = [], shapes = new Set();
const t0 = Date.now();
for (let i = 0; i < ROOMS; i++) {
  const room = dealARoom(i), way = shortestWayOut(room, walkIn());
  if (!way) { console.log('NO WAY OUT of', room.number, room); process.exitCode = 1; continue; }
  pars.push(way.length);
  shapes.add(JSON.stringify([room.bays, room.gives, room.lying, room.wheels, room.code]));
}
writeFileSync('game/src/house/fewest-moves-for-each-room.js', `// Written by tools/leave-every-room.mjs, which walked out of every one of these rooms. The fewest moves each can be left in.\nexport const FEWEST_MOVES = [\n${Array.from({ length: 8 }, (_, f) => '  ' + pars.slice(f * 12, f * 12 + 12).join(', ')).join(',\n')},\n];\n`);
console.log(`${pars.length} of ${ROOMS} rooms left, ${shapes.size} different, ${Math.min(...pars)} to ${Math.max(...pars)} moves, ${Date.now() - t0} ms`);
if (process.argv[2]) { const r = dealARoom(+process.argv[2]); console.log(r, shortestWayOut(r, walkIn()).map((d) => `${d.act}${d.drop}`).join(' ')); }
