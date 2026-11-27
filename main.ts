// One Line, No Deadline Met — u-markk-st-one-line-no-deadline-met-6adc00ce
// Writes a single-line joke excusing a missed deadline to /output/entry.txt
// (OUTPUT_PATH override for local runs).
// Gate: UTF-8 text, 1–200 characters, not only whitespace, exactly one line.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

export const ENTRY =
  "The deadline and I agreed to see other people — it just hasn't told you yet.";
export const MAX_CHARS = 200;

export function validateEntry(text: string): void {
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(`entry must be 1–${MAX_CHARS} characters, got ${text.length}`);
  }
  if (text.trim().length === 0) throw new Error("entry must not be only whitespace");
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (!/[.!?…]$/.test(text)) {
    throw new Error("entry must end with terminal punctuation (one clean sentence)");
  }
}

export function main(): string {
  validateEntry(ENTRY);
  const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, ENTRY, "utf8");
  return outPath;
}

const out = main();
console.log(`wrote ${ENTRY.length} chars to ${out}`);
