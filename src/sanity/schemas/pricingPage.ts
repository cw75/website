import { defineField, defineType } from 'sanity';

const principleIconList = [
  { title: 'Transparent (visibility)', value: 'transparent' },
  { title: 'Predictable (steady)', value: 'predictable' },
  { title: 'Batteries / full stack', value: 'batteries' },
] as const;

const howPricingWorksIconList = [
  { title: 'Flag', value: 'flag' },
  { title: 'Magnifying glass', value: 'magnifier' },
  { title: 'Cursor / pointer', value: 'cursor' },
  { title: 'Question mark', value: 'question' },
] as const;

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
      name: 'principles',
      title: 'Pricing philosophy',
      type: 'array',
      validation: (R) => R.required().min(1),
      of: [
        {
          type: 'object',
          fields: [
            defineField({ name: 'title', title: 'Title', type: 'string', validation: (R) => R.required() }),
            defineField({ name: 'body', title: 'Body', type: 'text', rows: 5, validation: (R) => R.required() }),
            defineField({
              name: 'icon',
              title: 'Icon',
              type: 'string',
              options: { list: [...principleIconList], layout: 'dropdown' },
            }),
          ],
          preview: {
            select: { title: 'title', icon: 'icon' },
            prepare({ title, icon }) {
              return { title: title ?? 'Principle', subtitle: icon ?? '' };
            },
          },
        },
      ],
    }),

    defineField({
      name: 'pricingModel',
      title: 'How pricing works',
      type: 'object',
      validation: (R) => R.required(),
      fields: [
        defineField({
          name: 'paragraph',
          title: 'Intro paragraph',
          type: 'text',
          rows: 5,
          description: 'Short statement below the headline, before the grid.',
          validation: (R) => R.required(),
        }),
        defineField({
          name: 'items',
          title: 'Grid items',
          type: 'array',
          description: 'Any number of rows; they render in a two-column grid (odd count leaves one empty cell on the last row).',
          validation: (R) => R.required().min(1),
          of: [
            {
              type: 'object',
              fields: [
                defineField({
                  name: 'icon',
                  title: 'Icon',
                  type: 'string',
                  options: { list: [...howPricingWorksIconList], layout: 'dropdown' },
                  initialValue: 'flag',
                }),
                defineField({ name: 'title', title: 'Title', type: 'string', validation: (R) => R.required() }),
                defineField({
                  name: 'description',
                  title: 'Description',
                  type: 'string',
                  validation: (R) => R.required(),
                }),
              ],
              preview: {
                select: { title: 'title', subtitle: 'description', icon: 'icon' },
                prepare({ title, subtitle, icon }) {
                  return { title: title ?? 'Item', subtitle: [icon, subtitle].filter(Boolean).join(' · ') };
                },
              },
            },
          ],
        }),
      ],
    }),

    defineField({
      name: 'gettingStartedSteps',
      title: 'Getting started steps',
      type: 'array',
      validation: (R) => R.required().min(1),
      of: [
        {
          type: 'object',
          fields: [
            defineField({
              name: 'number',
              title: 'Step number',
              type: 'string',
              validation: (R) => R.required(),
            }),
            defineField({ name: 'title', title: 'Title', type: 'string', validation: (R) => R.required() }),
            defineField({
              name: 'description',
              title: 'Description',
              type: 'text',
              rows: 4,
              validation: (R) => R.required(),
            }),
            defineField({
              name: 'timeline',
              title: 'Timeline label',
              type: 'string',
              validation: (R) => R.required(),
            }),
          ],
          preview: {
            select: { title: 'title', number: 'number', timeline: 'timeline' },
            prepare({ title, number, timeline }) {
              return {
                title: title ?? 'Step',
                subtitle: [number, timeline].filter(Boolean).join(' · '),
              };
            },
          },
        },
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
