# Design Implementation — Figma Frames

## Design Intent

The five supplied Figma frames represent one RTL Arabic event-design step, not five separate pages:

| Frame | Meaning in the implementation |
| --- | --- |
| `142:352` | Baseline Sham/generic state |
| `155:1340` | Turkish selected style |
| `155:1555` | Circassian selected style |
| `155:1770` | Indian selected style |
| `155:1985` | Korean selected style |

The intent is a warm, editorial preference builder: a darbuka hero, a four-step progress indicator, and four numbered choice cards leading to a single continue action. The visual language comes from the design tokens already introduced for this page—cream canvas, soft borders, teal-to-blue selected states, and Tajawal/Inter typography—rather than from a generic component template.

The four newer frames keep the baseline layout and swap only the performance choices and the selected-style note. Those variants are therefore implemented as live states of `/events/new`. Selecting a style changes card 3; multiple styles can remain selected, and the most recently selected style becomes the active one.

## Implementation Decisions

- `activeStyle` was added to `EventSelections`. It is always derived from the most recently selected style, or the newest remaining style when the active one is deselected. Removing all styles falls back to the baseline Sham set.
- Performance options moved from one fixed array to `performanceOptionsByStyle`. The invented `shamProcession` / "العراضة الشامية" option was removed because it does not appear in any of the five recovered frames.
- Baseline defaults now match the recovered selected states: graduation, Sham, singing + dabke, mixed. The Figma label "غناء — محدد" is treated as a selected-component label; the UI renders "غناء" and exposes selection with `aria-pressed` and the check asset.
- When the active style changes, performance ids that are not valid for the new style are cleared. This prevents a hidden or mismatched selection from reaching the next step.
- A visually hidden `role="status"` region announces that the performance options changed for the newly active style.
- All visible Arabic and English copy lives in `website/src/locales/{ar,en}/common.json` under `events.figma.*`. Static paths, ids, icon dimensions, option sets, and defaults live in `website/src/features/events/data/event-content.ts`.
- No new library was added. Existing router, i18n, Tailwind tokens, local SVG assets, and the shared `HomeNav` event variant are reused.
- The old fixed `min-[1400px]:!absolute` composition and `h-[1924px]` document height were removed. Cards and hero elements now participate in normal flow.

## Dimension Evaluation

| Figma dimension / area | Source value | Implementation decision | Reason |
| --- | --- | --- | --- |
| Page frame | 1440 × 1924 px, `#FCF7F1` | Constrained `max-w-[1440px]`; height content-driven | Preserves the design width without forcing a fixed document height |
| Page gutters | ~105–107 px at 1440 px | `px-4 sm:px-6 lg:px-[clamp(2rem,7.4vw,6.6875rem)]` | Reproduces ~107 px at 1440 px while staying usable on small screens |
| Navigation | 1195 × 66 px | Existing `HomeNav variant="event"` keeps `max-w-[1195px]` and 66 px desktop height | Shared component already matched the frame |
| Hero photo | 410 × 242 px, radius 26 | `max-w-[410px]`, `h-[clamp(180px,19vw,242px)]`, fluid radius | Keeps the design ratio at desktop and degrades cleanly |
| Stepper | ~510 × 100 px | `max-w-[510px]`; circle size `clamp(34px,3.2vw,40px)` | Preserves hierarchy without fixed connector widths |
| Hero title | 332 × 78 px, 48 px type | `text-[clamp(2rem,4vw,3rem)]` | Fluid equivalent that reaches the design size at desktop |
| Hero subtitle | 420 × 84 px, 24 px type | `max-w-[520px]`, `clamp(1rem,1.7vw,1.5rem)` | Avoids a narrow hard column on tablets |
| Choice-card shell | 1224–1234 px wide; 239–262 px tall | `max-w-[1224px]`, padding and heights determined by content | Keeps a shared card width and lets option sets of 3–6 items breathe |
| Card radius | 36 px | `rounded-[clamp(20px,2.5vw,36px)]` | Design radius at desktop, softer on mobile |
| Number badge | 42 px circle, 25 px numeral | `size-[clamp(34px,3vw,42px)]`, `clamp(1.1rem,1.8vw,1.5625rem)` | Maintains emphasis at every width |
| Icon tile | ~150 × 139 px, radius 18 | `h-[clamp(104px,9.5vw,139px)]`, full-width grid cell, fluid radius | Avoids horizontal scrolling and keeps icons legible |
| Performance pill | 247.6 × 66 px, radius 18 | `min-h-[clamp(54px,5vw,66px)]`, full-width grid cell | Handles both 3-item Sham and 5-item variant sets |
| Continue CTA | 340 × 82 px, radius 20 | `max-w-[340px]`, `min-h-[clamp(64px,6vw,82px)]` | Same desktop footprint, smaller but usable on mobile |
| Botanical crops | 120 × 142 px and 139 × 151 px | Fluid `clamp()` sizes pinned to bottom corners | Preserves the decorative crop without absolute page-height coordinates |

## Responsive Strategy

- **≥1024 px:** hero becomes a three-column RTL grid (copy → stepper → photo, which renders right → centre → left); occasions use six columns, styles and performances five, lineup four.
- **768–1023 px:** hero becomes two columns with the photo spanning the row beneath them; cards use three or four option columns.
- **<768 px:** hero stacks, progress steps form a 2×2 grid, all option groups use two columns, and cards keep their own content-driven heights.
- Fluid `clamp()` values replace fixed desktop font sizes, tile heights, radii, and icon sizes. `max-w-[1224px]` constrains the card stack instead of viewport-relative absolute offsets.
- Decorative botanicals are hidden below `sm`, use logical `start`/`end` offsets, and sit behind interaction via `pointer-events-none`.
- Validation at 1440, 1280, 834, and 390 px showed no document-level horizontal overflow and no broken images.

## Component Architecture

```text
website/src/features/events/
├── pages/event-design-page.tsx        # state, style switching, page composition
├── data/event-content.ts              # typed assets, style→performance maps, notes, defaults
├── types/event.types.ts               # EventStyleId and EventSelections
└── components/
    ├── event-card-shell.tsx           # shared numbered card header/body
    ├── event-option-tile.tsx          # icon tile and performance pill
    ├── event-stepper.tsx              # four-step progress list
    ├── event-hero.tsx                 # responsive hero composition
    ├── event-occasions-card.tsx
    ├── event-styles-card.tsx
    ├── event-performance-card.tsx     # dynamic options, note and live announcement
    ├── event-lineup-card.tsx
    ├── event-continue-cta.tsx
    └── event-botanical.tsx
```

Shared files remain in place: `public-layout.tsx` suppresses the standard shell on this Figma route, `home-nav.tsx` provides `variant="event"`, `globals.css` holds the event palette, and both locale files hold all visible copy.

## Improvements

- The four style variants are now real interactive states instead of duplicated static pages.
- The page no longer depends on a 1924 px fixed stage; content determines height, so new options cannot overlap later sections.
- Design-derived performance sets replace an invented option, and the selected-state component label is no longer shown as user-facing copy.
- Dynamic notes and an aria-live region make the style change understandable to screen-reader users.
- Option groups remain semantic buttons with `aria-pressed`; headings remain one `h1` followed by four `h2`s; decorative assets stay hidden from assistive technology.
- Existing typecheck, lint, unit tests, and production build all pass. `website/dist` was restored after the build.

## Known Limitations

- The official Figma MCP design tools (`get_design_context`, `get_screenshot`, `get_metadata`) were rate-limited on the Starter plan for the four variant frames. `whoami` confirmed the plan limit. The baseline frame had already been inspected through MCP; variant text and frame relationships were recovered from the Figma file payload served to the browser, not from a fresh MCP design-context response.
- Screenshots were captured during validation, but the current model could not visually read them and no OCR tool was available. Validation therefore used DOM text, bounding boxes, image load status, console errors, and interaction state rather than pixel comparison.
- Exact pixel geometry for the four variants is inferred from the baseline frame and the recovered text; spacing differences that are not represented in the text payload may not be reproduced exactly.
- English copy is a functional translation of the Arabic design copy; Figma supplied Arabic only.
- The botanical accents are lightweight inline approximations of the clipped decorations, not exported vector assets.
- The continue CTA still navigates to the existing packages placeholder; this step is not yet wired to a band-recommendation API.

---

## Band Details Page — Frame `257:1413`

### Design Intent

The frame is a dedicated RTL Arabic band-details flow, not a modal or a tab on the homepage. It moves from a band identity and photo gallery, through two short reviews, into a booking card with a December 2026 date picker, an indoor/outdoor venue choice, and the final date/guest-count fields.

Recovered section names and copy include `Details Band`, `Section - Top Back Link & Band Header`, `العودة إلى الفرق`, `فرقة ليالي الشام`, `فرقة مختلطة`, `دبكة شامية`, `٤.٩ (٢٨ تقييم)`, the three gallery captions, `Reviews Section` / `الأراء`, `Card Details`, `اختر يوم مناسبتك`, weekday letters `ج خ ر ث ن ح س`, `غير متاح` / `متاح`, `نوع المكان`, `خارجي` / `داخلي`, `تاريخ المناسبة *`, `يرجى ادخال التاريخ`, `عدد الحضور التقريبي *`, and `مثال: 100`.

The design language is editorial and warm: cream canvas, deep teal headings, mint/medium-teal tags, plum price emphasis, near-white cards, Tajawal ExtraBold headings, and Inter/Cairo-style numerals. The photo gallery is the one memorable element; the controls around it stay quiet and evenly spaced.

### Implementation Decisions

- Band details is a dedicated route, `/bands/:bandId`, with `buildBandDetailsPath(bandId)` used by the three home band cards. Unknown ids redirect home instead of rendering an empty detail shell.
- The page deliberately has no shared public header or footer. It supplies its own `العودة إلى الفرق` back link; `isBandDetailsPath()` extends the existing local-chrome exclusion in `PublicLayout` without changing Home, About, event designer, Contact, or auth shells.
- Figma section labels such as `Section - Top Back Link & Band Header` and `Card Details` are treated as design annotations, not user-facing copy. Only the visible recovered copy is rendered.
- Three existing home bands are modelled in typed data with gallery images, feature chips, tags, ratings, reviews, member counts, and price keys. All visible text stays in `website/src/locales/{ar,en}/common.json` under `bandDetails.*`; existing `home.bands.*` and `actions.confirm` keys are reused where the design already had them.
- Ratings, review counts, member counts, calendar days, and guest counts are stored as numbers and formatted with `Intl` according to the active language. This keeps the Figma's Arabic-Indic digits in Arabic and normal digits in English without duplicating content in the data file.
- The calendar uses a real button grid with `aria-pressed`, disabled unavailable days, and descriptive day labels. December 2026 and the unavailable-day set come from `bandCalendar` in the typed data file.
- The venue selector uses semantic toggle buttons and `aria-pressed`. The form keeps the design's two required fields, shows inline `role="alert"` errors on submit, and exposes a `role="status"` summary after valid local submission.
- No new library was added. Existing React Router, react-i18next, lucide-react icons, Tailwind tokens, and local image assets are reused.
- A `--color-band-border: #e7ded6` token was added to the existing Tailwind theme instead of hard-coding a one-off hex value in every component.

### Dimension Evaluation

Dimension decision table:

| Figma dimension / area | Source value | Implementation decision | Reason |
| --- | --- | --- | --- |
| Selected frame | 1440 × 1890 px, X 179, Y -508 | Centred `max-w-[1220px]` column, content-driven height | Keeps the editorial measure without pinning the page to canvas coordinates or a fixed 1890 px stage |
| Canvas fill | `#FAF5EF` | `bg-cream` from the shared theme | Same Figma/brand colour, reusable with the rest of the site |
| Layout guide | 5 columns | Fluid 2-column hero/booking grids at desktop, stacked below `lg` | A five-column guide is a design aid; the actual content groups are binary, so fixed five columns would create awkward empty tracks |
| Page gutters | ~110 px inside the 1440 px frame | `px-4 sm:px-6`, centred max-width | Preserves a wide desktop measure while remaining usable at 390 px |
| Band title | ~48 px, Tajawal ExtraBold | `clamp(2.25rem, 4.4vw, 4rem)` | Reaches the design scale at desktop and stays readable on mobile |
| Feature chips | Compact pill row | `rounded-xl` chips in `grid sm:grid-cols-3` | Keeps labels legible and avoids forced one-line overflow at 390 px |
| Gallery block | Large lead image plus two supporting images | `h-[clamp(260px,32vw,430px)]`, 2×2 RTL grid, lead image spans two rows | Retains the gallery-led hierarchy; height and radius scale with the viewport |
| Card corners | Soft rounded cards | `rounded-[clamp(18px,2.2vw,28px)]` | Design-like rounding that does not dominate small screens |
| Calendar cells | Square day buttons | `aspect-square`, `min-h-9 sm:min-h-11`, 7-column grid | Preserves the calendar grid while keeping touch targets usable |
| Venue controls | Two equal choices | `grid-cols-2`, `min-h-16` buttons | Mirrors the pair of Figma choices and gives touch devices a comfortable target |
| Form fields | Single-line inputs | `min-h-11`, `rounded-xl`, visible focus outline | Matches the compact field style without sacrificing keyboard accessibility |

### Responsive Strategy

- **≥1024 px:** the hero becomes two columns (copy and gallery) and the booking card becomes two columns (calendar beside venue + form). The 1220 px max-width prevents the layout from stretching on ultra-wide screens.
- **768–1023 px:** the hero stacks copy above the gallery; reviews use two columns; booking remains a single column so the calendar keeps full-width day cells.
- **<768 px:** all sections stack, feature chips become a single list, gallery captions shrink, weekday labels use a compact font size, and every interactive target keeps at least a 36–44 px height.
- Fluid `clamp()` values replace fixed type sizes, radii, and gallery height. Logical `start`/`end` and flex/grid ordering are used where direction matters.
- Validation at 1440, 1280, 834, and 390 px showed no document-level horizontal overflow, no broken local images, working date/venue interactions, and no console errors.

### Component Architecture

```text
website/src/features/band-details/
├── pages/band-details-page.tsx          # param handling, local state, page composition
├── data/band-details-content.ts         # typed bands, gallery, reviews, calendar, assets
├── types/band-details.types.ts          # BandDetail, BandReview, VenueType
├── utils/format-band-number.ts          # locale-aware numbers, ratings and dates
└── components/
    ├── band-hero.tsx                     # back link, title, tags, rating, price, gallery
    ├── band-reviews.tsx                  # two review quote cards
    ├── band-date-picker.tsx              # December 2026 button calendar
    ├── band-venue-selector.tsx           # indoor/outdoor toggle buttons
    └── band-event-form.tsx               # date + guest-count fields and local validation
```

Shared wiring lives in `src/app/router/routes.ts` (`BAND_ROUTES`, path builders and path detection), `src/app/router/router.tsx`, `src/app/layouts/public-layout.tsx`, `src/features/home/data/home-content.ts`, `src/styles/globals.css`, and the two locale files. The public layout now renders one header → main → footer shell for every public page, including band details.

### Improvements

- The fixed 1440 × 1890 frame is replaced by a responsive, content-driven page; nothing overlaps when copy wraps or a locale is longer.
- Home band cards now lead to real detail pages instead of the generic packages placeholder.
- The design's selected/toggled states are exposed through `aria-pressed`, disabled days are genuinely disabled, and form errors and success are announced to assistive technology.
- Visible focus outlines are added to the back link, calendar buttons, venue buttons, inputs, and submit button.
- Locale-aware digit formatting preserves the Arabic design while keeping the English translation coherent.
- Static labels, asset paths, dimensions, and defaults are typed and separated from translatable copy.
- Typecheck, lint, unit tests, and production build pass; `website/dist` is restored after the build.

### Known Limitations

- The official Figma MCP design tools (`get_design_context`, `get_screenshot`, `get_metadata`) were rate-limited on the Starter plan. Geometry and text were recovered from the browser-served Figma payload, the visible properties panel, and the frame's text nodes rather than a fresh MCP design-context response.
- Screenshots cannot be visually read by the current model and no OCR tool was available. Validation used DOM text, bounding boxes, image load status, console errors, and interaction state instead of pixel comparison.
- Exact spacing and radii that were only present as binary canvas data are approximated with fluid `clamp()` values; the implementation follows the design hierarchy rather than reproducing pixel coordinates.
- English copy is a functional translation of Arabic design copy; Figma supplied Arabic only.
- Only the three bands already present on the homepage have detail pages. New bands must be added to both `home-content.ts` and `band-details-content.ts` until a shared data source exists.
- The form has no backend. It validates locally and shows a confirmation summary; it does not create a reservation.

## Shared chrome and home primitives refactor

### Design Intent

- All public pages, including Home, About, the event designer and band details, use the same header → main → footer order. The header keeps the Figma-inspired translucent cream bar, brand mark, three primary links, and two action links.
- Home page content is only the page body. Reusable concerns (image rendering, section titles, band cards, link buttons) live under `src/shared/components/` so other features can adopt them without copying markup.
- The gallery components were restored to their prior state; this refactor does not change gallery layout, images, wave decorations, or carousel behaviour.

### Implementation Decisions

| Item | Decision | Reason |
| --- | --- | --- |
| Public shell | `PublicLayout` always renders `PublicHeader`, `<main>`, and `PublicFooter` | Removes route-specific chrome conditions and gives every page one uniform frame |
| Header variants | Deleted `home-nav.tsx`; `PublicHeader` is the only public navigation | Removes `home`/`about`/`event` style branches and `visualActiveTo` state |
| Home footer | Deleted `home-footer.tsx`; shared `PublicFooter` is used everywhere | Avoids two footers with different styling and copy sources |
| Images | `AppImage` wraps `<img>` with safe lazy/async defaults in home sections other than the gallery | One place for image behaviour; decorative callers still pass `alt=""` and `aria-hidden` |
| Section titles | `SectionTitle` is the shared `<h2>` primitive in non-gallery sections | Replaces repeated heading markup while preserving existing ids for `aria-labelledby` |
| Band cards | `BandCard` accepts translated strings and typed image data | Keeps home data in `home-content.ts` while making the card reusable |
| Buttons | Home CTAs use the global `Button` with `useNavigate`; shared header actions use `LinkButton` with a `variant` prop | Home CTAs follow the Figma button set while other links keep their previous styling |
| Gallery | `moments-gallery.tsx` and `wedding-moments-*` files restored to their prior state | The gallery was outside the requested shared-component refactor |

### Dimension Evaluation

| Element | Design / previous value | Implemented value | Rationale |
| --- | --- | --- | --- |
| Public header bar | ~66 px tall, ~1195–1230 px wide | `sm:h-[66px]`, `max-w-[1230px]` | Matches the Figma navigation scale and gives the same frame on every route |
| Header gutters | ~12–24 px | `px-3 sm:px-6` | Keeps the bar inset on mobile without collapsing the brand and actions |
| Link buttons | 42–53 px tall | Home CTAs use Figma `Button` recipes (42/53 px); other link buttons keep `buttonBase` (`min-h-11`) | Preserves the recovered Figma scale in Home without restyling unrelated pages |
| Band card image | 167 px desktop card image | `h-44 sm:h-[167px]` | Keeps the Figma card proportion and a usable mobile height |

### Responsive Strategy

- The header is a compact cream bar on mobile with a toggle menu; at `sm` it becomes a 66 px row with brand, links, and both actions.
- `SectionTitle` and `SectionHeading` keep their existing responsive type sizes in non-gallery sections, so the refactor changes ownership, not visual rhythm.
- Existing `max-w-[1220px]` / `max-w-[1230px]` page constraints and logical `start`/`end` utilities remain unchanged.
- The gallery keeps its previous responsive grid, wave images, and carousel code.

### Component Architecture

```text
website/src/shared/components/
├── app-image.tsx                 # shared image primitive
├── section-title.tsx             # shared labelled h2
├── link-button.tsx               # router-link button for shared chrome actions
└── band-card.tsx                 # reusable band summary

website/src/app/layouts/
├── public-layout.tsx             # header → main → footer
└── public/public-header.tsx      # single uniform public navigation
```

### Improvements

- Removed route-specific header/footer conditions and the duplicated home navigation/footer implementations.
- Replaced non-gallery home `<img>` usage with `AppImage`, including decorative images, section rules and card thumbnails.
- Replaced repeated non-gallery section `<h2>` markup with `SectionTitle` while keeping stable ids for accessibility.
- Converted whole-card links with fake CTA spans into real CTA controls, now backed by the global `Button` on Home.
- Restored the gallery files to their prior state after deciding they should not be part of this refactor.
- Typecheck, lint, tests and build pass.
- Browser checks at 1440, 1280, 834 and 390 px confirmed one header/main/footer per route, no document overflow, no broken images, and no console errors.

### Known Limitations

- Band details now inherits the shared header and footer, replacing the previous standalone-page treatment; its back link remains inside the page body.
- Gallery components are intentionally unchanged, including the existing manual-only `WeddingMomentsCarousel`; autoplay and wave-position changes are not part of this refactor.
- `galleryItems` still references older assets in the typed home data; the live gallery uses `moments`.

## Shared public footer (Figma node 131:1289)

### Design Intent

- Replace the old light, three-group footer with the deep-teal four-column footer from the supplied Figma frame.
- Keep one shared footer for every public route; Home, About, the event designer, band details and Contact continue to render `header → main → footer`.
- Preserve the Figma RTL reading order: trust and safety, contact, quick links, then brand/licensing.
- Use the exact local footer SVGs and the existing `home.footerHome.*` AR/EN copy rather than inventing new assets or strings.

### Implementation Decisions

| Item | Decision | Reason |
| --- | --- | --- |
| Figma access | `get_design_context` hit the Starter-plan MCP quota, so frame geometry, CSS, copy and icon data were recovered through the browser Figma editor API | The MCP limit is explicit; the fallback still produced exact node values without adding dependencies |
| Column model | CSS Grid with `minmax(0,1fr) 283px 259px minmax(0,1fr)` at `xl` | Reproduces the measured 381/283/259/381 columns at 1440 px while letting the flexible columns shrink |
| Direction | The footer inherits the document direction; AR renders RTL and EN mirrors naturally | Preserves the design order in Arabic without forcing right alignment onto English copy |
| Contact access | Phone and email are `tel:` / `mailto:` links; location and support stay as text | Keeps the Figma rows while making actionable details keyboard accessible |
| Account access | `AccountAction` remains in the header/mobile menu; the footer adds a quiet profile/login link in the contact column | The Figma contact column has ~40 px unused space, so login access is preserved with minimal visual deviation |
| Credits and copyright | Combined into one compact `<details>` summary in the brand column | Keeps attribution and copyright reachable without adding a second visual row to the frame |
| Images | All eight icons come from `public/images/home/footer/` through `AppImage` | Exact design icons already exist locally; decorative images remain hidden from assistive tech |
| Focus | Footer links use mint focus outlines via `footerFocusClass` | The global dark outline has poor contrast on the teal background |

### Dimension Evaluation

| Element | Figma value | Implemented value | Rationale |
| --- | --- | --- | --- |
| Footer frame | 1440 × 284, `#2A5764`, `48px 0` padding | `bg-brand`, `py-12`, `max-w-[1440px]` | Exact colour and vertical rhythm; wider screens keep the content centred |
| Content container | 1376 px after `32px` side padding | `max-w-[1440px] px-8` at `sm+` | Produces the same 1376 px content width at 1440 px |
| Column gap | 24 px | `xl:gap-6` | Exact Figma gap |
| Trust / brand columns | 381 px each | `minmax(0,1fr)` | At 1440 px they resolve to 381 px and remain fluid below that |
| Contact / links columns | 283 px / 259 px | `283px` / `259px` | Exact Figma widths |
| Headings | 20 px / 30 px, bold, `#FEF8F2` | `text-[20px] leading-[30px] font-bold text-footer-ink` | Exact Figma typography |
| Body copy | 14 px, `#E7E2DC` at 75–80%; text frames 282 px / 267 px | `text-sm leading-[22px] text-footer-body` with `max-w-[282px]` / `max-w-[267px]` | Preserves both Figma opacities and the 3-line wrap in the trust and brand columns |
| Trust chips | 28 px high, 8 px radius, 11 px / 16 px text, `rgba(254,248,242,0.10)` | `h-7 rounded-lg bg-footer-chip px-3 text-[11px] leading-4` | Exact chip metrics and translucent surface |
| Brand mark | 24 px / 34 px, bold, `-0.6px` tracking | `text-[24px] leading-[34px] tracking-[-0.6px]` | Exact Figma brand typography |
| Contact / link rows | 22 px high, 6 px icon gap | `min-h-[22px] gap-2` with icon from data | Keeps the compact Figma list rhythm and supports touch targets |

### Responsive Strategy

- Below `sm` the four columns stack into one column with generous 40 px vertical gaps so each section stays readable at 390 px.
- From `sm` to `lg` the content uses two columns; the fixed-width contact and links columns move into the second column pair without horizontal overflow.
- At `xl` (1280 px and wider) the exact four-column Figma grid is restored. The 1280 px browser viewport resolves the flexible columns to about 294 px, which still fits the 282 px trust description.
- All text containers use `min-w-0`, and icons are `shrink-0`, preventing long email/phone strings from pushing the layout sideways.
- English inherits LTR from the app, so columns mirror left-to-right and text aligns to the start.

### Component Architecture

```text
website/src/app/config/
├── footer-content.ts          # typed icon paths, trust chips, contact rows, quick links
└── index.ts                   # public config exports

website/src/app/layouts/public/
├── public-footer.tsx          # four-column shared footer
└── components/account-action.tsx  # unchanged header/mobile account entry

website/src/shared/styles/
├── classes.ts                 # footer grid, chip, link and focus recipes
└── ../../styles/globals.css   # footer palette tokens
```

### Improvements

- Replaced the previous light footer and its three-group structure with the Figma-matched teal footer.
- Centralised footer asset/link data in a typed config file while keeping all visible copy in AR/EN locale files.
- Preserved account/login access, image credits and copyright without adding visible rows beyond the design frame.
- Added focus-visible mint outlines for footer links and the credits disclosure.
- Typecheck, lint, tests and build pass; `website/dist` is restored after each build.

### Known Limitations

- The Figma MCP screenshot could not be retrieved because of the Starter-plan tool limit. The implementation follows the recovered node CSS, geometry and copy, not a visual screenshot comparison.
- The account link and credits/copyright summary are deliberate additions to the frame; they occupy the Figma contact column's unused lower area and the brand column's lower area.
- Phone and email values come from the supplied design/locale data. They are rendered as actionable links but were not verified as live contact endpoints.
- At 1280 px the flexible trust/brand columns are narrower than the Figma 381 px because the two fixed columns and 24 px gap are retained.
- In a real 1440 px browser window the layout viewport excludes the scrollbar, so the flexible columns resolve to ~374 px instead of the artboard's 381 px; the measured footer height remains 284 px.

## Global Button component (Figma frames 1, 9 and 15)

### Design Intent

- Add one global `Button` component for real actions instead of repeating Tailwind strings at each callsite.
- Cover all six button styles in the supplied Figma component sets: large filled mint, large filled teal, large outlined, large tinted outlined, compact filled mint and compact filled teal.
- A seventh `continue` style was added later for the packages-page CTA recovered from frame `242:3691`: 244 × 60 px, 20 px radius, teal fill, 24 px type.
- Choose the style through a typed `variant` prop, using `clsx` (imported as `clx`) so caller classes merge cleanly with the selected recipe.
- Replace the old `PrimaryLinkButton`/`SecondaryLinkButton` wrappers throughout Home with this component, while keeping every existing route via `useNavigate`.

### Implementation Decisions

| Item | Decision | Reason |
| --- | --- | --- |
| Figma access | `get_design_context` and `get_screenshot` both hit the Starter-plan MCP quota, so node CSS, fills, text styles and variant properties were recovered through the browser Figma editor API | The limit is explicit; the fallback still produced exact node values without using Figma assets in code |
| Component name | `Button` in `src/shared/components/button.tsx` | Matches the requested global component name and centralises the Figma styles |
| Home CTAs | Replaced wrappers with `Button` plus `useNavigate`; filled `primary` for the design CTA, `outline` for secondary CTAs | Uses the recovered Figma styles on Home without changing any destination route |
| Wrapper removal | Deleted `PrimaryLinkButton` and `SecondaryLinkButton`; shared chrome uses `LinkButton variant=...` | Removes duplicate exports while keeping non-home links unchanged |
| Variant API | `variant: 'primary' \| 'secondary' \| 'outline' \| 'outlineTinted' \| 'primaryCompact' \| 'secondaryCompact' \| 'continue'` | Maps the six Figma component-set variants plus the packages CTA to semantic names while preserving primary/secondary terminology |
| Packages CTA | `Button variant="continue"` with `useNavigate` | Reuses the global button for the recovered 244 × 60 CTA without creating a packages-only button component |
| Class merging | Added `clsx` and imported it as `clx` | Explicitly requested; avoids manual template-string concatenation and keeps caller overrides last |
| Native semantics | Renders `<button type="button">` by default and forwards `ButtonHTMLAttributes` | Prevents accidental form submission and keeps the component usable for all native button props |
| Widths | Figma widths are `min-w-*` rather than fixed `w-*` | Preserves the designed CTA size while allowing longer translated labels without clipping |
| Existing styles | Left `buttonPrimary`, `buttonSecondary`, `buttonText` and the hero recipes for non-home callsites | Home adopts the Figma set; the rest of the app keeps its current appearance |

### Dimension Evaluation

| Variant | Figma source | Implemented value | Rationale |
| --- | --- | --- | --- |
| Large filled | 218 × 53, radius 15, mint `#37BEB8` or teal `#2A5764`, 20 px Inter | `h-[53px] min-w-[218px] rounded-[15px] text-[20px] tracking-[0.6px]` | Exact Figma metrics with flexible width |
| Large outlined | 172 × 53, radius 15, 1 px black border, transparent or `#E3F3F0` fill | `h-[53px] min-w-[172px] border-button-outline bg-button-tinted` | Exact border, fill and radius; tinted variant matches `#E3F3F0` |
| Compact filled | 167 × 42, radius 15, mint or teal fill, 18 px Inter | `h-[42px] min-w-[167px] rounded-[15px] text-[18px] tracking-[0.54px]` | Exact Figma metrics with flexible width |
| Text colours | Teal `#2A5764` on mint large, white on teal and compact mint, black on outlines | `text-brand`, `text-button-on-dark`, `text-button-outline` | Theme-independent tokens keep the Figma contrast stable in light and dark app themes |
| Focus | Not specified in Figma | 2 px outline, offset 2, brand on light backgrounds | Adds visible keyboard focus without changing the static design |
| Packages CTA | 244 × 60, radius 20, teal `#2A5764`, 24 px type | `h-[60px] min-w-[244px] rounded-[20px] bg-brand text-[24px]` | Exact Figma footprint with flexible width for translated copy |
| Home primary CTA | 218 × 53 filled button | `Button variant="primary"` with caller width `w-[218px]` | Matches the large filled Figma frame and the previous CTA width |
| Home secondary CTAs | 172–184 × 53 outlined button | `Button variant="outline"` with existing caller widths | Matches the outlined Figma frame while preserving each section's width |

### Responsive Strategy

- `Button` uses intrinsic sizing with Figma-derived minimum widths, so it grows for longer AR/EN labels instead of overflowing.
- `whitespace-nowrap` keeps a single-line CTA at all viewport widths.
- Callers remain responsible for responsive wrappers; the component does not impose page-level breakpoints.
- Home keeps its existing `flex-wrap` CTA row and per-section widths; the Figma minimum widths only prevent clipping when translated labels grow.

### Component Architecture

```text
website/src/shared/components/
├── button.tsx            # global Button used by all Home CTAs
├── button-variants.ts    # seven typed variants and their class recipes
├── button.test.tsx       # variant mapping and native prop coverage
└── link-button.tsx       # router-link button for shared chrome actions
```

### Improvements

- Centralised all six Figma button styles plus the packages `continue` CTA in one typed component.
- Added `clsx` for deterministic class merging with caller overrides.
- Added tests for default behaviour, all variants, class merging and native props.
- Migrated every Home primary/secondary CTA callsite to `Button` plus `useNavigate`, then deleted the redundant `PrimaryLinkButton` and `SecondaryLinkButton` components. Shared chrome callsites now use `LinkButton variant="..."`, so route destinations are unchanged while the duplicate wrappers are gone.
- Added the `continue` variant for the packages page instead of introducing a feature-specific button.
- Typecheck, lint, tests and build pass.

### Known Limitations

- The Figma screenshot was unavailable because of the MCP quota; styling follows recovered node CSS data rather than a visual screenshot comparison.
- Home CTAs are semantic buttons that call `navigate`, so browser features such as open-in-new-tab are not available on them; shared chrome links remain real anchors.
- Most non-home pages still use their previous button classes; the exceptions are shared chrome links and the packages CTA, which now use `LinkButton`/`Button` variants.
- Hover colours are restrained approximations because the supplied component sets contain only default/Variant2 states, not interaction states.

---

## Packages page — Frame `242:3691`

### Design Intent

The supplied frame is a “Choose” listing page: a compact filter rail, six near-white band cards in a three-column RTL grid, and one large teal continue action. Unlike the event designer, it is a browsing page rather than a stepper; the cards are the primary content and the filters should stay quiet.

The recovered visual language preserves the site’s cream canvas (`#FAF5EF`), white filter surface, soft cream badge (`#F0E7D8`), warm card border (`#DADADA`), deep teal text/actions (`#2A5764`), plum price text, and Tajawal card typography. The frame's header instance was not duplicated: the page uses the existing shared public header/footer shell.

### Implementation Decisions

| Item | Decision | Reason |
| --- | --- | --- |
| Figma access | `get_design_context` and `get_screenshot` both returned the Starter-plan MCP quota error; node geometry, CSS, copy, image hashes and SVG exports were recovered through the browser Figma editor API | The limit is explicit; the fallback still produced exact node values and assets |
| Page identity | Added a visible `h1` and subtitle above the filter bar | The Figma frame relies on header context; an explicit heading improves hierarchy and screen-reader navigation |
| Container | `max-w-[1248px]` with `px-3 sm:px-6`, giving 1200 px of content at a 1440 px viewport | Reproduces the recovered 1200 px filter/grid measure without pinning the page to Figma canvas coordinates |
| Filter groups | Three labelled select inputs replace the chips: gender (`رجال`, `نساء`, `مختلط`, `الكل`), type (`شامي`, `هندي`, `كوري`) and performance (`رقص دبك`) | The request was to put each facet under its own named select input; native selects stay keyboard- and screen-reader-friendly |
| Filter combination | One selected value per facet; different facets combine with AND | A select cannot hold multiple values, so each facet now has a single choice instead of OR-within-facet |
| Anyone wildcard | Gender defaults to `الكل`, which removes the gender constraint; type and performance use an empty `الكل` option | Keeps the default state unfiltered while still exposing a clear choice in every select |
| Reset action | The `تصفية` button clears all active filters and keeps its Figma label | The button was originally a collapse toggle; the requested behaviour is reset without renaming the control |
| Result count | Count badge updates through `aria-live="polite"` and uses `Intl.NumberFormat` for AR/EN digits | Keeps the Figma badge useful for assistive technology and both locales |
| Cards | Six typed `PackageBand` records render full-card `Link`s to `/bands/:bandId` | Preserves the Figma order and makes every card actionable |
| Band details | Added five new `BandDetailsId` values and matching typed detail entries | Every new card now opens a real band page instead of redirecting home |
| Assets | Exported the six exact card PNGs plus `filter-icon.svg` and `chevron-down.svg` into `public/images/packages/`; reused the existing home star icon | Local assets only; no remote Figma URLs or new dependencies |
| CTA | `Button variant="continue"` navigates to the first visible band and is disabled for an empty result | The recovered 244 × 60 button joins the global button set instead of becoming a feature-specific component |
| Copy and data | All visible strings live in `locales/{ar,en}/common.json`; paths, ids, ratings, prices and tag sets live in typed package files | Keeps translation separate from static implementation data |
| Styling approach | Selects reuse existing filter colours and focus-visible utilities; the exported chevron SVG decorates the native control | No new library or custom dropdown component was needed |

### Dimension Evaluation

| Figma dimension / area | Source value | Implementation decision | Reason |
| --- | --- | --- | --- |
| Page frame | 1440 × 1250, `#FAF5EF` | Content-driven page inside the shared shell; `min-h-full w-full bg-cream` section with a 1200 px desktop content measure | Fixed frame height would break longer locale copy and filter states, while `bg-cream` fills the whole page area instead of only the centred column |
| Main container | ~1200 px wide at X 123 | `max-w-[1248px] px-3 sm:px-6` | Resolves to 1200 px at 1440 px while remaining fluid on smaller screens |
| Filter bar | 1200 × 74, radius 16, border `#EDE4D5`, white fill | `flex flex-wrap`, `rounded-[16px]`, `border-filter-border`, `bg-bg`, `p-4` | Keeps the recovered surface and radius; measured 96 px tall at desktop once labels are added above the 40 px selects |
| Count badge | ~157 × 36, radius 12, `#F0E7D8` | `rounded-[12px] bg-filter-chip px-4 py-1.5` with a 24 px numeral tile | Preserves the badge hierarchy while allowing locale-specific number widths |
| Filter button | ~105 × 40, radius 12, `#2A5764` | `h-10 rounded-[12px] bg-brand px-5` | Matches the recovered control with a 40 px touch target |
| Filter chips | 38 px tall, radius 12, soft fills | Replaced by three `h-10` labelled `<select>` controls | The requested select inputs need visible labels, so the exact chip row was intentionally superseded |
| Card shell | 375 × 315, radius 10, `#FFFDFA`, `#DADADA` border | 3-column `lg` grid producing ~383 × 319 px cards; content-driven height | Figma dimensions are preserved as a proportion, not a fixed height that clips translated copy |
| Card image | 373 × 167 | `aspect-373/167` with `object-cover` | Keeps the wide image crop without a hard pixel height |
| Card typography | 20 px title, 18 px description, 20 px price, Tajawal | Matching `text-[20px]`, `text-[18px]` and inherited `--font-sans` | Preserves the recovered hierarchy and Arabic typeface |
| Card grid gap | ~24 px | `gap-6`, rising to `lg:gap-[26px]` | Maintains the Figma rhythm without constraining tablet/mobile columns |
| Continue CTA | 244 × 60, radius 20, `#2A5764`, 24 px type | `Button variant="continue"` with exact recipe | Reuses the global button while matching the recovered footprint |

### Responsive Strategy

- **≥1024 px:** the three labelled selects share one row and the filter bar measures 96 px; cards use three columns (roughly 383 px at 1440 px).
- **768–1023 px:** the three selects remain on one row, with the count/reset group wrapped above them in RTL; cards use two columns at approximately 374 px each.
- **<640 px:** the selects stack into three rows, the count/reset group stays ahead of them, and cards become one column.
- Card heights follow their text, so Arabic and English copy can wrap without overlap or clipping.
- The CTA keeps its 244 px minimum width and is left-aligned in RTL at the start of the filtered result list.
- Browser checks at 1440, 1024, 834 and 390 px showed no document-level horizontal overflow, no broken images, three/three/two/one card columns respectively, and no console errors.

### Component Architecture

```text
website/src/features/packages/
├── pages/packages-page.tsx             # facet state, reset, filtering, CTA navigation
├── data/packages-content.ts            # typed bands, facet groups, filter function, path builder
├── types/packages.types.ts             # PackageFilterGroup, PackageFilterId, PackageBand
├── components/
│   ├── package-filter-bar.tsx          # count, reset action and three labelled facet selects
│   └── package-band-card.tsx           # linked Figma card
└── data/packages-content.test.ts       # facet semantics and empty-result coverage
```

Shared files used by this page: `src/shared/components/button.tsx` with the new `continue` variant, `src/shared/components/app-image.tsx`, `public/images/packages/*`, `src/styles/globals.css`, both locale files, `src/app/router/routes.ts`, and the existing band-details feature.

### Improvements

- Added a real page heading and subtitle where the Figma frame had only the header label.
- Replaced the Figma chip row with three native select inputs labelled gender, type and performance as requested.
- Made `الكل` the gender default and a clear option for the other two facets, so the unfiltered state is explicit.
- Kept the Figma `تصفية` label while changing the action to reset all filters, as requested.
- Added a clear empty state and disabled the continue CTA when no band matches.
- Associated each select with a visible `<label>` and kept visible focus outlines; the result count is announced with `aria-live`.
- Formatted ratings, prices and counts with the active locale so Arabic uses Arabic-Indic digits and English uses Western digits.
- Gave all six package cards working band-details destinations by extending the typed detail catalogue.
- Typecheck, lint, 23 tests and production build pass; `website/dist` was restored after the build.

### Known Limitations

- The Figma MCP tools were quota-blocked, so the implementation follows editor-API node data rather than a fresh MCP design-context response.
- A screenshot was captured during validation, but the current model cannot visually read images; verification used DOM geometry, computed styles, image load state, interaction state and console output instead of pixel comparison.
- The filter options are hand-authored demo metadata inferred from the requested facet labels and the six Figma cards; there is no backend or canonical taxonomy behind them.
- The six supplied cards are all `شامي`, so `هندي` and `كوري` currently produce the empty state until matching bands are added.
- Native `<select>` controls allow one value per facet; multi-select chips would be needed if combined choices inside one facet are required later.
- The five added band-detail entries reuse existing gallery, review and feature metadata because the supplied frame only defines the listing cards.
- English copy is a functional translation of the Arabic design copy; Figma supplied Arabic only.
- The production build still reports the project's existing >500 kB chunk-size warning; it is not introduced by this page.

## Register page — Frame `317:2097`

### Design Intent

The supplied frame is a split sign-up page: a drum photograph with layered mint and plum ribbons anchors one side, while a quiet centred form occupies the other. The form is intentionally restrained — warm off-white pill inputs, a deep teal primary action, one terms checkbox, one divider, and two secondary provider buttons. The artwork is the memorable element; the form should never compete with it.

The design language is specific rather than generic: cool grey-cyan canvas (`#F4F6F6`), deep teal copy and CTA (`#155B65`), warm field fill (`#FFFAF5`), cream field border (`#E8DDD4`), muted slate copy (`#6B7272`), a plum accent in the ribbons (`#69374A`), and a teal link (`#218E91`). The recovered frame uses Cairo Bold/Regular at 38/17/15 px. This implementation keeps the site's existing Tajawal stack because the app already loads it and the user asked to reuse the existing design system; no new font is introduced.

The page remains at the existing canonical route, `/auth/register`, inside `AuthLayout`. The Figma frame has no public header or footer, so the shared public chrome is not duplicated.

### Implementation Decisions

| Item | Decision | Reason |
| --- | --- | --- |
| Figma access | `get_design_context` returned the Starter-plan MCP quota error; `get_screenshot` succeeded, but the current model cannot visually read images. Node geometry, CSS colours, copy, image hashes and SVG exports were recovered through the browser Figma editor API (`window.figma.getNodeById`) | The limitation is explicit; the fallback still produced exact node values and local assets |
| Page shell | Constrained `max-w-[1240px]` panel with `bg-register-canvas`, rounded corners and a two-column Flexbox layout from `lg` upward | Preserves the framed composition while allowing it to breathe on wider screens instead of fixing 1440 px |
| Column order | Form is first in the DOM and the visual is second; the flex row follows document direction | In RTL the form sits on the right and artwork on the left as in the frame; in EN the composition mirrors naturally |
| Visual artwork | Drum photo, ribbon vectors, logo and field icons exported from Figma; the three PNG images were downscaled and saved as local WebP files | Keeps every asset local and cuts the three recovered PNGs from about 4.4 MB to about 239 KB |
| Typography | Tajawal replaces Figma's Cairo; heading uses `clamp(30px,3vw,38px)` with 150% line-height | Uses the application's established Arabic typeface while retaining the frame's hierarchy and generous leading |
| Form controls | Five native inputs, one native checkbox, screen-reader-only labels tied with `htmlFor`, visible placeholders matching the Figma copy | Keeps the uncluttered visual design while giving every field an accessible name |
| Validation | Installed `react-hook-form`, `@hookform/resolvers` and `zod` are now used for local validation and accessible inline errors | These dependencies were already present; no new package was added |
| Password reveal | `Eye`/`EyeOff` from the existing `lucide-react` dependency replace the single static Figma eye icon | Gives the toggle a visible state change and a distinct accessible label per field |
| Social actions | Google and Apple buttons are rendered but disabled, with a screen-reader-only reference to the integration notice | The design shows the actions, but no identity provider is connected; avoids fake success |
| Submission result | A valid local submission announces the existing `register.integrationNotice` in `role="status"` | Confirms the user's action and states the real integration boundary without inventing a backend |
| Button reuse | Added `register` and `registerSocial` variants to the shared `Button` component instead of creating page-local buttons | Keeps action styling, focus states and disabled behaviour consistent with the rest of the site |
| Copy | All visible AR/EN strings live in `src/locales/{ar,en}/auth.json`; Figma supplied Arabic only | Keeps the bilingual contract intact and avoids hard-coded UI text |

### Dimension Evaluation

| Element | Figma Reference | Implemented Decision | Reason |
| --- | --- | --- | --- |
| Main frame | 1440 × 1056, radius 36, `#F4F6F6` | `max-w-[1240px]`, rounded `clamp(20px,3vw,36px)`, `min-h-[min(90vh,1056px)]` | Preserves the framed feel; width and height adapt instead of forcing one viewport size |
| Visual column | 665 × 1064; drum photo 484 × 826; ribbons 657 × 219 | 42% column on `lg`; photo `min(484px,100%)` wide and up to 826 px tall; ribbons `min(657px,125%)` wide | The recorded 484 px photo would overflow a narrower laptop column; the proportional cap keeps the artwork intact |
| Form column | 707 × 876 with 55 px side padding; 597 px content | `max-w-[597px]` content, `flex-1` column, responsive page padding | Keeps the reading measure exactly where the designer put it while letting the column grow or shrink |
| Logo | 127 × 160 | 140 px on small screens, 160 px from `sm` upward | Fits the shorter mobile banner without shrinking the desktop mark |
| Heading | Cairo Bold 38 px, 150% line-height, `#155B65` | Tajawal Bold `clamp(30px,3vw,38px)`, 150% line-height, `text-register-heading` | Same hierarchy and leading; smaller floor prevents wrapping pressure on narrow screens |
| Description | Cairo Regular 17 px, `#6B7272` | 17 px, 150% line-height, `text-register-muted` | Exact size and colour from the frame |
| Text fields | 577 × 59–62, radius 30, `#FFFAF5`, 1 px `#E8DDD4`, soft shadow | 61 px tall, radius 30, same fill/border/shadow, fluid width | One consistent height improves rhythm; all five fields remain comfortable touch targets |
| Field icons/labels | Placeholders 15 px `#69777A`; icons 22–24 px `#4A5958` | 15 px placeholders, exported 22–24 px icons, logical `start` placement | Mirrors the original icon/placeholder relationship in both directions |
| Terms row | 308 × 22; checkbox 22 px, radius 6 | Native 22 px checkbox with teal accent and 14 px label | Same footprint; native control supplies keyboard and state semantics |
| Primary CTA | 577 × 62, radius 32, `#155B65`, 17 px bold `#F9F3ED` | Full-width 62 px `Button` variant `register`, radius full, same colours | Preserves the dominant action; full width follows the fluid form |
| Divider | 500 × 21, 1 px `#DDDCD4` | Fluid hairlines with centred `أو` / `or` | Keeps the separation without a fixed 500 px constraint |
| Provider buttons | 238 × 58, radius 29, `#FBF5ED`, border `#B9AAA1`, 12 px label | Equal-width flex buttons, 58 px tall, radius full, same fill/border and 12 px label | Maintains the two-up desktop pair and stacks them only when the line is too narrow |
| Footer prompt | 250 × 23; link `#218E91`, 15 px | Centred 15 px prompt and teal link with visible focus outline | Same hierarchy with a real `/auth/login` destination |
| Decorative corners | 131 × 191 and 139 × 151 images | Desktop-only absolute decorations | They add atmosphere on wide screens and are removed from the compact mobile composition |

### Responsive Strategy

- **≥1024 px:** the form sits on the right in RTL and the artwork on the left, with one 597 px reading column and a 42% visual column. The hero, ribbons and corner decorations are all visible.
- **768–1023 px:** the layout becomes a single column. A 176 px cropped drum banner leads the page, followed by the centred form; this is a recomposition, not a shrunken desktop split.
- **<640 px:** the form uses the available width minus page padding, the provider buttons stack into two rows, and the terms label wraps naturally below the checkbox area if needed.
- The form is a vertical Flexbox with content-driven height, so inline validation errors never overlap adjacent fields.
- The visual column is `aria-hidden`; all decorative images have `alt=""`, so the form remains the only meaningful content for assistive technology.
- Browser checks at 1440, 1024, 834 and 390 px showed no document-level horizontal overflow, no broken images and no console errors. The hero and ribbons were capped at the laptop breakpoint to prevent overlap with the form column.

### Component Architecture

```text
website/src/features/auth/
├── components/
│   ├── register-form.tsx       # schema, fields, validation, CTA, provider buttons and login link
│   └── register-visual.tsx     # decorative drum artwork, ribbons and corner images
├── data/
│   └── register-content.ts     # typed map of local Figma assets
└── pages/
    ├── register-page.tsx       # responsive split composition
    └── register-page.test.tsx  # copy, route, validation, status and password-toggle tests
```

Shared pieces: `Button` with the two new register variants, `AppImage`, `AUTH_ROUTES`, and the `register-*` colour tokens in `src/styles/globals.css`. No new dependency was installed.

### Improvements

- Converted the Figma-only placeholders into labelled, validated native fields with `aria-invalid`, `aria-describedby` and `role="alert"` messages.
- Added distinct show/hide controls for both password fields so keyboard and screen-reader users can tell them apart.
- Kept the design's social buttons visible but honestly disabled, and announced the integration boundary after a valid local submission.
- Made the drum artwork a local, optimized asset set and adapted it to a compact banner on small screens instead of hiding the brand moment entirely.
- Added a real `h1`, a working login link, visible focus outlines and a mirrored AR/EN layout.
- Used `react-hook-form`, `zod` and the existing resolver that were already installed but unused in the website app.

### Known Limitations

- `get_design_context` remained quota-blocked; the implementation relies on editor-API node data and a screenshot that the current model cannot visually inspect.
- Cairo is not available in the site's existing font setup, so Tajawal is used; glyph shapes differ slightly while sizes, weights and hierarchy are preserved.
- Google and Apple sign-in are presentational only because no identity provider is connected.
- Phone validation accepts common digits and separators only; country-specific numbering rules are not implemented because the frame gives no locale or format hint.
- The checkbox label is plain text rather than a link to a terms page because no terms route exists in the application.
- A screenshot could be captured in the browser, but visual verification used DOM geometry, computed styles, image state, interaction state and console output rather than pixel comparison.
- The production build still reports the project's existing >500 kB chunk-size warning; it is not introduced by this page.

## Login page — Frame `318:609`

### Design Intent

The login frame is the quieter counterpart to the register frame: the same drum-and-ribbon artwork anchors one side, while a centred, disciplined sign-in form occupies the other. The memorable element is still the artwork; the form is deliberately restrained to two pill fields, a remember/forgot row, one deep-teal action, a hairline divider, two provider buttons and a compact sign-up prompt.

The palette is cool and specific: grey-cyan canvas (`#F4F6F6`), deep teal heading and CTA (`#155B65`), white fields and provider buttons, muted slate copy (`#6B7272`), blue-grey placeholders (`#69777A`), teal links (`#218E91`), and warm cream CTA text (`#F9F3ED`). The frame uses Cairo Bold/Regular at 38/17/15/14/12 px; this implementation keeps the site's existing Tajawal stack instead of adding a second Arabic font.

The page stays at the canonical `/auth/login` route inside `AuthLayout`. The Figma frame has no public header or footer, so none is added.

### Implementation Decisions

| Item | Decision | Reason |
| --- | --- | --- |
| Figma access | Both `get_design_context` and `get_screenshot` returned the Starter-plan MCP quota error; node geometry, copy, colours, image hashes and SVG exports were recovered through the browser Figma editor API (`window.figma.getNodeById`, `getImageByHash`, `exportAsync`) | The limitation is explicit; the fallback still produced exact node values and local assets |
| Visual confirmation | The current model cannot visually read screenshots, so verification used DOM geometry, computed styles, image-load state, interaction state and console output | Avoids claiming a pixel comparison that did not happen |
| Page shell | Constrained `max-w-[1240px]` rounded panel with `bg-register-canvas` and a two-column Flexbox layout from `lg` upward | Preserves the framed composition while adapting to wider screens |
| Column order | Form is first in the DOM and visual is second; the flex row follows document direction | In RTL the form sits on the right and artwork on the left as in the frame; EN mirrors naturally |
| Assets | The logo, drum, ribbons, field icons, provider logos and corner decoration point at the already optimized register assets because the login frame reuses the same image hashes and SVG geometry | Avoids duplicate local files; no new asset or dependency was added |
| Typography | Tajawal Bold/Regular replaces Cairo; heading uses `clamp(30px,3vw,38px)` with 150% line-height | Keeps the established Arabic typeface while retaining hierarchy and leading |
| Form controls | Native email/password inputs, screen-reader-only labels, a native checked-by-default checkbox and a real password toggle | Keeps the uncluttered visual design while giving every control an accessible name and state |
| Validation | The already-installed `react-hook-form`, `@hookform/resolvers` and `zod` validate email format and required password, with inline `role="alert"` messages | No new package was installed; errors are announced and associated with their fields |
| Forgot password | Rendered as a button that announces a local status notice instead of navigating | No password-reset route or identity backend exists; avoids faking a flow |
| Provider actions | Google and Apple buttons are disabled and reference the integration notice with `aria-describedby` | The frame shows the actions, but no provider is connected |
| Submission result | A valid local submission announces the integration notice in `role="status"`; a safe `returnTo` appends the existing return note | Confirms the action and preserves the existing return contract without pretending authentication succeeded |
| Button reuse | Added `login` and `loginSocial` variants to the shared `Button` component | Keeps focus, disabled and sizing behaviour consistent with the rest of the site |
| Social ordering | The provider row reverses from `sm` upward so Google sits on the left and Apple on the right in RTL, then mirrors in EN | Matches the recovered frame's placement while keeping logical direction for both locales |
| Decorative corner | Reuses the register plant WebP, positioned with logical `start` and hidden below `lg` | Matches the frame's rotated bottom-corner accent in RTL and mirrors it in EN |

### Dimension Evaluation

| Element | Figma Reference | Implemented Decision | Reason |
| --- | --- | --- | --- |
| Main frame | 1440 × 1056, radius 36, `#F4F6F6` | `max-w-[1240px]`, rounded `clamp(20px,3vw,36px)`, `min-h-[min(90vh,1056px)]` | Preserves the framed feel without forcing a fixed viewport |
| Visual child | 665 × 1064 at x −4, y −8 | 42% column capped at 520 px; hero offset −4/−8 | Keeps the composition while preventing overlap on narrower laptops |
| Drum image | 484 × 826, shared hash | `min(484px,100%)` wide, up to `min(80vh,826px)` tall | The exact source asset is reused; proportional caps protect smaller screens |
| Ribbons | 657 × 219, three mint/plum paths | `min(657px,125%)` wide, bottom-anchored | Preserves the layered ribbon moment without a fixed overflow |
| Sign-in frame | 707 × 849, 55 px horizontal padding, 597 px content | `max-w-[597px]` form column with responsive page padding | Keeps the exact reading measure and allows fluid columns |
| Logo | 127 × 160 at x 283, y 44 | 140 px on small screens, 160 px from `sm` upward | Same mark; smaller mobile floor fits the shorter banner |
| Heading | Cairo Bold 38 px, 150% line-height, `#155B65`, centred | Tajawal Bold `clamp(30px,3vw,38px)`, 150% line-height, centred | Same hierarchy and colour; smaller floor prevents narrow-screen wrapping |
| Subtitle | Cairo Regular 17 px, `#6B7272` | 17 px, 150% line-height, `text-register-muted` | Exact size and colour from the frame |
| Inputs | 577 × 60 and 577 × 59, radius 30, white, 9 px soft shadow | 60 px tall, radius 30, white, Figma-matched shadow and fluid width | One consistent height improves rhythm; both remain comfortable touch targets |
| Placeholders/icons | 15 px `#69777A`; email 24 px, lock/eye 22 px `#4A5958` | 15 px placeholders, local 24/22 px icons, logical `start` placement | Mirrors the icon/placeholder relationship in both directions |
| Forgot/remember row | Forgot 14 px bold `#218E91`; remember 14 px `#2A5764`; checked box 22 px, radius 6, `#155B65` | Native 22 px checkbox with teal accent; forgot styled as a real button; row uses `justify-between` | Matches the frame's left/right placement in RTL and supplies real interaction states |
| Primary CTA | 470 × 62, radius 32, `#155B65`, 17 px bold `#F9F3ED`, 22 px arrow, 14 px teal shadow | `Button` variant `login`, 470 × 62 max, same colours, arrow and shadow | Keeps the dominant action at the designer's width instead of stretching it |
| Divider | 500 × 21, 1 px `#DDDCD4`, `أو` | Fluid 500 px max hairlines with centred divider text | Keeps the separation without a fixed-width breakpoint |
| Provider buttons | 238 × 58, radius 29, white, 12 px `#2A5764`, 24 px gap | Equal 246 px flex buttons within a 500 px row, 58 px tall, same fill and label size | Preserves the pair on desktop; stacks only when the line is too narrow |
| Sign-up prompt | 250 × 23; link 15 px bold `#218E91`, question 15 px `#69777A` | Centred 250 px row with 15 px link and question | Same hierarchy with a real `/auth/register` destination |
| Corner decoration | 120 × 142 nominal, rotated −12.46°, shared hash | 139 × 151 rendered at logical `start`, hidden below `lg` | Same rotated asset; mirrors with document direction |

### Responsive Strategy

- **≥1024 px:** the form sits on the right in RTL and the artwork on the left, with a 597 px form measure, a 42% visual column, the CTA capped at 470 px and the corner decoration visible. EN mirrors the whole composition.
- **768–1023 px:** the layout becomes one column; a 176 px cropped drum banner leads the page and the centred form follows. The ribbons and corner accent are hidden rather than shrinking into the form.
- **<640 px:** the form uses the available width minus page padding; provider buttons stack into two full-width 58 px rows; the CTA remains 470 px max.
- Browser checks at 1440, 1024, 834 and 390 px showed no document-level horizontal overflow, no broken images and no console errors. EN was checked at 1440 px for `dir="ltr"`, mirrored columns and mirrored provider ordering.
- All decorative images are `aria-hidden` with `alt=""`; the form remains the only meaningful content for assistive technology.

### Component Architecture

```text
website/src/features/auth/
├── components/
│   ├── login-form.tsx       # schema, fields, validation, CTA, provider actions and status notices
│   └── login-visual.tsx     # drum artwork and ribbons, hidden from assistive technology
├── data/
│   └── login-content.ts     # typed map of local assets shared with the register frame
└── pages/
    ├── login-page.tsx       # responsive split composition and safe-returnTo notice
    └── login-page.test.tsx  # copy, route, validation, status, toggle and remember-me tests
```

Shared pieces: `Button` with the new `login` and `loginSocial` variants, `AppImage`, `AUTH_ROUTES`/`isSafeReturnTo`, and the `login-*` colour tokens in `src/styles/globals.css`. No new dependency was installed.

### Improvements

- Converted the Figma placeholders into labelled native fields with `aria-invalid`, `aria-describedby` and `role="alert"` messages.
- Added a real password reveal toggle with a distinct accessible label and `aria-pressed` state.
- Made the Figma-checked remember box a real checkbox that starts checked and can be changed.
- Replaced the decorative forgot-password text with a truthful local status instead of a dead link.
- Kept provider buttons visible but honestly disabled, and announced the integration boundary after valid submission.
- Preserved `buildLoginUrl`/`isSafeReturnTo` behaviour by showing the return note only for safe internal destinations.
- Reused the exact optimized register assets instead of duplicating identical image hashes and SVG geometry.
- Added working register navigation, visible focus outlines and a mirrored AR/EN layout.

### Known Limitations

- Both Figma MCP design tools were quota-blocked; implementation relies on editor-API node data, and verification did not include visual pixel comparison.
- Cairo is not available in the site's existing font setup, so Tajawal is used; glyph shapes differ slightly while sizes, weights and hierarchy are preserved.
- No identity service is connected, so the primary action, Google and Apple buttons cannot authenticate anyone yet.
- No password-reset route exists, so the forgot-password control only announces that recovery is not connected.
- A safe `returnTo` is acknowledged in the status notice but does not redirect because login is not implemented.
- Local validation checks only email format and a non-empty password; server-side rules do not exist yet.
- The login frame's SVG exports differ from the register exports only by sub-pixel floating-point coordinates; the already optimized register assets are reused.
- The production build still reports the project's existing >500 kB chunk-size warning; it is not introduced by this page.

---

## Contact page — Frame `398:1326`

### Design Intent

The supplied contact frame is a quiet, information-first page: a white intro card, a six-card feature grid, an asymmetric contact/form pair, and one gradient WhatsApp moment at the bottom. The recovered palette stays within the site's established system—`#F4F6F6` canvas, white cards, `#2A5764` ink, `#BDCFD0` hairlines, `#E2EAE8` dividers and the existing `#2A5764` → `#55B0CA` gradient—rather than introducing a new visual language.

The frame's 1440 px composition was treated as the desktop reference, not as a fixed canvas. The page keeps the 1230 px content column, the generous 64 px band rhythm and the 476/730 contact-card ratio, but allows every band to reflow. The shared public header/footer shell is retained; the Figma header instance was not duplicated.

### Implementation Decisions

| Item | Decision | Reason |
| --- | --- | --- |
| Figma access | `get_design_context` and `get_screenshot` both returned: `You've reached the Figma MCP tool call limit on the Starter plan. Upgrade your plan for more tool calls: https://www.figma.com/files/team/1603550918592878473/all-projects?upgrade=mcp_rate_limit_paywall`. Node geometry, copy, colours, image hashes and assets were recovered through the browser Figma editor API (`getNodeById`, `getImageByHash`, `exportAsync`, `getBytesAsync`) | The quota limit is explicit; the fallback still produced exact local values and original assets |
| Brand copy | Corrected the Figma heading `ماذا تقدم منصة علاقة؟` to `ماذا تقدم منصة عالدقة؟` | `علاقة` is not the product name; the site brand is `عالدقة` |
| Feature copy | Kept the recovered visible copy; for the preview card used the layer name `فيديوهات للفرق.` where the stale text layer read `صور للفرق.` | Preserves the intended “watch before choosing” meaning and matches the English translation |
| Contact values | Rendered the Figma sample phone/email/location as plain text with a visible sample-data notice | The values are design placeholders, not verified channels; no fake `tel:`, `mailto:` or map link was created |
| Contact form | Uses the already-installed `react-hook-form`, `@hookform/resolvers` and `zod`; a valid submit announces an integration notice | No backend exists; the form validates honestly and never claims a message was sent |
| WhatsApp CTA | Renders the Figma CTA as a button that announces a local status notice instead of navigating | No verified WhatsApp number is connected; avoids a dead or invented handoff |
| Button reuse | Added `contact` and `whatsapp` variants to the shared `Button` component; the variant list now has 13 entries | Keeps focus, disabled and sizing behaviour consistent with the rest of the site |
| Assets | Exported the two photos and eleven SVGs from the frame, converted the photos to local WebP files under `website/public/images/contact/` | Keeps assets local and small; no new dependency or remote asset was added |
| WhatsApp artwork | Corrected the visible image hash to `b9b184cf0f35895480d055533d9a3119302d480a`; the earlier `a11bb…` fill was invisible in the frame | Prevents exporting the wrong phone graphic |
| Tokens and copy | Added `--color-contact-*` tokens to `globals.css`; put all visible strings in `locales/ar/common.json` and `locales/en/common.json`; kept asset paths and feature/detail maps in typed `contact-content.ts` | Follows the project's token, locale and static-data boundaries |
| Accessibility | Native labelled inputs, `aria-invalid`, `aria-describedby`, `role="alert"` errors, `role="status"` notices, decorative `alt=""`/`aria-hidden` images and visible focus rings | Errors are announced and every interactive control has a real name and focus state |

### Dimension Evaluation

| Element | Figma Reference | Implemented Decision | Reason |
| --- | --- | --- | --- |
| Overall frame | 1440 × 1960, `#F4F6F6`; header 1440 × 140 | Full-width `bg-contact-canvas` section with the shared header/footer; no fixed frame height | Preserves the canvas colour without duplicating the Figma header or forcing a viewport-sized page |
| Content column | Contact content 1440 × 1820, 105 px side padding, 30 px top / 80 px bottom, 64 px vertical gap | `max-w-[1230px]` inside a `max-w-[1290px]` container with `px-6`, `pt-[30px]`, `pb-20` and `gap-[clamp(48px,5vw,64px)]` | Exact 1230 px measure at 1440 px; fluid padding and gap protect smaller screens |
| Intro card | 1230 × 200, radius 20, white, 45 px Medium title, 22 px Regular subtitle, 72 × 85 illustration | 1230 × 200 at 1440 px, radius 20, centred `clamp(32px,3.4vw,45px)` / `clamp(16px,1.6vw,22px)` Tajawal, same 72 × 85 artwork | Exact desktop geometry; type floors prevent clipping on phones |
| Section headings | 1230 × 48 row, 30 px Medium text, two 110 × 1 dividers with 22 px gaps | Centred 30 px heading at 1440 px with `min(110px,14vw)` fluid hairlines and 16–20 px gaps | Keeps the divider motif without fixed-width overflow |
| Feature grid | Six 394 × 172 cards, radius 20, 20 px padding, 24 px gaps, 45 px icons, 24 px titles, 19 px body | 394 × 159 cards at 1440 px, radius 20, 20 px padding, 24 px gaps, 45 px icons, 24 px titles, 19 px body | Width, rhythm and icon scale match; height follows content instead of forcing empty space |
| Contact row | 1230 × 624 cards row; details 476 × 520, form 730 × 562, 24 px gap | 476/730 columns at 1440 px with a 24 px gap; details render 586 px tall and form 586 px tall | Exact asymmetric ratio; native controls plus the honesty notice need the extra height |
| Contact details | 36 px padding, 48 px heading, 21 px subtitle, 404 × 1 divider, three 404 × 74 rows with 48 px badges | 36 px padding at 1440 px, 74 px minimum rows, 48 px local icons, sample notice below the list | Keeps the Figma rhythm while making the placeholder status explicit |
| Form controls | 666 px content width; 323 × 90 name/phone fields, 666 × 52 select, 666 × 176 textarea, 666 × 56 submit, radius 10 | Fluid two-column name/phone row, 54 px inputs, 52 px select, 176 px minimum textarea, full-width 56 px submit, radius 10 | Native controls remain comfortable touch targets and adapt to the column width |
| Submit icon | 30 × 30 send icon beside 22 px Medium label | 30 × 30 local SVG beside the 22 px label in the shared `Button` | Same recovered mark and hierarchy with consistent button focus/disabled states |
| WhatsApp banner | 1230 × 170, inner 1219 × 138, radius 29.53, 30 px ExtraBold title, 20 px subtitle, 219.38 × 60.47 CTA, 98 px icon, 175 × 170 phone | 1230 × 170 at 1440 px, `clamp(20px,2.5vw,30px)` radius, 219 × 60 CTA, 98 × 98 icon, 170 × 170 phone | Desktop band matches the frame exactly; the initial stacked version was reworked into the recovered horizontal composition |
| Gradient | Multi-stop teal gradient from `#2A5764` to `#55B0CA` | Reuses `--color-event-gradient-start` / `--color-event-gradient-end` over a two-stop approximation | Keeps the established token pair; avoids inventing a new gradient palette |
| Responsive breakpoints | Fixed 1440 px reference | Three feature columns at ≥1024 px, two at 640–1023 px, one below 640 px; contact cards split at ≥1024 px and stack below; banner becomes vertical below 640 px | Preserves desktop intent while keeping every band legible and touch-friendly |

### Responsive Strategy

- **1440 px:** measured intro `1230×200`, title `45px`, feature cards `3×394`, contact cards `476/730`, banner `1230×170`, CTA `219×60`; body width 1425 px against a 1440 px viewport (scrollbar), with no document-level horizontal overflow.
- **1024 px:** intro 961 px, feature cards `3×304`, contact cards `370/567`, banner 961 × 170; body width 1009 px against a 1024 px viewport, no overflow.
- **834 px:** intro 771 px, feature cards `2×374`, contact cards stack at 771 px, banner stays 771 × 170; body width 819 px against an 834 px viewport, no overflow.
- **390 px:** intro 351 px, six full-width feature cards, both contact cards stack at 351 px, banner becomes 351 × 269 with a 219 × 60 CTA; body width 375 px against a 390 px viewport, no overflow.
- **English mirroring:** checked at 1440 px and 390 px. `dir="ltr"`/`lang="en"` are applied; the 476/730 contact columns swap from right-first in AR to left-first in EN, feature reading order mirrors, and the banner phone/icon use logical `start`/`end` placement.
- Browser interaction checks confirmed three `role="alert"` validation messages on an empty submit, the integration notice on a valid submit, and the WhatsApp notice on CTA click.
- No broken images and no browser console errors were observed during the contact-page checks.

### Component Architecture

```text
website/src/features/contact/
├── components/
│   ├── contact-intro.tsx          # centred title, subtitle and decorative illustration
│   ├── contact-section-heading.tsx# centred heading with Figma hairlines
│   ├── platform-features.tsx      # six-card benefits grid
│   ├── contact-details.tsx        # sample contact rows and placeholder notice
│   ├── contact-form.tsx           # schema, fields, validation and integration notice
│   └── whatsapp-banner.tsx        # gradient CTA band and honest status
├── data/
│   └── contact-content.ts         # typed asset paths, features and detail rows
└── pages/
    ├── contact-page.tsx           # four-band responsive composition
    └── contact-page.test.tsx      # copy, validation, status and EN tests
```

Shared pieces: `Button` with the new `contact` and `whatsapp` variants, `AppImage`, the `--color-contact-*` tokens, and `contact.*` strings in both locale files. No new package was installed.

### Improvements

- Replaced the generic contact placeholder page with the recovered four-band design while keeping the existing `/contact` route and public shell.
- Marked design-provided phone/email/location values as sample data instead of presenting them as verified links.
- Added accessible validation, visible focus, error association and truthful status messages to both actions.
- Kept Arabic as the source design language while supplying a complete English translation and logical-direction mirroring.
- Reused the exact exported SVG geometry and converted the two photos to small local WebP files.
- Reworked the WhatsApp band from an initial stacked prototype to the frame's horizontal desktop composition.
- Corrected the Figma brand typo and made the preview-card copy consistent with its layer intent.

### Known Limitations

- Both Figma MCP design tools were quota-blocked; verification used editor-API node data plus DOM geometry, computed styles, image load state, interactions and console output, not visual pixel comparison.
- The contact values are Figma samples; they must be replaced with verified phone, email, location and WhatsApp configuration before launch.
- No message backend is connected, so a valid form submission only confirms validation and reports the integration boundary.
- No verified WhatsApp number is connected, so the CTA only announces its status instead of opening a conversation.
- The two-stop banner gradient approximates the frame's multi-stop gradient with the existing project tokens.
- The shared public layout still contains pre-existing uncommitted `bg-red-300` utilities; they were left untouched, and the contact section paints its own canvas.
- The production build still reports the project's existing >500 kB chunk-size warning; it is not introduced by this page.

---

## Band Occasion Step — Third Booking Step

### Design Intent

The occasion step turns the chosen band into a concrete booking: a schedule card, a venue card with outdoor sub-types and permit questions, and a dark summary aside with pricing, deposit, and remaining balance. It is a dedicated route inside the same RTL band-details flow rather than a modal or a separate page shell.

### Implementation Decisions

- Added a dedicated route, `/packages/:bandId/occasion`, reached from the customize step via `getBandOccasionRoute(bandId)`. `BandStepper` now accepts a `currentStep` so preview, details, occasion, and confirm render accurate states on their own pages.
- All copy lives in `website/src/locales/{ar,en}/common.json` under `bandDetails.occasion.*`; option labels reuse the existing `bandDetails.timeSlots.*` and `bandDetails.days.*` keys.
- Schedule, place, place-type, outdoor sub-type, permit, and transport controls are real local state, matching the prototype's no-backend boundary. The summary updates from the live date, day, time, address, and area values.
- Pricing is a small pure helper in `occasion-content.ts`: base band price plus `$50` customization, `$25` additional services, and `$10` transport, then a `20%` deposit with the remainder derived from the total. Values are formatted with `Intl` for Arabic-Indic and Latin digits.
- Outdoor-only fields (sub-type and permits) unmount when the visitor switches to an indoor venue instead of being hidden with CSS.
- The final CTA intentionally does not navigate: the confirmation step does not exist yet, so it saves local state and announces the integration boundary with `role="status"` rather than faking a booking.
- Unit tests cover the RTL rendering, outdoor-to-indoor switching, the honest submit notice, the English translation, and both new route helpers.

### Known Limitations

- The occasion step is not persisted; refreshing resets the selections and the saved notice.
- The confirm step and any booking backend remain unimplemented, so the CTA stops at a local saved state.
- Pricing values are recovered design placeholders, not a server-side quote.

---

## Reservations Page — Authenticated Bookings

### Design Intent

The authenticated reservations page is a status-driven list: a right-aligned `حجوزاتي` header with a calendar mark, a filter row, and full-width booking cards that pair band imagery with status, venue, time, date, total, and the actions available at that status. The Figma state shows four cards covering awaiting confirmation, processing, cancelled, and confirmed.

### Implementation Decisions

- Replaced the placeholder `/reservations` content with the recovered page while keeping the existing `ProtectedRoute` guard. The page remains unreachable to guests by design.
- Reservation records live in typed data in `features/reservations/data/reservations-content.ts`, with locale keys for band names, venues, times, dates, cancellation reason, and image alternatives.
- Status tabs are client-side filters with `aria-pressed` on each control. Filtering re-renders the list and clears any stale action notice.
- Each card keeps the design's hierarchy: band name and status pill, contextual notice for awaiting/cancelled states, location/time/date meta row, divider, then actions and total. The image is full-bleed on desktop and stacks above the content on mobile.
- Confirm and cancel are honest prototype actions: they do not mutate the reservation status or pretend a backend exists. They show a per-card `role="status"` message explaining that the booking service is not connected yet.
- The circular chevron is a real disclosure: it expands a small panel with the booking reference and a 20% deposit/remaining split derived from the total.
- Status colours follow the frame: mint for awaiting, amber for processing, pink for cancelled, and solid teal for confirmed.
- Unit tests cover the full list, status filtering, cancellation reason, disabled processing confirmation, the honest action notices, the details disclosure, and the English translation.

### Known Limitations

- `useAuth()` is still a placeholder that always reports `anonymous`, so the protected page redirects to login until real session handling is connected.
- The four bookings and all pricing are design samples; no reservations API exists.
- Confirm, cancel, and deposit payment are not wired to a backend and only report their integration boundary.



