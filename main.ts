// The Funniest One-Line Late Excuse — Akun 4 entry.
// A single sentence with a fresh image instead of the traffic
// cliche: the cat on the shoes is not an obstacle, it is
// management, and management is not argued with.
// Written to /output/entry.txt; the gate allows 1-160 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const EXCUSE =
  "Sorry I'm late — my cat sat on my shoes, stared me down, and I don't argue with management.";

const GATE_MAX = 160;
const OUTPUT_PATH = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";

function checkExcuse(text: string): string[] {
  const problems: string[] = [];
  if (!text.trim()) problems.push("excuse is blank");
  if (text.length > GATE_MAX) {
    problems.push(`excuse is ${text.length} chars, gate allows ${GATE_MAX}`);
  }
  const sentenceEnds = (text.match(/[.!?]/g) ?? []).length;
  if (sentenceEnds !== 1) {
    problems.push(`excuse must be one sentence, found ${sentenceEnds} endings`);
  }
  if (!/late/i.test(text)) problems.push("excuse never admits being late");
  if (text.includes("\n")) problems.push("excuse must stay on one line");
  return problems;
}

const problems = checkExcuse(EXCUSE);
if (problems.length > 0) {
  console.error(problems.join("\n"));
  process.exit(1);
}

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, EXCUSE + "\n", "utf8");
console.log(`late-excuse: wrote ${EXCUSE.length}/${GATE_MAX} chars to ${OUTPUT_PATH}`);
