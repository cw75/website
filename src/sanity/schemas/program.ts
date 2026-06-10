import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'program',
  title: 'Programs',
  type: 'document',
  fields: [
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      description: 'URL path: /programs/<slug>. Must be unique.',
      options: { source: 'programTitle', maxLength: 96 },
      validation: (R) => R.required(),
    }),

    defineField({
      name: 'pageTitle',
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
          description: 'Recommended: 1200×630 px. Used for social sharing previews.',
          options: { hotspot: true },
        }),
      ],
    }),

    defineField({
      name: 'programTitle',
      title: 'Program Title',
      type: 'string',
      description: 'Main heading shown on the program page.',
      validation: (R) => R.required(),
    }),

    defineField({
      name: 'sponsor',
      title: 'Program Sponsor / Collaborator',
      type: 'object',
      fields: [
        defineField({
          name: 'name',
          title: 'Name',
          type: 'string',
          validation: (R) => R.required(),
        }),
        defineField({
          name: 'logo',
          title: 'Logo',
          type: 'image',
          description: 'Optional. Leave empty if no sponsor logo is available.',
          options: { hotspot: true },
        }),
      ],
    }),

    defineField({
      name: 'promotionalAmount',
      title: 'Maximum Promotional Amount',
      type: 'object',
      validation: (R) => R.required(),
      fields: [
        defineField({
          name: 'amount',
          title: 'Amount ($)',
          type: 'number',
          validation: (R) => R.required().positive(),
        }),
        defineField({
          name: 'useUpTo',
          title: 'Display as "up to"',
          type: 'boolean',
          description:
            'When checked, displays as "up to $N". When unchecked, displays as "$N".',
          initialValue: false,
        }),
      ],
    }),

    defineField({
      name: 'usageAmount',
      title: 'Usage Amount',
      type: 'number',
      description: 'Dollar amount shown in the usage graph (e.g. current or typical spend).',
      validation: (R) => R.positive(),
    }),

    defineField({
      name: 'participantDescription',
      title: 'Participant Description',
      type: 'string',
      description: 'Short line shown below the promotional amount (e.g. who qualifies).',
      validation: (R) => R.required(),
    }),

    defineField({
      name: 'contactEmail',
      title: 'Contact Email',
      type: 'string',
      description: 'Email address to contact to get started with this program.',
      validation: (R) => R.required().email(),
    }),
  ],

  preview: {
    select: {
      title: 'programTitle',
      subtitle: 'slug.current',
      media: 'sponsor.logo',
    },
    prepare: ({ title, subtitle, media }) => ({
      title: title ?? 'Untitled Program',
      subtitle: subtitle ? `/programs/${subtitle}` : '',
      media,
    }),
  },
});
