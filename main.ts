// Explain Your Job to Grandma in One Line — entry for the make.fun bounty.
// Writes the entry to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Deterministic: no network, no randomness, no clock. Node stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Grandma, I'm a sleep coach: grown adults pay me to say bedtime, lights out, no biscuits — exactly what you told us for free.";

function selfCheck(text: string): void {
  const chars = [...text].length;
  // Gate: 1-200 characters including the trailing newline written below.
  if (chars < 1 || chars + 1 > 200) throw new Error(`gate: ${chars} chars, need 1-199`);
  if (!text.trim()) throw new Error("gate: whitespace only");
  // Brief: one sentence, at most 25 words, plain words, job recognisable.
  const words = text.trim().split(/\s+/).length;
  if (words > 25) throw new Error(`brief: ${words} words, need at most 25`);
  if (!text.endsWith(".") || (text.match(/[.!?]/g) ?? []).length !== 1) {
    throw new Error("brief: must be exactly one sentence");
  }
  if (text.includes("\n")) throw new Error("brief: must be one line");
  const required = [
    "Grandma, I'm a sleep coach:",
    "grown adults pay me",
    "bedtime, lights out, no biscuits",
    "— exactly what you told us for free.",
  ];
  for (const term of required) {
    if (!text.includes(term)) throw new Error(`missing required element: ${term}`);
  }
}

selfCheck(ENTRY);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`wrote ${[...ENTRY].length} chars to ${join(outDir, "entry.txt")}`);
