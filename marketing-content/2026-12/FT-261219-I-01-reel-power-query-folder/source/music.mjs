// Original score for FT-261219-I-01 (Power Query From Folder story Reel), new for this Reel:
// part 1 (0–17.6 s, the boring daily copy/paste): a sluggish, low, ticking loop at 90 BPM feel — muted bass, a dull
// two-note pad and a clock tick, nothing bright. At the Power Query reveal (17.66 s) the track "switches on": a bouncy
// 120 BPM productivity groove in F major with light four-on-the-floor, offbeat hats, marimba-like plucks and a rising
// bass line; a lift at Refresh (40.86 s) and a soft resolve on the logo (63 s). Synthesised with tools/synth.mjs.
import { inst, track, midi } from '../../../tools/synth.mjs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const out = join(dirname(fileURLToPath(import.meta.url)), 'music.wav');
const DUR = 69, SWITCH = 17.66, REFRESH = 40.86;
const tr = track(DUR);
const add = (b, t, ...r) => { if (t < DUR - .4) tr.add(b, t, ...r); };

// part 1: dull loop (beat 0.667 s), Dm – Bb, low pad + tick
for (let t = 0, i = 0; t < SWITCH - .1; t += 2.667, i++) {
  const ch = i % 2 ? [46, 50, 53] : [50, 53, 57];
  add(inst.pad(ch.map(midi), 2.9, .5), t, .32, 0, .2);
  add(inst.bass(midi(ch[0] - 12), 2.4, .7), t, .35);
  for (let k = 0; k < 4; k++) add(inst.hat(.5, false), t + k * .667, .07, .3);
  add(inst.kick(.5), t, .25);
}
add(inst.riser(1.6), SWITCH - 1.6, .3, 0, .1);
add(inst.impact(.7), SWITCH, .55, 0, .25);

// part 2: bouncy groove, beat 0.5 s, F – C – Dm – Bb
const prog = [[41, [57, 60, 65, 69]], [36, [55, 60, 64, 67]], [38, [57, 62, 65, 69]], [46, [58, 62, 65, 70]]];
const mel = [[0, 77], [.75, 76], [1.5, 72], [2.5, 74], [3, 77]];
for (let t = SWITCH, bar = 0; t < DUR - .5; t += 2, bar++) {
  const [root, ch] = prog[bar % 4], lift = t >= REFRESH;
  for (let k = 0; k < 4; k++) add(inst.kick(.8), t + k * .5, .42);
  for (let k = 0; k < 4; k++) add(inst.hat(.8, k === 3 && lift), t + k * .5 + .25, .13, .3, .15);
  if (lift) for (const b of [1, 3]) add(inst.clap(.8), t + b * .5, .22, 0, .2);
  for (const [b, iv] of [[0, 0], [.75, 12], [1.5, 7], [2.5, 0], [3.25, 12]]) add(inst.bass(midi(root + iv), .3, .9), t + b * .5, .4);
  for (let k = 0; k < 8; k++) add(inst.pluck(midi(ch[k % 4] + 12), .25, 1, .7), t + k * .25 * 2, .1, k % 2 ? .4 : -.4, .25);
  if (bar % 2 === 1 || lift) for (const [b, n] of mel) add(inst.pluck(midi(n), .5, 1, .85), t + b * .5, .2, 0, .45);
  add(inst.pad(ch.map(midi), 2.2, .7), t, lift ? .24 : .18, 0, .3);
}
add(inst.riser(1.8), REFRESH - 1.8, .3, 0, .1);
add(inst.impact(.7), REFRESH, .5, 0, .25);
add(inst.impact(.6), 63.6, .45, 0, .3);
tr.render(out, { echo: .375, feedback: .25, mix: .3, fadeOut: 1.2, peakDb: -1 });
console.log('wrote', out);
