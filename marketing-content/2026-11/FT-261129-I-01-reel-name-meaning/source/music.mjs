// Original score for Reel #1 «ريبورت المدير»: A minor tension → C major groove, "office" melody.
// Built with the shared arrangement in tools/score-chat-reveal.mjs (100 BPM, reveal on 12.0 s).
// Usage: node music.mjs → source/music.wav
import { scoreChatReveal, MELODIES } from '../../../tools/score-chat-reveal.mjs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const out = join(dirname(fileURLToPath(import.meta.url)), 'music.wav');
scoreChatReveal({ transpose: 0, melody: MELODIES.office, swing: 0, bright: .6, out });
console.log('wrote', out);
