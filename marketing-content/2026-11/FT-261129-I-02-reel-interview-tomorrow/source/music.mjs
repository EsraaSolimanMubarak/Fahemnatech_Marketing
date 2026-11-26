// Original score for «الإنترفيو بكرة»: built with the shared arrangement in tools/score-chat-reveal.mjs
// (100 BPM, reveal on 12.0 s). transpose 5, melody "hopeful". Usage: node music.mjs → source/music.wav
import { scoreChatReveal, MELODIES } from '../../../tools/score-chat-reveal.mjs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const out = join(dirname(fileURLToPath(import.meta.url)), 'music.wav');
scoreChatReveal({ transpose: 5, melody: MELODIES.hopeful, swing: 0.04, bright: 0.55, out });
console.log('wrote', out);
