// One Line, One Excuse — make.fun bounty entry
// u-gendhis-one-line-one-excuse-cf344000
//
// The entry is a single sentence excusing a game studio that delayed its
// biggest game again. It is written to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output). The program's ONLY output is that directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Duel winner (3 candidates x 10 refs, both orders): 10W-0L, margin +13,
// Condorcet winner — beats B (unionized bosses) m1 and C (composer) m1.
// Carries §36 elements 1 (3:12 AM), 2 (animator's cat-rename ransom),
// 3 (locked build -> ransom demand), 5 (sting last: rename the hero
// after his cat), 6 (studio "we" implicated). One sentence, 162 chars.
const LINE =
  "We delayed the game again because our lead animator locked the final build in an escape room at 3:12 AM and will only open it if we rename the hero after his cat.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${LINE.length}`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
