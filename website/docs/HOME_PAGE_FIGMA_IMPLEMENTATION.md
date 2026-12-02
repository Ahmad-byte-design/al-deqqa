# Home Page — Figma Implementation Guide

This document describes the landing page implementation for **Al-Daqqa**, built from the supplied Figma design. It covers the design source, file structure, asset mapping, content model, and verification steps.

> **Scope:** the home page only. No other public page (About, Packages, Contact, Events, Reservations, etc.) was redesigned. This document supersedes the colour and shared-header constraints in `HOME_PAGE_WIREFRAME_UX_SPEC.md` for the home page, because the owner supplied a newer Figma design with a specific palette and a page-specific floating navigation.

---

## 1. Design source

| Item | Value |
| --- | --- |
| Figma file | `5X34VPnnwpFo7wTMfLzd0w` |
| Frame | `3:3` — `HOME` |
| URL | `https://www.figma.com/design/5X34VPnnwpFo7wTMfLzd0w/عالدقة?node-id=3-3` |
| MCP server | Official remote Figma MCP, registered globally as `figma` at `https://mcp.figma.com/mcp` |
| Design frame | 1440 px wide, cream canvas, RTL Arabic |
| Primary typefaces | Tajawal (Arabic), Inter (numerals/latin labels) |

The reference was read with `get_design_context` and `download_assets`. Every image and SVG was downloaded into `public/images/home/`; **no temporary Figma asset URL is used at runtime**.

---

## 2. Design tokens

Defined as Tailwind v4 theme variables in `src/styles/globals.css`:

| Token | Hex | Use |
| --- | --- | --- |
| `--color-cream` | `#FAF5EF` | Page background and gallery wave accents |
| `--color-brand` | `#2A5764` | Headings, primary text, footer background |
| `--color-brand-deep` | `#104D54` | Statistic values |
| `--color-brand-muted` | `#20555E` | Statistic labels |
| `--color-teal` | `#2A7A74` | Secondary accents, borders, inline brand |
| `--color-mint` | `#37BEB8` | Primary filled CTAs |
| `--color-mint-light` | `#41BFB6` | Navigation CTA, decorative rules |
| `--color-price` | `#69374A` | Band prices and assistance copy |
| `--color-card-cream` | `#FFFDFA` | Band and booking-step cards |
| `--color-footer-ink` | `#FEF8F2` | Footer text |

Fonts are loaded in `index.html` from Google Fonts; `--font-sans` is Tajawal and `--font-latin` is Inter.

---

## 3. Section map

Sections are ordered exactly as in the Figma frame, right-to-left:

| # | Section | Component | Figma node area |
| --- | --- | --- | --- |
| 1 | Floating navigation | `components/nav/home-nav.tsx` | `105:697` / `120:11609`, top 42 |
| 2 | Hero | `components/hero/home-hero.tsx` | top 157–620 |
| 3 | Proof/statistics card | `components/stats/stats-card.tsx` | `131:1412`, top 620–833 |
| 4 | Moments of joy gallery | `components/gallery/moments-gallery.tsx` | heading top 889, photos top 924 |
| 5 | Most requested bands | `components/bands/popular-bands-section.tsx` | heading top 1297, cards top 1353 |
| 6 | How would you like to start | `components/options/start-here-section.tsx` | heading top 1761, panels top 1838 |
| 7 | Assistance banner | `components/assistance/assistance-banner.tsx` | top 2197–2357 |
| 8 | How booking works | `components/booking/booking-steps-section.tsx` | heading top 2441, cards top 2508 |
| 9 | Footer | `components/footer/home-footer.tsx` | `131:1289`, top 2980 |

`components/shared/section-heading.tsx` renders the repeated centred heading with the paired hairline rules.

---

## 4. File structure

The existing feature-based structure was preserved; new files were added beside the older ones rather than replacing them.

```text
src/features/home/
├── pages/home-page.tsx                     # composition of the Figma sections
├── data/home-content.ts                    # typed local content and asset paths
├── types/home.types.ts                     # stat/moment/band/panel/step types
└── components/
    ├── assistance/
    │   ├── assistance-banner.tsx           # new — Figma banner
    │   └── assistance-cta-section.tsx      # existing (unchanged)
    ├── bands/popular-bands-section.tsx     # new
    ├── booking/booking-steps-section.tsx   # new
    ├── footer/home-footer.tsx              # new
    ├── gallery/
    │   ├── moments-gallery.tsx             # new — static five-photo row
    │   └── wedding-moments-carousel.tsx    # existing (unchanged)
    ├── hero/
    │   ├── home-hero.tsx                   # new — Figma hero
    │   └── hero-section.tsx                # existing (unchanged)
    ├── nav/home-nav.tsx                    # new
    ├── options/
    │   ├── start-here-section.tsx          # new
    │   └── starting-options-section.tsx    # existing (unchanged)
    ├── shared/section-heading.tsx          # new
    ├── stats/stats-card.tsx                # new
    └── benefits/benefits-strip.tsx         # existing (unchanged)
```

Older section components and the carousel test remain in place for backwards compatibility but are no longer composed into the home page. Files with pre-existing uncommitted edits (`public-header.tsx`, `hero-section.tsx`, `assistance-cta-section.tsx`, `wedding-moments-carousel.tsx`) were not modified.

---

## 5. Shell behaviour

`src/app/layouts/public-layout.tsx` checks the current path and hides the shared `PublicHeader` and `PublicFooter` on `/` only:

```tsx
const isHome = pathname === PUBLIC_ROUTES.home
// ...
{!isHome && <PublicHeader />}
<main id="main-content"><Outlet /></main>
{!isHome && <PublicFooter />}
```

This keeps the Figma navigation and footer scoped to the landing page while every other route keeps the existing shared shell. `HomePage` does not render a nested `<main>`.

---

## 6. Assets

All assets live under `public/images/home/`. Original WebP photography from the previous iteration was kept; the Figma exports were added alongside it.

| Directory | Files | Used by |
| --- | --- | --- |
| `hero/` | `celebration-hero.png` | Hero |
| `gallery/` | `graduation-joy.png`, `engagement-joy.png`, `diaspora-return.png`, `wedding-joy.png`, `celebration-opening.png`, `wave-top.svg`, `wave-bottom.svg` | Moments gallery |
| `bands/` | `leiali-al-sham.png`, `istanbul.png`, `bollywood.png`, `star.svg` | Band cards |
| `options/` | `design.png`, `packages.png` | Start panels |
| `assistance/` | `team-banner.png` | Assistance banner |
| `booking/` | `step-1-offer.png`, `step-2-details.png`, `step-3-confirm.png`, `step-*-wave.svg` | Booking steps |
| `stats/` | `curve-top-left.svg`, `wave-bottom-right.svg`, `icon-*.svg` | Statistics card |
| `decorations/` | `heading-line.svg`, `heading-line-teal.svg`, `nav-underline.svg`, `booking-swoosh.svg` | Headings, nav, booking |
| `footer/` | `icon-*.svg` (8 icons) | Footer badges and contact rows |

Images are referenced with explicit `width`/`height` or aspect-ratio classes to avoid layout shift. Decorative SVG files carry `aria-hidden="true"` and an empty `alt`.

---

## 7. Content and translations

- Static content (image paths, ratings, prices, link targets, step numbers) is defined in `src/features/home/data/home-content.ts` and typed in `src/features/home/types/home.types.ts`.
- All visible copy lives in `src/locales/ar/common.json` and `src/locales/en/common.json` under `home.nav`, `home.hero`, `home.stats`, `home.moments`, `home.bands`, `home.start`, `home.booking` and `home.footerHome`. Existing keys under `home.gallery`, `home.assistance` and `home.footer` were updated to the Figma wording where the same component family is involved.
- Repeated CTAs point to the same destinations as the rest of the app: `PUBLIC_ROUTES.packages`, `PUBLIC_ROUTES.contact` and `PUBLIC_ROUTES.reservations`.

---

## 8. Responsive and accessibility behaviour

- Layout collapses from the Figma desktop widths to two-column tablets and single-column mobile grids; no horizontal scrolling is introduced.
- The floating navigation becomes a labelled menu button on small screens with `aria-expanded` and `aria-controls`.
- Sections use `aria-labelledby`; the gallery and statistics provide list/definition semantics; the booking flow is an ordered list.
- Focus styles remain visible; decorative assets are hidden from assistive technology.
- Motion is limited to a subtle card hover transition; no autoplay or non-user-triggered animation is used.

---

## 9. Verification

Run from `website/`:

```bash
npm run typecheck
npm run test
npm run build
npm run dev
```

Results at implementation time: typecheck passed, 3 test files / 7 tests passed, production build succeeded, and the rendered `/` route was checked with a browser accessibility snapshot showing all nine sections in the expected RTL order with no console errors.

---

## 10. Notes and intentional deviations

- The design frame is a fixed-width desktop canvas. The implementation keeps its proportions and palette on large screens and reflows them on smaller viewports instead of shipping a scaled-down desktop screenshot.
- The second hero line splits the teal phrase from the rest of the heading so only `طابعك الخاص` carries the Figma teal accent.
- The old five-image carousel is not used on the home page because the Figma design specifies a simultaneous five-photo row with captions.
- The Figma footer content is localised under `home.footerHome` so the shared public footer used by other pages is untouched.
- Contact details and statistics are the exact values shown in the Figma design; they are static presentation data, not live platform metrics.
