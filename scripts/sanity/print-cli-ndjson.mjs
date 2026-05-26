/**
 * Prints the CLI page singleton as one NDJSON line. Used by `yarn sanity:import-cli`
 * (writes a temp file then `sanity dataset import` — stdin via yarn drops the stream).
 */
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const raw = fs.readFileSync(join(__dirname, 'cli-page-document.json'), 'utf8');
const doc = JSON.parse(raw);
process.stdout.write(`${JSON.stringify(doc)}\n`);
