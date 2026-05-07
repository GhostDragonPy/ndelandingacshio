# ACShop — Sales Deck

10-slide pitch para presentaciones comerciales (PyMEs, equipos comerciales).

## Estructura

| # | Slide | Propósito |
|---|---|---|
| 01 | Title | Headline + sub + meta |
| 02 | Problema | Los leads se enfrían |
| 03 | Números | Stats de impacto (78% / 5× / 24/7) |
| 04 | Sección | Divider — "Lo que hacemos" |
| 05 | Servicios | 6 cards: IA, embudos, soporte, paneles, web, SaaS |
| 06 | Antes / Después | Comparativa pain → ACShop |
| 07 | Método | 3 fases: diagnóstico → implementación → escalado |
| 08 | Resultados | +38% / <60s / −40% |
| 09 | Testimonio | Quote de cliente |
| 10 | CTA | Diagnóstico gratis + contacto |

## Cómo usar

- Abrí `index.html` para presentar (flechas / espacio para navegar).
- Cmd/Ctrl+P → "Save as PDF" exporta una PDF a tamaño 16:9.
- Está construido sobre `deck-stage.js` — escala automáticamente al viewport.
- Las slides son HTML estático: editables en chat o por el editor visual.

## Archivos

- `index.html` — el deck completo
- `deck.css` — estilos por tipo de slide (hereda `colors_and_type.css`)
- `deck-stage.js` — runtime de presentación
- `acshop-logo-full.png` / `acshop-mark.svg` — marca usada en el `brand-mark`
- `colors_and_type.css` + `fonts/` — copia del root para que el deck sea autocontenido

## Notas

- Las cifras (78%, +38%, etc.) son **rangos típicos**. Reemplazar con datos reales del cliente antes de presentar.
- El testimonio en slide 09 es **placeholder** — pedir cita real.
- Slide 03 y 08 usan el mismo layout `.s-stats`; cambiar copy es seguro.
