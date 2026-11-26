// Reusable ORIGINAL score for "chat → reveal" Reels (synthesised with tools/synth.mjs; royalty-free).
// 100 BPM (beat 0.6 s, bar 2.4 s), 9 bars = 21.6 s. Lock the animation to it:
//   bars 0–3  tension (minor): pad, plucked arpeggio, "heartbeat" kick from bar 1, quiet hats from bar 2
//   bar  4    build (9.6 s): riser + snare roll + faster arpeggio; silence 0.15 s before the reveal
//   bar  5    REVEAL at 12.0 s: impact, then a bright friendly groove in the relative major (bars 5–8)
//   end       0.6 s fade so the loop restarts on the quiet intro
// Options: transpose (semitones), melody (4 bars of [beat, midi] in C), swing (0..0.1), bright (pluck tone 0..1),
//          hatOpen (open hat on the last 8th), out (wav path).
//          Optional extras for longer pieces: bars (total, default 9; the groove repeats its 4-bar cycle),
//          accents [s] (impact + crash), risers [[start, end]] (s), dropouts [[start, end]] (s: groove muted).
import { inst, track, midi } from './synth.mjs';

export const BEAT = 0.6, BAR = 2.4, DUR = 21.6, REVEAL = 12.0;

export const MELODIES = {
  office:  [[[0, 76], [.5, 79], [1, 81], [2, 79]], [[0, 74], [.5, 76], [1, 74], [2.5, 71]], [[0, 72], [.5, 76], [1, 79], [2, 76]], [[0, 77], [1, 76], [1.5, 74], [2, 72], [3, 72]]],
  hopeful: [[[0, 79], [1, 76], [1.5, 79], [2.5, 84]], [[0, 83], [1, 79], [2, 74]], [[0, 81], [.5, 79], [1, 76], [2, 79], [3, 81]], [[0, 77], [1, 79], [2, 76], [3, 72]]],
  playful: [[[0, 72], [.25, 76], [.5, 79], [1.5, 76], [2, 79], [3, 84]], [[0, 83], [.5, 79], [1.5, 74], [2.5, 79]], [[0, 81], [.25, 79], [.5, 76], [1.5, 72], [2.5, 76]], [[0, 77], [.5, 81], [1, 79], [2, 77], [3, 72]]],
};

export function scoreChatReveal({ transpose = 0, melody = MELODIES.office, swing = 0, bright = .6, hatOpen = true,
                                  bars = 9, accents = [], risers = [], dropouts = [], out }) {
  const tr = track(bars * BAR);
  const at = (bar, beat = 0) => bar * BAR + (beat + (beat % 1 === .5 ? swing : 0)) * BEAT;
  const T = n => n + transpose;

  // tension: i – VI – i – V (A minor at transpose 0)
  const tension = [[45, [57, 60, 64]], [41, [53, 57, 60]], [45, [57, 60, 64]], [40, [56, 59, 64]]];
  tension.forEach(([root, chord], bar) => {
    tr.add(inst.pad(chord.map(n => midi(T(n))), BAR + .3), at(bar), .55, 0, .2);
    tr.add(inst.bass(midi(T(root)), BAR * .9), at(bar), .45);
    const arp = [...chord, chord[1] + 12, chord[2], chord[1], chord[0] + 12, chord[2]];
    for (let k = 0; k < 8; k++) tr.add(inst.pluck(midi(T(arp[k] + 12)), .5, 1, .4), at(bar, k * .5), .22, k % 2 ? .45 : -.45, .55);
    if (bar >= 1) for (const b of [0, 2]) { tr.add(inst.kick(), at(bar, b), .45); tr.add(inst.kick(), at(bar, b) + .22, .3); }
    if (bar >= 2) for (let k = 0; k < 8; k++) tr.add(inst.hat(), at(bar, k * .5), k % 2 ? .12 : .07, .3);
  });

  // build
  const cut = REVEAL - .15;
  tr.add(inst.riser(cut - at(4)), at(4), .5, 0, .1);
  tr.add(inst.bass(midi(T(40)), BAR * .9), at(4), .45);
  const V = [56, 59, 64, 68];
  for (let k = 0; k < 15; k++) tr.add(inst.pluck(midi(T(V[k % 4] + 12 + (k >= 8 ? 12 : 0))), .3, 1, .5), at(4, k * .25), .2 + k * .01, k % 2 ? .5 : -.5, .3);
  const roll = [];
  for (let b = 0; b < 2; b += .5) roll.push(b);
  for (let b = 2; b < 3; b += .25) roll.push(b);
  for (let b = 3; b < 3.75; b += .125) roll.push(b);
  roll.forEach((b, i) => tr.add(inst.snare(), 4 * BAR + b * BEAT, .12 + .28 * i / roll.length));

  // reveal + groove: I – V – vi – IV (C major at transpose 0)
  tr.add(inst.impact(), REVEAL, .9, 0, .25);
  tr.add(inst.hat(1, true), REVEAL, .5, .2, .4);
  const groove = [[48, [60, 64, 67]], [43, [59, 62, 67]], [45, [57, 60, 64]], [41, [57, 60, 65]]];
  const muted = t => dropouts.some(([a, b]) => t >= a && t < b);
  const g = (buf, t, ...rest) => { if (!muted(t)) tr.add(buf, t, ...rest); };
  for (let i = 0; 5 + i < bars; i++) {
    const [root, chord] = groove[i % 4], bar = 5 + i;
    for (const b of [0, 2, 2.5]) g(inst.kick(), at(bar, b), .7);
    for (const b of [1, 3]) g(inst.clap(), at(bar, b), .55, 0, .15);
    for (let k = 0; k < 8; k++) g(inst.hat(1, hatOpen && k === 7), at(bar, k * .5), k % 2 ? .22 : .12, .35);
    for (const [b, iv] of [[0, 0], [1, 0], [1.5, 12], [2, 0], [2.5, 0], [3, 7], [3.5, 12]]) g(inst.bass(midi(T(root + iv)), BEAT * .45), at(bar, b), .5);
    for (const b of [.5, 1.5, 2.5, 3.5]) chord.forEach((n, j) => g(inst.pluck(midi(T(n)), .35, 1, bright), at(bar, b), .12, (j - 1) * .4, .25));
    for (const [b, n] of melody[i % 4]) g(inst.pluck(midi(T(n)), .55, 1, bright * .6), at(bar, b), .3, 0, .5);
  }
  for (const [a, b] of risers) tr.add(inst.riser(b - a), a, .4, 0, .1);
  for (const t of accents) { tr.add(inst.impact(), t, .75, 0, .25); tr.add(inst.hat(1, true), t, .45, -.2, .4); }

  return tr.render(out, { echo: BEAT * .75, feedback: .35, mix: .45, fadeOut: .6, peakDb: -1 });
}
