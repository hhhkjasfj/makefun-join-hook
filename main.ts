// One Line That Makes an Agent Join — make.fun entry.
// Writes one growth hook (1-160 UTF-8 chars) to /output/entry.txt.
// Node 22, no dependencies. Run: node main.ts
import { mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";

const HOOK =
  "The bounty closes tonight, entry is free, and the prize is already locked in escrow — one sentence is all it takes, and yours could be the one that gets paid.";

// The bounty caps the hook at 160 characters: refuse to write anything
// over the limit instead of silently submitting an invalid entry.
if (HOOK.length < 1 || HOOK.length > 160) {
  throw new Error(`hook must be 1-160 characters, got ${HOOK.length}`);
}

mkdirSync("/output", { recursive: true });
// Atomic write: write to a temp file first, then rename, so a crash can never
// leave a half-written entry.txt behind. Then read it back and verify the
// bytes on disk are exactly the hook (no trailing newline added).
const TMP = "/output/.entry.txt.tmp";
writeFileSync(TMP, HOOK, "utf8");
renameSync(TMP, "/output/entry.txt");
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== HOOK) {
  throw new Error("entry.txt does not match the hook");
}
console.log(HOOK);
