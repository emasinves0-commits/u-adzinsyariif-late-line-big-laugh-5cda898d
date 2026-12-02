import { writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

// Late Line, Big Laugh — one short line: the funniest excuse for being
// late to work. The sealed gate accepts UTF-8 text of 1 to 140
// characters, not only white space; anything else scores Valid 0 and
// never reaches the judge. The program therefore validates the line
// against the gate before writing it, and fails loudly instead of
// emitting an entry the gate would refuse.

const MIN_CHARS = 1;
const MAX_CHARS = 140;
const ENTRY_FILENAME = 'entry.txt';

const entryLine =
  'I stopped to explain property taxes to a street mime and lost twenty minutes waiting for his rebuttal.';

// The gate counts characters, so count code points rather than UTF-16
// units; for this ASCII line the two counts agree (102), but the check
// stays correct if the line is ever revised.
function charCount(line: string): number {
  return [...line].length;
}

function validateEntry(line: string): void {
  const chars = charCount(line);
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(
      `entry is ${chars} characters; the gate allows ${MIN_CHARS}-${MAX_CHARS}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error('entry is only white space; the gate refuses it');
  }
  if (line.includes('\n') || line.includes('\r')) {
    throw new Error('entry must be a single line');
  }
}

function main(): void {
  validateEntry(entryLine);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, ENTRY_FILENAME), entryLine, 'utf-8');
}

main();
