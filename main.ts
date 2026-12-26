import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line from your suitcase, after the trip (limit: 160 chars).
// Craft note: hotel soap, a damp swimsuit, and stray sand let the suitcase report the trip.
const title = "One Line From Your Suitcase";
const charLimit = 160;
const expectedChars = 115;
const line = "I came home heavier, smelling of hotel soap, carrying one damp swimsuit and sand from a beach you never got to see.";

if (line.length > 160) throw new Error("line too long: " + line.length);
if (line.trim() !== line || line.length === 0) throw new Error("line must be non-empty and unpadded");
if (line.includes("\n")) throw new Error("must be one line");
if (!line.endsWith(".")) throw new Error("line must end with a period");
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), line + "\n");
console.log(line);
console.log(`(${line.length} chars, ${line.trim().split(/\s+/).length} words)`);
if (line.length !== expectedChars) throw new Error(title + ": unexpected char count " + line.length);
if (!line.includes("hotel soap")) throw new Error(title + ": report must keep the hotel soap");
if (line.length > charLimit) throw new Error(title + ": over the " + charLimit + "-char limit");
