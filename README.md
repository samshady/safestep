# SafeStep

Practical, evidence-based personal safety guide for women and girls in Germany, built for `safety.samshady.dev` and cataloged on `samshady.dev`.

## Features

- **Triage-First Navigation**: 5 focused views (*Start Here*, *By Situation*, *5-Min Setup*, *Vetted Gear*, *DE Law & Myths*).
- **9 Situational Playbooks**: Walking at Night, Nightlife & Drinks, Transit & Rideshare, Solo Travel & Hotels, Home & Apartment, Running & Driving, Stalking & Partner Risk, Girls Under 18, and Giving a Safety Gift.
- **Local-Only Readiness Checklist**: Progress saved only in `localStorage` with one-click reset and zero telemetry.
- **Daylight & Night-Vision Themes**: Catppuccin Latte default for crisp outdoor legibility, plus Catppuccin Mocha dark mode for night walks.
- **Emergency Numbers Drawer & Quick Exit**: Instant `tel:` links (`110`, `112`, `116 016`, `030 12074182`, `nora`, `"Ist Luisa hier?"`), `<noscript>` fallback, and double-`Esc` Quick Exit.
- **1-Page Printable Pocket Card**: Clean `@media print` offline reference sheet.

## Commands

```bash
npm run dev      # local development
npm test         # quality & constraint checks (zero em-dashes, fonts, touch targets)
npm run lint     # oxlint
npm run build    # production build to dist/
npm run deploy   # test, build, and deploy to safety.samshady.dev via Wrangler
```
