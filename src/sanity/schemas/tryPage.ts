import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'tryPage',
  title: 'Try Page',
  type: 'document',
  __experimental_actions: ['update', 'publish'],
  fields: [
    defineField({
      name: 'title',
      title: 'Page Title',
      type: 'string',
      description: 'Short label for the document and default meta title when SEO title is empty.',
      initialValue: 'Try',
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
      name: 'headline',
      title: 'Headline (H1)',
      type: 'string',
      validation: (R) => R.required(),
    }),

    defineField({
      name: 'steps',
      title: 'Timeline Steps',
      type: 'array',
      description: 'Ordered steps shown on the horizontal timeline rail.',
      validation: (R) => R.required().min(1),
      of: [
        {
          type: 'object',
          fields: [
            defineField({
              name: 'title',
              title: 'Title',
              type: 'string',
              validation: (R) => R.required(),
            }),
            defineField({
              name: 'description',
              title: 'Description',
              type: 'text',
              rows: 3,
              description: 'Supports inline HTML <code>, <strong>, and <a> tags.',
              validation: (R) => R.required(),
            }),
          ],
          preview: {
            select: { title: 'title', subtitle: 'description' },
            prepare({ title, subtitle }) {
              return { title: title ?? 'Timeline step', subtitle };
            },
          },
        },
      ],
    }),

    defineField({
      name: 'secondaryCta',
      title: 'Secondary CTA',
      type: 'object',
      description: 'Plain text followed by an inline link at the bottom of the page.',
      fields: [
        defineField({
          name: 'text',
          title: 'Text',
          type: 'string',
          description: 'Plain text shown before the link (e.g. "Already have an account?").',
          validation: (R) => R.required(),
        }),
        defineField({
          name: 'linkLabel',
          title: 'Link Label',
          type: 'string',
          validation: (R) => R.required(),
        }),
        defineField({
          name: 'linkHref',
          title: 'Link URL',
          type: 'string',
          description: 'e.g. /contact or an external URL.',
          validation: (R) => R.required(),
        }),
      ],
    }),
  ],

  preview: {
    prepare: () => ({ title: 'Try Page' }),
  },
});
