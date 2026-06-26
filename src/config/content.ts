/**
 * Customer logos for the homepage strip (`Customers.astro`) and other placements.
 * Files live in public/logos/; white-on-transparent — CSS handles light/dark inversion.
 */
import { brand } from '@/config/brand';

export const snorkelCaseStudyHref =
  '/blog/no-runbooks-no-history-no-problem-how-herald-delivered-day-one-results-at-snorkel-ai';

export type CustomerStripLogo = {
  name: string;
  file: string;
  badge?: { label: string; href: string };
};

export const customerStripLogos: CustomerStripLogo[] = [
  { name: 'Databricks', file: '/logos/databricks.svg' },
  { name: 'Anyscale', file: '/logos/anyscale.svg' },
  { name: 'LlamaIndex', file: '/logos/llamaindex.webp' },
  { name: 'DataHub', file: '/logos/datahub.webp' },
  { name: 'Corelight', file: '/logos/corelight.webp' },
  {
    name: 'Snorkel',
    file: '/logos/snorkel.svg',
    badge: { label: 'Case Study', href: snorkelCaseStudyHref },
  },
  { name: 'Monte Carlo', file: '/logos/monte-carlo.webp' },
  { name: 'MotherDuck', file: '/logos/motherduck.webp' },
  { name: 'Embrace', file: '/logos/embrace.webp' },
  { name: 'Eppo', file: '/logos/eppo.webp' },
  { name: 'Arize', file: '/logos/arize.webp' },
  { name: 'DSPy', file: '/logos/dspy.webp' },
];

/** Outbound links for homepage strip logos (by `name`). */
const customerStripLogoSites: Record<string, string> = {
  Databricks: 'https://www.databricks.com',
  Anyscale: 'https://www.anyscale.com',
  LlamaIndex: 'https://www.llamaindex.ai',
  DataHub: 'https://datahubproject.io',
  Corelight: 'https://www.corelight.com',
  Snorkel: 'https://snorkel.ai',
  'Monte Carlo': 'https://www.montecarlodata.com',
  MotherDuck: 'https://motherduck.com',
  Embrace: 'https://embrace.io',
  Eppo: 'https://www.geteppo.com',
  Arize: 'https://arize.com',
  DSPy: 'https://github.com/stanfordnlp/dspy',
};

/**
 * About hero grid: first six homepage strip logos (priority order), then Embrace,
 * Arize AI, and MotherDuck — same asset paths as the strip. (Snorkel sits in the first
 * six on the strip; Embrace fills the ninth grid cell that previously duplicated Snorkel.)
 */
export const aboutHeroGridLogos: Array<{ name: string; file: string; href: string }> = [
  ...customerStripLogos.slice(0, 6).map((l) => ({
    ...l,
    href: customerStripLogoSites[l.name] ?? '#',
  })),
  {
    name: 'Embrace',
    file: '/logos/embrace.webp',
    href: customerStripLogoSites.Embrace,
  },
  {
    name: 'Arize AI',
    file: '/logos/arize.webp',
    href: customerStripLogoSites.Arize,
  },
  {
    name: 'MotherDuck',
    file: '/logos/motherduck.webp',
    href: customerStripLogoSites.MotherDuck,
  },
];

/**
 * Product page “Works with your stack”: 6×4 grid (24 cells; four intentional gaps — see
 * `ProductStackLogoGrid`). Curated SRE / observability integrations; assets under `/logos/stack/`.
 */
export const productStackGridLogos: Array<{ name: string; file: string; href: string }> = [
  { name: 'Datadog', file: '/logos/stack/datadog.svg', href: 'https://www.datadoghq.com' },
  { name: 'Grafana', file: '/logos/stack/grafana.svg', href: 'https://grafana.com' },
  { name: 'Prometheus', file: '/logos/stack/prometheus.svg', href: 'https://prometheus.io' },
  { name: 'Slack', file: '/logos/stack/slack.svg', href: 'https://slack.com' },
  { name: 'Jira', file: '/logos/stack/jira.svg', href: 'https://www.atlassian.com/software/jira' },
  { name: 'GitHub', file: '/logos/stack/github.svg', href: 'https://github.com' },
  { name: 'PagerDuty', file: '/logos/stack/pagerduty.svg', href: 'https://www.pagerduty.com' },
  { name: 'Splunk', file: '/logos/stack/splunk.svg', href: 'https://www.splunk.com' },
  {
    name: 'Amazon Web Services',
    file: '/logos/stack/amazonwebservices.svg',
    href: 'https://aws.amazon.com',
  },
  { name: 'Google Cloud', file: '/logos/stack/googlecloud.svg', href: 'https://cloud.google.com' },
  { name: 'Kubernetes', file: '/logos/stack/kubernetes.svg', href: 'https://kubernetes.io' },
  { name: 'Docker', file: '/logos/stack/docker.svg', href: 'https://www.docker.com' },
  { name: 'Sentry', file: '/logos/stack/sentry.svg', href: 'https://sentry.io' },
  { name: 'New Relic', file: '/logos/stack/newrelic.svg', href: 'https://newrelic.com' },
  { name: 'Snowflake', file: '/logos/stack/snowflake.svg', href: 'https://www.snowflake.com' },
  { name: 'PostgreSQL', file: '/logos/stack/postgresql.svg', href: 'https://www.postgresql.org' },
  { name: 'CircleCI', file: '/logos/stack/circleci.svg', href: 'https://circleci.com' },
  { name: 'Elasticsearch', file: '/logos/stack/elasticsearch.svg', href: 'https://www.elastic.co' },
  { name: 'Confluence', file: '/logos/stack/confluence.svg', href: 'https://www.atlassian.com/software/confluence' },
  {
    name: 'OpenTelemetry',
    file: '/logos/stack/opentelemetry.svg',
    href: 'https://opentelemetry.io',
  },
];

/**
 * Homepage content — fallback defaults used when Sanity has no published document.
 * Each top-level key maps directly to a component in src/components/.
 */
export const homepage = {
  hero: {
    eyebrow: "The AI SRE",
    headline: "Stop reacting. Start preventing.",
    subheadline:
      `${brand.name} investigates incidents autonomously, so your team ships features instead of chasing alerts.`,
    primaryCtaLabel: "See an investigation",
    primaryCtaHref: "/demo",
    metaBadge: "SOC 2 Type II",
    investigationChromeBreadcrumb: "INVESTIGATION-2847 / hypotheses",
    investigationChromeTimestamp: "14:23 PST",
    terminalCommand: "GET /api/external-tools/{id}/config is returning null",
    hypotheses: [
      {
        id: "A",
        name: "Schema Drift",
        confidence: "high" as const,
        selected: true,
        description:
          '<code>JiraToolConfig</code> was updated without a migration — GET returns schema <code>2.1</code> ' +
          'but callers expect <code>1.4</code>, causing silent null failures on <code>auth_method</code>.',
      },
      {
        id: "B",
        name: "Stale Credential Cache",
        confidence: "medium" as const,
        description:
          'The <code>external_tool_auth</code> TTL dropped from <code>3600s</code> to <code>300s</code> in <code>v2.3.1</code>, ' +
          'so tokens may expire mid-request and produce the intermittent <code>401</code>s on <code>/api/external-tools/{id}/config</code>.',
      },
    ],
    hypothesisCaption:
      `Real predictive detection on ${brand.name} production; sensitive details redacted.`,
    hypothesisCaptionMoreHref: "/demo",
    hypothesisCaptionMoreLabel: "See more",
    graphicVariant: "predictive" as const,
  },

  problem: {
    eyebrow: "THE PROBLEM",
    heading: "Engineering teams spend half their time fighting fires.",
    stat: "30–50%",
    statCaption: "of engineering time lost to reactive work",
    quote:
      "When incidents pile up, product development stops, and people burn out.",
    quoteAuthor: "Director of SRE, Enterprise CX Automation",
    sources: "Sources: Stripe Developer Coefficient, Google SRE Book",
  },

  whyOthers: {
    eyebrow: "Why Other AI SREs Don't Work",
    heading: 'High Maintenance. Poor Coverage.',
    cards: [
      {
        title: 'Others Require Alert Thresholds',
        description:
          'You have to instrument, tune thresholds for each data stream, and anticipate every failure mode worth watching. Miss one, and you\'re blind to it.',
      },
      {
        title: 'Others Require Runbooks',
        description:
          'You document every investigation workflow before it\'s needed. Maintain them as your stack evolves. When something novel breaks, there\'s no runbook and no investigation.',
      },
    ],
    closingText:
      'Without doing both, your AI SRE is purely reactive — and only to failures someone already anticipated.',
  },

  features: {
    eyebrow: `THE ${brand.name.toUpperCase()} APPROACH`,
    heading: "Stop reacting. Start preventing.",
    items: [
      {
        title: "Build Context",
        description:
          `${brand.name} learns what normal looks like across your services, deploys, docs, ownership, and dependencies before an alert fires.`,
        artifact:
          "context: Jira tool 65 · config read path · <code>CUST-8291-X</code>",
      },
      {
        title: "Detect Issues",
        description:
          "It correlates weak signals across logs, metrics, traces, and customer impact to surface validated problems instead of noisy thresholds.",
        artifact:
          "validated signal: HTTP 500s rose to <strong>18–26%</strong> over 22 minutes while other tenants stayed flat",
      },
      {
        title: "Root Cause",
        description:
          `${brand.name} tests likely causes against the evidence, then returns the suspected source, supporting trail, and next step.`,
        artifact:
          "RCA: <strong>Schema Drift</strong> · legacy Vault keys rejected after <code>PR #4275</code>",
      },
    ],
  },

  why: {
    label: `WHY ${brand.name.toUpperCase()}`,
    items: [
      {
        title: "Predictive Detection",
        description:
          "Proactively flags issues based on MELT anomaly detection",
      },
      {
        title: "Parallel Reasoning",
        description:
          "Investigates multiple possible root causes for quick, accurate RCA",
      },
      {
        title: "Self Teaching",
        description:
          "Automatically maps your stack and learns from every incident",
      },
      {
        title: "Steerable Investigations",
        description:
          "Actively adapts to guidance in real-time via optional, low-friction cues",
      },
      {
        title: "Reinforcement Learning",
        description:
          "Gets smarter with every investigation, and from all feedback",
      },
      {
        title: "Enterprise Ready",
        description:
          "SOC 2 Type II, read-only by default, approval-gated actions",
      },
    ],
  },

  customers: {
    label: "IN PRODUCTION",
    intro: "Trusted by engineering teams at leading companies",
    logos: customerStripLogos,
  },

  team: {
    label: "TEAM EXPERIENCE",
    body: "Founded by UC Berkeley Professors and PhDs based on 10 years of AI systems research. Team includes veterans from ServiceNow, Lightstep, HackerOne, and Flurry. Production-proven AI handling live incidents for 2+ years, resolving 1M+ technical issues across enterprise customers.",
    videoUrl: "https://www.youtube.com/watch?v=MyjT2nBpbE8",
    stats: [
      { number: "10+", label: "Years of AI research" },
      { number: "1M+", label: "Incidents resolved" },
      { number: "2+",  label: "Years in production" },
    ],
    pedigree: ["UC Berkeley", "ServiceNow", "Lightstep", "HackerOne", "Flurry"],
  },

  ctaBanner: {
    eyebrow: "The AI SRE built for the unknown",
    headline: `See ${brand.name} handle the unknown.`,
    subheadline:
      "Evaluate how it predicts issues before thresholds fire, investigates without runbooks, and returns evidence-backed RCA.",
    approachLabel: `${brand.name} approach`,
    approachSteps: [
      {
        number: "01",
        title: "Predicts before thresholds fire",
        description: "Find validated problems from weak signals across your stack.",
      },
      {
        number: "02",
        title: "Investigates without runbooks",
        description:
          "Build context from services, deploys, docs, owners, and dependencies.",
      },
      {
        number: "03",
        title: "Returns a root cause",
        description: "Test likely causes against evidence and surface the next step.",
      },
    ],
    summary:
      `See how ${brand.name} moves from an unknown incident to an evidence-backed answer.`,
    primaryCtaLabel: brand.cta.primary.label,
    primaryCtaHref: brand.cta.primary.href,
  },
};

/** CLI page “Where it lives” — fallback when Sanity has no `whereItLives` yet. */
export const cliWhereItLivesDefaults = {
  eyebrow: 'Where it lives',
  heading: 'Works how you work',
  items: [
    {
      icon: 'terminal',
      title: 'Terminal',
      description: 'The fastest way to start — one command, no setup.',
    },
    {
      icon: 'slack',
      title: 'Slack & Teams',
      description: 'Bring investigations into the channels your team already lives in.',
    },
    {
      icon: 'cloud',
      title: 'Enterprise tools',
      description: 'Surface context and findings right alongside the rest of your workflows.',
    },
  ],
} as const;
