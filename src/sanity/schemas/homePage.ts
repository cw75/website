import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'homePage',
  title: 'Home Page',
  type: 'document',
  __experimental_actions: ['update', 'publish'],
  fields: [
    defineField({
      name: 'announcementBanner',
      title: 'Announcement Banner',
      type: 'object',
      description:
        'Optional pinned banner at the top of the home page. Leave both fields empty to hide.',
      fields: [
        defineField({
          name: 'text',
          title: 'Text',
          type: 'string',
          description: 'Announcement copy shown before “See more”.',
        }),
        defineField({
          name: 'link',
          title: 'Link URL',
          type: 'string',
          description: 'Destination for the “See more →” link.',
        }),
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
        defineField({
          name: 'primaryCtaLabel',
          title: 'Primary CTA label',
          type: 'string',
          description: 'Main hero button text (e.g. See an investigation).',
        }),
        defineField({
          name: 'primaryCtaHref',
          title: 'Primary CTA URL',
          type: 'string',
          description: 'Destination for the main hero button (e.g. /demo).',
        }),
        defineField({
          name: 'secondaryCtaLabel',
          title: 'Secondary CTA label',
          type: 'string',
          description:
            'Optional text link beside the primary button (light style, underlined). Leave empty to hide.',
        }),
        defineField({
          name: 'secondaryCtaHref',
          title: 'Secondary CTA URL',
          type: 'string',
          description: 'Destination for the secondary text link. Only shown when the label above is set.',
        }),
        defineField({ name: 'metaBadge', title: 'Meta Badge', type: 'string', description: 'e.g. "SOC 2 Type II"' }),
        defineField({
          name: 'investigationChromeBreadcrumb',
          title: 'Hero investigation — breadcrumb',
          type: 'string',
          description:
            'Mono line above hypothesis cards (e.g. INVESTIGATION-2847 / hypotheses). Shown in the chrome bar.',
        }),
        defineField({
          name: 'investigationChromeTimestamp',
          title: 'Hero investigation — timestamp',
          type: 'string',
          description:
            'Right side of the chrome bar (e.g. 14:23 PST). Hidden on small screens if space is tight.',
        }),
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
        defineField({
          name: 'hypothesisCaptionMoreHref',
          title: 'Hypothesis Caption — “See more” link URL',
          type: 'string',
          description: 'Optional. Leave empty to hide the inline link.',
        }),
        defineField({
          name: 'hypothesisCaptionMoreLabel',
          title: 'Hypothesis Caption — “See more” link label',
          type: 'string',
          description: 'e.g. “See more”. Only used when the URL above is set.',
        }),
      ],
    }),

    defineField({
      name: 'customers',
      title: 'Customers Strip',
      type: 'object',
      description: 'Logo images are managed in code (public/logos/). Only the label is CMS-driven.',
      fields: [
        defineField({ name: 'intro', title: 'Intro Label', type: 'string' }),
      ],
    }),

    defineField({
      name: 'whyOthers',
      title: 'Why Others Don\'t Work Section',
      type: 'object',
      fields: [
        defineField({
          name: 'eyebrow',
          title: 'Eyebrow Label',
          type: 'string',
          description: 'Plain label only (no leading section numbers).',
        }),
        defineField({ name: 'heading', title: 'Section Heading', type: 'string' }),
        defineField({
          name: 'cards',
          title: 'Comparison Cards',
          type: 'array',
          description: 'Two cards comparing what competitors require. Displayed side by side.',
          of: [
            {
              type: 'object',
              fields: [
                defineField({ name: 'title', title: 'Card Title', type: 'string' }),
                defineField({ name: 'description', title: 'Card Description', type: 'text', rows: 4 }),
              ],
              preview: { select: { title: 'title', subtitle: 'description' } },
            },
          ],
        }),
        defineField({ name: 'closingText', title: 'Closing Paragraph', type: 'text', rows: 2, description: 'Text shown below the cards.' }),
      ],
    }),

    defineField({
      name: 'features',
      title: 'Approach Section',
      type: 'object',
      fields: [
        defineField({
          name: 'number',
          title: 'Section Number (legacy)',
          type: 'string',
          description: 'Deprecated and unused by the frontend. Omit leading ordinals from the eyebrow instead.',
        }),
        defineField({
          name: 'eyebrow',
          title: 'Eyebrow Label',
          type: 'string',
          description: 'Plain label only (no leading section numbers).',
        }),
        defineField({ name: 'heading', title: 'Section Heading', type: 'string' }),
        defineField({
          name: 'items',
          title: 'Steps',
          type: 'array',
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
                  description: 'Optional. Supports inline HTML <code> and <strong> tags for technical identifiers and signal emphasis.',
                }),
              ],
              preview: { select: { title: 'title', subtitle: 'description' } },
            },
          ],
        }),
      ],
    }),

    defineField({
      name: 'inProduction',
      title: 'In Production Section',
      type: 'object',
      fields: [
        defineField({
          name: 'eyebrow',
          title: 'Eyebrow Label',
          type: 'string',
          description: 'Plain label only (no leading section numbers).',
        }),
        defineField({ name: 'heading', title: 'Section Heading', type: 'string' }),
        defineField({ name: 'intro', title: 'Intro Paragraph', type: 'text', rows: 4 }),
        defineField({
          name: 'stats',
          title: 'Result Stats',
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
        defineField({ name: 'heading', title: 'Section Heading', type: 'string' }),
        defineField({ name: 'body', title: 'Body Text', type: 'text', rows: 4 }),
        defineField({
          name: 'videoUrl',
          title: 'Thought Leadership Video URL',
          type: 'url',
          description: 'Embed URL (e.g. YouTube or Loom). Leave empty to hide.',
        }),
      ],
    }),

    defineField({
      name: 'ctaBanner',
      title: 'CTA Banner',
      type: 'object',
      description: 'Final CTA panel. Copy and approach rows are editable as one object.',
      fields: [
        defineField({ name: 'eyebrow', title: 'Eyebrow', type: 'string' }),
        defineField({ name: 'headline', title: 'Headline', type: 'string' }),
        defineField({ name: 'subheadline', title: 'Subheadline', type: 'text', rows: 3 }),
        defineField({ name: 'approachLabel', title: 'Approach Label', type: 'string' }),
        defineField({
          name: 'approachSteps',
          title: 'Approach Rows',
          type: 'array',
          description: 'Rows shown on the right side of the CTA panel.',
          of: [
            {
              type: 'object',
              fields: [
                defineField({ name: 'number', title: 'Number', type: 'string', description: 'e.g. "01". Optional; generated from order if empty.' }),
                defineField({ name: 'title', title: 'Title', type: 'string' }),
                defineField({ name: 'description', title: 'Description', type: 'text', rows: 2 }),
              ],
              preview: { select: { title: 'title', subtitle: 'description' } },
            },
          ],
        }),
        defineField({ name: 'summary', title: 'Summary', type: 'text', rows: 2 }),
        defineField({
          name: 'primaryCtaLabel',
          title: 'Primary CTA label',
          type: 'string',
          description: 'Main button text (e.g. Book a Demo).',
        }),
        defineField({
          name: 'primaryCtaHref',
          title: 'Primary CTA URL',
          type: 'string',
          description: 'Destination for the main button (e.g. /contact).',
        }),
      ],
    }),

    defineField({
      name: 'blog',
      title: 'Blog Section',
      type: 'object',
      fields: [
        defineField({
          name: 'eyebrow',
          title: 'Eyebrow Label',
          type: 'string',
          description: 'Plain label only (no leading section numbers).',
        }),
        defineField({ name: 'heading', title: 'Section Heading', type: 'string' }),
      ],
    }),
  ],

  preview: {
    prepare: () => ({ title: 'Home Page' }),
  },
});
