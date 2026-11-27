// Original score for Reel #1 «ريبورت المدير»: A minor tension → C major groove, "office" melody.
// Shared arrangement in tools/score-chat-reveal.mjs (100 BPM, chat reveal on 12.0 s), extended to 13.5 bars (32.4 s)
// for the before → after transformation: a sweep riser while the sheet cleans (15.6–16.65), a tiny drop-out,
// then a second hit when the dashboard appears (16.8 s = bar 7), a 5-stop report tour on the groove,
// and a third hit on the 2×2 grid (25.2 s), with a short riser and drop-out into it.
// Usage: node music.mjs → source/music.wav
import { scoreChatReveal, MELODIES } from '../../../tools/score-chat-reveal.mjs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const out = join(dirname(fileURLToPath(import.meta.url)), 'music.wav');
scoreChatReveal({
  transpose: 0, melody: MELODIES.office, swing: 0, bright: .6,
  bars: 13.5, risers: [[15.6, 16.65], [24.6, 25.15]], dropouts: [[16.6, 16.8], [25.05, 25.2]], accents: [16.8, 25.2],
  out,
});
console.log('wrote', out);
