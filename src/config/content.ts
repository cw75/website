/**
 * Homepage content — hardcoded now, migrates to Sanity CMS later.
 * Each top-level key maps directly to a component in src/components/.
 */
export const homepage = {
  hero: {
    label: "AI SRE Platform",
    headline: ["The AI SRE That", "Plays Offense."],
    subheadline:
      "Advanced AI agents trained on your product, infrastructure, and workflows to eliminate reactive work and shift your team to proactive discovery and prevention.",
  },

  problem: {
    label: "STUCK ON DEFENSE",
    stat: "30–50%",
    statCaption: "of engineering time lost to reactive work",
    body: "Engineering teams lose 30–50% of their time to reactive work that blocks them from shipping more features.",
    quote:
      "When incidents pile up, product development stops, and people burn out.",
    quoteAuthor: "Director of SRE, Enterprise CX Automation",
    sources: "Sources: Stripe Developer Coefficient, Google SRE Book",
  },

  features: {
    label: "SHIFT TO OFFENSE",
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
