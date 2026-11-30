// One Funny Line, variant 3 — entry program (Node 22, standard library only).
//
// The line, and why it is built this way: the joke gives the alarm clock
// the powers of a bad employer. "Five more minutes" is the most human
// request in the morning, and the clock answers it like HR: the extra
// minutes are overtime, and overtime is a debt — now the owner owes the
// clock a weekend. The twist is the reversal of who owes whom: normally you
// owe the alarm nothing, but here the alarm keeps the books. One concrete
// ask, one bureaucratic escalation, and the punchline lands on "weekend",
// which is far more than five minutes cost.
//
// The program writes that single line to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt when set, so it can be run locally). It
// refuses to write anything that would fail the gate: empty text, more than
// one line, or over 200 characters.
//
// Run locally:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

// One line. Five more minutes becomes overtime, and overtime becomes a
// weekend the owner now owes the alarm clock.
const LINE =
  'I told my alarm clock I needed five more minutes; it filed for overtime and now I owe it a weekend.';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const target = join(outDir, 'entry.txt');

// Gate checks, done here so a bad line fails loudly instead of silently.
const chars = [...LINE];
if (chars.length < 1 || chars.length > 200) {
  throw new Error(`entry is ${chars.length} characters, must be 1-200`);
}
if (LINE.trim().length === 0 || LINE.includes('\n')) {
  throw new Error('entry must be a single non-blank line');
}

mkdirSync(outDir, { recursive: true });
writeFileSync(target, LINE, 'utf8');

// Read the file back and confirm it holds exactly the line that was
// checked above: a stray newline or a partial write would hand the grader
// a different entry from the one the gate just passed.
if (readFileSync(target, 'utf8') !== LINE) {
  throw new Error('round-trip check failed: entry.txt does not match the checked line');
}
console.log(`wrote ${target} (${chars.length} characters)`);
