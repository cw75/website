/**
 * Brand configuration — single source of truth for rebrand.
 * Update name, colors, fonts, logos, and links here; nothing else changes.
 */
export const brand = {
  /** Public-facing product name (marketing site, UI copy, meta titles). */
  name: "Herald",

  /** Legal entity — use in legal/policy pages only, not marketing UI. */
  legalName: "RunLLM, Inc.",

  domain: "herald.dev",
  tagline: "Toil Less. Build More. Love Work.",
  email: "sales@herald.dev",

  /** Suffix for blog `<title>` tags — `${pageTitle} | ${blogTitleSuffix}` */
  blogTitleSuffix: "Herald Blog",

  /** Prior product names to strip from CMS meta titles during migration. */
  legacyNames: ["RunLLM"],

  cta: {
    primary: { label: "Book a Demo", href: "/contact" },
    tryApp: { label: "Try it now", href: "https://app.herald.dev" },
  },

  nav: [
    { label: "Product",   href: "/product" },
    { label: "Pricing",   href: "/pricing" },
    { label: "About",     href: "/about" },
    { label: "Platform",  href: "/platform" },
    { label: "Docs",      href: "/docs/" },
  ],

  /**
   * Interim Direction 3 logo assets. Swap paths when final brand files land.
   * Light mode → dark lockup on light surface; dark mode → white lockup.
   * Note: lockup SVGs still render the legacy wordmark until final Herald files arrive.
   */
  logos: {
    light: "/brand/direction-3/R3-Lockup-black.svg",
    dark:  "/brand/direction-3/R3-Lockup-white.svg",
    favicon: "/brand/direction-3/R3-Logo-black.svg",
    /** Logomark on `--brand-cta` fills — white on dark sage (light mode). */
    markOnBrandLight: "/brand/direction-3/R3-Logo-white.svg",
    /** Logomark on `--brand-cta` fills — black on light sage (dark mode). */
    markOnBrandDark: "/brand/direction-3/R3-Logo-black.svg",
  },

  /**
   * Core palette — mirrors src/styles/tokens.css for reference.
   * CSS tokens are the runtime source of truth.
   */
  colors: {
    brand:          "#4C604A",
    brandHover:     "#3D4D3B",
    brandDark:      "#DCFED8",
    brandDarkHover: "#C5EBBF",
  },

  /**
   * Typefaces — update strings and googleFontsUrl together when rebranding.
   * The <link> in Layout.astro uses googleFontsUrl directly.
   */
  fonts: {
    sans: "'Inter', system-ui, -apple-system, sans-serif",
    mono: "'JetBrains Mono', 'Fira Code', ui-monospace, monospace",
    googleFontsUrl:
      "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap",
  },
} as const;
