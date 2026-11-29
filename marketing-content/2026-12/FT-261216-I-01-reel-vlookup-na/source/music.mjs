// Original score for FT-261216-I-01 (VLOOKUP #N/A story Reel), new for this Reel (not score-tip.mjs, not the FT-261212 lo-fi):
// a "deadline" pulse at 120 BPM in E minor: muted 16th-note plucks + a soft ticking hat, building under the hunt for the bug
// (0–37 s), then a release into E major at «خلاص! الاسم ظهر» (37.4 s) with an open, bright groove to the end. A short drop-out
// under the reveal «مسافة زيادة» (18.2–19.4 s). Synthesised with tools/synth.mjs. Usage: node music.mjs → source/music.wav
import { inst, track, midi } from '../../../tools/synth.mjs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const out = join(dirname(fileURLToPath(import.meta.url)), 'music.wav');
const DUR = 56, BEAT = .5, BAR = 2, RELEASE = 38.24;
const tr = track(DUR);
const drop = t => t >= 18.2 && t < 19.4;
const add = (b, t, ...r) => { if (!drop(t) && t < DUR - .4) tr.add(b, t, ...r); };

// tension: Em – Cmaj7 – Am – B7 (minor), 16th-note muted plucks, ticking hats, soft kick from bar 2, riser into the release
const ten = [[40, [52, 55, 59, 62]], [36, [52, 55, 59, 60]], [45, [52, 57, 60, 64]], [47, [51, 54, 57, 59]]];
// release: E – B – C#m – A (major)
const rel = [[40, [56, 59, 64, 68]], [47, [54, 59, 63, 66]], [49, [56, 61, 64, 68]], [45, [57, 61, 64, 69]]];
for (let bar = 0; bar * BAR < DUR; bar++) {
  const t0 = bar * BAR, after = t0 + BAR > RELEASE + .5;   // the bar that contains the release is already major
  const [root, ch] = (after ? rel : ten)[bar % 4];
  add(inst.pad(ch.map(midi), BAR + .3, after ? .9 : .6), t0, after ? .4 : .3, 0, .3);
  add(inst.bass(midi(root), BAR * .9, .9), t0, .4);
  for (let k = 0; k < 16; k++) {
    const n = ch[[0, 2, 1, 3][k % 4]] + 12;
    add(inst.pluck(midi(n), after ? .3 : .12, 1, after ? .8 : .35), t0 + k * BEAT / 4, after ? .13 : .1, k % 2 ? .35 : -.35, after ? .3 : .1);
  }
  for (let k = 0; k < 4; k++) add(inst.hat(.7, false), t0 + k * BEAT + BEAT / 2, .1, .2);   // the "clock"
  if (bar >= 2) { add(inst.kick(.8), t0, .45); if (after) add(inst.kick(.8), t0 + 2 * BEAT, .45); }
  if (after) { add(inst.clap(.8), t0 + BEAT, .25, 0, .2); add(inst.clap(.8), t0 + 3 * BEAT, .25, 0, .2); }
}
tr.add(inst.riser(3.2), RELEASE - 3.2, .35, 0, .1);
tr.add(inst.impact(.8), RELEASE, .6, 0, .25);
tr.add(inst.impact(.7), 51.2, .5, 0, .3);    // logo
tr.render(out, { echo: BEAT * .75, feedback: .28, mix: .3, fadeOut: 1, peakDb: -1 });
console.log('wrote', out);
