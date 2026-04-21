import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'productPage',
  title: 'Product Page',
  type: 'document',
  __experimental_actions: ['update', 'publish'],
  fields: [
    defineField({
      name: 'title',
      title: 'Page Title',
      type: 'string',
      description: 'Placeholder — content fields will be added when copy is ready.',
    }),
  ],
  preview: {
    prepare: () => ({ title: 'Product Page' }),
  },
});
