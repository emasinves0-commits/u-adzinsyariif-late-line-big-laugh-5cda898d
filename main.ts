// Late Line, Big Laugh — badgev2 install.
// Emits one short excuse for being late into entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_CHARS = 280;
const OUTPUT_NAME = "entry.txt";

const badgeBeat = "My badge opened the door first try,";
const worryBeat = "so I spent fifteen minutes confirming";
const closerBeat = "I hadn't been fired overnight.";

const excuse = [badgeBeat, worryBeat, closerBeat].join(" ");

function outDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.length > 0) return fromEnv;
  return join(dirname(fileURLToPath(import.meta.url)), "output");
}

function writeEntry(text: string): number {
  const dir = outDir();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, OUTPUT_NAME), text, "utf8");
  return text.length;
}

function main(): void {
  if (excuse.length === 0 || excuse.length > MAX_CHARS) {
    throw new Error(`entry length ${excuse.length} outside 1..${MAX_CHARS}`);
  }
  const written = writeEntry(excuse);
  console.log(`wrote ${written} chars`);
}

main();
