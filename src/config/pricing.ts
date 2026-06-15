/**
 * Herald pricing tiers — source of truth for the /pricing page.
 * Update here when plans or limits change.
 */

export type PricingTierId = 'hobby' | 'individual' | 'teams' | 'enterprise';

export type PricingTier = {
  id: PricingTierId;
  name: string;
  /** Shown when price is not a fixed dollar amount. */
  priceLabel?: string;
  monthlyPrice: number | null;
  /** Per-user per-month price when billed annually; null if annual billing N/A. */
  annualPricePerMonth: number | null;
  /** When true, price is shown per user (e.g. Teams seat pricing). */
  perUser?: boolean;
  includesLabel?: string;
  features: string[];
  cta: { label: string; href: string; variant: 'primary' | 'ghost' };
  /** Visually emphasize this tier (e.g. recommended team plan). */
  highlighted?: boolean;
};

export const pricingTiers: PricingTier[] = [
  {
    id: 'hobby',
    name: 'Hobby',
    monthlyPrice: 0,
    annualPricePerMonth: null,
    includesLabel: 'Includes:',
    features: [
      'No credit card required',
      'Herald CLI Agent',
      'Local integrations',
      'Limited Agent requests',
    ],
    cta: { label: 'Get started', href: '/contact', variant: 'ghost' },
  },
  {
    id: 'individual',
    name: 'Individual',
    monthlyPrice: 20,
    annualPricePerMonth: 16,
    includesLabel: 'Everything in Hobby, plus:',
    features: [
      'Extended Agent requests',
      'Root cause analysis',
      'Suggested resolutions',
      'Predictive issue detection',
      'Developer questions and answers',
    ],
    cta: { label: 'Get started', href: '/contact', variant: 'primary' },
    highlighted: true,
  },
  {
    id: 'teams',
    name: 'Teams',
    monthlyPrice: 40,
    annualPricePerMonth: 32,
    perUser: true,
    includesLabel: 'Everything on Individual, plus:',
    features: [
      'Herald Cloud Agent',
      'Cloud integrations',
      'Collaboration via Slack/Teams',
      'Team wide Agent training',
      'SAML SSO',
      'Usage analytics',
      'Centralized team billing',
    ],
    cta: { label: 'Get started', href: '/contact', variant: 'ghost' },
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    priceLabel: 'Custom',
    monthlyPrice: null,
    annualPricePerMonth: null,
    includesLabel: 'Everything in Teams, plus:',
    features: [
      'Pooled usage',
      'Enterprise Terms & DPA',
      'Invoice/PO billing',
      'Custom integrations',
      'Bring your own model',
      'Bring your own cloud',
      'Designated customer success',
    ],
    cta: { label: 'Contact sales', href: '/contact', variant: 'ghost' },
  },
];

export const annualBillingDiscountPercent = 20;
