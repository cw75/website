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
    features: [
      'Limited Agent use',
      'No credit card required',
      'Herald CLI Agent',
      'Local integrations',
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
      'Extended limits on Agent',
      'Predictive issue detection',
      'On-demand RCA',
      'Developer questions',
    ],
    cta: { label: 'Get started', href: '/contact', variant: 'primary' },
    highlighted: true,
  },
  {
    id: 'teams',
    name: 'Teams',
    monthlyPrice: 40,
    annualPricePerMonth: 32,
    includesLabel: 'Everything in Individual, plus:',
    features: [
      'Herald Slack / Teams Agent',
      'Herald Cloud Agent',
      'Team-wide learning, integrations, and usage',
      'SAML SSO',
      'Usage analytics',
      'Centralized team billing',
      'General customer support',
      'OAuth / API cloud integrations',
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
      'Enterprise terms & DPA',
      'Invoice / PO billing',
      'Custom integrations',
      'Bring your own keys (BYOK for LLMs)',
      'Bring your own cloud (BYOC)',
      'Designated customer success',
    ],
    cta: { label: 'Contact sales', href: '/contact', variant: 'ghost' },
  },
];

export const annualBillingDiscountPercent = 20;
