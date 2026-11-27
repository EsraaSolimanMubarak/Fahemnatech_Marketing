// Original score for Reel #7 «عايز تبدأ داتا… ومرعوب من البرمجة؟»: one tense A-minor bar under the code wall → build while the
// myth is struck through → impact on the truth (4.8 s = bar 2) → a light groove, "playful" melody, accents on the stairs (13.2 s) and the logo (15.95 s).
// Shared arrangement in tools/score-tip.mjs (100 BPM). 20.4 s = 8.5 bars.
// Usage: node music.mjs → source/music.wav
import { scoreTip, MELODIES } from '../../../tools/score-tip.mjs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const out = join(dirname(fileURLToPath(import.meta.url)), 'music.wav');
scoreTip({ hit: 2, bars: 20.4 / 2.4, transpose: -2, melody: MELODIES.playful, swing: .05, bright: .75, accents: [13.2, 15.95], out });
console.log('wrote', out);
