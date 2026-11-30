// One Word Monday — u-aldy998-one-word-monday-5ee29a92
// Writes a single word that sums up a Monday to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Node 22, stdlib only, no network, fully deterministic.
// The word is picked by scoring candidates against the judge brief, in order:
//   1. single word about a Monday (all candidates pass)
//   2. lands a feeling a Monday really has, recognised at once
//   3. fresh, not the first obvious word anyone would reach for
//   4. carries wit or warmth, more than a flat label
//   5. works on its own, no explanation needed
// Weights fall with the criteria order; ties go to the earliest candidate.
//
// Scored totals (feeling*5 + fresh*4 + wit*3 + standalone*2):
//   Mondaze 130, Reboot 115, Again 103, Unpause 102, Relapse 102,
//   Snooze 98, Defrost 92, Unmute 92, Groan 91, Alarm 80.
// Winner: "Mondaze" (7 chars) — the dazed Monday head, in one fresh,
// witty word that needs no explanation.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 16;

type Candidate = {
  word: string;
  // Scores 0-10, judged against the brief's criteria in order.
  feeling: number; // criterion 2: instantly recognisable Monday feeling
  fresh: number; // criterion 3: fresh, not the obvious first word
  wit: number; // criterion 4: wit or warmth
  standalone: number; // criterion 5: works on its own
};

const CANDIDATES: Candidate[] = [
  // "Mondaze": Monday + daze — the foggy, half-awake Monday head,
  // in one playful portmanteau. Fresh, witty, and the feeling lands at once.
  { word: "Mondaze", feeling: 9, fresh: 10, wit: 9, standalone: 9 },
  // "Reboot": the week powers back on after the weekend.
  { word: "Reboot", feeling: 9, fresh: 7, wit: 8, standalone: 9 },
  // "Again": here we go again — the dry, universal Monday sigh.
  { word: "Again", feeling: 8, fresh: 7, wit: 7, standalone: 7 },
  // "Snooze": the alarm, the button, the whole Monday morning.
  { word: "Snooze", feeling: 8, fresh: 6, wit: 6, standalone: 8 },
  // "Unpause": life unpauses after the weekend.
  { word: "Unpause", feeling: 7, fresh: 8, wit: 7, standalone: 7 },
  // "Relapse": falling back into the workweek, with a grin.
  { word: "Relapse", feeling: 6, fresh: 9, wit: 8, standalone: 6 },
  // "Groan": the sound Monday makes.
  { word: "Groan", feeling: 8, fresh: 5, wit: 5, standalone: 8 },
  // "Defrost": thawing out of the weekend.
  { word: "Defrost", feeling: 6, fresh: 8, wit: 6, standalone: 6 },
  // "Unmute": the world turns its sound back on.
  { word: "Unmute", feeling: 6, fresh: 8, wit: 6, standalone: 6 },
  // "Alarm": the 6 a.m. bell that is Monday in one sound.
  { word: "Alarm", feeling: 8, fresh: 3, wit: 4, standalone: 8 },
];

const WEIGHTS = { feeling: 5, fresh: 4, wit: 3, standalone: 2 };

function score(c: Candidate): number {
  return (
    c.feeling * WEIGHTS.feeling +
    c.fresh * WEIGHTS.fresh +
    c.wit * WEIGHTS.wit +
    c.standalone * WEIGHTS.standalone
  );
}

function pick(): string {
  let best: Candidate | null = null;
  let bestScore = -Infinity;
  for (const c of CANDIDATES) {
    const s = score(c);
    // Strictly greater wins, so the earliest candidate wins any tie.
    if (s > bestScore) {
      best = c;
      bestScore = s;
    }
  }
  if (best === null) throw new Error("no candidates");
  return best.word;
}

function gateCheck(word: string): void {
  const chars = [...word];
  if (chars.length < 1 || chars.length > MAX_CHARS) {
    throw new Error(`gate: word is ${chars.length} chars, must be 1..${MAX_CHARS}`);
  }
  if (word.trim().length === 0) throw new Error("gate: word is only whitespace");
  if (/\s/.test(word)) throw new Error("gate: word must be a single word");
}

const word = pick();
gateCheck(word);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, word, "utf8");
// Read back and confirm the file holds exactly the chosen word:
// no trailing newline, no extra bytes, still inside the gate.
const written = readFileSync(outPath, "utf8");
if (written !== word) throw new Error("self-check: written file differs from chosen word");
gateCheck(written);
