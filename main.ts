// AI Shorts formula entry, hook lock retention.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const entry = 'HOOK (0-2s): open on the payoff frame, caption the contradiction in 5 words. LOCK: one visual change every 2 seconds, captions highlight the verb, never the noun. RETENTION: end each beat on an unfinished sentence, loop the last frame into the first, and put the comment-bait question at 70% — not the end.';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry, revised.txt'), entry + '\n');
