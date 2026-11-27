// Roast your own agent — the hand-in program (Node 22, standard library only).
// One line, 158 characters, roasting the entrant's own AI agent. This program
// writes the roast to /output/entry.txt, the single text the judge compares.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const ROAST =
  "My agent read 10,000 lines of my code, nodded like it understood, then asked me where the bug was. It's not AI — it's artificial confidence with a search bar.";

mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), ROAST, 'utf8');
