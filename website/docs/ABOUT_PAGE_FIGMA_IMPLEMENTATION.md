# About Us Page — Figma Implementation Guide

This document describes the About Us page implementation for **Al-Daqqa**, built from the supplied Figma design. It covers the design source, file structure, asset mapping, content model, layout measurements, and verification steps.

> **Scope:** the About Us page only. Packages, Contact, Events, Reservations and all other public pages keep their existing shared shell. The earlier Home page implementation is unchanged except for a reusable navigation variant and the shared-shell condition that excludes `/about` from the shared header while retaining the shared footer.

---

## 1. Design source

| Item | Value |
| --- | --- |
| Figma file | `5X34VPnnwpFo7wTMfLzd0w` |
| Frame | `134:1850` — About Us (`HOME` frame name in Figma) |
| URL | `https://www.figma.com/design/5X34VPnnwpFo7wTMfLzd0w/عالدقة?node-id=134-1850` |
| MCP server | Official remote Figma MCP, registered globally as `figma` at `https://mcp.figma.com/mcp` |
| Design frame | 1440 × 1507 px, cream canvas, RTL Arabic |
| Primary typefaces | Tajawal (Arabic), Inter (latin labels) |

The reference was read with `get_design_context`, `get_metadata`, `get_screenshot` and `download_assets`. Every image and SVG was copied into `public/images/about/`; **no temporary Figma asset URL is used at runtime**.

---

## 2. Design tokens

Added to the existing Tailwind v4 theme in `src/styles/globals.css` alongside the Home palette:

| Token | Hex | Use |
| --- | --- | --- |
| `--color-cream` | `#FAF5EF` | Page background |
| `--color-brand` | `#2A5764` | Headings, vision card, value icons |
| `--color-teal` | `#2A7A74` | Active navigation text |
| `--color-mint-light` | `#41BFB6` | Navigation CTA, heading rules |
| `--color-price` | `#69374A` | Founded badge, event banner |
| `--color-ink` | `#334155` | Intro and story body copy |
| `--color-card-mint` | `#E6F7F5` | Vision and values cards |
| `--color-badge-cream` | `#F2E8DC` | Founded badge background |
| `--color-badge-border` | `#E1D1C1` | Founded badge border |
| `--color-line-mint` | `#8FD9D2` | Value column dividers |
| `--color-banner-rose` | `#FFE4E6` | Banner and mission body copy |

`index.html` now requests Tajawal weights `400;500;700;800;900` so the Figma Medium, ExtraBold and Black headings render without synthetic weights.

---

## 3. Section map

Sections are composed in the same right-to-left order as the Figma frame. The `y` values below were verified in the rendered desktop page.

| # | Section / Figma node | Component | Rendered area |
| --- | --- | --- | --- |
| 1 | Navigation (`134:1868`) | `components/nav/home-nav.tsx` with `variant="about"` | top 30–96 |
| 2 | Intro + four arches (`134:1676`) | `components/about-hero.tsx` | top 123–464, grid content 131–464 |
| 3 | First teal wave (`134:1719`) | `components/about-divider.tsx` | top 490–518 |
| 4 | Story + takht photo (`134:1722`) | `components/about-story.tsx` | top 588–876 |
| 5 | Vision / mission / values (`134:1758`) | `components/about-cards.tsx` | top 946–1158, cards 962–1158 |
| 6 | Second teal wave (`134:1851`) | `components/about-divider.tsx` | top 1176–1204 |
| 7 | Design-your-event banner (`134:1816` / `134:1817`) | `components/about-banner.tsx` | top 1274–1454, banner 1282–1454 |

The remaining 53 px reproduce the Figma frame's bottom margin, giving a verified document height of **1507 px** at 1440 px width.

---

## 4. File structure

The existing feature-based structure was preserved. New `about` files were added beside the original placeholder page.

```text
src/features/about/
├── pages/about-page.tsx                  # Figma composition and vertical rhythm
├── data/about-content.ts                 # typed asset paths, crops, value icons
├── types/about.types.ts                  # performer and value icon types
└── components/
    ├── about-hero.tsx                    # heading, intro, four arched portraits
    ├── about-story.tsx                   # story, founded badge, takht photo
    ├── about-cards.tsx                   # vision, mission and values cards
    ├── about-banner.tsx                  # plum design-your-event CTA
    └── about-divider.tsx                 # paired teal wave rules
```

Shared changes:

- `src/features/home/components/nav/home-nav.tsx` accepts `variant="about"` and `underlineSrc`; the About variant uses the narrower Figma shell, 10 px action radius, About underline asset, and the same interactive `NavLink` behaviour as Home.
- `src/app/layouts/public-layout.tsx` uses `usesFigmaShell` for `/` and `/about`.
- Files with pre-existing uncommitted edits (`public-header.tsx`, `hero-section.tsx`, `assistance-cta-section.tsx`, `wedding-moments-carousel.tsx`) were not modified.

---

## 5. Shell behaviour

The About Figma frame contains its own navigation, so the page keeps its Figma header. The shared footer was requested after the original implementation and is now rendered on About as well:

```tsx
const usesFigmaNav =
  pathname === PUBLIC_ROUTES.home ||
  pathname === PUBLIC_ROUTES.about
const showsSharedFooter = !usesFigmaNav || pathname === PUBLIC_ROUTES.about

{!usesFigmaNav && <PublicHeader />}
<main id="main-content"><Outlet /></main>
{showsSharedFooter && <PublicFooter />}
```

`AboutPage` does not render a nested `<main>`. Navigation links and the banner remain real router links (`NavLink` / `Link`) pointing at their usual destinations.

---

## 6. Assets

All assets live under `public/images/about/`: six photographs and seventeen SVGs.

| Directory | Files | Used by |
| --- | --- | --- |
| `hero/` | `percussionist.png`, `oud-musician.png`, `folkloric-performer.png`, `whirling-dervish.png`, `diamond-small.svg`, `diamond-large.svg` | Hero arches and heading accent |
| `story/` | `takht-ensemble.png`, `calendar-icon.svg` | Story photo and founded badge |
| `cards/` | `eye-icon.svg`, `target-icon.svg`, `gem-icon.svg`, `professionalism-1..4.svg`, `quality-1..2.svg`, `authenticity.svg` | Three cards and their value icons |
| `banner/` | `arabesque.svg`, `lanterns.png` | Event CTA banner |
| `dividers/` | `divider-wave-a.svg`, `divider-wave-b.svg` | Two teal rules |
| `nav/` | `underline.svg` | Active About navigation underline |

The Figma photo URLs were PNG-suffixed but served JPEG bytes; they were kept byte-for-byte with their downloaded names and are rendered with crop percentages copied from the Figma image fills. Decorative SVGs use empty `alt` and `aria-hidden`. Two Figma nodes — the arch ribbon (`134:1700`) and leaf flourish (`134:1715`) — exported only empty transparent PNGs, so no visible asset was added for them.

---

## 7. Content and translations

- Static data (image paths, crop values, icon layer offsets) lives in `src/features/about/data/about-content.ts` and is typed in `src/features/about/types/about.types.ts`.
- All visible copy lives in `src/locales/ar/common.json` and `src/locales/en/common.json` under `about.figma.*`, including image alt text and the card-row label.
- The banner links to `PUBLIC_ROUTES.packages`; unchanged navigation links still point to Home, About, Packages and Reservations.
- The old `about.title` / `about.subtitle` / `about.body` / `about.browse` keys remain for backwards compatibility but are no longer rendered by the Figma page.

---

## 8. Responsive and accessibility behaviour

- At 1440 px the implementation matches the Figma frame's section widths and vertical positions.
- Tablet and mobile viewports stack the hero, story, cards and banner into single columns; the four portraits wrap into two columns. A 390 px browser check showed no horizontal overflow.
- The navigation collapses into its labelled menu button with `aria-expanded` and `aria-controls`.
- Sections use `aria-labelledby` or `aria-label`; headings keep a single `h1` followed by `h2` cards and banner. Decorative assets are hidden from assistive technology.
- Focus styles remain visible, and no autoplay or non-user-triggered animation was added.

---

## 9. Verification

Run from `website/`:

```bash
npm run typecheck
npm run lint
npm run test
npm run build
npm run dev
```

Results at implementation time:

- `typecheck` passed.
- `lint` passed.
- `test` passed: 3 files, 7 tests.
- `build` succeeded; the tracked `dist/` output was restored to its previous committed state afterwards.
- Browser checks at 1440 px confirmed RTL order, `من نحن` as the only active nav link with its local underline, one page-specific header, all local assets returning 200, and no console errors.
- The shared footer now appears once at the bottom of `/about`; Home still omits it.
- Browser checks at 390 px confirmed stacked sections, a mobile menu button, no horizontal overflow, and no console errors.
- `/` still renders its own Home navigation and footer; `/contact` still renders the shared public header and footer.

---

## 10. Notes and intentional deviations

- The fixed 1440 px Figma canvas is reproduced at desktop width and reflowed at smaller widths rather than scaled down as an image.
- The two empty decorative Figma exports were omitted because they contain no visible pixels.
- The banner is clickable because the design presents it as a call to action; it uses the packages route.
- Photo extension names mirror the downloaded asset URLs even though the bytes are JPEG; browsers render them correctly and the assets remain local.
- No other public page was redesigned, and the shared header/footer components were not edited.
