import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "I came home heavier, smelling of hotel soap, carrying one damp swimsuit and sand from a beach you never got to see.";

if (line.length > 160) throw new Error("line too long: " + line.length);
if (line.trim() !== line || line.length === 0) throw new Error("line must be non-empty and unpadded");
if (line.includes("\n")) throw new Error("must be one line");
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), line + "\n");
console.log(line);
console.log(`(${line.length} chars, ${line.trim().split(/\s+/).length} words)`);
