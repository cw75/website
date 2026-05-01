import { defineField, defineType } from 'sanity';

const productGraphicField = defineField({
  name: 'graphic',
  title: 'Graphic Direction',
  type: 'object',
  fields: [
    defineField({
      name: 'title',
      title: 'Graphic Title',
      type: 'string',
      description: 'Short internal label for the visual treatment.',
    }),
    defineField({
      name: 'description',
      title: 'Graphic Description',
      type: 'text',
      rows: 2,
      description: 'Direction or placeholder copy for the visual.',
    }),
    defineField({
      name: 'steps',
      title: 'Graphic Steps / Nodes',
      type: 'array',
      of: [{ type: 'string' }],
      description: 'Optional ordered labels for flow diagrams or interface callouts.',
    }),
  ],
});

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
      validation: (R) => R.required(),
    }),

    defineField({
      name: 'source',
      title: 'Source Copy Reference',
      type: 'object',
      description: 'Internal reference for the copy/version this CMS entry came from.',
      fields: [
        defineField({ name: 'label', title: 'Label', type: 'string' }),
        defineField({ name: 'syncedWith', title: 'Synced With', type: 'string' }),
        defineField({ name: 'syncedDate', title: 'Synced Date', type: 'date' }),
        defineField({ name: 'mockLayoutUrl', title: 'Mock Layout URL', type: 'url' }),
      ],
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
          description: 'Recommended: 1200x630 px. Used for social sharing previews.',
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
        defineField({ name: 'primaryCtaLabel', title: 'Primary CTA Label', type: 'string' }),
        defineField({ name: 'primaryCtaHref', title: 'Primary CTA URL', type: 'string' }),
      ],
    }),

    defineField({
      name: 'featureGrid',
      title: 'Hero Feature Grid',
      type: 'object',
      description: 'Five feature tiles shown below the hero. Layout is handled in the frontend.',
      fields: [
        defineField({
          name: 'items',
          title: 'Feature Tiles',
          type: 'array',
          validation: (R) => R.length(5),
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
      name: 'sections',
      title: 'Product Sections',
      type: 'array',
      description: 'Primary product capability sections, displayed in order.',
      validation: (R) => R.length(5),
      of: [
        {
          type: 'object',
          fields: [
            defineField({ name: 'eyebrow', title: 'Eyebrow', type: 'string' }),
            defineField({ name: 'heading', title: 'Heading', type: 'string' }),
            defineField({ name: 'body', title: 'Body', type: 'text', rows: 5 }),
            productGraphicField,
          ],
          preview: { select: { title: 'heading', subtitle: 'eyebrow' } },
        },
      ],
    }),

    defineField({
      name: 'integrations',
      title: 'Integrations Section',
      type: 'object',
      fields: [
        defineField({ name: 'eyebrow', title: 'Eyebrow', type: 'string' }),
        defineField({ name: 'heading', title: 'Heading', type: 'string' }),
        defineField({ name: 'intro', title: 'Intro', type: 'text', rows: 2 }),
        defineField({
          name: 'groups',
          title: 'Integration Groups',
          type: 'array',
          of: [
            {
              type: 'object',
              fields: [
                defineField({ name: 'category', title: 'Category', type: 'string' }),
                defineField({
                  name: 'tools',
                  title: 'Tools',
                  type: 'array',
                  of: [{ type: 'string' }],
                }),
              ],
              preview: {
                select: { title: 'category', tools: 'tools' },
                prepare: ({ title, tools }) => ({
                  title,
                  subtitle: Array.isArray(tools) ? tools.join(' · ') : undefined,
                }),
              },
            },
          ],
        }),
        defineField({
          name: 'architectureNote',
          title: 'Architecture Note',
          type: 'text',
          rows: 3,
          description: 'Explains how Herald queries connected tools and what data is stored.',
        }),
        defineField({
          name: 'trustNotes',
          title: 'Trust Notes',
          type: 'array',
          of: [{ type: 'string' }],
          description: 'Security and deployment assurances shown with integrations.',
        }),
      ],
    }),

    defineField({
      name: 'cta',
      title: 'Final CTA',
      type: 'object',
      fields: [
        defineField({ name: 'eyebrow', title: 'Eyebrow', type: 'string' }),
        defineField({ name: 'headline', title: 'Headline', type: 'string' }),
        defineField({ name: 'subheadline', title: 'Subheadline', type: 'text', rows: 2 }),
        defineField({ name: 'primaryCtaLabel', title: 'Primary CTA Label', type: 'string' }),
        defineField({ name: 'primaryCtaHref', title: 'Primary CTA URL', type: 'string' }),
      ],
    }),
  ],
  preview: {
    select: { title: 'title', subtitle: 'source.label' },
    prepare: ({ title, subtitle }) => ({ title: title || 'Product Page', subtitle }),
  },
});
