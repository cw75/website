import { defineField, defineType } from 'sanity';

const benefitTileField = {
  type: 'object' as const,
  fields: [
    defineField({ name: 'title', title: 'Title', type: 'string' }),
    defineField({ name: 'description', title: 'Description', type: 'text', rows: 2 }),
    defineField({
      name: 'statusLabel',
      title: 'Status Label',
      type: 'string',
      description: 'Optional suffix shown after the title (e.g. "Coming soon").',
    }),
  ],
  preview: { select: { title: 'title', subtitle: 'description' } },
};

export default defineType({
  name: 'cliPage',
  title: 'CLI Page',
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
        defineField({
          name: 'eyebrow',
          title: 'Eyebrow',
          type: 'string',
          description: 'Plain label only (no leading section numbers).',
        }),
        defineField({ name: 'headline', title: 'Headline', type: 'string' }),
        defineField({ name: 'subheadline', title: 'Subheadline', type: 'text', rows: 3 }),
        defineField({ name: 'primaryCtaLabel', title: 'Primary CTA Label', type: 'string' }),
        defineField({
          name: 'primaryCtaHref',
          title: 'Primary CTA URL',
          type: 'string',
          description: 'e.g. #early-access for in-page anchor.',
        }),
        defineField({
          name: 'installCommand',
          title: 'Install Command',
          type: 'string',
          description: 'Shown in mono below the CTA (e.g. npm install herald). Leading $ is added in the frontend.',
        }),
        defineField({
          name: 'terminalCommand',
          title: 'Terminal Graphic — Prompt',
          type: 'string',
          description: 'Natural-language prompt in the hero terminal graphic. Leave blank to inherit from the home page.',
        }),
        defineField({
          name: 'hypothesisCaption',
          title: 'Terminal Graphic — Caption',
          type: 'string',
          description: 'Caption below the terminal frame. Leave blank to inherit from the home page.',
        }),
        defineField({
          name: 'hypothesisCaptionMoreHref',
          title: 'Terminal Caption — “See more” link URL',
          type: 'string',
        }),
        defineField({
          name: 'hypothesisCaptionMoreLabel',
          title: 'Terminal Caption — “See more” link label',
          type: 'string',
        }),
      ],
    }),

    defineField({
      name: 'benefits',
      title: 'Benefits Section',
      type: 'object',
      fields: [
        defineField({
          name: 'eyebrow',
          title: 'Eyebrow',
          type: 'string',
          description: 'Plain label only (no leading section numbers).',
        }),
        defineField({
          name: 'items',
          title: 'Benefit Tiles',
          type: 'array',
          validation: (R) => R.length(4),
          of: [benefitTileField],
        }),
      ],
    }),

    defineField({
      name: 'pricingCallout',
      title: 'Pricing Callout',
      type: 'object',
      fields: [
        defineField({
          name: 'eyebrow',
          title: 'Eyebrow',
          type: 'string',
          description: 'Plain label only (no leading section numbers).',
        }),
        defineField({ name: 'heading', title: 'Heading', type: 'string' }),
        defineField({
          name: 'body',
          title: 'Body',
          type: 'text',
          rows: 3,
          description: 'Intro copy below the heading.',
        }),
        defineField({
          name: 'features',
          title: 'Included Features',
          type: 'array',
          of: [{ type: 'string' }],
          description: 'Bulleted list of what is included on the free tier.',
        }),
        defineField({ name: 'linkLabel', title: 'Link Label', type: 'string' }),
        defineField({ name: 'linkHref', title: 'Link URL', type: 'string' }),
      ],
    }),

    defineField({
      name: 'earlyAccess',
      title: 'Early Access Section',
      type: 'object',
      fields: [
        defineField({
          name: 'eyebrow',
          title: 'Eyebrow',
          type: 'string',
          description: 'Plain label only (no leading section numbers).',
        }),
        defineField({ name: 'heading', title: 'Heading', type: 'string' }),
        defineField({ name: 'body', title: 'Body', type: 'text', rows: 3 }),
        defineField({
          name: 'whatYouGet',
          title: 'What You Get',
          type: 'array',
          of: [{ type: 'string' }],
        }),
        defineField({
          name: 'whatWeAsk',
          title: 'What We Ask',
          type: 'array',
          of: [{ type: 'string' }],
        }),
        defineField({ name: 'submitLabel', title: 'Submit Button Label', type: 'string' }),
        defineField({ name: 'note', title: 'Form Note', type: 'string' }),
        defineField({
          name: 'form',
          title: 'Lead Form (HubSpot)',
          type: 'hubspotFormSubmission',
          description:
            'Optional HubSpot overrides for the early access form. Leave blank for site defaults.',
        }),
      ],
    }),
  ],

  preview: {
    prepare: () => ({ title: 'CLI Page' }),
  },
});
