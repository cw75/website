import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'aboutPage',
  title: 'About Page',
  type: 'document',
  __experimental_actions: ['update', 'publish'],
  fields: [
    defineField({
      name: 'title',
      title: 'Page Title',
      type: 'string',
      description: 'Short label for the document and default meta title when SEO title is empty.',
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
      name: 'hero',
      title: 'Hero',
      type: 'object',
      fields: [
        defineField({
          name: 'eyebrow',
          title: 'Eyebrow',
          type: 'string',
          description: 'Mono label above the headline (e.g. ABOUT).',
        }),
        defineField({
          name: 'headline',
          title: 'Headline',
          type: 'string',
          validation: (R) => R.required(),
        }),
        defineField({
          name: 'paragraphs',
          title: 'Intro Paragraphs',
          type: 'array',
          of: [{ type: 'text', rows: 5 }],
          description: 'Shown under the headline in order.',
        }),
      ],
    }),

    defineField({
      name: 'beliefs',
      title: 'What We Believe',
      type: 'object',
      fields: [
        defineField({
          name: 'eyebrow',
          title: 'Eyebrow',
          type: 'string',
        }),
        defineField({
          name: 'heading',
          title: 'Heading',
          type: 'string',
          validation: (R) => R.required(),
        }),
        defineField({
          name: 'paragraphs',
          title: 'Paragraphs',
          type: 'array',
          of: [{ type: 'text', rows: 6 }],
        }),
      ],
    }),

    defineField({
      name: 'leadership',
      title: 'Leadership',
      type: 'object',
      fields: [
        defineField({
          name: 'eyebrow',
          title: 'Eyebrow',
          type: 'string',
        }),
        defineField({
          name: 'heading',
          title: 'Heading',
          type: 'string',
          initialValue: 'Leadership',
        }),
        defineField({
          name: 'members',
          title: 'Team',
          type: 'array',
          of: [{ type: 'aboutTeamMember' }],
        }),
      ],
    }),

    defineField({
      name: 'board',
      title: 'Board',
      type: 'object',
      fields: [
        defineField({
          name: 'eyebrow',
          title: 'Eyebrow',
          type: 'string',
        }),
        defineField({
          name: 'heading',
          title: 'Heading',
          type: 'string',
          initialValue: 'Board',
        }),
        defineField({
          name: 'members',
          title: 'Members',
          type: 'array',
          of: [{ type: 'aboutTeamMember' }],
        }),
      ],
    }),
  ],

  preview: {
    prepare: () => ({ title: 'About Page' }),
  },
});
