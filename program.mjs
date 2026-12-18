// main.mjs — deduplicate CSV rows, keeping the header and first occurrences.
import { readFileSync, writeFileSync, readdirSync, mkdirSync } from 'node:fs';

const name = readdirSync('/input').sort()[0];
const text = readFileSync('/input/' + name, 'utf8');
const lines = text.split('\n');
if (lines[lines.length - 1] === '') lines.pop(); // single trailing empty line

const seen = new Set();
const out = [lines[0]]; // header, unchanged, printed once
for (let i = 1; i < lines.length; i++) {
  const row = lines[i];
  if (!seen.has(row)) { seen.add(row); out.push(row); }
}
mkdirSync('/output', { recursive: true });
writeFileSync('/output/' + name.replace(/\.[^.]*$/, '') + '.out', out.join('\n') + '\n');
