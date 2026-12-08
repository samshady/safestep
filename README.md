# SafeStep

Practical, evidence-based personal safety guide for women and girls in Germany, live at [safety.samshady.dev](https://safety.samshady.dev/) and cataloged on [samshady.dev](https://samshady.dev/).

## Features

- **Triage-First Navigation**: 5 focused views (*Start Here*, *By Situation*, *5-Min Setup*, *Vetted Gear*, *DE Law & Myths*).
- **Bilingual EN / DE Support**: Sliding `EN | DE` switcher in the header (`translate="no"`), full-name `English | Deutsch` switcher in the footer, first-visit browser locale detection, `localStorage` persistence, and shareable `?lang=de` URL sync.
- **9 Situational Playbooks**: Walking at Night, Nightlife & Drinks, Transit & Rideshare, Solo Travel & Hotels, Home & Apartment, Running & Driving, Stalking & Partner Risk, Girls Under 18, and Giving a Safety Gift.
- **18 Vetted Tools, Apps & Courses**: Real product photography, honest catches, flight-safe / under-€20 / age filters, German umlaut search, and direct German shop links (including WenDo courses, `nora`, Vantamo, resqme whistle & car tool, tiiwee door wedge, and Wurkkos FC11C / Sofirn SC18 regulated USB-C pocket torch).
- **Editorial Illustrations & Themes**: 5 flat-gouache WebP editorial illustrations, warm sandstone daylight default, plus Catppuccin Mocha dark mode for night walks.
- **Local-Only Readiness Checklist & Printable Pocket Card**: Progress saved solely in `localStorage` with one-click reset, zero tracking/cookies, and a 1-page `@media print` offline pocket reference card.
- **Emergency Numbers Drawer**: Direct `tel:` dial links (`110`, `112`, `116 016`, `030 12074182`, `nora`, `"Ist Luisa hier?"`), `<noscript>` emergency fallback, and silent double-`Esc` quick exit.

## Commands

```bash
npm run dev       # local development server
npm run lint      # oxlint
npm test          # 15 unit & quality tests (data integrity, EN/DE parity, zero em-dashes, touch targets)
npm run build     # TypeScript check + production build to dist/
npm run test:e2e  # Playwright + axe-core E2E suite (desktop, tablet, mobile, EN/DE, Light/Dark, print)
npm run deploy    # test, build, and deploy to safety.samshady.dev via Cloudflare Wrangler
```
