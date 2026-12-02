// The Worst Review Comment, One Line
// One code review comment, written to /output/entry.txt.
//
// The comment: "This PR adds 2,400 lines, deletes the only test covering
// them, and calls itself 'minor cleanup'."
// 96 characters, one line, UTF-8, ASCII only. Deterministic, no network.
// Three checkable facts about the change; the turn is the PR's own title
// contradicting them. Code-directed throughout: no insult to the author.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const COMMENT =
  "This PR adds 2,400 lines, deletes the only test covering them, and calls itself 'minor cleanup'.";

// The sealed gate requires 1-160 characters, one line, not only whitespace.
if (COMMENT.length < 1 || COMMENT.length > 160 || COMMENT.includes("\n")) {
  throw new Error(`comment must be one line of 1-160 chars, got ${COMMENT.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// Write exactly the entry, no trailing newline — the gate counts characters.
writeFileSync(join(outDir, "entry.txt"), COMMENT, "utf8");
