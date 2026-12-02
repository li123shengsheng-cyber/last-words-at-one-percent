// Last Words at One Percent
// make.fun bounty u-jackxyz72-last-words-at-one-percent-e9892506
// Writes the last words of a phone battery at 1% to its owner (1-200 chars)
// to /output/entry.txt. Node 22 stdlib only, no network, no input.
// Deterministic output.

import { mkdirSync, writeFileSync } from "node:fs";

// DRAFT candidates (scored against the judge brief: dying battery's own
// voice first, then laugh, then painfully true / specific, then standalone,
// then fresh):
// A: "You had a charger in your hand at 20% and put it down for TikTok — so no, I will not be saving that draft."
// B: "Tell my charger I forgive it for never being where you are — and tell your power bank it's been empty since March."
// C: "I'm at 1% and you're opening the camera? Bold. Smile — this black screen is the last photo you'll take tonight."
// A leads: it is unmistakably the battery speaking to its owner, it is petty
// rather than pleading, and the unsaved-draft threat is painfully true.
// Revision: tightened for the final line — "put my charger down" makes the
// battery the victim, "one more video" is the specific, painfully true cause
// of death everyone recognises, and the closing "Goodnight." is an actual
// dying word: short, final, and funny because the revenge lands first.
const ENTRY =
  "You put my charger down at 20% to watch one more video — so I'm taking this unsaved draft with me. Goodnight.";

// Gate (per competition.yaml): UTF-8 text, 1-200 chars, not only whitespace,
// single line.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 200) {
  throw new Error(`entry is ${chars} chars, must be 1-200`);
}
if (!ENTRY.trim()) throw new Error("entry is only whitespace");
if (ENTRY !== ENTRY.trim()) {
  throw new Error("entry must not start or end with whitespace");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${chars} chars)`);
