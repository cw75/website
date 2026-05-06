import { defineField, defineType } from 'sanity';

/**
 * HubSpot non-embedded forms: POST to Forms API v3 integration submit.
 * https://developers.hubspot.com/docs/api-reference/legacy/forms-v3-legacy/post-submissions-v3-integration-submit-portalId-formGuid
 *
 * Region selects the correct hostname (US vs EU data hosting).
 */
export default defineType({
  name: 'hubspotFormSubmission',
  title: 'HubSpot form submission',
  type: 'object',
  fields: [
    defineField({
      name: 'hubspotPortalId',
      title: 'HubSpot Portal ID',
      type: 'string',
      description:
        'Optional. When set, overrides the site default portal id (hardcoded, or `PUBLIC_HUBSPOT_PORTAL_ID` if set). Leave blank to use that default.',
    }),
    defineField({
      name: 'hubspotFormId',
      title: 'HubSpot Form GUID',
      type: 'string',
      description:
        'Optional. The form object ID in HubSpot (Marketing → Lead Capture → Forms → form → Form ID). Overrides `PUBLIC_HUBSPOT_FORM_ID` when set.',
    }),
    defineField({
      name: 'formsApiRegion',
      title: 'Forms API region',
      type: 'string',
      options: {
        list: [
          {
            title: 'Inherit site default (PUBLIC_HUBSPOT_FORMS_API_REGION, else US)',
            value: '',
          },
          { title: 'United States — api.hsforms.com', value: 'us' },
          { title: 'European Union — api-eu1.hsforms.com', value: 'eu' },
        ],
        layout: 'radio',
      },
      description:
        'Must match where your HubSpot account hosts customer data. Choose “inherit” unless this page must use a different regional endpoint than the rest of the site.',
    }),
    defineField({
      name: 'submissionUrlOverride',
      title: 'Full submission URL override',
      type: 'url',
      description:
        'Only if HubSpot gives a non-standard endpoint. Leave blank; the URL is normally built as `/submissions/v3/integration/submit/{portalId}/{formGuid}` on the regional host.',
      validation: (Rule) =>
        Rule.uri({
          scheme: ['https'],
          allowRelative: false,
        }),
    }),
  ],
  preview: {
    select: {
      portal: 'hubspotPortalId',
      form: 'hubspotFormId',
      region: 'formsApiRegion',
      override: 'submissionUrlOverride',
    },
    prepare({ portal, form, region, override }) {
      if (override) {
        return { title: 'Custom submission URL', subtitle: override };
      }
      if (!portal && !form) {
        return {
          title: 'Site default',
          subtitle: 'Site defaults: portal + form GUID in codebase',
        };
      }
      const suffix = region === 'eu' ? ' · EU' : '';
      return {
        title: [portal, form].filter(Boolean).join(' → ') || 'HubSpot form',
        subtitle: suffix.trim(),
      };
    },
  },
});
