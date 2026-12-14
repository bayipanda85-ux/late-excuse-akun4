// The Funniest One-Line Late Excuse entry by Akun 4.
// Writes the entry text to /output/entry.txt (ENTRY_OUTPUT overrides for local tests).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY = "Sorry I'm late \u2014 I was ready early, but my cat sat on my shoes, made eye contact, and legally became my manager.";
const MAX_CHARS = 160;
const OUTPUT_PATH = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";

function validate(entry: string): string[] {
  const problems: string[] = [];
  if (!entry.trim()) problems.push("entry is blank");
  if (entry.length > MAX_CHARS) problems.push(`entry is ${entry.length} chars, over ${MAX_CHARS}`);
  return problems;
}

const problems = validate(ENTRY);
if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY + "\n", "utf8");
console.log(`wrote ${ENTRY.length} chars to ${OUTPUT_PATH}`);
