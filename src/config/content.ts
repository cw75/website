/**
 * Homepage content — fallback defaults used when Sanity has no published document.
 * Each top-level key maps directly to a component in src/components/.
 */
export const homepage = {
  hero: {
    eyebrow: "01 — The AI SRE",
    headline: "Stop reacting. Start preventing.",
    subheadline:
      "RunLLM investigates incidents autonomously, so your team ships features instead of chasing alerts.",
    secondaryLinkText: "See a sample investigation →",
    metaBadge: "SOC 2 Type II",
    hypotheses: [
      {
        id: "A",
        name: "Schema Drift",
        confidence: "high" as const,
        selected: true,
        description:
          '<code>JiraToolConfig</code> was updated without a migration — <code>GET /api/external-tools/{id}/config</code> ' +
          'returns schema <code>2.1</code> but callers expect <code>1.4</code>, causing silent null failures on <code>auth_method</code>.',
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
      "Real investigation on RunLLM production; sensitive details redacted.",
    hypothesisCaptionMoreHref: "/demo",
    hypothesisCaptionMoreLabel: "See more",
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
    eyebrow: '02 — Why Other AI SREs Don\'t Work',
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
    eyebrow: "THE APPROACH",
    heading: "From reactive firefighting to proactive reliability.",
    items: [
      {
        title: "Prevent Incidents",
        description:
          "Identify recurring incident patterns to prevent future problems",
      },
      {
        title: "Detect Silent Issues",
        description: "Get a beat on brewing issues before they trigger alerts",
      },
      {
        title: "Reduce MTTR",
        description: "Drop incident resolution from hours to minutes",
      },
      {
        title: "Cut Alert Noise",
        description: "Focus on real problems, not false positives",
      },
      {
        title: "Scale Expertise",
        description:
          "Leverage resolution history and tribal knowledge to help every on-call",
      },
    ],
  },

  why: {
    label: "WHY RUNLLM",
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
    /**
     * Logo files live in public/logos/.
     * All are white-on-transparent — CSS handles light/dark inversion.
     * Replace with image elements once a CDN or CMS is in place.
     */
    logos: [
      { name: "Databricks",   file: "/logos/databricks.svg" },
      { name: "LlamaIndex",   file: "/logos/llamaindex.webp" },
      { name: "DataHub",      file: "/logos/datahub.webp" },
      { name: "Corelight",    file: "/logos/corelight.webp" },
      { name: "StreamNative", file: "/logos/streamnative.webp" },
      { name: "Monte Carlo",  file: "/logos/monte-carlo.webp" },
      { name: "MotherDuck",   file: "/logos/motherduck.webp" },
      { name: "Embrace",      file: "/logos/embrace.webp" },
      { name: "Eppo",         file: "/logos/eppo.webp" },
      { name: "Arize",        file: "/logos/arize.webp" },
      { name: "DSPy",         file: "/logos/dspy.webp" },
    ],
  },

  team: {
    label: "TEAM EXPERIENCE",
    body: "Founded by UC Berkeley Professors and PhDs based on 10 years of AI systems research. Team includes veterans from ServiceNow, Lightstep, HackerOne, and Flurry. Production-proven AI handling live incidents for 2+ years, resolving 1M+ technical issues across enterprise customers.",
    stats: [
      { number: "10+", label: "Years of AI research" },
      { number: "1M+", label: "Incidents resolved" },
      { number: "2+",  label: "Years in production" },
    ],
    pedigree: ["UC Berkeley", "ServiceNow", "Lightstep", "HackerOne", "Flurry"],
  },

  ctaBanner: {
    headline: "Ready to play offense?",
    subheadline:
      "Join engineering teams that have shifted from reactive firefighting to proactive reliability.",
  },
};
