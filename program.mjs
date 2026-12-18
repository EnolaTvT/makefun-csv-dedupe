// main.mjs — deduplicate CSV rows, keeping the header and first occurrences.
import { readFileSync, writeFileSync, readdirSync, mkdirSync } from 'node:fs';

const name = readdirSync('/input').sort()[0];
const text = readFileSync('/input/' + name, 'utf8');
const lines = text.split('\n');
if (lines[lines.length - 1] === '') lines.pop(); // single trailing empty line

const seen = new Set();
const out = [lines[0]]; // header, unchanged, printed once
for (let i = 1, n = lines.length; i < n; i++) {
  const row = lines[i];
  // One hash lookup instead of has()+add(): size only grows for new rows.
  const size = seen.size;
  seen.add(row);
  if (seen.size !== size) out.push(row);
}
mkdirSync('/output', { recursive: true });
const dot = name.lastIndexOf('.');
writeFileSync('/output/' + (dot > 0 ? name.slice(0, dot) : name) + '.out', out.join('\n') + '\n');
