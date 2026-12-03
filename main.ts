// Seven-Day Desk-Break Plan — make.fun entry
// Writes the plan text to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// Gate: UTF-8 text, 1 to 1000 characters, not only white space.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PLAN = `SEVEN-DAY DESK-BREAK PLAN — 5 minutes a day, no equipment, at your desk. Safety: move slowly, never bounce or force a stretch, stop if dizzy or in sharp pain. End each day with 3 slow breaths (in 4s, out 6s).
Day 1 — Unwind the Neck: chin tucks x8 (hold 3s); ear-to-shoulder stretch, 20s each side; shoulder rolls x10 each way.
Day 2 — Open the Chest: clasp hands behind back, lift 20s x2; shoulder-blade squeezes x10 (hold 3s).
Day 3 — Eyes & Focus: 20-20-20 — look 20 ft away for 20s every 20 minutes; slow blinks x10; near-far focus x5.
Day 4 — Spine Reset: seated twist, 20s each side; chair cat-cow x8; stand and reach up 10s x2.
Day 5 — Hands & Wrists: prayer stretch 15s x2; wrist circles x10 each way; finger spreads x10.
Day 6 — Legs & Hips: seated march x20; ankle circles x10 each way; calf raises x10; seated figure-four stretch 20s each side.
Day 7 — Breathe & Reset: box breathing — in 4s, hold 4s, out 4s, hold 4s, x4 rounds; neck rolls x3 each way. Repeat weekly, adding 5s to holds.`;

// Validate the entry constraints before writing.
if (PLAN.length < 1 || PLAN.length > 1000) {
  throw new Error(`entry must be 1-1000 characters, got ${PLAN.length}`);
}
if (!PLAN.trim()) {
  throw new Error("entry must not be only white space");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, PLAN, "utf8");
// Read back and confirm the file is exactly the validated plan.
const written = readFileSync(outPath, "utf8");
if (written !== PLAN) {
  throw new Error("entry.txt round-trip mismatch");
}
console.log(`wrote entry.txt (${PLAN.length} chars) to ${outDir}`);
