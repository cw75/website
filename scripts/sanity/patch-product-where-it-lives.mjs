/**
 * Patches only `whereItLives` on the product page singleton (does not replace the document).
 *
 *   SANITY_API_TOKEN=<write-token> node scripts/sanity/patch-product-where-it-lives.mjs
 */
import fs from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createClient } from '@sanity/client';

const __dirname = dirname(fileURLToPath(import.meta.url));
const token = process.env.SANITY_API_TOKEN ?? process.env.SANITY_AUTH_TOKEN;
if (!token) {
  console.error('Set SANITY_API_TOKEN (or SANITY_AUTH_TOKEN) with write access.');
  process.exit(1);
}

const raw = fs.readFileSync(join(__dirname, 'product-page-document.json'), 'utf8');
const { whereItLives } = JSON.parse(raw);
if (!whereItLives?.items?.length) {
  console.error('product-page-document.json is missing whereItLives.items');
  process.exit(1);
}

const client = createClient({
  projectId: 'b3uvbvvc',
  dataset: 'production',
  apiVersion: '2024-01-01',
  token,
  useCdn: false,
});

const result = await client
  .patch('singleton-productPage')
  .set({ whereItLives })
  .commit({ visibility: 'sync' });

console.log('Patched singleton-productPage.whereItLives', result._rev);
