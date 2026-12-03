# Band Details & Booking Customization - Design Implementation

## Design Intent
- **Figma reference**: `تفاصيل الفرقة` frame `404:1419` in `https://www.figma.com/design/5X34VPnnwpFo7wTMfLzd0w/%D8%B9%D8%A7%D9%84%D8%AF%D9%82%D8%A9?node-id=404-1419&t=0xpEM7OxTvKr6e8I-4` for the band details step; the booking customization step was provided as a user-supplied CSS/spec dump in chat (no Figma node/link provided).
- **Figma MCP limitation**: Direct Figma MCP inspection was blocked by the Starter plan rate limit (`get_design_context` / `get_metadata` returned the MCP rate-limit paywall response). I documented this constraint and proceeded with the user-provided CSS/spec dumps as the authoritative references for these tasks.
- **Local reference image**: `docs/images/band details.png` exists in the workspace but was not machine-readable in this environment; it was not used as the primary source.
- **Design goals**: Preserve the calm teal/cream palette, premium rounded surfaces, RTL-first hierarchy, and clear booking progression. The customize step should feel like a confident performance-configuration step: select songs, add a personal dedication, choose add-ons, and review totals before continuing.

## Implementation Decisions
- **Routes and flow**: Public routes at `packages/:bandId` (band preview/details), `packages/:bandId/customize` (customize show - booking step 2/details), and `packages/:bandId/occasion` (occasion details, step 3). Band details “التالي” navigates to customize; customize “التالي” navigates to occasion; occasion “متابعة التأكيد” opens the final confirm-details popup.
- **Stepper semantics**: `BandStepper` accepts `currentStep` (`preview | details | occasion | confirm`). Band details page marks `preview` current; customize marks `details` current; occasion placeholder marks `occasion` current.
- **Feature structure**: Implemented under `src/features/band-details/` with `pages`, `components`, `data`, and `types`, matching the existing feature-first architecture.
- **Content model**: Localized strings live in `src/locales/ar/common.json` and `src/locales/en/common.json` under `bandDetails`. Static customize content lives in `src/features/band-details/data/band-customize-content.ts`.
- **Customize interactions**: Song selection, play/visual state, add-on toggles, dedication textarea counter, and summary totals are client-side state. Preset songs use visual-only play state (no bundled audio assets). “غير ذلك / Other” supports user audio upload (`audio/*`) with object URL playback and removal.
- **Add-ons recommendation**: The CSS dump repeated two add-on cards; I implemented four distinct add-ons to match the design intent and summary behavior: Photography ($100), Videography ($150), Sound system ($75), Stage lighting ($50). Images reuse existing gallery assets as placeholders.
- **Design fidelity vs. system fit**: Kept the supplied visual language (teal, deep slate, warm gold accent, rounded cards, soft shadows) while using Tailwind utilities, responsive layout, and existing app primitives.
- **Band card interaction**: The home popular-bands cards and the packages cards share an image-first hover treatment. Hovering fades the text details, fades in a full-bleed copy of the image that zooms in, and reveals an Arabic “عرض التفاصيل” pill. Hidden content stays in the document flow, so the card dimensions never change and only the image scales.
- **Band card entrance**: Popular-bands and packages cards rise from below with `whileInView` (1.1s, staggered, `once: true`) and respect `prefers-reduced-motion`.
- **Home band destinations**: Home popular-band cards link to their detail routes. Istanbul and Bollywood receive shared fallback detail records so the call-to-action never lands on a 404.
- **Fixed public header**: The shared header is always fixed at the top of the viewport with a transparent shell, so the home hero starts at `top: 0` behind it. Non-home routes receive layout padding that matches the measured header height (86px mobile, 82px desktop) so page content is not hidden. The mobile header keeps the logo and menu trigger visible, while desktop navigation links and actions appear from the `sm` breakpoint up.

## Dimension Evaluation
| Element | Figma/CSS Spec | Implemented | Reason |
|---|---:|---:|---|
| Page canvas | 1440px wide, bg `#F4F6F6` | Max content width 1440px container, responsive height, bg `#F4F6F6` | Preserves canvas feel without fixed page height. |
| Customize hero | 1230 x ~381, radius 28px, gradient | Responsive hero card, radius 28px, same gradient/shadow | Keeps visual identity; content stacks on small screens. |
| Song selection card | 819px wide card | Fluid main column card with responsive internal layout | Preserves hierarchy while avoiding horizontal overflow. |
| Summary sidebar | 324px wide | 324px sidebar on XL, stacked above content on smaller screens | Keeps summary visible on desktop; readable first on mobile. |
| Dedication card | 819 x 260, radius 24px | Responsive card with textarea and icon block stacked on mobile | Preserves card feel and touch-friendly input. |
| Add-on cards | 420 x 223, 2-column grid | Responsive 1/2-column grid, min height preserved | Maintains card rhythm across breakpoints. |
| Next CTA | 190 x 59, teal pill | `min-w-[190px] min-h-[59px]` pill button/link | Keeps intended CTA weight and touch target. |

## Responsive Strategy
- **Mobile (<640px)**: Single-column flow; summary appears before configuration sections for context; song rows stack with visible duration/play controls; add-ons become single-column cards.
- **Tablet (640-1023px)**: Two-column add-on grid where space allows; song rows use horizontal layout; dedication content remains readable with stacked/side arrangement.
- **Desktop/LG (>=1024px)**: Main content gains comfortable spacing; hero uses two-column composition.
- **XL (>=1280px)**: Customize layout becomes sidebar + main content (`324px` + fluid), matching the supplied composition while keeping sticky summary behavior.

## Component Architecture
- `src/features/band-details/pages/band-details-page.tsx`: Band preview/details route; stepper `preview`; next navigates to customize.
- `src/features/band-details/pages/band-customize-page.tsx`: Customize route; owns client-side selection state; composes hero, summary, songs, dedication, add-ons, next CTA.
- `src/features/band-details/pages/band-occasion-page.tsx`: Occasion details route; stepper `occasion`; renders schedule/place/type/pricing fields expected by existing tests and opens confirm dialog.
- `src/features/band-details/components/band-confirm-dialog.tsx`: Final confirm-details modal popup (name, phone, optional notes, preview notice, submit/close).
- `src/features/band-details/components/band-stepper.tsx`: Shared 4-step progress indicator with configurable current step.
- `src/features/band-details/components/band-next-cta.tsx`: Shared CTA supporting button or router link.
- `src/features/band-details/components/band-confirm-dialog.tsx`: Final confirmation popup; collects name/phone/optional notes, shows preview notice, closes on submit/escape/backdrop.
- `src/features/band-details/components/band-customize-hero.tsx`: Customize hero with gradient, decorative record motif, and headline.
- `src/features/band-details/components/band-song-selection-section.tsx`: Song checklist, visual play state, waveform, custom audio upload/playback/removal.
- `src/features/band-details/components/band-special-request-section.tsx`: Dedication textarea with max-length counter.
- `src/features/band-details/components/band-addons-section.tsx`: Selectable add-on cards with price and selected state.
- `src/features/band-details/components/band-customize-summary.tsx`: Live summary for selected songs, selected add-ons, and add-ons total.
- `src/features/band-details/data/band-customize-content.ts`: Static song/add-on content and dedication max length.
- `src/features/band-details/types/band-details.types.ts`: Shared band detail and customize type contracts.

## Improvements
- Used semantic controls: buttons for song/add-on selection and play toggles, label-wrapped file input, textarea with counter.
- Added keyboard/focus-visible styles on interactive controls and CTA.
- Kept RTL-aware layout and `dir="rtl"` on page roots.
- Avoided fixed canvas heights and absolute-positioned content from the CSS dump; used responsive grid/flex layout.
- Preserved existing app patterns: feature slice, lazy routes, Reveal, i18n keys, Tailwind utilities.
- Made uploaded custom audio actually playable; preset tracks remain visual-only as a clear, low-risk fallback.

## Known Limitations
- Figma MCP was unavailable due to plan/rate limit; implementation is based on user-provided CSS/spec dumps and existing project patterns, not live Figma node inspection.
- The customize step uses static song/add-on content for now; per-band customization data is not modeled beyond the existing band detail.
- Preset songs have visual play state only; no real audio assets are bundled. “Other” supports user-uploaded audio playback in-browser.
- Occasion page now satisfies existing form/pricing tests and opens the confirm popup; backend submission/persistence is not connected. Confirm submit is preview-only (closes dialog).
- Booking/calendar selections on the band details page remain static/visual; no backend booking flow or persisted state exists.
- `leiali-al-sham` has the most specific authored band-detail content. Other package bands use the shared fallback detail template until band-specific content is authored.
- Validation passed: `npm run lint`, `npm run typecheck`, `npm run test` (9 files, 61 tests), `npm run build`. Browser checks confirmed the home and package card hover states keep the card size fixed, hide the details, zoom the image, and show “عرض التفاصيل”; home card detail routes were also smoke-checked.
- Updated `src/features/band-details/pages/band-occasion-page.test.tsx` third case to reflect the new requested behavior (confirm button opens dialog) instead of the old "not connected" status message.