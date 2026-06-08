/**
 * Fixes swapped Sanity content after the product ↔ platform reorganization:
 *   singleton-platformPage should hold platform fields (sections, integrations, …)
 *   singleton-productPage should hold product fields (useCases, whereItLives, earlyAccess, …)
 *
 * Run when pages render empty sections/use-cases because content landed on the wrong singleton.
 *
 *   yarn sanity:login
 *   yarn sanity:fix-swapped-page-content
 *
 * Or with a write token:
 *   SANITY_API_TOKEN=<token> node scripts/sanity/fix-swapped-page-content.mjs
 */
import { createClient } from '@sanity/client';

const PLATFORM_FIELDS = ['title', 'seo', 'hero', 'featureGrid', 'sections', 'integrations', 'cta'];
const PRODUCT_FIELDS = ['title', 'seo', 'hero', 'useCases', 'whereItLives', 'earlyAccess'];
const PLATFORM_UNSET = [
  'useCases',
  'whereItLives',
  'earlyAccess',
  'benefits',
  'pricingCallout',
];
const PRODUCT_UNSET = ['sections', 'integrations', 'featureGrid', 'cta'];

async function createMigrationClient() {
  try {
    const { getCliClient } = await import('sanity/cli');
    const cliClient = getCliClient();
    if (cliClient.config().token) {
      return cliClient.withConfig({ apiVersion: '2024-01-01', useCdn: false });
    }
  } catch {
    // Not running inside `sanity exec`.
  }

  const token = process.env.SANITY_API_TOKEN ?? process.env.SANITY_AUTH_TOKEN;
  if (!token) {
    console.error(
      [
        'No write credentials found.',
        '',
        'Option A (recommended):',
        '  yarn sanity:login',
        '  yarn sanity:fix-swapped-page-content',
        '',
        'Option B: set SANITY_API_TOKEN with Editor role.',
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

function pick(obj, keys) {
  return Object.fromEntries(keys.filter((key) => obj?.[key] != null).map((key) => [key, obj[key]]));
}

function hasPlatformContent(doc) {
  return Boolean(doc?.sections?.length || doc?.integrations?.heading || doc?.integrations?.groups?.length);
}

function hasProductContent(doc) {
  return Boolean(doc?.useCases?.length || doc?.whereItLives?.items?.length || doc?.earlyAccess?.items?.length);
}

const client = await createMigrationClient();

const [platformDoc, productDoc] = await Promise.all([
  client.fetch(`*[_id == "singleton-platformPage"][0]`),
  client.fetch(`*[_id == "singleton-productPage"][0]`),
]);

if (!platformDoc || !productDoc) {
  console.error('Missing one or both page singletons.');
  process.exit(1);
}

const platformOnPlatform = hasPlatformContent(platformDoc);
const productOnProduct = hasProductContent(productDoc);

if (platformOnPlatform && productOnProduct) {
  console.log('Content already on the correct singletons — nothing to fix.');
  process.exit(0);
}

if (!hasPlatformContent(productDoc) || !hasProductContent(platformDoc)) {
  console.error(
    'Unexpected document shape — expected platform content on one singleton and product content on the other.'
  );
  console.error({
    platformDoc: {
      sections: platformDoc.sections?.length ?? 0,
      useCases: platformDoc.useCases?.length ?? 0,
    },
    productDoc: {
      sections: productDoc.sections?.length ?? 0,
      useCases: productDoc.useCases?.length ?? 0,
    },
  });
  process.exit(1);
}

const platformContent = pick(productDoc, PLATFORM_FIELDS);
const productContent = pick(platformDoc, PRODUCT_FIELDS);

console.log('Swapping page content between singleton-platformPage and singleton-productPage…');
console.log('  platform ←', Object.keys(platformContent).join(', '));
console.log('  product  ←', Object.keys(productContent).join(', '));

const tx = client.transaction();

tx.patch('singleton-platformPage', (patch) =>
  patch.set({ ...platformContent, _type: 'platformPage' }).unset(PLATFORM_UNSET)
);

tx.patch('singleton-productPage', (patch) =>
  patch.set({ ...productContent, _type: 'productPage' }).unset(PRODUCT_UNSET)
);

try {
  const result = await tx.commit({ visibility: 'sync' });
  console.log('Fix complete.', result);
} catch (error) {
  if (error?.statusCode === 403 || /Insufficient permissions/i.test(error?.message ?? '')) {
    console.error('Write permission denied. Run via `yarn sanity:fix-swapped-page-content` after `yarn sanity:login`.');
  }
  throw error;
}
