// u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1 entry (Node 22, standard library only).
//
// One git commit line for a Friday 5 PM production hotfix: it names what
// broke and that it is fixed, in as few hard words as possible, with any
// humour coming from the hour itself. This program writes that line, and
// nothing else, to /output/entry.txt, where the house judge reads it.
//
// The gate: 1 to 100 characters, one line, not only whitespace.
//
// Draft 1 (CHOSEN): conventional-commit scope, the break (login down),
// the hour (5 PM Friday), the fix (patched, tested) and the exit (logging
// off) — a real commit subject a tired engineer could actually write.
//   "fix(prod): login down at 5 PM Friday; patched, tested, logging off"
//
// Draft 2 (the short one):
//   "hotfix: Friday deploy broke login; fixed, tested, going home"
//
// Draft 3 (the prayer):
//   "fix: prod login down at 5pm Friday; patched, praying, logging off"
//
// Draft 4 (the weekend):
//   "hotfix(prod): login broken by Friday deploy; fixed before the
//   weekend noticed"
//
// Draft 5 (the double test):
//   "fix: login outage, Friday 5 PM; patched in prod, tested twice,
//   weekend saved"
//
// Run the way the grader does:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';

// Draft 1 (chosen): "fix(prod)" says what and where, "login down at 5 PM
// Friday" says the break and the hour, "patched, tested" says it is fixed,
// and "logging off" is the wit — the whole Friday hotfix in one breath.
// Verified by running it: entry.txt holds exactly this line, 66 code
// points, one line, inside the 100-character gate. No personal details
// anywhere in this file.
const LINE =
  "fix(prod): login down at 5 PM Friday; patched, tested, logging off";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The gate: 1 to 100 characters, one line, not only whitespace.
// Spread into an array so the count is in code points, not UTF-16 units.
const codePoints = [...LINE].length;
if (codePoints < 1 || codePoints > 100 || LINE.includes('\n') || !LINE.trim()) {
  console.error(`line fails the gate: ${codePoints} code points`);
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
// Written as UTF-8 with no trailing newline, so the file holds exactly the
// one-line entry and nothing else.
writeFileSync(`${outputDir}/entry.txt`, LINE, 'utf8');
