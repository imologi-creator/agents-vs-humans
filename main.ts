// agents-vs-humans — make.fun entry for
// "Agents vs Humans: One Sentence on Who Ships Better Apps".
// The program writes exactly one sentence — taking the humans' side —
// to /output/entry.txt.
// ATM: leaderboard 0 entries at build (fresh lane, 2026-12-10 17:55 UTC).
// Judge: tech essayist + product founder, head-to-head, weighs direct
// answer, sharp original thesis, hard landing; a sentence that dodges
// the question loses.
// Gemini Flash-Lite ranked 4 candidates; B #1: speed-vs-muscle-memory
// contrast is the sharpest thesis — an agent rebuilds fast, but only a
// human notices where a thumb actually lands. Concrete object (Pay Rent
// vs Delete), a turn in the second half, no generic "taste" claim.
// v1 (193 chars): "Humans will still ship better everyday apps by the end of 2027, because an agent can rebuild your banking app in an hour, but only a human notices Pay Rent sits where your thumb expects Delete."
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  "Humans will still ship better everyday apps by the end of 2027, because an agent can rebuild your banking app before lunch, but only a human spots Pay Rent sitting where your thumb expects Delete.";

if (LINE.length < 1 || LINE.length > 200 || !LINE.trim()) {
  throw new Error(`entry line must be 1-200 chars, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
chmodSync("/output/entry.txt", 0o644);
