export type ProgramPromotionalAmount = {
  amount: number;
  useUpTo: boolean;
};

export type ProgramSponsor = {
  name: string;
  logoLightUrl?: string;
  logoDarkUrl?: string;
  logoAlt?: string;
};

export type ProgramSeo = {
  title?: string;
  description?: string;
  ogImageUrl?: string;
};

export type Program = {
  slug: string;
  pageTitle: string;
  programTitle: string;
  eyebrow?: string;
  sponsor?: ProgramSponsor | null;
  promotionalAmount: ProgramPromotionalAmount;
  usageAmount?: number;
  participantDescription: string;
  contactEmail: string;
  seo?: ProgramSeo | null;
};

export function formatPromotionalAmount({ amount, useUpTo }: ProgramPromotionalAmount): string {
  const formatted = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);

  return useUpTo ? `up to ${formatted}` : formatted;
}

export function formatDeveloperMonths(usageAmount: number): string {
  const count = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 }).format(usageAmount);
  return `up to ${count} developer-months`;
}

export function programMailtoHref(contactEmail: string, programTitle: string): string {
  const subject = `Herald ${programTitle}`;
  return `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}`;
}
