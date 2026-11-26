// Render one PDF page to a PNG with pdf.js inside headless Chrome (no local PDF tools needed).
// Usage: node pdf2png.mjs <file.pdf> <pageNumber> <out.png> [--width 2988]
import { readFileSync, writeFileSync, mkdtempSync, copyFileSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const [pdf, pageNo, out] = process.argv.slice(2);
const wi = process.argv.indexOf('--width');
const W = wi > 0 ? Number(process.argv[wi + 1]) : 2988;
const raw = readFileSync(resolve(pdf));
const box = /\/MediaBox\s*\[\s*([\d.]+)\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)\s*\]/.exec(raw.toString('latin1'));
const H = Math.round(W * (box[4] - box[2]) / (box[3] - box[1]));

const dir = mkdtempSync(join(tmpdir(), 'pdf2png-'));
const page = join(dir, 'page.html');
writeFileSync(page, `<!doctype html><html><head><meta charset="utf-8">
<style>html,body{margin:0;width:${W}px;height:${H}px;overflow:hidden;background:#fff}canvas{display:block}</style>
<script src="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js"></script></head><body><canvas id="c"></canvas>
<script>
pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
const data = Uint8Array.from(atob('${raw.toString('base64')}'), c => c.charCodeAt(0));
window.DUR = 0.01; window.render = () => {};
window.__ready = pdfjsLib.getDocument({ data }).promise.then(doc => doc.getPage(${Number(pageNo)})).then(p => {
  const v1 = p.getViewport({ scale: 1 }), vp = p.getViewport({ scale: ${W} / v1.width });
  const c = document.getElementById('c'); c.width = vp.width; c.height = vp.height;
  return p.render({ canvasContext: c.getContext('2d'), viewport: vp }).promise;
}).then(() => true);
</script></body></html>`);

const renderer = join(dirname(fileURLToPath(import.meta.url)), 'render-reel.mjs');
const r = spawnSync('node', [renderer, page, dir, '--only', '0', '--size', `${W}x${H}`], { stdio: 'inherit' });
if (r.status !== 0) process.exit(r.status || 1);
copyFileSync(join(dir, 'check-00-0s.png'), resolve(out));
console.log(`wrote ${out} (${W}x${H})`);
