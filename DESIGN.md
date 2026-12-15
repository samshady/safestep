# SafeStep DESIGN.md

## 1. Art Direction Gate
- **Philosophy & Physical Metaphor:** Civic pocket field manual meets Nordic editorial print. Calm, trustworthy, scannable under stress, with crisp hairline divisions instead of crowded box walls.
- **Visual Asset Strategy:** Cohesive flat-gouache editorial illustrations (`public/images/*.webp`) paired with verified white-background studio product photos (`public/images/products/*.webp`) and a custom geometric shield-steps-beacon emblem (`SafeStepLogo.tsx`, `public/favicon.svg`). Zero icon-only card walls.
- **Typography & 10% Accent Rule:** `Bricolage Grotesque` (display) + `IBM Plex Sans` (crisp humanist UI body with clean German diacritics) + `IBM Plex Mono` (`tabular-nums` for German phone numbers, prices, and percentages). Primary calm teal (`#0b5d63` daylight / `#94e2d5` dark) is reserved for the active nav tab and primary action CTAs; utility controls (theme, `EN | DE` switcher) stay in quiet elevated neutrals.

## 2. Color Palette
### Daylight (Nordic Coastal Mineral Slate)
- `--bg-base`: `#f2f5f6` (cool mineral slate-white so warm amber/terracotta gouache illustrations pop cleanly)
- `--bg-surface`: `#ffffff`
- `--bg-sunken`: `#e6eef0`
- `--border-subtle`: `#d0dce0`
- `--text-primary`: `#182229`
- `--text-secondary`: `#384752`
- `--text-muted`: `#526470`
- `--accent-teal`: `#0b5d63` (primary 10% accent)
- `--accent-rose`: `#9b0f2f` (emergency 110 / alert semantics)
- `--accent-amber`: `#8a4f00` (caution / caveat semantics)

### Night-Vision Dark Mode (Catppuccin Mocha Compatible)
- `--bg-base`: `#181825`
- `--bg-surface`: `#1e1e2e`
- `--bg-sunken`: `#11111b`
- `--border-subtle`: `#313244`
- `--text-primary`: `#cdd6f4`
- `--accent-teal`: `#94e2d5`

## 3. Motion & Tactile Physics (`emil-design-eng`)
- `--ease-out`: `cubic-bezier(0.23, 1, 0.32, 1)` for tactile buttons (`160ms`), icon swaps (`180ms`, never from `scale(0)`), segmented sliding thumbs (`200ms`), and progress widths (`250ms`, never `transition-all`).
- `--ease-drawer`: `cubic-bezier(0.32, 0.72, 0, 1)` (`260ms`) via `@starting-style` for modal/drawer entrances (`EmergencyDrawer.tsx`, `ToolDemoModal.tsx`).
- Interactive 3-step SVG gear demos (`ToolDemoIllustration.tsx`) use calm CSS animations (`.demo-ring`, `.demo-blink`, `.demo-flow`, `.demo-float`), start paused under `prefers-reduced-motion: reduce`, and adapt to both daylight and dark themes via CSS tokens.
- Hover lifts wrapped in `@media (hover: hover)` so touch screens never stick in lifted states.
- Full `@media (prefers-reduced-motion: reduce)` override.

## 4. Non-Negotiable Hygiene (`web-craft-hygiene`)
- Zero em-dashes (`\u2014`) across EN/DE UI, data, and docs.
- `text-wrap: balance` on headings, `text-wrap: pretty` on paragraphs.
- Scrollable `flex-col` modals (`max-h-[92vh] overflow-y-auto`) mark media/diagram containers and sections `shrink-0` so inner SVGs never collapse vertically on 360px phones (enforced by a `>=130px` SVG bounding-box E2E check).
- `>=44px` touch targets, `<=25%` mobile header height, `<=700px` table-to-card collapse, zero button text clipping, single sticky-header language switcher, and `0` `axe-core` WCAG violations.
