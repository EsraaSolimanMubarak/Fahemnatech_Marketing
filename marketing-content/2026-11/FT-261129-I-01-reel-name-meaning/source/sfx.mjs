// Build a subtle sound-effects track for Reel #1, synced to the animation cues in reel.html,
// and mux it onto the existing video without re-encoding the frames.
// All sounds are synthesised here with ffmpeg (sine tones + filtered noise): no samples, no licences.
//
// Usage: node sfx.mjs [--gain -4]   (run from this folder; needs ffmpeg on PATH or $FFMPEG)
import { spawnSync } from 'node:child_process';
import { existsSync, renameSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const dir = join(here, '..');
const FF = process.env.FFMPEG || 'ffmpeg';
const gi = process.argv.indexOf('--gain');
const MASTER_DB = gi > 0 ? Number(process.argv[gi + 1]) : -4;
const DUR = 18.5, SR = 48000;

// Sound recipes. Each returns an ffmpeg source+filter chain (mono).
const S = {
  pop:   () => `aevalsrc='0.55*sin(2*PI*(950-700*t)*t)*exp(-28*t)':d=0.16:s=${SR}`,
  thud:  () => `aevalsrc='0.75*sin(2*PI*(170-70*t)*t)*exp(-16*t)':d=0.3:s=${SR}`,
  tick:  f  => `aevalsrc='0.16*sin(2*PI*${f}*t)*exp(-55*t)':d=0.07:s=${SR}`,
  boop:  () => `aevalsrc='0.4*sin(2*PI*(520+90*t)*t)*exp(-9*t)':d=0.3:s=${SR}`,
  chime: (a = 1318.5, b = 1975.5) =>
    `aevalsrc='0.22*sin(2*PI*${a}*t)*exp(-5*t)+0.16*sin(2*PI*${b}*t)*exp(-6*t)*gt(t,0.07)':d=0.9:s=${SR}`,
  whoosh: d => `anoisesrc=d=${d}:c=pink:r=${SR}:a=0.9,bandpass=f=1400:width_type=h:w=2200,` +
               `afade=t=in:d=${(d * .55).toFixed(2)}:curve=qsin,afade=t=out:st=${(d * .55).toFixed(2)}:d=${(d * .45).toFixed(2)}:curve=qsin,volume=0.55`,
};

// Cues (seconds) taken from the keyframes in reel.html.
const EVENTS = [
  [0.30, S.pop()],                       // chat bubble pops in
  [1.35, S.thud()],                      // volt dot lands on the bubble
  [2.20, S.whoosh(0.55)],                // dot jumps to the chart
  [2.75, S.pop()],                       // dot presses the chart
  ...[1100, 1250, 1400, 1600, 1800].map((f, i) => [2.80 + i * 0.09, S.tick(f)]), // bars grow
  [5.30, S.whoosh(0.65)],                // dot flies to «فهمنا»
  [5.95, S.pop()],                       // dot becomes the full stop
  [7.30, S.boop()],                      // «والنقطة؟» pulse
  [8.00, S.chime()],                     // «يعني فهمت. خلاص.»
  [9.40, S.whoosh(0.55)],                // dot moves to scene 4
  [9.95, S.tick(1500)],                  // lands as the full stop
  [12.90, S.whoosh(0.6)],                // dot flies to the logo
  [13.50, S.thud()],                     // logo lands
  [13.55, S.chime(880, 1318.5)],         // soft logo chime
  [17.55, S.whoosh(0.7)],                // dot rolls out (loop)
];

const chains = EVENTS.map(([t, src], i) => {
  const ms = Math.round(t * 1000);
  return `${src},adelay=${ms}:all=1[e${i}]`;
});
// A silent bed that starts at t=0 anchors the timeline; without it the leading silence before
// the first cue is dropped and every sound lands early.
const graph = `anullsrc=r=${SR}:cl=mono,atrim=0:${DUR}[bed];` + chains.join(';') + ';[bed]' +
  EVENTS.map((_, i) => `[e${i}]`).join('') +
  `amix=inputs=${EVENTS.length + 1}:normalize=0:duration=first,atrim=0:${DUR},asetpts=N/SR/TB,` +
  `volume=${MASTER_DB}dB,alimiter=limit=0.5:level=disabled,aformat=channel_layouts=stereo[out]`;

const run = args => {
  const r = spawnSync(FF, ['-v', 'error', '-y', ...args], { stdio: 'inherit' });
  if (r.status !== 0) throw new Error('ffmpeg failed');
};

const wav = join(dir, 'source', 'sfx.wav');
run(['-filter_complex', graph, '-map', '[out]', '-ar', String(SR), wav]);

// Keep the silent original once, then always mux from it (frames are copied, not re-encoded).
const silent = join(dir, 'reel-silent.mp4');
const out = join(dir, 'reel.mp4');
if (!existsSync(silent)) renameSync(out, silent);
run(['-i', silent, '-i', wav, '-map', '0:v', '-map', '1:a', '-c:v', 'copy',
     '-c:a', 'aac', '-b:a', '192k', '-t', String(DUR), '-movflags', '+faststart', out]);
console.log('wrote', wav, 'and', out);
