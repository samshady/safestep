# SafeStep

Practical, evidence-based personal safety guide for women and girls in Germany, live at [safety.samshady.dev](https://safety.samshady.dev/) and cataloged on [samshady.dev](https://samshady.dev/).

## Features

- **Triage-First Navigation**: 5 focused views (*Start Here*, *By Situation*, *5-Min Setup*, *Vetted Gear*, *DE Law & Myths*).
- **Bilingual EN / DE Support**: Single elevated sliding `EN | DE` switcher in the sticky header (`translate="no"`), first-visit browser locale detection, `localStorage` persistence, and shareable `?lang=de` URL sync.
- **10 Situational Playbooks**: Walking at Night, Nightlife & Drinks, Transit & Rideshare, Solo Travel & Hotels, Home & Apartment, Running & Driving, Stalking & Partner Risk (with plain-language AirTag/SmartTag/Tile Bluetooth tracker steps), Active Threat (Pursued, Cornered, Grabbed, or Forced Entry), Girls Under 18, and Giving a Safety Gift.
- **18 Vetted Tools, Apps & Courses**: Real product photography, honest catches, flight-safe / under-€20 / age filters, German umlaut search, direct German shop links, and an interactive **How it works** 3-step animated SVG safety-card modal (`ToolDemoIllustration.tsx`, `ToolDemoModal.tsx`) for every item plus 14 oEmbed-verified outbound YouTube demo links (no embeds; strict `default-src 'self'` CSP preserved).
- **Editorial Illustrations & Themes**: 12 unique flat-gouache WebP editorial illustrations (1-to-1 per scenario plus overview/gear art), Nordic Coastal Mineral Slate daylight default (`DESIGN.md`), and Catppuccin Mocha dark mode for night walks.
- **Local-Only Readiness Checklist & Printable Pocket Card**: Progress saved solely in `localStorage` with one-click reset, zero tracking/cookies, and a 1-page `@media print` offline pocket reference card.
- **Emergency Numbers Drawer**: Direct `tel:` dial links (`110`, `112`, `116 016`, `030 12074182`, `nora`, `"Ist Luisa hier?"`), `<noscript>` emergency fallback, and silent double-`Esc` quick exit (guarded when any modal/drawer is open).

## Commands

```bash
npm run dev       # local development server
npm run lint      # oxlint
npm test          # 16 unit & quality tests (data integrity, demos, EN/DE parity, zero em-dashes, touch targets)
npm run build     # TypeScript check + production build to dist/
npm run test:e2e  # Playwright + axe-core E2E suite (desktop, tablet, 360px/390px mobile, modal SVG height, EN/DE, Light/Dark, print)
npm run deploy    # test, build, and deploy to safety.samshady.dev via Cloudflare Wrangler
```
