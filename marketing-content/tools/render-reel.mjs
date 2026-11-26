// Render an animated HTML Reel to PNG frames via headless Chrome (DevTools protocol, no npm deps).
// The page must expose window.__ready (Promise), window.render(t), window.DUR and optionally window.cover().
//
// Usage:
//   node render-reel.mjs <page.html> <outDir> [--fps 30] [--only 0,2.5,6] [--cover cover.png]
//   --only  renders just those times (seconds) as check-NN.png, for proofing
//   --cover also renders window.cover() to the given file
//   --size  viewport WxH (default 1080x1920), e.g. 1080x1350 for a 4:5 still
//   --range a,b  re-render only frames between a and b seconds (same file names), to patch part of a full render
import { spawn } from 'node:child_process';
import { mkdirSync, writeFileSync, mkdtempSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { tmpdir } from 'node:os';
import { pathToFileURL } from 'node:url';

const args = process.argv.slice(2);
const page = resolve(args[0]); const out = resolve(args[1]);
const opt = (k, d) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : d; };
const fps = Number(opt('--fps', 30));
const only = opt('--only', null);
const range = opt('--range', null)?.split(',').map(Number);
const coverPath = opt('--cover', null);
const [W, H] = opt('--size', '1080x1920').split('x').map(Number);
mkdirSync(out, { recursive: true });

const CHROME = process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const port = 9300 + Math.floor(Math.random() * 500);
const profile = mkdtempSync(join(tmpdir(), 'reel-chrome-'));
const chrome = spawn(CHROME, [
  '--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`,
  '--hide-scrollbars', '--force-device-scale-factor=1', `--window-size=${W},${H}`,
  '--disable-gpu', '--no-first-run', 'about:blank',
], { stdio: 'ignore' });

const sleep = ms => new Promise(r => setTimeout(r, ms));
let target, lastErr;
for (let i = 0; i < 160 && !target; i++) {
  try { target = (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).find(t => t.type === 'page'); }
  catch (e) { lastErr = e; await sleep(250); }
}
if (!target) { chrome.kill(); throw new Error('Chrome did not start: ' + (lastErr?.cause?.code || lastErr?.message)); }

const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
let seq = 0; const pending = new Map();
const pageErrors = [];
ws.onmessage = e => {
  const m = JSON.parse(e.data);
  if (m.method === 'Runtime.exceptionThrown') pageErrors.push(m.params.exceptionDetails?.exception?.description || m.params.exceptionDetails?.text);
  if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); }
};
const send = (method, params = {}) => new Promise(res => { const id = ++seq; pending.set(id, res); ws.send(JSON.stringify({ id, method, params })); });
const evaluate = async expr => {
  const r = await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true });
  if (r.result?.exceptionDetails) throw new Error((r.result.exceptionDetails.exception?.description || 'page error') +
    (pageErrors.length ? '\nPage errors while loading:\n' + pageErrors.join('\n') : ''));
  return r.result?.result?.value;
};
// Web fonts load per weight/subset on first use: wait for them (and two paints) before every capture.
const settle = () => evaluate('document.fonts.ready.then(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))))');
const shot = async file => {
  await settle();
  const r = await send('Page.captureScreenshot', { format: 'png', clip: { x: 0, y: 0, width: W, height: H, scale: 1 } });
  writeFileSync(file, Buffer.from(r.result.data, 'base64'));
};

await send('Page.enable');
await send('Runtime.enable');
await send('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: 1, mobile: false });
await send('Page.navigate', { url: pathToFileURL(page).href });
// Wait for OUR page (not the initial about:blank, which is already "complete") and its __ready promise.
let loaded = false;
for (let i = 0; i < 300 && !loaded; i++) {
  loaded = await evaluate(`location.protocol === 'file:' && document.readyState === 'complete' && !!window.__ready`);
  if (!loaded) await sleep(100);
}
if (!loaded) throw new Error('page did not load: ' + page + (pageErrors.length ? '\n' + pageErrors.join('\n') : ''));
await evaluate('window.__ready');
await sleep(300);

const dur = await evaluate('window.DUR');
if (only) {
  const times = only.split(',').map(Number);
  for (const [i, t] of times.entries()) { await evaluate(`render(${t})`); await shot(join(out, `check-${String(i).padStart(2, '0')}-${t}s.png`)); }
} else {
  const n = Math.round(dur * fps);
  const f0 = range ? Math.max(0, Math.floor(range[0] * fps)) : 0, f1 = range ? Math.min(n, Math.ceil(range[1] * fps) + 1) : n;
  for (let f = f0; f < f1; f++) {
    await evaluate(`render(${f / fps})`);
    await shot(join(out, `f${String(f).padStart(5, '0')}.png`));
    if (f % 60 === 0) process.stdout.write(`frame ${f}/${n}\n`);
  }
}
if (coverPath) { await evaluate('cover()'); await shot(resolve(coverPath)); }
// Chrome on Windows spawns child processes; close the browser through the protocol so none linger.
ws.send(JSON.stringify({ id: ++seq, method: 'Browser.close' }));
await sleep(500);
try { ws.close(); } catch {}
chrome.kill();
console.log('done');
process.exit(0);
