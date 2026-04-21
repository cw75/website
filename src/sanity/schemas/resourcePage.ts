import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'resourcePage',
  title: 'Resource Page',
  type: 'document',
  fields: [
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      description: 'URL path: /resources/<slug>. Must be unique.',
      options: { source: 'hero.title', maxLength: 96 },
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
      description: 'Top-of-page copy shown beside the form.',
      fields: [
        defineField({ name: 'eyebrow', title: 'Eyebrow', type: 'string' }),
        defineField({ name: 'title', title: 'Title (H1)', type: 'string', validation: (R) => R.required() }),
        defineField({ name: 'description', title: 'Description', type: 'text', rows: 3 }),
      ],
    }),

    defineField({
      name: 'stats',
      title: 'Statistics',
      type: 'array',
      description: 'Key metrics shown below the hero copy. 3 stats recommended.',
      of: [
        {
          type: 'object',
          fields: [
            defineField({ name: 'value', title: 'Value', type: 'string', description: 'e.g. "41%"' }),
            defineField({ name: 'label', title: 'Label', type: 'string', description: 'e.g. "Capacity gap by 2027"' }),
          ],
          preview: { select: { title: 'value', subtitle: 'label' } },
        },
      ],
    }),

    defineField({
      name: 'form',
      title: 'Form',
      type: 'object',
      description: 'HubSpot form to render alongside the hero.',
      fields: [
        defineField({
          name: 'hubspotPortalId',
          title: 'HubSpot Portal ID',
          type: 'string',
        }),
        defineField({
          name: 'hubspotFormId',
          title: 'HubSpot Form ID',
          type: 'string',
        }),
      ],
    }),

    defineField({
      name: 'guide',
      title: "What's in the Guide",
      type: 'object',
      fields: [
        defineField({ name: 'heading', title: 'Section Heading', type: 'string' }),
        defineField({
          name: 'layout',
          title: 'Item Layout',
          type: 'string',
          options: { list: ['list', 'grid'], layout: 'radio' },
          initialValue: 'list',
          description: '"list" = single column; "grid" = 2-column card grid',
        }),
        defineField({
          name: 'items',
          title: 'Items',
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
      name: 'proof',
      title: 'Quote',
      type: 'object',
      fields: [
        defineField({ name: 'quote', title: 'Pull Quote', type: 'text', rows: 3 }),
        defineField({ name: 'quoteAuthor', title: 'Attribution', type: 'string' }),
      ],
    }),
  ],

  preview: {
    select: { title: 'hero.title', subtitle: 'slug.current' },
    prepare: ({ title, subtitle }) => ({
      title: title ?? 'Untitled Resource',
      subtitle: subtitle ? `/resources/${subtitle}` : '',
    }),
  },
});
