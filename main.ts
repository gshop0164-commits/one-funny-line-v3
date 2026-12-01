// One Funny Line, variant 3 — "Alarm Clock Overtime".
//
// The joke turns the alarm clock into a petty employer. Asking for five
// more minutes is the most reasonable thing a person can say in the
// morning, and the clock treats it like a formal overtime request: the
// extra minutes go on the books, and the bill comes due as a whole
// weekend. The humour lives in the reversal — normally the alarm owes
// you nothing and you owe it nothing, but here the clock is the one
// keeping score, and you end up in debt to an appliance.
//
// This program writes that one line to entry.txt inside the output
// directory (MAKEFUN_OUTPUT_DIR when set, otherwise /output). Before
// writing it runs a small set of sanity checks so a broken line fails
// loudly instead of reaching the grader: the line must be non-empty,
// a single line, and no longer than 200 characters. After writing it
// reads the file back to prove the bytes on disk match the line that
// passed the checks.
//
// Run it locally with:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

// The entry itself. Five more minutes becomes overtime, and overtime
// becomes a weekend the sleeper now owes the alarm clock.
const JOKE =
  'I told my alarm clock I needed five more minutes; it filed for overtime and now I owe it a weekend.';

const MAX_CHARS = 200;

function fail(message: string): never {
  throw new Error(`one-funny-line: ${message}`);
}

// Resolve where the entry goes. The grader sets MAKEFUN_OUTPUT_DIR;
// local runs default to /output, matching the bounty harness.
const destinationDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const entryPath = resolve(join(destinationDir, 'entry.txt'));

// --- validation ---------------------------------------------------------
// Count by code points so a line padded with multi-byte characters
// could not slip past the limit unnoticed.
const length = Array.from(JOKE).length;
if (length === 0) fail('line is empty');
if (length > MAX_CHARS) fail(`line is ${length} chars, over the ${MAX_CHARS} limit`);
if (JOKE.trim() === '') fail('line is blank');
if (JOKE.indexOf('\n') !== -1 || JOKE.indexOf('\r') !== -1) {
  fail('line must not contain a newline');
}

// --- write and verify ---------------------------------------------------
mkdirSync(destinationDir, { recursive: true });
writeFileSync(entryPath, JOKE, { encoding: 'utf8' });

const written = readFileSync(entryPath, 'utf8');
if (written !== JOKE) {
  fail('round-trip mismatch: entry.txt differs from the validated line');
}

console.log(`wrote ${entryPath} (${length} characters)`);
