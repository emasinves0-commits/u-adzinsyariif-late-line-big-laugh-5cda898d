import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(scriptDir, "output");
const setup = "I helped a tourist read the Tube map; ";
const punch = "we both got on the wrong line, but only one of us had a boss.";
const entry = setup + punch;
const outputFile = join(outputDir, "entry.txt");

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputFile, entry, "utf8");
