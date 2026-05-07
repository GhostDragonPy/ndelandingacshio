# ACShop — Design System

> Dark-mode-first identity for an AI agency in Paraguay. Cyan-on-navy, glassy depth, premium and confident.

## What is ACShop?

**ACShop** is an **Agencia de IA en Paraguay** — an AI agency that helps PyMEs (small and mid-sized businesses) and commercial teams automate sales, marketing and support.

Core offering:

- **Asistentes inteligentes** — AI assistants for sales, marketing and CX
- **Embudos omnicanal** — omnichannel funnels that route leads across web, WhatsApp, IG, etc.
- **Soporte 24/7 con IA** — round-the-clock AI support
- **Paneles de rendimiento** — performance dashboards
- **Automatización operativa** — ops automation
- **Páginas web a medida** — conversion-focused marketing sites, wired to the funnels from day one
- **SaaS a medida** — custom internal or customer-facing software, with AI integrated where it matters

ACShop works in three phases:

1. **Diagnóstico** — discovery + audit
2. **Implementación** — build + integrate
3. **Escalado** — scale + optimise

The audience is Spanish-speaking (Paraguay), business-oriented, and ROI-driven. The product surface is mostly the marketing site — there's no public dashboard or app yet — so this design system is built around **the marketing site, sales decks, and any internal/customer-facing dashboards** the team may build later.

## Sources used

| Source | Path | Notes |
|---|---|---|
| Brand brief (paleta, voz, estilo, evitar) | Provided in chat — see "Content fundamentals" / "Visual foundations" below | Dark mode obligatory; cyan accents only |
| Logo (full mark) | `assets/acshop-logo-full.png` | Round badge, "AC" mark + "ACShop / AI Automation & Analytics" wordmark |
| Website hero reference | `assets/website-hero-reference.png` | Existing landing page screenshot — establishes hero pattern, nav, CTA |
| Quality references (cited, not provided) | linear.app, vercel.com, stripe.com | Motion, subtle 3D, conversion clarity |

We were **not** given a codebase, Figma file, or a slide deck — only the brand brief, the logo, and a single hero screenshot. The UI kit recreations and slides in this system are **derived** from those inputs plus the stated references; mark them as starting points, not canon.

---

## Content fundamentals

**Language.** Español (Paraguay). Default voice. English creeps in only for product nouns (`AI`, `dashboard`, `ROI`, `lead`, `funnel`) where Spanish would feel forced.

**Tone.** Profesional pero cercana. Confident, never breathless. We sound like a senior consultant who respects your time — not a hype merchant. Closer to Stripe than to a growth-hack tweet thread.

**Person.** Second person — **"tu negocio"**, "tu equipo", "tus clientes". Speaking *to* the operator. First person plural ("Diseñamos…", "Trabajamos por fases…") when describing what *we* do; never "I".

**Casing.** Sentence case for headings and buttons — `Solicitar diagnóstico gratis`, not `Solicitar Diagnóstico Gratis`. ALL-CAPS only for tiny eyebrows / section labels (`EQUIPOS QUE CONFÍAN EN AUTOMATIZACIÓN INTELIGENTE`) and very short pill copy. Title Case is avoided.

**Numbers.** Concrete and specific — `+40 implementaciones activas`, `24/7`, `3 fases`. Round, scannable, never vague ("muchos clientes" → no).

**Outcomes over features.** We lead with what changes for the business — *"convertir más leads"*, *"responder más rápido"*, *"sin ampliar equipo"* — and let the tooling sit underneath. Feature lists exist, but the headline is always a business outcome.

**Jargon.** Avoid technical jargon when a plain Spanish phrase exists. `embudo` over `pipeline` in headlines; `pipeline` is fine in a table. `IA` over `inteligencia artificial` (shorter, scans better in nav and badges).

**Emoji.** ❌ Not in product surfaces. The brand reads as premium / B2B; emoji erodes that. Use the icon system instead. (Exception: occasional ✓/→/• as text glyphs in a list, and only when an SVG would be overkill.)

**Voice examples (as seen on the site):**

- Eyebrow: `Agencia IA en Paraguay para crecimiento real`
- Hero: `Automatizamos ventas, marketing y soporte con IA aplicada a tu negocio.`
- Subhead: `Diseñamos embudos inteligentes, asistentes y operaciones asistidas por IA para convertir más leads y responder más rápido, sin ampliar equipo.`
- Primary CTA: `Solicitar diagnóstico gratis`
- Secondary CTA: `Ver servicios →`
- Trust line: `+40 implementaciones activas en PyMEs y equipos comerciales.`
- Section label: `EQUIPOS QUE CONFÍAN EN AUTOMATIZACIÓN INTELIGENTE`

Notice the rhythm: punchy outcome → concrete proof → low-friction CTA. Replicate this across new pages.

**Don't write:**

- "Revoluciona tu negocio con IA de última generación 🚀" (hype, jargon, emoji)
- "Nuestra plataforma proprietaria utiliza algoritmos avanzados…" (we-centric, jargon)
- "¡Empezá YA tu transformación digital!" (shouty, vague)

**Do write:**

- "Respondemos los leads de WhatsApp en menos de 60 segundos, sin sumar gente al equipo."
- "Tres fases. Diagnóstico, implementación, escalado. Tu equipo en cada paso."

---

## Visual foundations

The brand reads as **dark, deep, technological, and quietly premium**. Think Linear's restraint with Vercel's subtle 3D — never spacey or "milky-way".

### Color

Mandatory palette (do not deviate):

| Token | Hex | Use |
|---|---|---|
| `--brand-bg` | `#0a1628` | Page background — *always* the default |
| `--brand-bg-alt` | `#1a2b5c` | Section breaks, prominent surfaces |
| `--brand-cyan` | `#3ec7d9` | Accents, CTAs, links, focus rings, glow |
| `--brand-blue` | `#4a7ec7` | Secondary accent, illustrations, gradients |
| `--brand-fg` | `#ffffff` | Primary text |
| `--brand-fg-muted` | `#a8b4cc` | Secondary text, captions |

Derived neutrals and semantic tokens live in `colors_and_type.css`. **Never** introduce purple/magenta/pink gradients — explicitly out of brand.

### Type

- **Family:** Inter (primary). Geist is acceptable if available. Mono is JetBrains Mono.
- **Headlines:** bold (700) to extra-bold (800), tight letter-spacing (`-0.02em` to `-0.035em`), `text-wrap: balance`.
- **Body:** 16px, regular, `line-height: 1.65` for comfort, `text-wrap: pretty`.
- **Eyebrows:** 12px, 600 weight, ALL CAPS, cyan, `letter-spacing: 0.16em`.
- High contrast everywhere. White on `#0a1628` is the workhorse pair.

### Spacing & rhythm

- 4px base scale (`--s-1` … `--s-32`).
- Section padding: 96–128px vertical on desktop, 48–64px mobile.
- Cards: 24–32px internal padding.
- Gap stays consistent — never freelance.

### Corner radii

Medium-to-large. We live in **`rounded-2xl`** world (24px) for cards. Buttons and chips are `--r-lg` (16px). Pills (badges, eyebrow capsules) are `--r-pill`. Input fields are `--r-md` (10px). No square corners.

### Backgrounds

- **Default:** flat `--brand-bg`. Never gradient by default.
- **Hero:** `--brand-bg` with one or two large, low-intensity radial glows in cyan and brand-blue, positioned in opposite corners (`--grad-bg-radial`). Soft, not loud.
- **Section breaks:** subtle horizontal divider gradient (`--grad-divider`) — fade in, fade out.
- **No** full-bleed photography, no patterns, no textures, no grids, no stars, no constellations.
- **Hero centerpiece:** a contained 3D visual (the funnel render in the reference) — sits in a rounded card with its own near-black inner background, separating it from the page.

### Cards (the workhorse)

- Background: glassmorphic — `rgba(15, 29, 54, 0.78)` over the page color, plus `backdrop-filter: blur(18px)`.
- Border: 1px hairline `rgba(168, 180, 204, 0.14)`.
- Top inner highlight: `inset 0 1px 0 rgba(255, 255, 255, 0.08)` — gives the bevel.
- Radius: `--r-2xl` (24px).
- Outer shadow: `--shadow-md` for resting, `--shadow-lg` for elevated/hover.
- Internal padding: 24–32px.

### Buttons

- **Primary:** cyan gradient (`--grad-cta`), navy text (`#0a1628`), `--r-lg`, weight 600. Resting shadow `--glow-cyan-sm`. Hover lifts to `--glow-cyan-md` and brightens fill. Active scales `0.98` and dims to `--brand-cyan-deep`.
- **Secondary:** transparent fill, 1px `--brand-border-strong` border, white text. Hover fills with `--brand-cyan-soft` and border becomes cyan.
- **Ghost / Link:** text-only, cyan, underline on hover.
- All buttons have a focus ring of 2px `--brand-cyan` at 0.45 alpha.

### Hover & press states

- **Hover** = brighten + lift. Cyan elements go to `--brand-cyan-bright`; cards rise via shadow swap; backgrounds shift one tier (e.g. `--bg-2 → --bg-3`).
- **Press** = darken + shrink. `transform: scale(0.98)`, color drops to `--brand-cyan-deep` for primary actions.
- Default transition: `220ms cubic-bezier(0.22, 1, 0.36, 1)` (Linear's curve).
- **No bounces** in UI. Spring overshoot (`--ease-spring`) is reserved for hero / decorative motion.

### Glow & elevation

The signature ACShop interaction is the **cyan glow** under interactive primary surfaces. Three sizes (`--glow-cyan-sm/md/lg`). It compounds a 1px cyan halo with a soft cyan drop. Use sparingly — primary CTAs, focus state, the hero device card, the active nav indicator. Glow is the brand's voice; overuse mutes it.

### Transparency & blur

- `backdrop-filter: blur(18px)` on cards-over-bg and on the sticky nav.
- `--glass-bg` (`rgba(20, 35, 70, 0.55)`) is the default glass tint.
- Never blur over photographs (we don't use them) — only over the dark page or the radial glows.

### Imagery

- Cool palette. Cyan + navy + a hint of brand-blue.
- No warm tones, no skin photography, no stock-y office shots.
- Hero artwork is **3D abstract / data-flow** style (particle funnels, network nodes, geometric data visualisations). High contrast, dark canvas, cyan luminance.
- Logos sit on their light circular badge (preserved exactly) when used at small sizes; on dark, the logo can drop the badge and use the gradient mark directly.

### Layout rules

- Max content width: 1280px on desktop; hero can extend to 1440px.
- Sticky top nav with backdrop blur once the user scrolls past 80px.
- Two-column hero (text left, visual right) on desktop ≥ 1024px; stacks on mobile.
- Generous whitespace. Don't crowd.
- Footer is dark, no contrast inversion.

### Animation

- **Curves:** `cubic-bezier(0.22, 1, 0.36, 1)` (out) is default. `cubic-bezier(0.65, 0, 0.35, 1)` (in-out) for layout shifts.
- **Durations:** 140ms (micro), 220ms (default), 420ms (panels), 700ms (hero reveals).
- **On-scroll:** elements fade up 16–24px as they enter the viewport. Stagger by 60ms when grouped.
- **Microinteractions:** magnetic buttons (subtle 4–6px translation toward cursor); cyan ripple on press; hero artwork has slow ambient drift, not a loop the eye locks onto.
- **Don't:** parallax everything, big bouncy springs, kinetic type that's hard to read, scroll-jacking.

### Borders

- Default hairline: 1px `rgba(168, 180, 204, 0.12)`.
- Emphasis hairline: 1px `rgba(168, 180, 204, 0.22)`.
- Cyan borders are reserved for **active** / **focused** / **selected** states. Never decorative.

---

## Iconography

See [`ICONOGRAPHY.md`](./ICONOGRAPHY.md) for the full doc. TL;DR:

- **System:** [Lucide](https://lucide.dev) (CDN). Stroke-based, 1.75–2px weight, rounded line caps. Matches the calm-technical brand tone.
- **Sizes:** 16 / 20 / 24 / 32 px. Inline icons sit at the cap height of the surrounding text.
- **Color:** inherit `currentColor`. Cyan on accent/CTA, white on neutral, `--fg-3` on quieter contexts.
- **Custom marks:** the AC monogram (in `assets/`) is the only bespoke glyph. We don't draw bespoke icons.
- **Emoji:** not used in product surfaces.

---

## Index

```
ACShop Design System/
├── README.md                 ← you are here
├── SKILL.md                  ← Agent Skills entrypoint
├── ICONOGRAPHY.md            ← icon system rules
├── colors_and_type.css       ← all design tokens (CSS vars) + base element styles
├── assets/                   ← logos, hero reference, brand artwork
│   ├── acshop-logo-full.png  ← primary logo (round badge, full wordmark)
│   ├── acshop-mark.svg       ← stylised "Ac Shop" wordmark used in nav
│   └── website-hero-reference.png
├── preview/                  ← design-system review cards (one per concept)
│   ├── colors-*.html         ← brand palette, surface scale, semantic
│   ├── type-*.html           ← family, display, body
│   ├── spacing-*.html        ← scale, radii, shadows, motion
│   ├── components-*.html     ← buttons, badges, inputs, cards, nav, stepper, metrics
│   └── brand-*.html          ← logo, icons, gradients, voice
└── ui_kits/
    └── website/              ← marketing-site UI kit (hero, nav, CTAs, cards, footer)
        ├── README.md
        ├── index.html        ← live click-thru recreation (open this)
        ├── kit.css           ← kit-scoped styles, imports colors_and_type.css
        ├── Icon.jsx          ← curated Lucide icon set
        ├── Nav.jsx           ← sticky glass top nav
        ├── Hero.jsx          ← eyebrow + headline + CTAs + funnel art
        ├── HeroArt.jsx       ← "producto en acción" stage (chat + notif + metrics)
        ├── ChatCard.jsx      ← glassmorphic chat with typewriter AI reply
        ├── NotifCard.jsx     ← floating lead notification
        ├── MetricCard.jsx    ← live conversions widget
        ├── SaasCard.jsx      ← mini-dashboard (KPIs, sparkline, tasks)
        ├── WebCard.jsx       ← browser-frame preview with Lighthouse score
        ├── ProductShowcase.jsx ← tabbed glass stage swapping the three cards
        ├── showcase.css      ← styles for SaasCard / WebCard / Showcase
        ├── LogoStrip.jsx     ← trust strip
        ├── Services.jsx      ← 6-card service grid
        ├── Method.jsx        ← 3-phase stepper
        ├── CTASection.jsx    ← closing CTA band
        └── Footer.jsx        ← brand + columns
└── slides/                   ← sales pitch deck (10 slides, 16:9)
    ├── README.md
    ├── index.html            ← open to present
    ├── deck.css              ← per-slide-type styles
    └── deck-stage.js         ← presentation runtime
```

The `preview/` cards populate the **Design System** tab — start there to scan tokens and components quickly.
