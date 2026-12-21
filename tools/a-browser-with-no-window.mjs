// Serves game/ and drives it in headless Chrome over the DevTools protocol, for photographs and for play-testing.
import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { existsSync, mkdtempSync, readFileSync, rmSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { extname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const game = resolve(fileURLToPath(new URL('../game', import.meta.url)));
const places = [process.env.CHROME, 'C:/Program Files/Google/Chrome/Application/chrome.exe', '/usr/bin/google-chrome', '/usr/bin/chromium', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'];
const kinds = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.woff2': 'font/woff2' };
export const pause = (ms) => new Promise((go) => setTimeout(go, ms));

function serveTheGame(trouble) {
  const server = createServer((asked, answer) => {
    const name = decodeURIComponent(new URL(asked.url, 'http://here').pathname), file = join(game, name === '/' ? 'index.html' : name);
    const there = file.startsWith(game) && existsSync(file) && statSync(file).isFile();
    if (!there && name !== '/favicon.ico') trouble.push(`not found: ${name}`);
    if (!there) return void answer.writeHead(404).end();
    answer.writeHead(200, { 'content-type': kinds[extname(file)] ?? 'application/octet-stream', 'cache-control': 'no-store' });
    answer.end(readFileSync(file));
  });
  return new Promise((ok) => server.listen(0, '127.0.0.1', () => ok(server)));
}

async function firstPage(port) {
  for (let tries = 0; tries < 120; tries++) {
    try { const page = (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).find((t) => t.type === 'page'); if (page) return page.webSocketDebuggerUrl; } catch { /* not up yet */ }
    await pause(100);
  }
  throw new Error('Chrome never opened a page');
}

export async function openBrowser({ width = 1280, height = 800 } = {}) {
  const trouble = [], server = await serveTheGame(trouble), profile = mkdtempSync(join(tmpdir(), 'papered-')), port = 9200 + Math.floor(Math.random() * 700);
  const flags = ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, `--window-size=${width},${height}`, '--use-angle=d3d11', '--ignore-gpu-blocklist', '--mute-audio', '--no-first-run', '--hide-scrollbars', '--force-device-scale-factor=1', '--autoplay-policy=no-user-gesture-required'];
  const chrome = spawn(places.find((p) => p && existsSync(p)), [...flags, 'about:blank'], { stdio: 'ignore' });
  const line = new WebSocket(await firstPage(port)), asked = new Map();
  let count = 0;
  await new Promise((ok) => line.addEventListener('open', ok, { once: true }));
  line.addEventListener('message', ({ data }) => {
    const said = JSON.parse(data), p = said.params;
    if (said.id) { asked.get(said.id)(said); asked.delete(said.id); }
    if (said.method === 'Runtime.exceptionThrown') trouble.push(p.exceptionDetails.exception?.description ?? p.exceptionDetails.text);
    if (said.method === 'Runtime.consoleAPICalled' && /error|warning/.test(p.type)) trouble.push(p.args.map((a) => a.value ?? a.description).join(' '));
  });
  const tell = (method, params = {}) => new Promise((ok) => { asked.set(++count, ok); line.send(JSON.stringify({ id: count, method, params })); });
  const ask = async (expression) => {
    const { result } = await tell('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
    if (result.exceptionDetails) throw new Error(result.exceptionDetails.exception?.description ?? result.exceptionDetails.text);
    return result.result.value;
  };
  await tell('Runtime.enable'); await tell('Page.enable');
  await tell('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: false });
  return {
    trouble, ask,
    open: (path = '') => tell('Page.navigate', { url: `http://127.0.0.1:${server.address().port}/${path}` }),
    async waitFor(expression, seconds = 25) { for (const end = Date.now() + seconds * 1000; Date.now() < end; await pause(80)) if (await ask(expression).catch(() => false)) return true; return false; },
    async picture(quality = 92) { return Buffer.from((await tell('Page.captureScreenshot', { format: 'jpeg', quality })).result.data, 'base64'); },
    async press(code, key = code.replace(/^(Key|Digit)/, '').toLowerCase()) { await tell('Input.dispatchKeyEvent', { type: 'keyDown', code, key }); await tell('Input.dispatchKeyEvent', { type: 'keyUp', code, key }); },
    point: (type, x, y, more = {}) => tell('Input.dispatchMouseEvent', { type, x, y, button: type === 'mouseMoved' && !more.buttons ? 'none' : 'left', clickCount: 1, ...more }),
    async close() { line.close(); chrome.kill(); server.close(); await pause(300); try { rmSync(profile, { recursive: true, force: true }); } catch { /* Chrome is slow to let go */ } },
  };
}
