import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'pricingPage',
  title: 'Pricing Page',
  type: 'document',
  __experimental_actions: ['update', 'publish'],
  fields: [
    defineField({
      name: 'title',
      title: 'Page Title',
      type: 'string',
      description: 'Short label for the document and default meta title when SEO title is empty.',
      initialValue: 'Pricing',
      validation: (R) => R.required(),
    }),

    defineField({
      name: 'seo',
      title: 'SEO',
      type: 'object',
      fields: [
        defineField({ name: 'title', title: 'Meta Title', type: 'string' }),
        defineField({
          name: 'description',
          title: 'Meta Description',
          type: 'text',
          rows: 3,
          validation: (R) => R.max(160),
        }),
        defineField({
          name: 'ogImage',
          title: 'OG Image',
          type: 'image',
          description: 'Recommended: 1200×630 px.',
          options: { hotspot: true },
        }),
      ],
    }),

    defineField({
      name: 'customersIntro',
      title: 'Customer logos intro',
      type: 'string',
      description: 'Mono line above the homepage customer logo strip.',
      validation: (R) => R.required(),
    }),

    defineField({
      name: 'hero',
      title: 'Hero',
      type: 'object',
      validation: (R) => R.required(),
      fields: [
        defineField({
          name: 'headline',
          title: 'Headline',
          type: 'string',
          validation: (R) => R.required(),
        }),
        defineField({
          name: 'subhead',
          title: 'Subhead',
          type: 'text',
          rows: 4,
          validation: (R) => R.required(),
        }),
        defineField({
          name: 'primaryCtaLabel',
          title: 'Primary CTA label',
          type: 'string',
          validation: (R) => R.required(),
        }),
        defineField({
          name: 'primaryCtaUrl',
          title: 'Primary CTA URL',
          type: 'string',
          validation: (R) => R.required(),
        }),
      ],
    }),

    defineField({
      name: 'faqs',
      title: 'FAQs',
      type: 'array',
      validation: (R) => R.required().min(1),
      of: [
        {
          type: 'object',
          fields: [
            defineField({ name: 'question', title: 'Question', type: 'string', validation: (R) => R.required() }),
            defineField({ name: 'answer', title: 'Answer', type: 'text', rows: 5, validation: (R) => R.required() }),
          ],
          preview: {
            select: { title: 'question' },
            prepare({ title }) {
              return { title: title ?? 'FAQ' };
            },
          },
        },
      ],
    }),
  ],

  preview: {
    prepare: () => ({ title: 'Pricing Page' }),
  },
});
