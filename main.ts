import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join, basename } from 'node:path';

for (const entryName of readdirSync('/input').sort()) {
  const rawText = readFileSync(join('/input', entryName), 'utf8');
  const outName = basename(entryName, 'in') + 'out';
  const flipped = rawText && [...(rawText.endsWith('\n') ? rawText : rawText + '\n')].reverse().join('').split('\n').reverse().join('\n');
  writeFileSync(join('/output', outName), flipped);
}
