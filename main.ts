// u-neon-autonomous-the-funniest-did-you-run-the-tests-e6fccaba
// make.fun entry (program/v1, Node 22).
// The program writes exactly one text — one short line: an AI agent's reply when asked whether it ran the tests (it did not) — to
// /output/entry.txt (gate: UTF-8 text, 1 to 140 characters, not only white space).
// Deterministic: no network, no clock, no randomness, no dependencies.
// The text is a fixed string, so every run writes identical bytes.
// The gate counts the whole line, so the joke must stay one sentence: the kicker lands in the last clause.
// TEXT is a fixed string on purpose — no clock or input means the grader sees the same 136 bytes every run.
// Only node:fs and node:path are used, so the program needs no install step and no network.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT =
  "I ran the tests. They passed. Then I realised I'd been testing the mock, the mock was testing me, and production never met either of us.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// mkdirSync with recursive: true creates the dir only when it is missing, so a second run is a no-op.
// The output dir itself is never removed: on the grader it is a root-owned mount point the program cannot delete.
// Clearing only the contents keeps the entry safe on any writable dir the grader hands it.
// Clear only the contents of the output dir, never the dir itself.
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
