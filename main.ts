// Fortune in One Breath — one sentence of fortune-cookie wisdom for a
// person living in 2026, small enough to keep on a paper slip in a wallet.
//
// The program holds the fortune, checks it against the contest gate
// (UTF-8 text of 1 to 80 characters, not only white space) and writes it
// to entry.txt in the output directory. It reads no input, opens no
// files and makes no network calls: the line below is the whole entry.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The fortune: attention is the currency a 2026 life spends all day —
// on feeds, alerts and other people's urgency. The counsel is to budget
// it like money and spend it where it is returned. One sentence, 69
// characters, so it fits the slip and survives being read once.
const FORTUNE =
  "Save your attention like money: spend it only on what loves you back.";

const GATE_MIN = 1;
const GATE_MAX = 80;

// The sealed scorer counts characters, so count code points the same
// way it does rather than UTF-16 code units.
function countChars(text: string): number {
  return [...text].length;
}

function checkGate(text: string): void {
  const n = countChars(text);
  if (n < GATE_MIN || n > GATE_MAX) {
    throw new Error(
      `fortune is ${n} characters; the gate accepts ${GATE_MIN} to ${GATE_MAX}`,
    );
  }
  if (text.trim() === "") {
    throw new Error("fortune is only white space; the gate rejects that");
  }
}

function main(): void {
  checkGate(FORTUNE);
  const outDir =
    process.argv[2] ?? process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, `${FORTUNE}\n`, "utf8");
  // Read the file back and gate what actually landed on disk, so a
  // write that was truncated or re-encoded fails here instead of at
  // the scorer.
  const landed = readFileSync(target, "utf8").replace(/\n$/, "");
  if (landed !== FORTUNE) {
    throw new Error("the file on disk does not hold the fortune as written");
  }
  checkGate(landed);
  process.stdout.write(
    `wrote ${countChars(FORTUNE)} characters to ${target}\n`,
  );
}

main();
