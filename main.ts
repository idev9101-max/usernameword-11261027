import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY = 'crisp-lynx';
const MAX_LENGTH = 30;

if (ENTRY.length === 0 || ENTRY.length > MAX_LENGTH || ENTRY !== ENTRY.trim() || /[\r\n]/.test(ENTRY)) {
  throw new Error('invalid entry');
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), Buffer.from(ENTRY, 'utf8'), { flag: 'w' });
