# ACShop — Iconography

## System

ACShop uses **[Lucide](https://lucide.dev)** as its icon library, served via CDN.

```html
<!-- For static SVGs, use the Lucide React/CDN approach -->
<script src="https://unpkg.com/lucide@latest/dist/umd/lucide.min.js"></script>
<i data-lucide="zap"></i>
<script>lucide.createIcons();</script>
```

Or pull individual SVGs directly from `https://unpkg.com/lucide-static@latest/icons/<name>.svg`.

## Why Lucide

- Stroke-based, calm, neutral — matches "tecnológica, confiable, premium" without screaming.
- Consistent 24×24 viewBox, 2px stroke, rounded line-caps and line-joins. Reads well on dark backgrounds.
- Open-source, comprehensive (1500+), framework-agnostic.

If Lucide is unavailable in a context, **[Phosphor (regular weight)](https://phosphoricons.com)** is the closest substitute. **Flag any substitution to the user.**

## Sizing

| Size | Use |
|---|---|
| 16px | Inline within body text, dense table cells, secondary nav |
| 20px | Buttons, list-item leading icons, tab labels |
| 24px | Default — section headers, feature cards, primary nav |
| 32px | Feature illustrations, large empty states |
| 48–64px | Hero/illustration accents (rare) |

Inline icons should sit at the **cap height** of the surrounding text — vertically center via flex, never absolute positioning.

## Stroke & weight

- Default stroke width: **2px** at 24×24 (Lucide's default).
- For 16px and below, **1.75px** reads cleaner; override via `stroke-width` attribute.
- Always **round** line caps and joins.
- **No filled icons** unless representing a binary state (on/off, favorited, selected). Use the same Lucide name with `fill="currentColor"`.

## Color

Icons inherit `currentColor`. Pair them with the foreground tokens:

- `var(--brand-cyan)` — for primary actions, active nav items, key feature accents
- `var(--fg-1)` (white) — default on dark surfaces
- `var(--fg-3)` (`#a8b4cc`) — secondary, de-emphasized
- `var(--fg-4)` (`#6f7d99`) — disabled, captions

**Don't tint icons multiple colors.** ACShop icons are monochrome — the brand reads cleaner that way.

## Curated set (copy these aliases when wiring up new screens)

| Lucide name | Use case in ACShop |
|---|---|
| `zap` | Automation, speed, "instant" |
| `bot` | AI assistant, chat agent |
| `messages-square` | Omnichannel inbox, chat funnel |
| `bar-chart-3` | Performance dashboards, analytics |
| `funnel` | Sales funnel, embudo |
| `compass` | Diagnóstico phase |
| `wrench` | Implementación phase |
| `rocket` | Escalado phase |
| `shield-check` | Trust, compliance, "soporte 24/7" |
| `arrow-right` | CTA chevrons (`Ver servicios →`) |
| `check` | Feature lists, "incluido" |
| `sparkles` | AI-generated, "smart" — use sparingly |
| `users` | PyMEs, equipos comerciales |
| `clock` | "24/7", response time |
| `phone` | Soporte, contacto |
| `mail` | Contacto |
| `menu` / `x` | Mobile nav |

## Custom marks

The **ACShop logo** (`assets/acshop-logo-full.png`) and the **Ac/Shop wordmark** (`assets/acshop-mark.svg`) are the only bespoke marks.

- **Don't redraw** the AC monogram — always use the file.
- The full circular logo is for first impressions: about pages, footers when sized ≥ 64px, signatures, social avatars.
- The flat wordmark is for top nav and tight horizontal contexts.
- **Never** invent new icons in the AC monogram's gradient style.

## Emoji

Not used in product surfaces. The brand reads as premium B2B; emoji erodes that.

Acceptable exceptions:
- Internal Slack/email — fair game, not our concern.
- Marketing emails — sparingly, only `→` `•` `✓` as text glyphs when an SVG would be overkill.

## Unicode characters as glyphs

A handful of Unicode characters carry semantic weight in ACShop copy and **may** be used inline:

- **`→`** — CTA arrow when a real Lucide `arrow-right` is overkill. Always paired with the same color as the link.
- **`·`** (middle dot) — separating metadata in lists (`Diagnóstico · Implementación · Escalado`).
- **`✓`** — feature lists, but prefer Lucide `check` icon when in a card.

## Files in this repo

- `assets/acshop-logo-full.png` — primary logo, full circular badge
- `assets/acshop-mark.svg` — flat wordmark, used in nav
- `assets/website-hero-reference.png` — reference screenshot, **not** for production use
