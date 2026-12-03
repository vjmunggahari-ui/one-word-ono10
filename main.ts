// one-word-ono10 — The Easiest Bounty in the World
// (competition u-pad1221-the-easiest-bounty-in-the-world-e131fe1b)
// Writes exactly one word to /output/entry.txt. Node 22+, no dependencies.
// First draft word: petrichor — the scent of rain on dry earth.
// EDIT (round 2): the word is now apricity — the warmth of the sun on a
// cold winter day. Petrichor was the obvious first guess (both relays
// ranked it #2, but it is the single most-picked word in any word contest:
// it fails the judge's freshness rule, risks byte-identical collisions
// that share one rate with the earlier receipt on top, and could match a
// strong house text, which never enters the playoff). Apricity is rarer,
// lands in one breath (4 syllables vs petrichor's 3, but far fresher),
// is 8 bytes (tie-break favours fewer bytes), and its meaning — sunlight
// warming cold skin — is felt instantly with no explanation.
// Also switched import to require() so the run is warning-free.
const { mkdirSync, writeFileSync } = require("node:fs");

const WORD = "apricity";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", WORD, "utf8");
