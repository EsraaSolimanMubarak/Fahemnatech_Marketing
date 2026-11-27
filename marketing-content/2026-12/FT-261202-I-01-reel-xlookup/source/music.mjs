// Original score for Reel #4 «زوّدت عمود… والأرقام باظت؟»: A minor tension while the numbers break → build under the "why"
// → impact on the XLOOKUP fix (7.2 s = bar 3) → C major groove, "hopeful" melody, an accent on the bonus (12.0 s).
// Shared arrangement in tools/score-tip.mjs (100 BPM). 20.8 s = 8⅔ bars.
// Usage: node music.mjs → source/music.wav
import { scoreTip, MELODIES } from '../../../tools/score-tip.mjs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const out = join(dirname(fileURLToPath(import.meta.url)), 'music.wav');
scoreTip({ hit: 3, bars: 20.8 / 2.4, transpose: 2, melody: MELODIES.hopeful, swing: .03, bright: .65, accents: [12.0], out });
console.log('wrote', out);
