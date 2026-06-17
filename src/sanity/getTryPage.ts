import { sanityClient } from '@/sanity/client';

export const TRY_PAGE_SINGLETON_ID = 'singleton-tryPage';

export type TryPageStep = {
  title: string;
  description: string;
};

export type TryPageSecondaryCta = {
  text: string;
  linkLabel: string;
  linkHref: string;
};

export type TryPage = {
  title: string;
  headline: string;
  steps: TryPageStep[];
  secondaryCta: TryPageSecondaryCta;
  seo?: { title?: string; description?: string; ogImage?: unknown } | null;
};

type TryPageRaw = {
  title?: string | null;
  headline?: string | null;
  steps?: Array<{ title?: string | null; description?: string | null }> | null;
  secondaryCta?: {
    text?: string | null;
    linkLabel?: string | null;
    linkHref?: string | null;
  } | null;
  seo?: { title?: string; description?: string; ogImage?: unknown } | null;
};

export const TRY_PAGE_FALLBACK: TryPage = {
  title: 'Try',
  headline: 'Up and running in minutes',
  steps: [
    {
      title: 'npm install -g @herald-ai/herald',
      description:
        'Get started for free with the Herald CLI — it runs on your laptop without uploading credentials to the cloud.',
    },
    {
      title: 'herald',
      description:
        'Start the Herald CLI to create a free account and start using the agent.',
    },
    {
      title: 'Connect your data',
      description:
        'Herald learns from your code, infrastructure, and observability tools to answer questions and debug issues.',
    },
    {
      title: 'Ask question & debug issues',
      description:
        "You're done with setup! You'll immediately see how Herald detects early warning signs, and you can ask questions or have it debug real incidents.",
    },
  ],
  secondaryCta: {
    text: 'Prefer a guided walkthrough?',
    linkLabel: 'Book a demo',
    linkHref: '/contact',
  },
};

function normalizeSteps(
  steps: TryPageRaw['steps'],
  fallback: TryPageStep[]
): TryPageStep[] {
  const fromCms =
    steps
      ?.map((step) => ({
        title: step.title?.trim() ?? '',
        description: step.description?.trim() ?? '',
      }))
      .filter((step) => step.title && step.description) ?? [];

  return fromCms.length ? fromCms : fallback;
}

function normalizeSecondaryCta(
  cta: TryPageRaw['secondaryCta'],
  fallback: TryPageSecondaryCta
): TryPageSecondaryCta {
  const text = cta?.text?.trim();
  const linkLabel = cta?.linkLabel?.trim();
  const linkHref = cta?.linkHref?.trim();

  if (text && linkLabel && linkHref) {
    return { text, linkLabel, linkHref };
  }

  return fallback;
}

export async function getTryPage(): Promise<TryPage> {
  const raw = await sanityClient.fetch<TryPageRaw | null>(
    `*[_type == "tryPage" && _id == $id][0]{
      title,
      headline,
      steps,
      secondaryCta,
      seo
    }`,
    { id: TRY_PAGE_SINGLETON_ID }
  );

  return {
    title: raw?.title?.trim() || TRY_PAGE_FALLBACK.title,
    headline: raw?.headline?.trim() || TRY_PAGE_FALLBACK.headline,
    steps: normalizeSteps(raw?.steps, TRY_PAGE_FALLBACK.steps),
    secondaryCta: normalizeSecondaryCta(raw?.secondaryCta, TRY_PAGE_FALLBACK.secondaryCta),
    seo: raw?.seo ?? null,
  };
}
