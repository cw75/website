import { productStackGridLogos } from '@/config/content';

export type StackGridLogo = (typeof productStackGridLogos)[number];

export type IntegrationGroups =
  | Array<{
      category: string;
      tools?: string[];
    }>
  | undefined;

/** Prefer tools listed in Sanity (order preserved), then fill to 20 from `productStackGridLogos` (grid holds 24 cells with 4 gaps). */
export function integrationStackLogosForGrid(groups: IntegrationGroups): StackGridLogo[] {
  const fallback = productStackGridLogos;
  const byCanonical = new Map(fallback.map((l) => [l.name.toLowerCase(), l]));

  const aliasToCanonical = new Map<string, string>([
    ['aws', 'amazon web services'],
    ['amazon cloudwatch', 'amazon web services'],
    ['cloudwatch', 'amazon web services'],
    ['gcp', 'google cloud'],
    ['google cloud platform', 'google cloud'],
    ['k8s', 'kubernetes'],
    ['github actions', 'github'],
    ['pager duty', 'pagerduty'],
    ['new relic', 'new relic'],
    ['newrelic', 'new relic'],
    ['elastic', 'elasticsearch'],
    ['otel', 'opentelemetry'],
    ['open telemetry', 'opentelemetry'],
    ['postgres', 'postgresql'],
  ]);

  const resolve = (raw: string): StackGridLogo | undefined => {
    const norm = raw.toLowerCase().trim().replace(/\s+/g, ' ');
    const aliased = aliasToCanonical.get(norm);
    if (aliased) {
      const hit = byCanonical.get(aliased);
      if (hit) return hit;
    }
    if (byCanonical.has(norm)) return byCanonical.get(norm);
    for (const logo of fallback) {
      const ln = logo.name.toLowerCase();
      if (ln.length >= 4 && norm.includes(ln)) return logo;
    }
    return undefined;
  };

  const out: StackGridLogo[] = [];
  const used = new Set<string>();
  for (const g of groups ?? []) {
    for (const t of g.tools ?? []) {
      const logo = resolve(t);
      if (logo && !used.has(logo.file)) {
        used.add(logo.file);
        out.push(logo);
        if (out.length >= 20) return out;
      }
    }
  }
  for (const logo of fallback) {
    if (out.length >= 20) break;
    if (!used.has(logo.file)) {
      used.add(logo.file);
      out.push(logo);
    }
  }
  return out;
}
