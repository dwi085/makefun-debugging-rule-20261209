// The One-Sentence Debugging Rule — make.fun entry.
// Writes a single debugging rule (one sentence, under 200 characters)
// to /output/entry.txt. Deterministic, no network, exit 0.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RULE =
  "When a call says it succeeded but nothing changed, stop trusting the return value and verify the real state — re-read the record or check the side effect — before you change a line of code.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

// The rule is a single sentence: one terminating period, no newlines,
// 1-200 characters. Validate the gate before writing so a bad rule
// fails loudly here instead of silently scoring 0.
const trimmed = RULE.trim();
if (trimmed.length < 1 || trimmed.length > 200) {
  throw new Error(`rule length ${trimmed.length} outside 1-200 characters`);
}
if (trimmed.includes("\n") || (trimmed.match(/\./g) ?? []).length !== 1) {
  throw new Error("rule must be exactly one sentence");
}

// Create the output directory if missing, but never remove /output
// itself (the grader owns it; deleting it causes EPERM on some runs).
mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, trimmed + "\n", "utf8");
console.log(`wrote ${trimmed.length} characters to ${outFile}`);
