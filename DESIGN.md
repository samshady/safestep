# SafeStep: Design System & Architecture Plan

> **Surface Mode**: Read + Operate Hybrid (Triage-First Personal Safety Guide)
> **Scope**: Evidence-based personal safety habits, situational playbooks, German legal accuracy, and vetted tools/courses for women and girls in Germany.
> **Target Hub**: `safety.samshady.dev` (listed under Local Guides on `samshady.dev`)

---

## 1. Information Architecture (Triage Over Textbook)

Instead of a single dense vertical wall of text, SafeStep uses a **5-view segmented workspace** so a visitor can jump directly to what they need in under 5 seconds:

1. **Overview (`Start Here`)**:
   - Calm promise and explicit zero-victim-blaming framing (modeled on Suzy Lamplugh Trust & RAINN "safer" vocabulary).
   - **The 4-Layer Evidence Stack**: what actually reduces risk, ordered by evidence (*1. Empowerment Training & Early Habits -> 2. Free Phone & Human Safety Net -> 3. Attention: Light, Noise & Barriers -> 4. Restricted Tools & Why Police Advise Caution*).
   - **Reality Check Callout**: BKA 2025 domestic violence data (142,830 partner/ex-partner cases; 130 of 209 domestic homicides) showing why stranger-only gadgets miss the primary risk and why `Hilfetelefon 116 016` and trusted contacts matter most.
   - **Core Mental Models**: Condition Yellow awareness, Permission to Act Early (without feeling rude), and the ESD 5 Principles (*Think, Yell, Run, Fight, Tell*) + Right To Be's *5Ds* bystander framework.
   - **Quick Situation Launchers**: jump straight into a matching scenario playbook.
2. **By Situation (`Playbooks`)**:
   - Instant pill switcher across 9 real-world contexts:
     - *Walking Home at Night*
     - *Nightlife & Drinks*
     - *Public Transit & Rideshare*
     - *Solo Travel & Hotels*
     - *Home & Apartment*
     - *Hiking, Running & Driving*
     - *Leaving a Relationship & Stalking*
     - *Girls Under 18*
     - *Giving a Safety Gift Well*
   - Every playbook uses an identical, predictable **3-band triage layout**:
     - **Before (Prepare)** [Teal]
     - **During (Notice & Act)** [Warm Amber]
     - **If Something Feels Off (Exit / Escalate)** [Controlled Rose/Crimson]
   - Surfacing only the 2 to 4 relevant vetted products, apps, and German municipal schemes (*Frauennachttaxi*, *"Ist Luisa hier?"*, *Auskunftssperre § 51 BMG*, *WenDo*) for that exact context.
3. **5-Min Setup (`Checklist`)**:
   - Local-only (`localStorage`, zero network calls) actionable checklist grouped by effort (*5-Min Phone & Free Tools*, *Daily Carry & Practice*, *Home & Travel*, *Trusted Contact Agreement*).
   - Live progress counter, explicit "Saved only on this device" privacy bar, one-click reset, and a **Print 1-Page Pocket Card** trigger (`@media print` ink-friendly offline reference).
4. **Vetted Gear & Courses (`Tools`)**:
   - Clean, scannable recommendation cards with one-click filter pills (*All*, *Top Picks*, *Free Digital*, *Courses (WenDo)*, *Under €20*, *Home & Travel*, *Sprays (DE Law)*) and an age filter (*Any age*, *14+*, *18+*).
   - Every item shows: December 2026 German retail price, legal badge, honest **Watch out for** limitation, and primary source link.
   - Compact at-a-glance comparison table that collapses to stacked cards at `<=700px`.
5. **German Law & Myths (`Law & Check`)**:
   - Scannable German legal matrix (`WaffG § 3 Abs. 2`, `§ 42 / § 42b`, `§ 32 / § 224 / § 201 StGB`, `§ 51 BMG`, `§ 8 TDDDG`, Lufthansa air travel rules, NL/BE/UK/DK border bans).
   - **"Do Not Buy" Red-Flag List** (cat-ear Schlagring keychains, AliExpress sprays, non-PTB stun guns, listening kid-watches, telescopic batons, Schreckschuss pistols).
   - **"Myths vs. Evidence" Fact-Check** cards (130 dB claimed vs 86 to 90 dB measured, drink-test false negatives, resqme vs laminated car glass, torch strobe claims, WayGuard defunct since 2022, Life360 data-broker privacy, keys-between-fingers myth).

### Always-Available Utility Chrome
- **Emergency Numbers Drawer** (1-tap from sticky header): `110`, `112`, `116 016`, `030 12074182` (Heimwegtelefon hours), `nora`, and `"Ist Luisa hier?"` with direct `tel:` links.
- **Daylight / Night-Vision Theme Toggle**: Defaults to **Catppuccin Latte** (high-contrast daylight readability outdoors and in transit) with a rotating Sun/Moon toggle to **Catppuccin Mocha** (calm dark mode for night walks without blinding night vision, matching `samshady.dev`).
- **Discreet Quick Exit (`Esc ×2`)**: Immediately replaces browser history with a neutral weather page (`wetter.de`) for anyone viewing domestic-violence or stalking resources under observation.

---

## 2. Typography & Color Tokens

- **Display / Headings**: `Bricolage Grotesque` (600..800, variable opsz)
- **Body / UI**: `Inter` (400..700), minimum 14px body, minimum 12px badges (zero micro-text `<12px`)
- **Numbers / Codes / Prices**: `JetBrains Mono` (500..700, `tabular-nums`)
- **Theme Tokens**:
  - **Daylight (Catppuccin Latte)**: Base `#eff1f5`, Card `#ffffff`, Sunken `#e6e9ef`, Border `#ccd0da`, Ink `#4c4f69`, Muted `#6c6f85`, Teal `#179299`, Sage `#40a02b`, Amber `#df8e1d`, Crimson `#d20f39`, Sky `#1e66f5`.
  - **Night-Vision (Catppuccin Mocha)**: Base `#181825`, Card `#1e1e2e`, Sunken `#11111b`, Border `#313244`, Ink `#cdd6f4`, Muted `#a6adc8`, Teal `#94e2d5`, Sage `#a6e3a1`, Amber `#f9e2af`, Rose `#f38ba8`, Sky `#89b4fa`.

---

## 3. Quality Gates (Zero Tolerance)

1. Zero em-dashes (`\u2014`) anywhere in copy, labels, titles, or code (enforced by `npm test`).
2. Zero AI meta-jargon, zero victim-blaming language, zero pink stereotypes, zero alarmist neon-red backgrounds.
3. Zero micro-text (`<12px`) and zero thick `border-left: 4px` AI slop cards.
4. All interactive touch targets `>=44px` height/width on mobile; compact sticky header (`<=25%` viewport).
5. Tables collapse cleanly into stacked cards at `<=700px`; zero horizontal overflow at `390px` and `1440px`.
6. `<noscript>` static emergency numbers fallback so core helplines remain visible even without JavaScript.
7. Verified with Playwright desktop (`1440px`) + mobile (`390px`) screenshots (both light & dark themes) and `axe-core` accessibility scan (`0` violations).
