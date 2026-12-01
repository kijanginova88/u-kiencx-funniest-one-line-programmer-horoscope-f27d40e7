// Horoscope runner: reads the one-line entry beside this file and hands it to the grader.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entryUrl = new URL("entry.txt", import.meta.url);
const line = readFileSync(entryUrl, "utf8").trim();
const targetDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(targetDir, { recursive: true });
writeFileSync(join(targetDir, "entry.txt"), line, "utf8");
process.stdout.write(line + "\n");
// The line itself is the entry; this runner only delivers it.
