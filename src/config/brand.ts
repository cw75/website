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
   * Final Herald brand lockups and symbol marks.
   * Light mode → black lockup on light surface; dark mode → white lockup.
   */
  /** Browser tab, PWA, and platform icon assets (served from site root). */
  favicons: {
    svg: "/favicon.svg",
    ico: "/favicon.ico",
    png96: "/favicon-96x96.png",
    appleTouch: "/apple-touch-icon.png",
    manifest: "/site.webmanifest",
    themeColor: {
      light: "#F2F3F5",
      dark: "#0B0E1C",
    },
  },

  logos: {
    light: "/brand/Herald_Lockup_Black.svg",
    dark:  "/brand/Herald_Lockup_White.svg",
    /** Inline UI logomark — black for light surfaces; not the browser favicon set. */
    favicon: "/brand/Herald_Symbol_Black.svg",
    /** Logomark on `--brand-cta` fills — white on dark brand (light mode). */
    markOnBrandLight: "/brand/Herald_Symbol_White.svg",
    /** Logomark on `--brand-cta` fills — black on light brand (dark mode). */
    markOnBrandDark: "/brand/Herald_Symbol_Black.svg",
  },

  /**
   * Brand palette — mirrors src/styles/tokens.css for reference.
   * CSS tokens are the runtime source of truth.
   */
  colors: {
    greenBright:     "#D5FFB6",
    greenForest:     "#254931",
    greenDeep:       "#192B21",
    highlightPurple: "#AD98FF",
    highlightRed:    "#AF2A21",
    highlightOrange: "#FA784C",
    highlightPurpleBg: "rgba(173, 152, 255, 0.12)",
    highlightRedBg:    "rgba(175, 42, 33, 0.09)",
    highlightOrangeBg: "rgba(250, 120, 76, 0.09)",

    /** Light-mode CTA (brighter green). Logo stays forest green in tokens.css. */
    brand:          "#1F8A57",
    brandHover:     "#1A7549",
    /** Dark-mode CTA / logo (bright sage). */
    brandDark:      "#D5FFB6",
    brandDarkHover: "#C0EF9A",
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
