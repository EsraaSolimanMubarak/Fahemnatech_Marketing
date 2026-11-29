// Original score for FT-261209-I-01 (mean vs median story Reel). Tension under the manager's message and the sheet,
// HIT at bar 6 (14.4 s) when the 2000 EGP order shoots up, then the groove; accents on the median (41.5 s) and the logo (57.1 s).
// Kept low under the voice-over (ducked in the final mix). 26 bars × 2.4 s = 62.4 s (trimmed to 61 s).
import { scoreTip, MELODIES } from '../../../tools/score-tip.mjs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const out = join(dirname(fileURLToPath(import.meta.url)), 'music.wav');
scoreTip({ hit: 6, bars: 26, transpose: -2, melody: MELODIES.hopeful, swing: .03, bright: .5, accents: [41.5, 57.1], dropouts: [[23.3, 25.0]], out });
console.log('wrote', out);
