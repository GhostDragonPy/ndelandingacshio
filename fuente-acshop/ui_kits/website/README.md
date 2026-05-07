# ACShop — Marketing site UI kit

A click-thru recreation of the ACShop landing page (`assets/website-hero-reference.png`).

## What's here

- `index.html` — interactive recreation: nav, hero, services grid, three-phase method, CTA section, footer. Hover the CTAs, click nav items, scroll.
- `Nav.jsx` — sticky glass top navigation
- `Hero.jsx` — eyebrow pill + headline + subhead + CTAs + trust line + 3D funnel artwork tile
- `Services.jsx` — feature cards grid (Asistentes, Embudos, Soporte 24/7, Paneles, Páginas web, SaaS a medida)
- `Method.jsx` — three-phase stepper (Diagnóstico, Implementación, Escalado)
- `CTASection.jsx` — closing CTA band
- `Footer.jsx` — brand + columns
- `FunnelArt.jsx` — animated 3D-ish particle funnel (CSS, decorative)

## Notes & caveats

- This is a **recreation from a single screenshot**, not from a Figma file or codebase. Spacing and exact gradient values are best-guess.
- The 3D particle funnel in the hero is a stylized CSS recreation — it captures the shape and motion intent but isn't pixel-identical to the reference render.
- Sample copy is lifted from the screenshot where visible and extended in-voice for the rest.

## To use as a starting point

```html
<link rel="stylesheet" href="../../colors_and_type.css">
<link rel="stylesheet" href="kit.css">
<script type="text/babel" src="Nav.jsx"></script>
<script type="text/babel" src="Hero.jsx"></script>
…
```
