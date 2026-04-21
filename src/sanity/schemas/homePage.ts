import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'homePage',
  title: 'Home Page',
  type: 'document',
  __experimental_actions: ['update', 'publish'],
  fields: [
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
          description: 'Recommended: 1200×630 px. Used for social sharing previews.',
          options: { hotspot: true },
        }),
      ],
    }),

    defineField({
      name: 'hero',
      title: 'Hero',
      type: 'object',
      fields: [
        defineField({ name: 'eyebrow', title: 'Eyebrow', type: 'string' }),
        defineField({ name: 'headline', title: 'Headline', type: 'string' }),
        defineField({ name: 'subheadline', title: 'Subheadline', type: 'text', rows: 3 }),
        defineField({ name: 'secondaryLinkText', title: 'Secondary Link Text', type: 'string' }),
        defineField({ name: 'metaBadge', title: 'Meta Badge', type: 'string', description: 'e.g. "SOC 2 Type II"' }),
        defineField({
          name: 'hypotheses',
          title: 'Investigation Hypotheses',
          type: 'array',
          description: 'Hypothesis cards shown in the product visualization. Displayed in order.',
          of: [
            {
              type: 'object',
              fields: [
                defineField({ name: 'id', title: 'ID (A, B, C…)', type: 'string' }),
                defineField({ name: 'name', title: 'Hypothesis Name', type: 'string' }),
                defineField({
                  name: 'confidence',
                  title: 'Confidence Level',
                  type: 'string',
                  options: { list: ['high', 'medium', 'low'], layout: 'radio' },
                }),
                defineField({
                  name: 'description',
                  title: 'Description',
                  type: 'text',
                  rows: 4,
                  description: 'Supports inline HTML <code> tags for technical identifiers.',
                }),
                defineField({
                  name: 'selected',
                  title: 'Mark as selected (highest-confidence pick)',
                  type: 'boolean',
                  initialValue: false,
                }),
              ],
              preview: {
                select: { title: 'name', subtitle: 'confidence' },
              },
            },
          ],
        }),
        defineField({ name: 'hypothesisCaption', title: 'Hypothesis Block Caption', type: 'string' }),
      ],
    }),

    defineField({
      name: 'customers',
      title: 'Customers Strip',
      type: 'object',
      description: 'Logo images are managed in code (public/logos/). Only the intro text is CMS-driven.',
      fields: [
        defineField({ name: 'intro', title: 'Intro Text', type: 'string' }),
      ],
    }),

    defineField({
      name: 'problem',
      title: 'Problem Section',
      type: 'object',
      fields: [
        defineField({ name: 'eyebrow', title: 'Eyebrow Label', type: 'string' }),
        defineField({ name: 'heading', title: 'Section Heading', type: 'string' }),
        defineField({ name: 'stat', title: 'Stat Value', type: 'string', description: 'e.g. "30–50%"' }),
        defineField({ name: 'statCaption', title: 'Stat Caption', type: 'string' }),
        defineField({ name: 'quote', title: 'Pull Quote', type: 'text', rows: 3 }),
        defineField({ name: 'quoteAuthor', title: 'Quote Attribution', type: 'string' }),
        defineField({ name: 'sources', title: 'Sources', type: 'string' }),
      ],
    }),

    defineField({
      name: 'features',
      title: 'Features Section',
      type: 'object',
      fields: [
        defineField({ name: 'eyebrow', title: 'Eyebrow Label', type: 'string' }),
        defineField({ name: 'heading', title: 'Section Heading', type: 'string' }),
        defineField({
          name: 'items',
          title: 'Features',
          type: 'array',
          of: [
            {
              type: 'object',
              fields: [
                defineField({ name: 'title', title: 'Title', type: 'string' }),
                defineField({ name: 'description', title: 'Description', type: 'text', rows: 2 }),
              ],
              preview: { select: { title: 'title', subtitle: 'description' } },
            },
          ],
        }),
      ],
    }),

    defineField({
      name: 'why',
      title: 'Why RunLLM Section',
      type: 'object',
      fields: [
        defineField({ name: 'label', title: 'Section Label', type: 'string' }),
        defineField({
          name: 'items',
          title: 'Value Props',
          type: 'array',
          of: [
            {
              type: 'object',
              fields: [
                defineField({ name: 'title', title: 'Title', type: 'string' }),
                defineField({ name: 'description', title: 'Description', type: 'text', rows: 2 }),
              ],
              preview: { select: { title: 'title', subtitle: 'description' } },
            },
          ],
        }),
      ],
    }),

    defineField({
      name: 'team',
      title: 'Team Section',
      type: 'object',
      fields: [
        defineField({ name: 'label', title: 'Section Label', type: 'string' }),
        defineField({ name: 'body', title: 'Body Text', type: 'text', rows: 4 }),
        defineField({
          name: 'stats',
          title: 'Stats',
          type: 'array',
          of: [
            {
              type: 'object',
              fields: [
                defineField({ name: 'number', title: 'Number', type: 'string' }),
                defineField({ name: 'label', title: 'Label', type: 'string' }),
              ],
              preview: { select: { title: 'number', subtitle: 'label' } },
            },
          ],
        }),
        defineField({
          name: 'pedigree',
          title: 'Pedigree Organizations',
          type: 'array',
          of: [{ type: 'string' }],
          description: 'Displayed as a separator-delimited list.',
        }),
      ],
    }),

    defineField({
      name: 'ctaBanner',
      title: 'CTA Banner',
      type: 'object',
      fields: [
        defineField({ name: 'headline', title: 'Headline', type: 'string' }),
        defineField({ name: 'subheadline', title: 'Subheadline', type: 'text', rows: 3 }),
      ],
    }),
  ],

  preview: {
    prepare: () => ({ title: 'Home Page' }),
  },
});
