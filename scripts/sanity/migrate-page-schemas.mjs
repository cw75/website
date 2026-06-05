/**
 * Renames Sanity singletons after the /product ↔ /platform reorganization:
 *   productPage (singleton-productPage) → platformPage (singleton-platformPage)
 *   cliPage (singleton-cliPage)         → productPage (singleton-productPage)
 *
 * Preferred (uses your logged-in Sanity user — no API token needed):
 *   yarn sanity:login
 *   yarn sanity:migrate-page-schemas
 *
 * Or with an API token (token must have Editor or Administrator role):
 *   SANITY_API_TOKEN=<token> node scripts/sanity/migrate-page-schemas.mjs
 */
import { createClient } from '@sanity/client';

async function createMigrationClient() {
  // When run via `sanity exec --with-user-token`, use the authenticated CLI client.
  try {
    const { getCliClient } = await import('sanity/cli');
    const cliClient = getCliClient();
    if (cliClient.config().token) {
      return cliClient.withConfig({ apiVersion: '2024-01-01', useCdn: false });
    }
  } catch {
    // Not running inside `sanity exec` — fall through to env token.
  }

  const token = process.env.SANITY_API_TOKEN ?? process.env.SANITY_AUTH_TOKEN;
  if (!token) {
    console.error(
      [
        'No write credentials found.',
        '',
        'Option A (recommended): run via Sanity CLI with your user session:',
        '  yarn sanity:login',
        '  yarn sanity:migrate-page-schemas',
        '',
        'Option B: set SANITY_API_TOKEN to a robot token with the Editor role',
        '  (Viewer tokens are read-only and will fail with "permission update required").',
        '  Create one at manage.sanity.io → Project → API → Tokens.',
      ].join('\n')
    );
    process.exit(1);
  }

  return createClient({
    projectId: 'b3uvbvvc',
    dataset: 'production',
    apiVersion: '2024-01-01',
    token,
    useCdn: false,
  });
}

const client = await createMigrationClient();

const oldProductPage = await client.fetch(`*[_id == "singleton-productPage"][0]`);
const oldCliPage = await client.fetch(`*[_id == "singleton-cliPage"][0]`);

if (!oldProductPage && !oldCliPage) {
  const alreadyMigrated = await client.fetch(`{
    "platform": *[_id == "singleton-platformPage"][0]._type,
    "product": *[_id == "singleton-productPage"][0]._type
  }`);
  if (alreadyMigrated.platform === 'platformPage' && alreadyMigrated.product === 'productPage') {
    console.log('Migration already complete (platformPage + productPage singletons found).');
    process.exit(0);
  }
  console.log('Nothing to migrate — expected singleton-productPage and/or singleton-cliPage.');
  process.exit(0);
}

const tx = client.transaction();

if (oldProductPage) {
  if (oldProductPage._type !== 'productPage') {
    console.error(
      `singleton-productPage has unexpected _type "${oldProductPage._type}" (expected "productPage").`
    );
    process.exit(1);
  }

  const { _rev, _createdAt, _updatedAt, ...rest } = oldProductPage;
  tx.createOrReplace({
    ...rest,
    _id: 'singleton-platformPage',
    _type: 'platformPage',
  });
  tx.delete('singleton-productPage');
  console.log('Will migrate singleton-productPage → singleton-platformPage (platformPage)');
}

if (oldCliPage) {
  if (oldCliPage._type !== 'cliPage') {
    console.error(`singleton-cliPage has unexpected _type "${oldCliPage._type}" (expected "cliPage").`);
    process.exit(1);
  }

  const { _rev, _createdAt, _updatedAt, ...rest } = oldCliPage;
  tx.createOrReplace({
    ...rest,
    _id: 'singleton-productPage',
    _type: 'productPage',
  });
  tx.delete('singleton-cliPage');
  console.log('Will migrate singleton-cliPage → singleton-productPage (productPage)');
}

try {
  const result = await tx.commit({ visibility: 'sync' });
  console.log('Migration complete.', result);
} catch (error) {
  if (error?.statusCode === 403 || /Insufficient permissions/i.test(error?.message ?? '')) {
    console.error(
      [
        '',
        'Write permission denied. Common fixes:',
        '  1. Run with your Sanity login instead of an API token:',
        '       yarn sanity:migrate-page-schemas',
        '  2. If using SANITY_API_TOKEN, create a new token with the Editor role',
        '     (Viewer role is read-only — there is no separate "update" checkbox).',
        '  3. Export a backup first: sanity dataset export production',
        '',
      ].join('\n')
    );
  }
  throw error;
}
