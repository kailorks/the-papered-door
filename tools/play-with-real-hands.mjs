// Plays rooms in the real page with a real mouse and keyboard, from the title to the last card.
//   node tools/play-with-real-hands.mjs [room index ...]      (default 0 and 77)
import { openBrowser, pause } from './a-browser-with-no-window.mjs';
import { dealARoom } from '../game/src/house/deal-a-room.js';
import { shortestWayOut } from '../game/src/house/shortest-way-out.js';
import { doIt, walkIn } from '../game/src/rules/do-it.js';

const rooms = process.argv.slice(2).map(Number), b = await openBrowser();
let failed = 0;
const check = (what, ok, more = '') => { if (!ok) failed++; console.log(ok ? 'ok  ' : 'FAIL', what, more); };
const drag = async (x, y, dy) => { await b.point('mousePressed', x, y); await b.point('mouseMoved', x, y + dy / 2, { buttons: 1 }); await b.point('mouseMoved', x, y + dy, { buttons: 1 }); await b.point('mouseReleased', x, y + dy); };
const click = async (x, y) => { await b.point('mouseMoved', x, y); await b.point('mousePressed', x, y); await b.point('mouseReleased', x, y); };
const press = (sel) => b.ask(`(() => { const r = document.querySelector(${JSON.stringify(sel)})?.getBoundingClientRect(); return r && [r.x + r.width / 2, r.y + r.height / 2]; })()`).then((at) => at && click(...at));
/** The middle of what we want to click, found the way the game itself finds it (the view sways a little with the mouse, so never the edge). */
const pixelOf = (drop, want) => b.ask(`(() => { const box = document.getElementById('room').getBoundingClientRect(), all = []; for (let y = 92; y < 564; y += 14) for (let x = ${drop} * 206 + 24; x < ${drop} * 206 + 226; x += 13) { const u = game.pointing.under({ clientX: x, clientY: y }); if (u.drop === ${drop} && (${want})(u)) all.push([x, y]); } if (!all.length) return null; const mx = all.reduce((s, p) => s + p[0], 0) / all.length, my = all.reduce((s, p) => s + p[1], 0) / all.length; return all.sort((p, q) => Math.hypot(p[0] - mx, p[1] - my) - Math.hypot(q[0] - mx, q[1] - my))[0]; })()`);
const still = () => b.waitFor('game.tearingNow.size === 0', 5);
const back = () => b.waitFor('game.stage.goal === game.stage.home && !game.stage.gliding()', 8); // the camera is home from a close look

async function playRoom(i) {
  const room = dealARoom(i), way = shortestWayOut(room, walkIn()), name = `room ${room.number}`;
  await b.ask(`game.enter(${i})`);
  await pause(200);
  let should = walkIn(), last = 'walking in';
  for (const deed of way) {
    const { act, drop } = deed, is = JSON.parse(await b.ask('JSON.stringify(game.session.state)'));
    if (JSON.stringify([is.shows, is.pocket, is.fitted]) !== JSON.stringify([should.shows, should.pocket, should.fitted])) { check(`${name}: after ${last}`, false, JSON.stringify([is, should])); return; }
    should = doIt(room, should, deed); last = `${act} at drop ${drop + 1}`;
    if (act === 'tear' || act === 'paste') { await drag(drop * 206 + 125, 330, act === 'tear' ? 90 : -90); await still(); continue; }
    if (act === 'wheels') for (const w of room.wheels) { const at = await pixelOf(w.drop, '(u) => u.bird'); if (at) await click(...at); check(`${name}: the wrong-way bird over drop ${w.drop + 1} can be clicked`, at && (await b.ask(`game.session.birds[${w.drop}]`)) === w.row); }
    if (deed.needs) await b.ask(`game.session.hand === '${deed.needs}' || game.hold('${deed.needs}')`);
    const at = await pixelOf(drop, act === 'take' ? '(u) => u.offer?.on === "lying"' : '(u) => u.offer && u.offer.on !== "lying"');
    if (!at) { check(`${name}: ${act} at drop ${drop + 1} can be reached`, false); return; }
    await click(...at);
    if (act === 'read') { await pause(500); await b.press('Escape', 'Escape'); await back(); await pause(400); }
    if (act === 'dial') {
      await b.waitFor('game.near');
      let turned = 0;
      for (const [k, n] of room.code.entries()) { const way = k % 2 ? -1 : 1, from = ((turned % 40) + 40) % 40; let by = way > 0 ? (n - from + 40) % 40 : (from - n + 40) % 40; if (!by) by = 40; turned += way * by; for (let s = 0; s < by; s++) await b.press(way > 0 ? 'ArrowRight' : 'ArrowLeft', way > 0 ? 'ArrowRight' : 'ArrowLeft'); }
      await b.press('Enter', 'Enter'); await b.waitFor('!game.near', 6); await back(); await pause(400);
    }
    if (act === 'wheels') { await b.waitFor('game.near'); for (const w of room.wheels) { for (let s = 1; s < w.row; s++) await b.press('ArrowUp', 'ArrowUp'); await b.press('ArrowRight', 'ArrowRight'); } await b.press('Enter', 'Enter'); }
  }
  check(`${name}: out by the papered door`, await b.waitFor("document.querySelector('#screen.end.out')", 8), `${await b.ask('game.session.state.moves')} moves, fewest ${way.length}, marks ${await b.ask('game.session.marks.join()')}, ${await b.ask('JSON.stringify([game.wheelsAt, game.session.room.wheels.map((w) => w.row), game.session.state.wrong, !!game.near, game.session.state.fitted, document.getElementById("thought").textContent])')}`);
}

await b.open();
check('the title comes up', await b.waitFor("document.body.dataset.ready === 'yes' && document.querySelector('#screen.title')"));
if (!rooms.length) {
  await press('[data-go=rules]'); check('how it works opens', await b.waitFor("document.querySelector('.rules')", 3)); await b.press('Escape', 'Escape');
  await press('[data-go=board]'); check('the key board has 96 keys', (await b.ask("document.querySelectorAll('.keys button').length")) === 96); await press('.close');
  await press('[data-go=enter]'); check('room 101 starts', await b.waitFor('game.playing', 3));
  await b.press('ArrowRight', 'ArrowRight'); await b.press('ArrowDown', 'ArrowDown'); await still(); check('the down arrow tears a drop', await b.ask('game.session.state.shows.includes(2)'));
  await b.press('ArrowUp', 'ArrowUp'); await still(); check('the up arrow pastes it back', await b.ask('game.session.state.shows.every((l) => l === 3)'));
  await b.press('KeyH'); check('no hint before the room stalls', (await b.ask('game.session.hints')) === 0);
  await b.ask('game.session.quiet = 99'); await b.press('KeyH'); check('a hint once it has', (await b.ask('game.session.hints')) === 1, await b.ask("document.getElementById('thought').textContent"));
  await b.ask('game.session.elapsed = 1e5'); check('the paste sets', await b.waitFor("document.querySelector('#screen.end.hung')", 5));
  check('frames', true, `${await b.ask('new Promise((ok) => { let n = 0; const t = performance.now(), f = () => { n++; performance.now() - t < 1500 ? requestAnimationFrame(f) : ok(Math.round(n / 1.5)); }; f(); })')} a second`);
}
for (const i of rooms) await playRoom(i);
check('nothing complained', b.trouble.length === 0, [...new Set(b.trouble)].join(' | ').slice(0, 900));
await b.close();
console.log(failed ? `${failed} FAILED` : 'all good'); process.exitCode = failed ? 1 : 0;
