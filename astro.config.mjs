// @ts-check
import { defineConfig } from 'astro/config';
import sanity from '@sanity/astro';
import react from '@astrojs/react';
import starlight from '@astrojs/starlight';
import vercel from '@astrojs/vercel';
import { GOOGLE_CONSENT_MODE_HEAD_INLINE } from './src/lib/googleConsentMode.mjs';
import { DISABLE_HUBSPOT_BANNER_INLINE } from './src/lib/siteConsent.mjs';
import { HUBSPOT_TRACKING_SCRIPT_SRC } from './src/lib/hubspotTracking.mjs';
import { buildGtmHeadInlineScript } from './src/lib/gtmSnippet.mjs';
import { buildAnalyticsListenersInline } from './src/lib/analyticsEvents.mjs';
import { brand } from './src/config/brand.ts';

const shouldEmbedStudio = process.env.VERCEL !== '1';

const consentGtmHubspotStarlightHead = [
  { tag: /** @type {'script'} */ ('script'), attrs: {}, content: GOOGLE_CONSENT_MODE_HEAD_INLINE },
  { tag: /** @type {'script'} */ ('script'), attrs: {}, content: buildGtmHeadInlineScript() },
  { tag: /** @type {'script'} */ ('script'), attrs: {}, content: buildAnalyticsListenersInline(brand.email) },
  { tag: /** @type {'script'} */ ('script'), attrs: {}, content: DISABLE_HUBSPOT_BANNER_INLINE },
  {
    tag: /** @type {'script'} */ ('script'),
    attrs: {
      type: 'text/javascript',
      id: 'hs-script-loader',
      async: true,
      defer: true,
      src: HUBSPOT_TRACKING_SCRIPT_SRC,
    },
  },
];

// https://astro.build/config
export default defineConfig({
  site: `https://${brand.domain}`,
  adapter: vercel(),
  redirects: {
    '/li-tla': {
      status: 301,
      destination: '/lp/linkedin',
    },
    '/enterprise-terms': {
      status: 301,
      destination: '/legal/msa',
    },
  },
  integrations: [
    sanity({
      projectId: 'b3uvbvvc',
      dataset: 'production',
      useCdn: false,
      ...(shouldEmbedStudio
        ? {
            studioBasePath: '/studio',
            studioRouterHistory: 'hash',
          }
        : {}),
    }),
    starlight({
      title: `${brand.name} Docs`,
      logo: {
        src: './src/assets/brand-logomark.svg',
      },
      customCss: ['./src/styles/docs.css'],
      head: [
        ...consentGtmHubspotStarlightHead,
        { tag: /** @type {'link'} */ ('link'), attrs: { rel: 'icon', type: 'image/png', sizes: '96x96', href: brand.favicons.png96 } },
        { tag: /** @type {'link'} */ ('link'), attrs: { rel: 'icon', href: brand.favicons.svg, type: 'image/svg+xml', sizes: 'any' } },
        { tag: /** @type {'link'} */ ('link'), attrs: { rel: 'icon', href: brand.favicons.ico } },
        { tag: /** @type {'link'} */ ('link'), attrs: { rel: 'apple-touch-icon', href: brand.favicons.appleTouch } },
        { tag: /** @type {'link'} */ ('link'), attrs: { rel: 'manifest', href: brand.favicons.manifest } },
        { tag: /** @type {'meta'} */ ('meta'), attrs: { name: 'theme-color', content: brand.favicons.themeColor.light, media: '(prefers-color-scheme: light)' } },
        { tag: /** @type {'meta'} */ ('meta'), attrs: { name: 'theme-color', content: brand.favicons.themeColor.dark, media: '(prefers-color-scheme: dark)' } },
        { tag: /** @type {'link'} */ ('link'), attrs: { rel: 'preconnect', href: 'https://fonts.googleapis.com' } },
        { tag: /** @type {'link'} */ ('link'), attrs: { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' } },
        { tag: /** @type {'link'} */ ('link'), attrs: { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap' } },
      ],
      components: {
        Header: './src/components/docs/Header.astro',
        Search: './src/components/docs/Search.astro',
        Footer: './src/components/docs/Footer.astro',
        PageTitle: './src/components/docs/PageTitle.astro',
        SkipLink: './src/components/docs/SkipLinkWithGtm.astro',
      },
      sidebar: [
        { label: 'Overview', link: '/docs/' },
        { label: 'Instant Learning', link: '/docs/instant-learning' },
        {
          label: 'Integrations',
          collapsed: true,
          items: [
            { label: 'Overview', link: '/docs/data-sources/' },
            { label: 'AppDynamics', link: '/docs/data-sources/sre-tools/appdynamics' },
            { label: 'AWS CloudWatch', link: '/docs/data-sources/sre-tools/aws-cloudwatch' },
            { label: 'AWS S3', link: '/docs/data-sources/sre-tools/aws-s3' },
            { label: 'Buildkite', link: '/docs/data-sources/sre-tools/buildkite' },
            { label: 'Chronosphere', link: '/docs/data-sources/sre-tools/chronosphere' },
            { label: 'CircleCI', link: '/docs/data-sources/sre-tools/circleci' },
            { label: 'Confluence', link: '/docs/data-sources/knowledge/confluence' },
            { label: 'Cortex', link: '/docs/data-sources/knowledge/cortex' },
            { label: 'Datadog', link: '/docs/data-sources/sre-tools/datadog' },
            { label: 'Discord channels', link: '/docs/data-sources/knowledge/discord' },
            { label: 'Discourse forums', link: '/docs/data-sources/knowledge/discourse' },
            { label: 'Dynatrace', link: '/docs/data-sources/sre-tools/dynatrace' },
            { label: 'File uploads', link: '/docs/data-sources/knowledge/file-uploads' },
            { label: 'Freshdesk', link: '/docs/data-sources/knowledge/freshdesk' },
            { label: 'GCP Logging', link: '/docs/data-sources/sre-tools/gcp-logging' },
            { label: 'GitHub', link: '/docs/data-sources/sre-tools/github' },
            { label: 'Google Drive', link: '/docs/data-sources/knowledge/google-drive' },
            { label: 'Grafana', link: '/docs/data-sources/sre-tools/grafana' },
            { label: 'Guru', link: '/docs/data-sources/knowledge/guru' },
            { label: 'Honeycomb', link: '/docs/data-sources/sre-tools/honeycomb' },
            { label: 'incident.io', link: '/docs/data-sources/sre-tools/incident-io' },
            { label: 'Intercom', link: '/docs/data-sources/knowledge/intercom' },
            { label: 'Jira', link: '/docs/data-sources/sre-tools/jira' },
            { label: 'Linear', link: '/docs/data-sources/knowledge/linear' },
            { label: 'MotherDuck', link: '/docs/data-sources/sre-tools/motherduck' },
            { label: 'New Relic', link: '/docs/data-sources/sre-tools/new-relic' },
            { label: 'Opsgenie', link: '/docs/data-sources/sre-tools/opsgenie' },
            { label: 'PagerDuty', link: '/docs/data-sources/sre-tools/pagerduty' },
            { label: 'Plain', link: '/docs/data-sources/knowledge/plain' },
            { label: 'Herald Scout', link: '/docs/data-sources/sre-tools/herald-scout' },
            { label: 'Salesforce', link: '/docs/data-sources/knowledge/salesforce' },
            { label: 'Sentry', link: '/docs/data-sources/sre-tools/sentry' },
            { label: 'SharePoint', link: '/docs/data-sources/knowledge/sharepoint' },
            { label: 'Slack channels', link: '/docs/data-sources/knowledge/slack' },
            { label: 'Splunk', link: '/docs/data-sources/sre-tools/splunk' },
            { label: 'SQL Database', link: '/docs/data-sources/sre-tools/sql' },
            { label: 'Web crawler', link: '/docs/data-sources/knowledge/web-crawler' },
            { label: 'YouTube', link: '/docs/data-sources/knowledge/youtube' },
            { label: 'Zendesk', link: '/docs/data-sources/knowledge/zendesk' },
          ],
        },
        {
          label: 'Deploy Your Agent',
          collapsed: true,
          items: [
            { label: 'Slack', link: '/docs/deployments/slack' },
            { label: 'Microsoft Teams', link: '/docs/deployments/teams' },
          ],
        },
        {
          label: 'SDK',
          collapsed: true,
          items: [
            { label: 'Python SDK', link: '/docs/sdk/' },
            { label: 'Core concepts', link: '/docs/sdk/concepts' },
            { label: 'Agent actions', link: '/docs/sdk/agent' },
            { label: 'Types reference', link: '/docs/sdk/reference' },
          ],
        },
        { label: 'CLI', link: '/docs/cli' },
        { label: 'Release Notes', link: '/docs/release-notes' },
      ],
    }),
    react(),
  ],
});
