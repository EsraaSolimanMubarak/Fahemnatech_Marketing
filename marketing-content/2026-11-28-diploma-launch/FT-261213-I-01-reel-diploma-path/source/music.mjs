// Original score for the diploma launch Reel «بتتعلم داتا من 10 حتت؟»: minor tension over the scattered cards →
// build under «وفي الآخر…» → impact when the cards snap into one path (4.8 s = bar 2) → bright major groove,
// accents on the features (10.3 s), the instructor (15.0 s) and the date (18.4 s).
// Shared arrangement in tools/score-tip.mjs (100 BPM). 24 s = 10 bars.
// Usage: node music.mjs → source/music.wav
import { scoreTip, MELODIES } from '../../../tools/score-tip.mjs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const out = join(dirname(fileURLToPath(import.meta.url)), 'music.wav');
scoreTip({ hit: 2, bars: 10, transpose: 0, melody: MELODIES.hopeful, swing: .03, bright: .7, accents: [10.3, 14.75, 18.4], out });
console.log('wrote', out);
