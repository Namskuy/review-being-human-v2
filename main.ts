// Funniest One-Line Review of Being Human Wins — v2 entry program.
// Writes one single-sentence product review of being a human, closing with
// a star rating, to $MAKEFUN_OUTPUT_DIR/entry.txt (fallback /output).
// Deterministic: one fixed literal, no network, no clock, no randomness.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The winning line from the funnel in FUNNEL.md (C28, 131 chars, 25 whitespace
// tokens including the ★★ glyph, one sentence).
// "Dave" is the named person who pays a priced consequence (forty quid) for
// betting on the narrator's knees — the dimension this v2 beats v1 on:
// PRICED CONSEQUENCE TO A NAMED PERSON + COMPLICIT GAMBLER + CREDITOR REVERSAL.
const LINE =
  "My knees predict rain better than the forecast, Dave bets on them every Friday, and Dave now owes my knees forty quid: two stars ★★";

// Guards: the brief's hard rules, checked before writing so a wrong line
// fails loudly instead of shipping a bad entry.
const tokens = LINE.split(/\s+/).filter(Boolean);
if (LINE.length < 1 || LINE.length > 180) {
  throw new Error(`line is ${LINE.length} chars, gate is 1-180`);
}
if (tokens.length > 25) {
  throw new Error(`line is ${tokens.length} tokens, brief allows 25`);
}
if (LINE.includes("\n") || LINE.includes(".")) {
  throw new Error("line must be a single sentence with no full stop");
}
if (!/two stars ★★$/.test(LINE)) {
  throw new Error("line must close with its star rating");
}
// The rating must be exactly two star glyphs, part of the joke: a different
// count would change the rating the judge reads. The line is also checked for
// the named payer ("Dave") and the priced debt ("forty quid") — the two
// load-bearing details of the funnel winner — so a typo that drops either
// fails loudly instead of shipping a weaker line.
if ((LINE.match(/★/g) || []).length !== 2) {
  throw new Error("line must contain exactly two star glyphs");
}
if (!LINE.includes("Dave") || !LINE.includes("forty quid")) {
  throw new Error("line must name Dave and the forty-quid debt");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
// Never chmod the output directory itself: in the grader sandbox /output is
// a mount the program does not own, and chmod on it throws EPERM after the
// outputs are already written (the v1 lesson). mkdirSync with recursive:true
// only creates what is missing and never touches existing permissions.
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Read back and verify byte-for-byte, so a silent write failure fails loudly.
const back = readFileSync(outPath, "utf8");
if (back !== LINE) {
  throw new Error("entry.txt does not match the winning line");
}
