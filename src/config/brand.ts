/**
 * Brand configuration — single source of truth for rebrand.
 * Update name, colors, fonts, and links here; nothing else changes.
 */
export const brand = {
  name: "RunLLM",
  domain: "runllm.com",
  tagline: "Toil Less. Build More. Love Work.",
  email: "sales@runllm.com",

  cta: {
    primary: { label: "Book a Demo", href: "/contact" },
  },

  nav: [
    { label: "Product",   href: "/product" },
    { label: "Customers", href: "/customers" },
    { label: "Pricing",   href: "/pricing" },
    { label: "About",     href: "/about" },
    { label: "Blog",      href: "/blog" },
    { label: "Docs",      href: "/docs/" },
  ],

  /**
   * Core palette — swap hex values when rebranding.
   * The CSS layer in Layout.astro reads these via inline style injection.
   */
  colors: {
    brand:          "#0A40FF",
    brandDark:      "#6B9BFA", /* lightened for legibility on dark surfaces */
    brandDarkHover: "#90B4FC",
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
