// Original score for FT-261223-I-01 (Power BI scheduled report story Reel), new for this Reel:
// part 1 (0–11.5 s, Mona's manual weekly routine): a busy, slightly frantic 16th-note tick-and-pluck pattern in B minor at 128 BPM;
// part 2 (from «أوتوميشن», 12.7 s): everything slows into a calm, confident 96 BPM "systems running" bed in D Lydian:
// warm pads, a gentle arpeggio, soft side-stick and a steady low pulse; a bright bell when the email lands (33.7 s) and on the logo.
// Synthesised with tools/synth.mjs. Usage: node music.mjs → source/music.wav
import { inst, track, midi } from '../../../tools/synth.mjs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const out = join(dirname(fileURLToPath(import.meta.url)), 'music.wav');
const DUR = 58, SWITCH = 12.74, MAIL = 34.06, LOGO = 52.3;
const tr = track(DUR);
const add = (b, t, ...r) => { if (t < DUR - .4) tr.add(b, t, ...r); };

// part 1: busy routine, beat 0.469 s (128 BPM), Bm – G – D – A
const p1 = [[47, [59, 62, 66]], [43, [55, 59, 62]], [50, [57, 62, 66]], [45, [57, 61, 64]]];
for (let t = 0, bar = 0; t < SWITCH - .2; t += 1.875, bar++) {
  const [root, ch] = p1[bar % 4];
  add(inst.bass(midi(root), .8, .8), t, .32); add(inst.bass(midi(root), .8, .8), t + .94, .28);
  for (let k = 0; k < 16; k++) add(inst.pluck(midi(ch[k % 3] + 12), .1, 1, .4), t + k * .117, .08, k % 2 ? .3 : -.3, .05);
  for (let k = 0; k < 8; k++) add(inst.hat(.6, false), t + k * .234, .08, .25);
  add(inst.kick(.7), t, .35); add(inst.kick(.7), t + .94, .3);
}
add(inst.riser(1.2), SWITCH - 1.2, .25, 0, .1);

// part 2: calm Lydian bed, beat 0.625 s (96 BPM), Dmaj7 – E/D – Bm9 – Gmaj7(#11)
const p2 = [[38, [54, 57, 61, 64]], [38, [56, 59, 64, 66]], [35, [54, 57, 61, 62]], [43, [54, 59, 61, 62]]];
for (let t = SWITCH, bar = 0; t < DUR - .6; t += 2.5, bar++) {
  const [root, ch] = p2[bar % 4];
  add(inst.pad(ch.map(midi), 2.8, .85), t, .3, 0, .35);
  add(inst.bass(midi(root), 2.2, .8), t, .3);
  for (let k = 0; k < 8; k++) add(inst.pluck(midi(ch[[0, 2, 1, 3][k % 4]] + 12), .6, 1, .75), t + k * .3125, .1, k % 2 ? .45 : -.45, .4);
  if (bar >= 1) { add(inst.kick(.6), t, .3); add(inst.kick(.6), t + 1.25, .25); add(inst.clap(.6), t + .625, .12, .1, .2); add(inst.clap(.6), t + 1.875, .12, .1, .2); }
  for (let k = 0; k < 4; k++) add(inst.hat(.5, false), t + k * .625 + .3125, .06, .3);
}
const bell = (t, notes, v = .28) => notes.forEach((n, j) => tr.add(inst.pluck(midi(n), 1.6, 1, .95), t + j * .05, v, (j - 1.5) * .3, .7));
bell(SWITCH, [74, 78, 81, 85], .22);
bell(MAIL, [78, 81, 85, 88]);
bell(LOGO, [74, 78, 81, 86, 90], .3);
tr.render(out, { echo: .47, feedback: .3, mix: .35, fadeOut: 1.2, peakDb: -1 });
console.log('wrote', out);
