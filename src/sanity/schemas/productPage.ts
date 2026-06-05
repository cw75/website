import { defineField, defineType } from 'sanity';

const useCaseGraphicField = defineField({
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
          name: 'secondaryCtaLabel',
          title: 'Secondary CTA label',
          type: 'string',
          description:
            'Optional text link beside the primary button (light style, underlined). Leave empty to use the default.',
        }),
        defineField({
          name: 'secondaryCtaHref',
          title: 'Secondary CTA URL',
          type: 'string',
          description: 'Destination for the secondary text link. Leave empty to use the default.',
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
      name: 'useCases',
      title: 'Use Cases',
      type: 'array',
      description:
        'Four use-case sections in alternating split layout (same content model as platform page sections).',
      validation: (R) => R.length(4),
      of: [
        {
          type: 'object',
          fields: [
            defineField({
              name: 'eyebrow',
              title: 'Eyebrow',
              type: 'string',
              description: 'Plain label only (no leading section numbers).',
            }),
            defineField({ name: 'heading', title: 'Heading', type: 'string' }),
            defineField({ name: 'body', title: 'Body', type: 'text', rows: 5 }),
            useCaseGraphicField,
          ],
          preview: { select: { title: 'heading', subtitle: 'eyebrow' } },
        },
      ],
    }),

    defineField({
      name: 'whereItLives',
      title: 'Where It Lives',
      type: 'object',
      description: 'Three-column row: terminal, Slack/Teams, and enterprise workflows.',
      fields: [
        defineField({
          name: 'eyebrow',
          title: 'Eyebrow',
          type: 'string',
          description: 'Plain label only (no leading section numbers).',
        }),
        defineField({ name: 'heading', title: 'Heading', type: 'string' }),
        defineField({
          name: 'items',
          title: 'Columns',
          type: 'array',
          validation: (R) => R.length(3).error('Exactly 3 columns are required.'),
          of: [
            {
              type: 'object',
              fields: [
                defineField({
                  name: 'icon',
                  title: 'Icon',
                  type: 'string',
                  options: {
                    list: [
                      { title: 'Terminal', value: 'terminal' },
                      { title: 'Slack', value: 'slack' },
                      { title: 'Cloud', value: 'cloud' },
                    ],
                    layout: 'radio',
                  },
                  validation: (R) => R.required(),
                }),
                defineField({ name: 'title', title: 'Title', type: 'string' }),
                defineField({
                  name: 'description',
                  title: 'Description',
                  type: 'text',
                  rows: 2,
                  validation: (R) => R.required(),
                }),
              ],
              preview: { select: { title: 'title', subtitle: 'icon' } },
            },
          ],
        }),
      ],
    }),

    defineField({
      name: 'earlyAccess',
      title: 'Early Access Section',
      type: 'object',
      description: 'Timeline section (same layout as the home page Approach section).',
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
          title: 'Intro',
          type: 'text',
          rows: 3,
          description: 'Optional supporting copy below the heading.',
        }),
        defineField({
          name: 'items',
          title: 'Timeline Steps',
          type: 'array',
          validation: (R) => R.length(3).error('Exactly 3 timeline steps are required.'),
          of: [
            {
              type: 'object',
              fields: [
                defineField({ name: 'title', title: 'Title', type: 'string' }),
                defineField({ name: 'description', title: 'Description', type: 'text', rows: 3 }),
                defineField({
                  name: 'artifact',
                  title: 'Artifact Line',
                  type: 'text',
                  rows: 2,
                  description:
                    'Optional mono line below the description. Supports inline HTML <code> and <strong> tags.',
                }),
              ],
              preview: { select: { title: 'title', subtitle: 'description' } },
            },
          ],
        }),
        defineField({ name: 'ctaLabel', title: 'CTA Label', type: 'string' }),
        defineField({
          name: 'ctaHref',
          title: 'CTA URL',
          type: 'string',
          description: 'e.g. /contact or an external URL.',
        }),
      ],
    }),
  ],

  preview: {
    prepare: () => ({ title: 'Product Page' }),
  },
});
