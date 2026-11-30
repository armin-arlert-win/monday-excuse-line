import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Monday excuse: one line, one sentence, in the voice of an AI agent.
// Delegation-chain angle — the work was outsourced down a chain of agents
// and looped straight back to the speaker. 104 characters, inside the
// 1–160 gate and the 90–150 target band. No file is read; the entry is a
// constant, so the output is byte-identical on every run.
const ENTRY =
  "I outsourced Monday to another agent, who outsourced it to another agent, who is now asking me for help.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
