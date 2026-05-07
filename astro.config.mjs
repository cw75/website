// @ts-check
import { defineConfig } from 'astro/config';
import sanity from '@sanity/astro';
import react from '@astrojs/react';
import starlight from '@astrojs/starlight';
import vercel from '@astrojs/vercel';
import { GOOGLE_CONSENT_MODE_HEAD_INLINE } from './src/lib/googleConsentMode.mjs';
import { HUBSPOT_TRACKING_SCRIPT_SRC } from './src/lib/hubspotTracking.mjs';
import { buildGtmHeadInlineScript } from './src/lib/gtmSnippet.mjs';

const shouldEmbedStudio = process.env.VERCEL !== '1';

const consentGtmHubspotStarlightHead = [
  { tag: 'script', attrs: {}, content: GOOGLE_CONSENT_MODE_HEAD_INLINE },
  { tag: 'script', attrs: {}, content: buildGtmHeadInlineScript() },
  {
    tag: 'script',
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
  adapter: vercel(),
  redirects: {
    '/li-tla': {
      status: 301,
      destination: '/lp/linkedin',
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
      title: 'RunLLM Docs',
      logo: {
        src: './src/assets/runllm-blue.png',
      },
      customCss: ['./src/styles/docs.css'],
      head: [
        ...consentGtmHubspotStarlightHead,
        { tag: 'link', attrs: { rel: 'preconnect', href: 'https://fonts.googleapis.com' } },
        { tag: 'link', attrs: { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' } },
        { tag: 'link', attrs: { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap' } },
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
          label: 'Data Sources',
          collapsed: false,
          items: [
            { label: 'Overview', link: '/docs/data-sources/' },
            {
              label: 'Knowledge',
              collapsed: true,
              items: [
                { label: 'Confluence', link: '/docs/data-sources/knowledge/confluence' },
                { label: 'Cortex', link: '/docs/data-sources/knowledge/cortex' },
                { label: 'Discord channels', link: '/docs/data-sources/knowledge/discord' },
                { label: 'Discourse forums', link: '/docs/data-sources/knowledge/discourse' },
                { label: 'File uploads', link: '/docs/data-sources/knowledge/file-uploads' },
                { label: 'Freshdesk', link: '/docs/data-sources/knowledge/freshdesk' },
                { label: 'GitHub Issues & PRs', link: '/docs/data-sources/knowledge/github-issues' },
                { label: 'GitHub Repos', link: '/docs/data-sources/knowledge/github-repos' },
                { label: 'Google Drive', link: '/docs/data-sources/knowledge/google-drive' },
                { label: 'Guru', link: '/docs/data-sources/knowledge/guru' },
                { label: 'Intercom', link: '/docs/data-sources/knowledge/intercom' },
                { label: 'Jira tickets', link: '/docs/data-sources/knowledge/jira' },
                { label: 'Linear', link: '/docs/data-sources/knowledge/linear' },
                { label: 'Notion documents', link: '/docs/data-sources/knowledge/notion' },
                { label: 'Plain', link: '/docs/data-sources/knowledge/plain' },
                { label: 'Salesforce', link: '/docs/data-sources/knowledge/salesforce' },
                { label: 'SharePoint', link: '/docs/data-sources/knowledge/sharepoint' },
                { label: 'Slack channels', link: '/docs/data-sources/knowledge/slack' },
                { label: 'Web crawler', link: '/docs/data-sources/knowledge/web-crawler' },
                { label: 'YouTube', link: '/docs/data-sources/knowledge/youtube' },
                { label: 'Zendesk', link: '/docs/data-sources/knowledge/zendesk' },
              ],
            },
            {
              label: 'SRE Tools',
              collapsed: true,
              items: [
                { label: 'AppDynamics', link: '/docs/data-sources/sre-tools/appdynamics' },
                { label: 'AWS CloudWatch', link: '/docs/data-sources/sre-tools/aws-cloudwatch' },
                { label: 'AWS S3', link: '/docs/data-sources/sre-tools/aws-s3' },
                { label: 'Buildkite', link: '/docs/data-sources/sre-tools/buildkite' },
                { label: 'Chronosphere', link: '/docs/data-sources/sre-tools/chronosphere' },
                { label: 'CircleCI', link: '/docs/data-sources/sre-tools/circleci' },
                { label: 'Datadog', link: '/docs/data-sources/sre-tools/datadog' },
                { label: 'Dynatrace', link: '/docs/data-sources/sre-tools/dynatrace' },
                { label: 'GCP Logging', link: '/docs/data-sources/sre-tools/gcp-logging' },
                { label: 'GitHub', link: '/docs/data-sources/sre-tools/github' },
                { label: 'Grafana', link: '/docs/data-sources/sre-tools/grafana' },
                { label: 'Honeycomb', link: '/docs/data-sources/sre-tools/honeycomb' },
                { label: 'incident.io', link: '/docs/data-sources/sre-tools/incident-io' },
                { label: 'JIRA', link: '/docs/data-sources/sre-tools/jira' },
                { label: 'MotherDuck', link: '/docs/data-sources/sre-tools/motherduck' },
                { label: 'New Relic', link: '/docs/data-sources/sre-tools/new-relic' },
                { label: 'Notion', link: '/docs/data-sources/sre-tools/notion-sre' },
                { label: 'Opsgenie', link: '/docs/data-sources/sre-tools/opsgenie' },
                { label: 'PagerDuty', link: '/docs/data-sources/sre-tools/pagerduty' },
                { label: 'RunLLM Scout', link: '/docs/data-sources/sre-tools/runllm-scout' },
                { label: 'Sentry', link: '/docs/data-sources/sre-tools/sentry' },
                { label: 'Splunk', link: '/docs/data-sources/sre-tools/splunk' },
                { label: 'SQL Database', link: '/docs/data-sources/sre-tools/sql' },
              ],
            },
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
        { label: 'Release Notes', link: '/docs/release-notes' },
      ],
    }),
    react(),
  ],
});
