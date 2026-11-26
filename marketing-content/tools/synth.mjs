// Tiny offline synth for ORIGINAL Reel music (no samples, no licences): instruments + a stereo
// track with an echo send, written to a 48 kHz 16-bit WAV. Arrangements live in each piece's source/music.mjs.
import { writeFileSync } from 'node:fs';

export const SR = 48000;
export const midi = m => 440 * Math.pow(2, (m - 69) / 12);

// deterministic noise so every render is identical
let seed = 12345;
const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296 * 2 - 1; };
const buf = sec => new Float32Array(Math.max(1, Math.round(sec * SR)));

export const inst = {
  kick(vol = 1) {
    const b = buf(.4); let ph = 0;
    for (let i = 0; i < b.length; i++) {
      const t = i / SR, f = 45 + 80 * Math.exp(-t * 30);
      ph += 2 * Math.PI * f / SR;
      b[i] = vol * (Math.sin(ph) * Math.exp(-t * 8) + (t < .004 ? rnd() * .4 : 0));
    }
    return b;
  },
  clap(vol = 1) {
    const b = buf(.25); let prev = 0;
    for (let i = 0; i < b.length; i++) {
      const t = i / SR, n = rnd(), hp = n - prev; prev = n;
      const bursts = [0, .011, .022].reduce((s, o) => s + (t >= o ? Math.exp(-(t - o) * 60) : 0), 0) * .5 + Math.exp(-t * 14) * .6;
      b[i] = vol * hp * bursts * .6;
    }
    return b;
  },
  snare(vol = 1) {
    const b = buf(.2); let prev = 0;
    for (let i = 0; i < b.length; i++) {
      const t = i / SR, n = rnd(), hp = n - prev; prev = n;
      b[i] = vol * (hp * .55 * Math.exp(-t * 22) + Math.sin(2 * Math.PI * 190 * t) * .35 * Math.exp(-t * 30));
    }
    return b;
  },
  hat(vol = 1, open = false) {
    const b = buf(open ? .35 : .07); let p1 = 0, p2 = 0;
    for (let i = 0; i < b.length; i++) {
      const t = i / SR, n = rnd(), h1 = n - p1; p1 = n; const h2 = h1 - p2; p2 = h1;
      b[i] = vol * h2 * .35 * Math.exp(-t * (open ? 12 : 65));
    }
    return b;
  },
  bass(freq, dur, vol = 1) {
    const b = buf(dur + .05);
    for (let i = 0; i < b.length; i++) {
      const t = i / SR;
      let s = 0; for (let k = 1; k <= 6; k++) s += Math.sin(2 * Math.PI * k * freq * t) / (k * k * .6 + .4);
      const env = Math.min(1, t / .006) * (.65 + .35 * Math.exp(-t * 6)) * Math.min(1, Math.max(0, (dur + .05 - t) / .05));
      b[i] = vol * s * .45 * env;
    }
    return b;
  },
  // Karplus-Strong plucked string
  pluck(freq, dur, vol = 1, bright = .5) {
    const b = buf(dur), N = Math.max(2, Math.round(SR / freq)), ring = new Float32Array(N);
    for (let i = 0; i < N; i++) ring[i] = rnd();
    let idx = 0, last = 0;
    for (let i = 0; i < b.length; i++) {
      const cur = ring[idx], nxt = ring[(idx + 1) % N];
      const v = .997 * ((1 - bright) * .5 * (cur + nxt) + bright * cur * .5 + bright * last * .5 * 0);
      ring[idx] = v; last = cur; idx = (idx + 1) % N;
      const t = i / SR;
      b[i] = vol * cur * .5 * Math.min(1, (dur - t) / .03);
    }
    return b;
  },
  pad(freqs, dur, vol = 1) {
    const b = buf(dur);
    for (let i = 0; i < b.length; i++) {
      const t = i / SR;
      let s = 0;
      for (const f of freqs) for (const d of [1, 1.004]) {
        const p = (t * f * d) % 1; s += (4 * Math.abs(p - .5) - 1);       // triangle
      }
      const env = Math.min(1, t / .5) * Math.min(1, (dur - t) / .5);
      b[i] = vol * s / (freqs.length * 2) * .5 * env;
    }
    return b;
  },
  riser(dur, vol = 1) {
    const b = buf(dur); let lp = 0, ph = 0;
    for (let i = 0; i < b.length; i++) {
      const t = i / SR, u = t / dur;
      const fc = 250 * Math.pow(40, u), a = Math.exp(-2 * Math.PI * fc / SR);
      lp = a * lp + (1 - a) * rnd();
      ph += 2 * Math.PI * (180 * Math.pow(4, u)) / SR;
      b[i] = vol * (lp * 1.6 + Math.sin(ph) * .12) * u * u * Math.min(1, (dur - t) / .02);
    }
    return b;
  },
  impact(vol = 1) {
    const b = buf(1.6); let lp = 0;
    for (let i = 0; i < b.length; i++) {
      const t = i / SR; lp = .9 * lp + .1 * rnd();
      b[i] = vol * (Math.sin(2 * Math.PI * (52 + 30 * Math.exp(-t * 8)) * t) * Math.exp(-t * 2.6) * .9 + lp * Math.exp(-t * 9) * 1.4);
    }
    return b;
  },
};

export function track(durSec) {
  const n = Math.round(durSec * SR);
  const L = new Float32Array(n), R = new Float32Array(n), sL = new Float32Array(n), sR = new Float32Array(n);
  return {
    // add a mono buffer at time t (s) with gain, pan (-1..1) and echo send (0..1)
    add(b, t, gain = 1, pan = 0, send = 0) {
      const o = Math.round(t * SR), gl = gain * Math.cos((pan + 1) * Math.PI / 4), gr = gain * Math.sin((pan + 1) * Math.PI / 4);
      for (let i = 0; i < b.length && o + i < n; i++) {
        if (o + i < 0) continue;
        L[o + i] += b[i] * gl; R[o + i] += b[i] * gr;
        if (send) { sL[o + i] += b[i] * gl * send; sR[o + i] += b[i] * gr * send; }
      }
    },
    // stereo ping-pong echo on the send bus, then fades, normalise and write
    render(path, { echo = .45, feedback = .38, mix = .5, fadeIn = 0, fadeOut = .6, peakDb = -1 } = {}) {
      const d = Math.round(echo * SR), eL = new Float32Array(n), eR = new Float32Array(n);
      for (let i = 0; i < n; i++) {
        eL[i] = sL[i] + (i >= d ? eR[i - d] * feedback : 0);
        eR[i] = sR[i] + (i >= d ? eL[i - d] * feedback : 0);
        L[i] += eL[i] * mix; R[i] += eR[i] * mix;
      }
      let peak = 1e-9;
      for (let i = 0; i < n; i++) {
        const t = i / SR, g = Math.min(fadeIn ? Math.min(1, t / fadeIn) : 1, fadeOut ? Math.min(1, (n / SR - t) / fadeOut) : 1);
        L[i] = Math.tanh(L[i] * g); R[i] = Math.tanh(R[i] * g);             // soft clip
        peak = Math.max(peak, Math.abs(L[i]), Math.abs(R[i]));
      }
      const k = Math.pow(10, peakDb / 20) / peak;
      const out = Buffer.alloc(44 + n * 4);
      out.write('RIFF', 0); out.writeUInt32LE(36 + n * 4, 4); out.write('WAVE', 8); out.write('fmt ', 12);
      out.writeUInt32LE(16, 16); out.writeUInt16LE(1, 20); out.writeUInt16LE(2, 22); out.writeUInt32LE(SR, 24);
      out.writeUInt32LE(SR * 4, 28); out.writeUInt16LE(4, 32); out.writeUInt16LE(16, 34); out.write('data', 36); out.writeUInt32LE(n * 4, 40);
      for (let i = 0; i < n; i++) {
        out.writeInt16LE(Math.round(Math.max(-1, Math.min(1, L[i] * k)) * 32767), 44 + i * 4);
        out.writeInt16LE(Math.round(Math.max(-1, Math.min(1, R[i] * k)) * 32767), 46 + i * 4);
      }
      writeFileSync(path, out);
      return path;
    },
  };
}
