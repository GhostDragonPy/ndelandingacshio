---
name: acshop-design
description: Use this skill to generate well-branded interfaces and assets for ACShop, an AI agency in Paraguay (dark-mode, cyan-on-navy aesthetic), either for production or throwaway prototypes/mocks/etc. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping.
user-invocable: true
---

Read the README.md file within this skill, and explore the other available files.

If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out and create static HTML files for the user to view. If working on production code, you can copy assets and read the rules here to become an expert in designing with this brand.

If the user invokes this skill without any other guidance, ask them what they want to build or design, ask some questions, and act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.

## Quick reference

- **Brand:** ACShop — Agencia de IA en Paraguay (sales, marketing, support automation for PyMEs)
- **Language:** Spanish (Paraguay), second person, business-outcome focused, no emoji
- **Mode:** Dark mode, always — page bg `#0a1628`, accent cyan `#3ec7d9`
- **Tokens:** see `colors_and_type.css` (import it; don't hand-roll values)
- **Type:** Inter (with JetBrains Mono for code)
- **Icons:** Lucide via CDN
- **Components:** see `ui_kits/website/` for the marketing-site reference

## Don'ts

- No purple/pink/magenta gradients — explicitly out of brand
- No light mode
- No emoji in product surfaces
- No "milky-way" or generic space-y backgrounds
- No flat designs without depth — use glass, glow, subtle 3D
