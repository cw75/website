import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { codeInput } from '@sanity/code-input';
import { schemaTypes } from './src/sanity/schemas';

const SINGLETONS = ['homePage', 'aboutPage', 'pricingPage', 'platformPage', 'productPage', 'tryPage'] as const;

export const SINGLETON_IDS: Record<(typeof SINGLETONS)[number], string> = {
  homePage:    'singleton-homePage',
  aboutPage:   'singleton-aboutPage',
  pricingPage: 'singleton-pricingPage',
  platformPage: 'singleton-platformPage',
  productPage:  'singleton-productPage',
  tryPage:      'singleton-tryPage',
};

export default defineConfig({
  projectId: 'b3uvbvvc',
  dataset: 'production',
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Content')
          .items([
            S.listItem().title('Home Page').id('homePage')
              .child(S.document().schemaType('homePage').documentId(SINGLETON_IDS.homePage)),
            S.listItem().title('About Page').id('aboutPage')
              .child(S.document().schemaType('aboutPage').documentId(SINGLETON_IDS.aboutPage)),
            S.listItem().title('Pricing Page').id('pricingPage')
              .child(S.document().schemaType('pricingPage').documentId(SINGLETON_IDS.pricingPage)),
            S.listItem().title('Platform Page').id('platformPage')
              .child(S.document().schemaType('platformPage').documentId(SINGLETON_IDS.platformPage)),
            S.listItem().title('Product Page').id('productPage')
              .child(S.document().schemaType('productPage').documentId(SINGLETON_IDS.productPage)),
            S.listItem().title('Try Page').id('tryPage')
              .child(S.document().schemaType('tryPage').documentId(SINGLETON_IDS.tryPage)),
            S.divider(),
            ...S.documentTypeListItems().filter(
              (item) => !(SINGLETONS as readonly string[]).includes(item.getId() ?? '')
            ),
          ]),
    }),
    codeInput(),
  ],
  schema: {
    types: schemaTypes,
  },
});
