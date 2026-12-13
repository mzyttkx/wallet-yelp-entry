// Your Wallet's One-Line Yelp Review of Your Spending
// make.fun entry. One line, at most 199 characters: a tired wallet
// rates the person who keeps emptying it, star-rating energy included.
// Node 22, standard library only. Writes the line to /output/entry.txt.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The review. Only the wallet was there for all of it: the 2 a.m.
// impulse tip, the subscription nobody opens, and the ancient receipt
// it is still folded around like a grudge.
const line =
  '★★☆☆☆ Tipped 40% on a 2 a.m. impulse buy, still paying for a gym app he opened once in March, and keeps me folded around a receipt from 2019.';

// Gate: UTF-8 text of 1 to 199 characters, not only white space. Count
// code points rather than UTF-16 units so each star counts once.
const charCount = [...line].length;
if (charCount < 1 || charCount > 199 || line.trim() === '') {
  console.error(`line out of gate range: ${charCount} chars`);
  process.exit(1);
}

// The brief wants star-rating energy up front: exactly five star
// glyphs opening the line, so the verdict reads before the complaint.
if (!/^[★☆]{5} /u.test(line)) {
  console.error('line must open with a five-star rating');
  process.exit(1);
}

// One line only: a stray newline would read as a second review, and
// padding would blunt the verdict, so refuse anything untrimmed.
if (/[\r\n]/.test(line) || line.trim() !== line) {
  console.error('line must be a single trimmed line');
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), line, 'utf8');
console.log(line);
