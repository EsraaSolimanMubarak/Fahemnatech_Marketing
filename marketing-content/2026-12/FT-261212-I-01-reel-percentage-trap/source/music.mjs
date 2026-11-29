// Original score for FT-261212-I-01 (percentage-trap story Reel), written to sound clearly different from FT-261209:
// a laid-back lo-fi groove at 84 BPM (not the 100 BPM tension → HIT → groove of tools/score-tip.mjs), jazzy 7th/9th chords
// (Dm9 – G13 – Cmaj9 – A7), a swung half-time beat with rim-like claps, a soft bell motif, and musical "stings" on the
// story beats instead of synth impacts: a band stop under «صح؟ … لأ!» (12.3–15.2 s) and bell chords at 17.8 / 29.5 / 43.5 / 58.8 s.
// Synthesised in code with tools/synth.mjs (royalty-free). Usage: node music.mjs → source/music.wav
import { inst, track, midi } from '../../../tools/synth.mjs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const out = join(dirname(fileURLToPath(import.meta.url)), 'music.wav');
const DUR = 64, BEAT = 60 / 84, BAR = BEAT * 4, SW = .09;           // swing on the off-beats
const tr = track(DUR);
const at = (bar, beat) => bar * BAR + (beat + (beat % 1 === .5 ? SW : 0)) * BEAT;
const STOP = [12.3, 15.2];
const stopped = t => t >= STOP[0] && t < STOP[1];
const add = (buf, t, ...r) => { if (!stopped(t) && t < DUR - .5) tr.add(buf, t, ...r); };

// Dm9 – G13 – Cmaj9 – A7(b9)  (roots, voicings)
const prog = [[38, [53, 57, 60, 64]], [43, [53, 59, 64, 65]], [36, [52, 55, 59, 62]], [45, [55, 58, 61, 64]]];
const bell = [[[0, 76], [1.5, 74], [2, 72]], [[0.5, 71], [2, 74]], [[0, 72], [1, 76], [2.5, 79]], [[0.5, 76], [1.5, 73], [3, 69]]];
const bars = Math.ceil(DUR / BAR);

for (let bar = 0; bar < bars; bar++) {
  const [root, chord] = prog[bar % 4];
  const t0 = bar * BAR;
  const intro = bar < 2;                                              // first two bars: pad + bell only
  add(inst.pad(chord.map(midi), BAR + .4, .8), t0, .42, 0, .35);
  if (!intro) {
    for (const b of [0, 2.5]) add(inst.kick(.8), at(bar, b), .5);    // half-time kick
    add(inst.clap(.7), at(bar, 2), .28, .1, .3);                     // rim-like clap on 3
    for (let k = 0; k < 8; k++) add(inst.hat(.8, false), at(bar, k * .5), k % 2 ? .1 : .055, -.3, .2);
    for (const [b, iv] of [[0, 0], [1.5, 0], [2.5, 7], [3.5, 5]]) add(inst.bass(midi(root + iv), BEAT * .8, .9), at(bar, b), .45);
  }
  for (const [b, n] of bell[bar % 4]) add(inst.pluck(midi(n), .9, .9, .85), at(bar, b), .16, .25, .6);
}

// stings on the story beats (not synth impacts)
const sting = (t, notes, vol = .3) => notes.forEach((n, j) => tr.add(inst.pluck(midi(n), 1.4, 1, .95), t + j * .045, vol, (j - 1.5) * .3, .7));
tr.add(inst.snare(.9), 13.18, .35, 0, .3); tr.add(inst.clap(), 13.18, .3, 0, .3);   // «لأ!»
sting(17.78, [72, 76, 79, 83]);        // +50% → 150
sting(29.5, [69, 72, 76, 79], .26);    // 75k (minor colour)
sting(43.54, [74, 77, 81, 84]);        // ≈ +33%
sting(58.8, [72, 76, 79, 84, 88], .34); // logo

tr.render(out, { echo: BEAT * .75, feedback: .3, mix: .35, fadeOut: 1.2, peakDb: -1 });
console.log('wrote', out);
