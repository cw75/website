import { sanityClient } from '@/sanity/client';
import type { PlatformPageIntegrations } from '@/sanity/getPlatformPage';

export type ProductUseCase = {
  eyebrow?: string;
  heading: string;
  body?: string;
  graphic?: {
    title?: string;
    description?: string;
    steps?: string[];
  };
};

export type ProductPage = {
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
    secondaryCtaLabel?: string;
    secondaryCtaHref?: string;
  };
  useCases?: ProductUseCase[];
  whereItLives?: {
    eyebrow?: string;
    heading?: string;
    items?: Array<{
      icon?: string;
      title: string;
      description: string;
    }>;
  };
  earlyAccess?: {
    eyebrow?: string;
    heading?: string;
    body?: string;
    items?: Array<{
      title: string;
      description: string;
      artifact?: string;
    }>;
    ctaLabel?: string;
    ctaHref?: string;
  };
};

type PageSingleton = ProductPage & {
  _id: string;
  sections?: unknown[];
  integrations?: PlatformPageIntegrations;
};

/** Product content may live on either singleton when CMS docs were swapped during migration. */
export async function getProductPage(): Promise<{
  page: ProductPage;
  integrations: PlatformPageIntegrations | null;
}> {
  const docs = await sanityClient.fetch<PageSingleton[]>(
    `*[_id in ["singleton-platformPage", "singleton-productPage"]]{
      _id,
      title,
      seo,
      hero,
      useCases,
      whereItLives,
      earlyAccess,
      integrations,
      "sections": sections
    }`
  );

  const platformSingleton = docs.find((doc) => doc._id === 'singleton-platformPage');
  const productSingleton = docs.find((doc) => doc._id === 'singleton-productPage');

  const productSource =
    productSingleton?.useCases?.length ? productSingleton : platformSingleton?.useCases?.length ? platformSingleton : null;

  if (!productSource) {
    throw new Error(
      'Missing product page content: expected useCases on singleton-productPage or singleton-platformPage'
    );
  }

  const integrationsSource =
    platformSingleton?.integrations?.heading || platformSingleton?.integrations?.groups?.length
      ? platformSingleton
      : productSingleton?.integrations?.heading || productSingleton?.integrations?.groups?.length
        ? productSingleton
        : null;

  return {
    page: {
      title: productSource.title,
      seo: productSource.seo,
      hero: productSource.hero,
      useCases: productSource.useCases,
      whereItLives: productSource.whereItLives,
      earlyAccess: productSource.earlyAccess,
    },
    integrations: integrationsSource?.integrations ?? null,
  };
}
