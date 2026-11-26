// Build a subtle sound-effects track from a cue list and mux it onto a video WITHOUT re-encoding the frames.
// All sounds are synthesised with ffmpeg (sine tones + filtered noise): no samples, no licences.
//
// Usage:
//   node sfx.mjs --video reel-silent.mp4 --cues cues.json --out reel.mp4 [--gain -6] [--wav sfx.wav]
//
// cues.json: [{ "t": 0.3, "sound": "pop" }, { "t": 2.2, "sound": "whoosh", "d": 0.55 },
//             { "t": 2.8, "sound": "tick", "f": 1100 }, { "t": 8, "sound": "chime", "a": 1318.5, "b": 1975.5 }]
// Sounds: pop, thud, tick(f), boop, notify, chime(a,b), whoosh(d). Optional "vol" (linear, default 1) on any cue.
// ffmpeg/ffprobe: $FFMPEG / $FFPROBE, else on PATH.
import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { resolve, dirname, join } from 'node:path';

const args = process.argv.slice(2);
const opt = (k, d) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : d; };
const video = resolve(opt('--video')); const out = resolve(opt('--out'));
const cues = JSON.parse(readFileSync(resolve(opt('--cues')), 'utf8'));
const GAIN = Number(opt('--gain', -6));
const wav = resolve(opt('--wav', join(dirname(out), 'source', 'sfx.wav')));
const FF = process.env.FFMPEG || 'ffmpeg';
const FP = process.env.FFPROBE || (process.env.FFMPEG ? process.env.FFMPEG.replace(/ffmpeg(\.exe)?$/i, 'ffprobe$1') : 'ffprobe');
const SR = 48000;

const run = (bin, a, capture = false) => {
  const r = spawnSync(bin, a, { encoding: 'utf8', stdio: capture ? 'pipe' : ['ignore', 'inherit', 'inherit'] });
  if (r.status !== 0) throw new Error(`${bin} failed: ${r.stderr || ''}`);
  return (r.stdout || '') + (r.stderr || '');
};
const DUR = Number(run(FP, ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', video], true).trim());

const S = {
  pop:   c => `aevalsrc='0.55*sin(2*PI*(950-700*t)*t)*exp(-28*t)':d=0.16:s=${SR}`,
  thud:  c => `aevalsrc='0.75*sin(2*PI*(170-70*t)*t)*exp(-16*t)':d=0.3:s=${SR}`,
  tick:  c => `aevalsrc='0.16*sin(2*PI*${c.f || 1500}*t)*exp(-55*t)':d=0.07:s=${SR}`,
  boop:  c => `aevalsrc='0.4*sin(2*PI*(520+90*t)*t)*exp(-9*t)':d=0.3:s=${SR}`,
  // phone "new message" notification: two quick rising blips
  notify: c => `aevalsrc='0.32*sin(2*PI*1175*t)*exp(-30*t)*lt(t,0.09)+0.32*sin(2*PI*1568*(t-0.09))*exp(-14*(t-0.09))*gte(t,0.09)':d=0.45:s=${SR}`,
  chime: c => `aevalsrc='0.22*sin(2*PI*${c.a || 1318.5}*t)*exp(-5*t)+0.16*sin(2*PI*${c.b || 1975.5}*t)*exp(-6*t)*gt(t,0.07)':d=0.9:s=${SR}`,
  whoosh: c => { const d = c.d || 0.55;
    return `anoisesrc=d=${d}:c=pink:r=${SR}:a=0.9,bandpass=f=1400:width_type=h:w=2200,` +
      `afade=t=in:d=${(d * .55).toFixed(2)}:curve=qsin,afade=t=out:st=${(d * .55).toFixed(2)}:d=${(d * .45).toFixed(2)}:curve=qsin,volume=0.55`; },
};

const chains = cues.map((c, i) => {
  if (!S[c.sound]) throw new Error(`unknown sound "${c.sound}"`);
  return `${S[c.sound](c)},volume=${c.vol ?? 1},adelay=${Math.round(c.t * 1000)}:all=1[e${i}]`;
});
// Silent bed from t=0 anchors the timeline (otherwise the silence before the first cue is dropped).
const graph = `anullsrc=r=${SR}:cl=mono,atrim=0:${DUR}[bed];` + chains.join(';') + ';[bed]' +
  cues.map((_, i) => `[e${i}]`).join('') +
  `amix=inputs=${cues.length + 1}:normalize=0:duration=first,atrim=0:${DUR},asetpts=N/SR/TB,` +
  `volume=${GAIN}dB,alimiter=limit=0.5:level=disabled,aformat=channel_layouts=stereo[out]`;

run(FF, ['-nostdin', '-v', 'error', '-y', '-filter_complex', graph, '-map', '[out]', '-ar', String(SR), wav]);
run(FF, ['-nostdin', '-v', 'error', '-y', '-i', video, '-i', wav, '-map', '0:v', '-map', '1:a', '-c:v', 'copy',
         '-c:a', 'aac', '-b:a', '192k', '-t', String(DUR), '-movflags', '+faststart', out]);

// Report: levels, onsets vs cues, video stream identical?
const lv = run(FF, ['-nostdin', '-hide_banner', '-i', wav, '-af', 'volumedetect', '-f', 'null', '-'], true);
const peak = /max_volume: (\S+)/.exec(lv)?.[1], mean = /mean_volume: (\S+)/.exec(lv)?.[1];
const sd = run(FF, ['-nostdin', '-hide_banner', '-i', wav, '-af', 'aformat=channel_layouts=mono,silencedetect=n=-50dB:d=0.04', '-f', 'null', '-'], true);
const onsets = [...sd.matchAll(/silence_end: ([\d.]+)/g)].map(m => Number(m[1])).filter(x => x < DUR - 0.01);
const md5 = f => /MD5=(\w+)/.exec(run(FF, ['-nostdin', '-v', 'error', '-i', f, '-map', '0:v', '-c', 'copy', '-f', 'md5', '-'], true))?.[1];
console.log(`duration ${DUR}s · peak ${peak} dB · mean ${mean} dB`);
console.log('detected onsets:', onsets.map(x => x.toFixed(3)).join(' '));
console.log('video frames unchanged:', md5(video) === md5(out));
console.log('wrote', wav, 'and', out);
