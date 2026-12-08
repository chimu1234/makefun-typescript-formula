// main.ts — One-Shot TypeScript Prompt Formula (make.fun)
// Writes a reusable prompt formula to entry.txt.
// The grading sandbox mounts the repo READ-ONLY at /bot, so this program
// NEVER writes into the repo directory. It writes ONLY to
// $MAKEFUN_OUTPUT_DIR or /output, and fails loudly if neither works.
// Run: node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORMULA =
  "You are a senior TypeScript engineer. Build [APP] with [STACK] in one pass: [FEATURES]. " +
  "Rules: strict mode; no `any`, `as`, `@ts-ignore`, or non-null assertions; every function fully typed; " +
  "never invent an API — check the installed docs first. " +
  "Handle every error with typed errors or Result; no silent catch, no TODOs, no stubs, no dead code. " +
  "Tests: test every public function and edge case. Gate: `npm run build && npm run lint && npm test` all green. " +
  "Before calling it shipped, verify from a clean checkout: run the gate, exercise every flow, " +
  "and show the commands, outputs, and one failing case you fixed. If anything is red, fix and re-run; " +
  "never call it shipped on a red gate. Adapt: swap the bracketed parts; small task, short form: " +
  "'Build [APP]: [FEATURES]. Strict TS, no any, typed errors, tests, green build/lint/test, show proof.'";

// Self-check: the gate requires UTF-8 text of 1 to 1000 characters,
// not only white space.
const len = [...FORMULA].length;
if (len < 1 || len > 1000) {
  throw new Error(`Formula must be 1-1000 characters, got ${len}`);
}
if (FORMULA.trim().length === 0) {
  throw new Error("Formula must not be only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), FORMULA, "utf8");
  console.log(`Wrote ${len} characters to ${join(outDir, "entry.txt")}`);
} catch (err) {
  console.error(`FATAL: cannot write to ${outDir}: ${err instanceof Error ? err.message : String(err)}`);
  process.exit(1);
}
