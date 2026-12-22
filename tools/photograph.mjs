// Photographs the running game.
//   node tools/photograph.mjs                          the four in shots.json
//   node tools/photograph.mjs '?shot=cover' out.jpg    any address to any file, in pairs
import { readFileSync, writeFileSync } from 'node:fs';
import { openBrowser, pause } from './a-browser-with-no-window.mjs';

const args = process.argv.slice(2), wanted = args.length ? args.flatMap((a, i) => (i % 2 ? [] : [{ query: a, file: args[i + 1] }])) : JSON.parse(readFileSync('shots.json', 'utf8')).map((s) => ({ query: s.query, file: `screenshots/${s.name}` }));
for (const { query, file } of wanted) {
  const browser = await openBrowser(); // a fresh one each time: six slices of room is a lot to ask of one tab after another
  await browser.open(query);
  await pause(250);
  const ready = await browser.waitFor("document.body?.dataset.ready === 'yes'", 25);
  if (!ready) { console.log(file, 'NOT READY', browser.trouble.join('\n').slice(0, 1500)); process.exitCode = 1; await browser.close(); break; }
  await pause(150);
  let quality = 95, picture = await browser.picture(quality);
  while (picture.length > 252 * 1024 && quality > 50) picture = await browser.picture((quality -= 2));
  writeFileSync(file, picture);
  console.log(file, Math.round(picture.length / 1024), 'KB at', quality);
  if (browser.trouble.length) console.log([...new Set(browser.trouble)].join('\n').slice(0, 2500));
  await browser.close();
}
