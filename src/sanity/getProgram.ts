import { sanityClient, urlFor } from '@/sanity/client';
import type { Program, ProgramSeo, ProgramSponsor } from '@/config/programs';

type SanityProgram = {
  slug: string;
  pageTitle: string;
  programTitle: string;
  seo?: {
    title?: string;
    description?: string;
    ogImage?: unknown;
  };
  sponsor?: {
    name?: string;
    logo?: unknown;
    logoLight?: unknown;
    logoDark?: unknown;
  } | null;
  promotionalAmount: {
    amount: number;
    useUpTo?: boolean;
  };
  usageAmount?: number;
  participantDescription: string;
  contactEmail: string;
};

function mapSponsor(sponsor: SanityProgram['sponsor']): ProgramSponsor | null {
  if (!sponsor?.name) return null;

  const legacyLogoUrl = sponsor.logo ? urlFor(sponsor.logo).url() : undefined;
  const logoLightUrl = sponsor.logoLight
    ? urlFor(sponsor.logoLight).url()
    : legacyLogoUrl;
  const logoDarkUrl = sponsor.logoDark
    ? urlFor(sponsor.logoDark).url()
    : legacyLogoUrl ?? logoLightUrl;

  return {
    name: sponsor.name,
    logoLightUrl,
    logoDarkUrl,
    logoAlt: sponsor.name,
  };
}

function mapSeo(seo: SanityProgram['seo']): ProgramSeo | null {
  if (!seo) return null;

  return {
    title: seo.title,
    description: seo.description,
    ogImageUrl: seo.ogImage
      ? urlFor(seo.ogImage).width(1200).height(630).fit('crop').url()
      : undefined,
  };
}

function mapProgram(doc: SanityProgram): Program {
  return {
    slug: doc.slug,
    pageTitle: doc.pageTitle,
    programTitle: doc.programTitle,
    sponsor: mapSponsor(doc.sponsor),
    promotionalAmount: {
      amount: doc.promotionalAmount.amount,
      useUpTo: doc.promotionalAmount.useUpTo ?? false,
    },
    usageAmount: doc.usageAmount,
    participantDescription: doc.participantDescription,
    contactEmail: doc.contactEmail,
    seo: mapSeo(doc.seo),
  };
}

const PROGRAM_PROJECTION = `{
  "slug": slug.current,
  pageTitle,
  programTitle,
  seo,
  sponsor,
  promotionalAmount,
  usageAmount,
  participantDescription,
  contactEmail
}`;

export async function getProgramSlugs(): Promise<string[]> {
  const rows = await sanityClient.fetch<Array<{ slug: string }>>(
    `*[_type == "program" && defined(slug.current)]{ "slug": slug.current }`,
  );
  return rows.map(({ slug }) => slug);
}

export async function getProgramBySlug(slug: string): Promise<Program | undefined> {
  const doc = await sanityClient.fetch<SanityProgram | null>(
    `*[_type == "program" && slug.current == $slug][0]${PROGRAM_PROJECTION}`,
    { slug },
  );

  return doc ? mapProgram(doc) : undefined;
}
