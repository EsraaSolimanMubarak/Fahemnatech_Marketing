// Original score for «مشروع البيت»: built with the shared arrangement in tools/score-chat-reveal.mjs
// (100 BPM, reveal on 12.0 s). transpose 7, melody "playful". Usage: node music.mjs → source/music.wav
import { scoreChatReveal, MELODIES } from '../../../tools/score-chat-reveal.mjs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const out = join(dirname(fileURLToPath(import.meta.url)), 'music.wav');
scoreChatReveal({ transpose: 7, melody: MELODIES.playful, swing: 0.06, bright: 0.75, out });
console.log('wrote', out);
