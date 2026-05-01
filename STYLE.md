# RunLLM Design System — Style Guide

## Design Philosophy

RunLLM's product is built around making AI agents legible: surfacing confidence levels, flagging anomalies, and turning ambiguous signals into actionable decisions. The marketing site should feel like an extension of that product, not a brochure stapled to it. This means the visual language is derived from function: the accent system comes from the product's own signal colors (green for confidence, amber for caution, red for critical), the backgrounds are cool-neutral rather than stark white, and motion is used only when it communicates something. The result should feel calm, precise, and slightly utilitarian — a palette that a senior SRE would trust rather than one that was assembled to impress a pitch deck audience.

---

## Color Token Roles

### Surface tokens

| Token | Value (light) | When to use |
|---|---|---|
| `--surface-base` | `#F2F3F5` | Page background. Every page starts here, never on white. |
| `--surface-raised` | `#FFFFFF` | Cards, panels, feature blocks — elevated against the base. |
| `--surface-overlay` | `#FFFFFF` | Modals, dropdowns, tooltips. Contextually floating. |

### Border tokens

| Token | When to use |
|---|---|
| `--border-subtle` | Hairline 1 px section dividers, list separators. |
| `--border-default` | Input outlines, card borders, visible UI chrome. |
| `--border-hover` | Interactive hover and focus states on bordered elements. |

### Text tokens

| Token | When to use |
|---|---|
| `--text-primary` | Headings, body copy, interactive labels. |
| `--text-secondary` | Supporting labels, navigation items, captions. |
| `--text-tertiary` | Timestamps, metadata, hint/helper text. Never for anything load-bearing. |

### Signal tokens — the accent system

Signal colors are the primary accent on the site. They are muted and functional, derived directly from the product's confidence rating palette.

| Token group | Use case |
|---|---|
| `--signal-green-fg` / `--signal-green-bg` | Positive outcomes, high-confidence findings, resolved incidents. |
| `--signal-amber-fg` / `--signal-amber-bg` | Warnings, medium confidence, items needing attention. |
| `--signal-red-fg` / `--signal-red-bg` | Critical issues, failed checks, low confidence. |

Always use the **-fg** variant for text and icon color. Use **-bg** for the fill of a chip, badge, or row highlight — never as a large background area.

### Brand blue — use sparingly

| Token | Use case |
|---|---|
| `--brand-logo` | The logo mark only. |
| `--brand-cta` | The primary CTA button fill (`Book a Demo`, `Get Started`). |
| `--brand-cta-hover` | CTA hover state. |
| `--brand-cta-ring` | Focus ring on the CTA button. |

Brand blue should appear in at most two or three places per page. If you find yourself reaching for brand blue to add visual interest to a section, use a signal color instead — or add no color at all.

---

## Anti-Patterns This System Rejects

**Pure-white backgrounds.** `#FFFFFF` as a page background creates a harsh, clinical feel and makes cards invisible. All pages start on `--surface-base` (`#F2F3F5`). White is reserved for raised surfaces that need to contrast against that base.

**Blue as a dominant accent.** Brand blue is for the logo and the CTA. Using it for section labels, icon fills, underlines, or decorative chips turns a strong brand signal into wallpaper. The accent role belongs to signal colors.

**Pill badges above section headings.** The pattern of rendering a pill-shaped badge (e.g. `// FEATURES`) above every section heading was common in 2021–2023 dev-tool sites. It signals template thinking. Section context should come from hierarchy and copy, not from pill chrome.

**Heavy drop shadows.** Box shadows with large blur/spread radii add visual weight without adding information. Use a 1 px border (`--border-subtle`) to separate surfaces instead. If a shadow is necessary (e.g., a dropdown that must read above any background), use a minimal shadow: `0 2px 8px rgba(0,0,0,0.08)`.

**Gradient and mesh backgrounds.** Gradient or mesh-style hero backgrounds feel generative and decorative. They fight with signal content and age poorly. Use flat surfaces and let typography do the visual work.

**Italic pullquotes with em-dash attribution.** Italic type signals stylistic ornamentation, not structural emphasis. A pullquote should read at normal weight in the primary sans. Attribution belongs on its own line below in mono at `--text-secondary`. No em-dash prefix, no left-border bar, no opening quotation mark. Use the `<Quote>` primitive.

**Decorative statistic visualizations.** Rings, donuts, gauges, and progress bars used as infographics add visual weight without adding information — the number alone is the signal. Statistics must be rendered typographically: large value in the primary sans, short label below, optional source in mono at `--text-tertiary`. Use the `<Stat>` primitive.

**Saturated signal colors.** Signal green/amber/red must stay muted. Fully saturated traffic-light colors read as alerts, not as information hierarchy. The `-fg` tokens are tuned for legibility; the `-bg` tokens for subtle tinting. Do not substitute brighter values.

---

## Motion Guidelines

- Use `--duration-fast` (120 ms) for micro-interactions: hover state changes, toggle switches, button fills.
- Use `--duration-mid` (240 ms) for layout transitions: panel slide-ins, modal enter/exit, accordion expand.
- Always pair with `--ease-default`.
- Never animate layout properties (`width`, `height`, `top`, `left`) — use `transform` and `opacity` only.
- No motion for decorative purposes (scroll-triggered reveals, floating elements, pulsing indicators).

---

## Section Composition

All below-the-fold sections are built from a small set of composable primitives in `src/components/primitives/`. The hero (section 01) is its own component; every subsequent section uses `<Section>` as its shell.

### `<Section>`

The structural shell. Always uses `--surface-base` as background. Padding comes from `--sp-24` (never per-section overrides). The eyebrow is always mono at `--text-secondary` — never brand blue.

```astro
<Section
  number="02"
  eyebrow="THE PROBLEM"
  heading="Engineering teams spend half their time fighting fires."
  layout="split-60-40"
>
  <Quote slot="primary" attribution="Director of SRE, …">…</Quote>
  <Stat slot="secondary" value="30–50%" label="of engineering time lost to reactive work" />
</Section>
```

**Props:**
- `number` — optional two-digit string (`"02"`). Rendered in the eyebrow.
- `eyebrow` — optional short label, mono, all-caps. Rendered as `{number} — {eyebrow}` when both are present.
- `heading` — section heading in the primary sans, left-aligned, tight tracking.
- `subhead` — optional supporting line below the heading, in `--text-secondary`.
- `layout` — `"full"` (default slot), `"split-60-40"` or `"split-50-50"` (named slots `primary` / `secondary`).

### Content primitives

| Primitive | Slot/Props | Notes |
|---|---|---|
| `<Stat>` | `value`, `label`, `sources?` | Large sans value, label below, optional mono source line. No rings. |
| `<Quote>` | slot (quote text), `attribution` | Normal weight, not italic. Attribution in mono at `--text-secondary`. No em-dash, no border. |
| `<NumberedList>` | `items: { title, description }[]` | Auto-numbered in mono. Grid row: number · title · description. |
| `<LogoRow>` | `label`, `logos: { name, file }[]` | Label in mono at `--text-secondary`. Logos white-on-transparent with CSS inversion. |
| `<HypothesisBlock>` | `hypotheses`, `caption?` | Product artifact — confidence-rated cards. Used in hero and reusable on other pages. |

### Composition rules

1. Every section starts with a `<Section>`. Do not create ad-hoc `<section>` elements with local eyebrow/heading markup.
2. Eyebrow numbers increment sequentially from 02. Hero is 01.
3. Brand blue is allowed in exactly three places per page: logo, primary CTA button, selected `<HypothesisBlock>` card border. Everything else uses text tokens or signal colors.
4. Statistics are always typographic — `<Stat>`. No rings, gauges, or progress-bar infographics.
5. Pullquotes are always `<Quote>`. No italic, no em-dash, no left border.
6. Section typography uses semantic tokens, not raw scale tokens: `--type-section-eyebrow-size`, `--type-section-heading-size`, and `--type-section-body-size` with their matching `*-line-height` tokens.

---

## Breadcrumbs

Use the same breadcrumb pattern on all content pages (blog, legal, etc.). Do not invent variants.

**HTML structure:**

```html
<nav class="breadcrumb" aria-label="Breadcrumb">
  <a href="/parent">Parent</a>
  <span class="breadcrumb-sep">/</span>
  <span>Current Section</span>
</nav>
```

**CSS — copy verbatim:**

```css
.breadcrumb {
  display: flex;
  align-items: center;
  gap: var(--sp-2);
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  color: var(--text-tertiary);
  margin-bottom: var(--sp-5);
}
.breadcrumb a {
  color: var(--text-tertiary);
  transition: color var(--duration-fast) var(--ease-default);
}
.breadcrumb a:hover { color: var(--text-secondary); }
.breadcrumb-sep { color: var(--border-default); }
```

Rules:
- Separator is always `/` via `.breadcrumb-sep`. Never `›`, `>`, or `—`.
- Font is always `--font-mono` at `--text-xs`. Never sans-serif or a larger size.
- The last item (current page/section) is always a plain `<span>`, never a link.

---

## Mobile Responsiveness

The site uses custom CSS `@media` queries — never Tailwind breakpoint prefixes (`sm:`, `md:`, `lg:`).

### Breakpoints

| Breakpoint | Target | Usage |
|---|---|---|
| `max-width: 768px` | Tablet + mobile | Primary breakpoint — all major layout shifts happen here |
| `max-width: 640px` | Small phones | Typography, spacing, and compact grid adjustments |
| `max-width: 480px` | Very small phones | Last-resort single-column fallbacks (e.g., footer) |

### Layout patterns at 768px

- **Grids → single column.** `<Section>` split layouts (`split-60-40`, `split-50-50`) collapse to `grid-template-columns: 1fr`. The hero inner grid (`3fr 2fr`) does the same.
- **Flex rows → columns.** Horizontal flex containers (hero actions, footer main) switch to `flex-direction: column`.
- **Nav hides, hamburger shows.** `.nav-links` and `.nav-cta` are `display: none`; the `.hamburger` button appears. Mobile menu state is toggled via JS using the HTML `hidden` attribute.

### Layout patterns at 640px

- **Logo row.** Logos wrap (`flex-wrap: wrap`) and scale down (110×26 px → 72×16 px).
- **NumberedList.** Three-column grid narrows to two columns; description moves to `grid-column: 2`.
- **Team stats.** Flex row becomes a `2-column grid`.
- **CtaBanner.** Headline drops from `clamp(--text-3xl, 4vw, --text-5xl)` to `--text-2xl`; CTA button becomes `width: 100%`.

### Typography scaling

Use `clamp()` for fluid type on desktop; drop to a static token at the mobile breakpoint. Do not write multiple media query overrides for the same element — one `clamp()` on desktop and one override at `≤768px` is enough.

For repeated section patterns, use the semantic section typography tokens from `src/styles/tokens.css` instead of restating raw scale values in each component. Today that means 12 px eyebrow, 30 px heading, and 18 px body/support copy.

```css
/* desktop */
font-size: clamp(var(--text-4xl), 4vw, var(--text-5xl));

/* ≤768px */
@media (max-width: 768px) {
  font-size: var(--text-3xl);
}
```

### Spacing at mobile

Reduce vertical rhythm one step at the primary breakpoint. Do not use per-section padding overrides — if a section feels too spacious on mobile, reduce the `<Section>` shell's padding token value.

| Desktop | Mobile |
|---|---|
| `--sp-24` section padding | `--sp-12` |
| `--sp-16` gap between split columns | `--sp-10` |
| `--sp-20` hero padding | `--sp-12` |

### Rules

1. Write mobile styles inside `@media (max-width: …)` blocks at the bottom of each component's `<style>` tag — never in separate files.
2. Default styles are desktop-first. Override only what changes; do not duplicate unchanged properties inside a media query.
3. Never use `!important` to force mobile overrides. If specificity is a problem, restructure the selectors.
4. Do not introduce a new breakpoint value not in the table above without updating this guide.

---

## Token Migration Notes

The `BACKWARD-COMPATIBILITY ALIASES` section in `tokens.css` maps old token names (`--bg`, `--text`, `--border`, etc.) to their canonical new equivalents (`--surface-base`, `--text-primary`, `--border-subtle`). Existing components continue to work unchanged. As components are refactored, migrate them to the new names and remove the corresponding alias. When all aliases are gone, delete that section entirely.
