import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'landingPage',
  title: 'Landing Page',
  type: 'document',
  fields: [
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      description: 'URL path: /lp/<slug>. Must be unique.',
      options: { source: 'hero.headline', maxLength: 96 },
      validation: (R) => R.required(),
    }),

    defineField({
      name: 'seo',
      title: 'SEO',
      type: 'object',
      description: 'These pages are always noindex — they will not appear in search results.',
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
      description: 'H1 and intro copy shown beside the contact form.',
      fields: [
        defineField({ name: 'eyebrow', title: 'Eyebrow', type: 'string' }),
        defineField({ name: 'headline', title: 'Headline (H1)', type: 'string', validation: (R) => R.required() }),
        defineField({ name: 'subheadline', title: 'Subheadline', type: 'text', rows: 3 }),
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
      name: 'content',
      title: 'Page-Specific Content',
      type: 'object',
      description: 'The middle section unique to this landing page.',
      fields: [
        defineField({ name: 'eyebrow', title: 'Eyebrow Label', type: 'string' }),
        defineField({ name: 'heading', title: 'Section Heading', type: 'string' }),
        defineField({ name: 'body', title: 'Body Text', type: 'text', rows: 4 }),
        defineField({
          name: 'items',
          title: 'Feature / Benefit List',
          type: 'array',
          description: 'Optional. Rendered as a numbered list below the body text.',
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
      name: 'proof',
      title: 'Quote / Metric',
      type: 'object',
      description: 'Social proof section. Populate a quote, a stat, or both.',
      fields: [
        defineField({ name: 'quote', title: 'Pull Quote', type: 'text', rows: 3 }),
        defineField({ name: 'quoteAuthor', title: 'Quote Attribution', type: 'string' }),
        defineField({ name: 'stat', title: 'Stat Value', type: 'string', description: 'e.g. "30–50%"' }),
        defineField({ name: 'statCaption', title: 'Stat Caption', type: 'string' }),
      ],
    }),

    defineField({
      name: 'ctaBanner',
      title: 'CTA Banner',
      type: 'object',
      description: 'Appears twice — between the proof section and Why RunLLM, and again at the very bottom.',
      fields: [
        defineField({ name: 'headline', title: 'Headline', type: 'string' }),
        defineField({ name: 'subheadline', title: 'Subheadline', type: 'text', rows: 3 }),
      ],
    }),

    defineField({
      name: 'why',
      title: 'Why RunLLM (Override)',
      type: 'object',
      description: 'Leave blank to inherit the default Why RunLLM content from the home page.',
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
  ],

  preview: {
    select: { title: 'hero.headline', subtitle: 'slug.current' },
    prepare: ({ title, subtitle }) => ({
      title: title ?? 'Untitled Landing Page',
      subtitle: subtitle ? `/lp/${subtitle}` : '',
    }),
  },
});
