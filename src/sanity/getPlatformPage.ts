import { sanityClient } from '@/sanity/client';

export type PlatformPageSection = {
  eyebrow?: string;
  heading: string;
  body?: string;
  graphic?: {
    title?: string;
    description?: string;
    steps?: string[];
  };
};

export type PlatformPageIntegrations = {
  eyebrow?: string;
  heading: string;
  intro?: string;
  groups?: Array<{
    category: string;
    tools?: string[];
  }>;
  architectureNote?: string;
  trustNotes?: string[];
};

export type PlatformPage = {
  title: string;
  seo?: {
    title?: string;
    description?: string;
    ogImage?: unknown;
  };
  hero: {
    eyebrow?: string;
    headline: string;
    subheadline?: string;
    primaryCtaLabel?: string;
    primaryCtaHref?: string;
  };
  sections?: PlatformPageSection[];
  integrations?: PlatformPageIntegrations;
};

type PageSingleton = PlatformPage & {
  _id: string;
  useCases?: unknown[];
};

/** Platform content may live on either singleton when CMS docs were swapped during migration. */
export async function getPlatformPage(): Promise<PlatformPage> {
  const docs = await sanityClient.fetch<PageSingleton[]>(
    `*[_id in ["singleton-platformPage", "singleton-productPage"]]{
      _id,
      title,
      seo,
      hero,
      sections,
      integrations,
      "useCases": useCases
    }`
  );

  const platformSingleton = docs.find((doc) => doc._id === 'singleton-platformPage');
  const productSingleton = docs.find((doc) => doc._id === 'singleton-productPage');

  const sectionsSource =
    platformSingleton?.sections?.length ? platformSingleton : productSingleton?.sections?.length ? productSingleton : null;

  if (!sectionsSource?.sections?.length) {
    throw new Error(
      'Missing platform page content: expected sections on singleton-platformPage or singleton-productPage'
    );
  }

  const integrationsSource =
    platformSingleton?.integrations?.heading || platformSingleton?.integrations?.groups?.length
      ? platformSingleton
      : productSingleton?.integrations?.heading || productSingleton?.integrations?.groups?.length
        ? productSingleton
        : sectionsSource;

  return {
    title: sectionsSource.title,
    seo: sectionsSource.seo,
    hero: sectionsSource.hero,
    sections: sectionsSource.sections,
    integrations: integrationsSource.integrations,
  };
}
