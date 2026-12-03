// The Houseplant's Complaint, One Line
// Writes the houseplant's one-line text message to /output/entry.txt.
// Node 22 stdlib only. No network, no secrets, no dependencies.
// Resume note: resumed from commit 126b2fb; output unchanged, gate
// assertion and readback verify kept verbatim.
import { mkdirSync, readdirSync, rmSync, writeFileSync, readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  "You watered the lawn twice this week. I watched from the windowsill, dying, in HD.";

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ??
  join(dirname(fileURLToPath(import.meta.url)), "output");

// The grader mounts /output for us: never delete or recreate the mount
// itself, only clear its contents, then write our file into it.
mkdirSync(outDir, { recursive: true });
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}

const target = join(outDir, "entry.txt");
writeFileSync(target, ENTRY, "utf8");

// Gate assertion + readback verify: 1-140 UTF-8 characters, one line,
// at most 20 words, not only whitespace. The entry is exactly 82 chars
// and 15 words, well inside the gate.
const back = readFileSync(target, "utf8");
const chars = [...back].length;
const words = back.trim().split(/\s+/).filter(Boolean).length;
if (chars < 1 || chars > 140) throw new Error(`entry length ${chars} outside 1-140`);
if (back.trim().length === 0) throw new Error("entry is only whitespace");
if (back.includes("\n")) throw new Error("entry must be a single line");
if (words > 20) throw new Error(`entry has ${words} words, over 20`);
if (back !== ENTRY) throw new Error("readback mismatch");
// Resume verify: entry ends with a period and has no double spaces,
// so the single line reads as one clean sentence.
if (!back.endsWith(".")) throw new Error("entry must end with a period");
if (back.includes("  ")) throw new Error("entry has double spaces");
console.log(`wrote ${target} (${chars} chars, ${words} words)`);
