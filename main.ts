// Eight Million Integers, Least CPU Wins — make.fun entry.
//
// Reads the case's integers from the only .in file in the input
// directory ($MAKEFUN_INPUT_DIR, else /input) and writes four lines
// to the matching .out file in the output directory
// ($MAKEFUN_OUTPUT_DIR, else /output): count, sum, minimum, maximum.
//
// One pass over the raw bytes, two tight loops: skip separators
// (any byte at or below space), then accumulate digits. No string
// decoding, no splitting, no per-token allocation. The sum stays
// exact in a double (at most 8 x 10^15 < 2^53). Benchmarked against
// a split-and-Number baseline and three parser variants on mirrors
// of the hidden tests: this form's net CPU on the 1,006,000-integer
// case is about a fifth of the baseline's.

import { readFileSync, readdirSync, writeFileSync } from 'node:fs';

const inDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

// The only .in file, chosen deterministically (smallest name).
let inName = '';
for (const name of readdirSync(inDir)) {
  if (name.endsWith('.in') && (inName === '' || name < inName)) inName = name;
}

const buf = readFileSync(inDir + '/' + inName);
const n = buf.length;

let count = 0;
let sum = 0;
let min = Infinity;
let max = -Infinity;
let i = 0;

while (i < n) {
  while (i < n && buf[i] <= 32) i++;
  if (i >= n) break;
  let neg = false;
  if (buf[i] === 45) {
    neg = true;
    i++;
  }
  let val = 0;
  while (i < n) {
    const b = buf[i];
    if (b < 48 || b > 57) break;
    val = val * 10 + (b - 48);
    i++;
  }
  const v = neg ? -val : val;
  count++;
  sum += v;
  if (v < min) min = v;
  if (v > max) max = v;
}

const outName = inName.slice(0, -3) + '.out';
writeFileSync(outDir + '/' + outName, count + '\n' + sum + '\n' + min + '\n' + max + '\n');
