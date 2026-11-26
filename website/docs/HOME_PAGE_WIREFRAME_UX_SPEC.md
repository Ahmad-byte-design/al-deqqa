# Home Page UX Specification — Music & Event Booking Platform

> **Purpose:** This document translates the supplied Arabic home-page wireframe into an implementation-ready UX specification for the React frontend. Follow the wireframe's content hierarchy, section order, layout relationships, and interaction intent. Do not invent additional homepage sections or change the main user journey without a clear reason.
>
> **Visual constraint:** The website UI must use **black, white, and neutral grays only**. The supplied reference image contains burgundy, cream, and gold, but those colors are **not** part of the implementation palette. Real event photography may retain its natural colors unless the product owner later requests monochrome photography.

---

## 1. Product Context

The platform helps people in Syria discover music bands and traditional performers, explore their work, choose a ready-made package or build an event arrangement, and make a reservation.

The public home page has one primary job: help a visitor understand the service quickly and move toward one of three actions:

1. **Design an event** — build a suitable arrangement by choosing the needed performers/services.
2. **Browse ready-made packages** — start from a prepared package instead of configuring everything.
3. **Ask for help** — contact the team when the visitor is unsure what to choose.

The home page should also establish confidence through clear service benefits and real examples of performances.

### Audience and language

- The initial market is Syria.
- Arabic is the default language.
- The initial experience is Arabic and RTL (`lang="ar"`, `dir="rtl"`).
- Write natural, understandable Arabic copy. Keep wording configurable so it can be refined without editing layout components.
- Do not assume a particular payment provider, booking policy, or backend endpoint.

---

## 2. Experience and UX Principles

- **Clarity first:** visitors should understand what the platform offers and what to do next without reading long paragraphs.
- **Three clear paths:** custom event design, ready-made packages, and human assistance must be easy to distinguish.
- **Trust before commitment:** show practical benefits and authentic performance moments before asking visitors to make a reservation.
- **Consistent actions:** repeated calls to action should lead to the same destination and preserve the visitor's progress where applicable.
- **RTL by design:** the layout must be designed for Arabic reading direction, not merely mirrored at the end.
- **Responsive behavior:** preserve the content hierarchy on mobile rather than shrinking the desktop layout.
- **Accessible interaction:** every action must work with keyboard, touch, and assistive technologies.
- **No fake data:** do not invent real user counts, member counts, orders, reviews, verified status, or performance claims.

---

## 3. Public Layout

The public pages share one application shell. The home page content must not implement its own duplicate header or footer.

Conceptual structure:

```text
PublicLayout
├── PublicHeader
├── main
│   └── Outlet
│       └── HomePage
│           ├── HeroSection
│           ├── BenefitsStrip
│           ├── StartingOptionsSection
│           ├── AssistanceCTASection
│           └── WeddingMomentsSection
└── PublicFooter
```

Recommended React structure:

```tsx
function PublicLayout() {
  return (
    <>
      <PublicHeader />
      <main>
        <Outlet />
      </main>
      <PublicFooter />
    </>
  );
}
```

**Semantic requirement:** only the public layout should render the page-level `<main>`. `HomePage` should render its sections (`<section>`, headings, lists, etc.) and must not add a second nested `<main>`.

### Public header behavior

- Header is shared by public routes such as Home, About Us, and Packages.
- Keep navigation and primary actions visible and understandable.
- Do not duplicate the header inside each page.
- A sticky header is not explicitly specified by the wireframe. Do not make it sticky unless the current product behavior or owner asks for it; if implemented, ensure it does not cover anchor targets or content.

---

## 4. Header

### Structure shown in the wireframe

The header is a single horizontal navigation row with three logical groups:

1. **Brand:** logo/wordmark.
2. **Primary navigation:**
   - الرئيسية — Home
   - من نحن — About Us
   - باقات جاهزة — Ready-made Packages
3. **Action area:**
   - صمم مناسبة — Design an Event (primary action)
   - حجوزاتي — My Reservations (secondary action, calendar icon)

In RTL, the logo is at the right, navigation sits in the middle, and action buttons sit toward the left, following the supplied composition.

### Header interactions

- Logo navigates to Home.
- Home navigation item navigates to `/`.
- About Us navigates to the About page route. If that page is not implemented yet, keep the link target explicit and do not silently send it to an unrelated page.
- Ready-made Packages navigates to the packages listing route.
- Design an Event starts the event customization flow.
- My Reservations opens the visitor's reservations area.

### Authentication-aware behavior

Preserve the product requirement that account access depends on authentication:

- Authenticated visitor: provide access to their profile/account.
- Guest visitor: provide a Login action.
- Keep **Design an Event** and **My Reservations** as the two prominent actions shown in this wireframe. The account action may be a compact account control/menu or be placed in the responsive navigation, rather than introducing a third visually dominant CTA.
- Do not make My Reservations appear to reveal private booking data to a guest. For guests, route to the appropriate login/lookup flow and explain what is needed.

### Responsive behavior

- On tablet/mobile, collapse the primary navigation into an accessible menu.
- Keep the logo visible.
- Keep the most important action reachable without forcing horizontal scrolling.
- Do not allow the two desktop action buttons to overflow the viewport.
- Menu open/close state must be keyboard accessible, have a clear accessible name, and close on Escape.

---

## 5. Home Page Sections

The order below follows the supplied wireframe exactly.

### Section 1 — Hero

**Purpose:** communicate the emotional value of the service and immediately offer the custom-event path.

#### Content hierarchy

- A large event/performance photograph.
- A prominent Arabic headline. The reference copy is: **«كل فرح إله طابع»**.
- A short supporting paragraph explaining that the platform helps create a celebration that matches the visitor's vision. The wireframe refers to Levantine/Arabic atmosphere and a personal celebration; final wording should remain editable.
- Two actions:
  - Primary: **صمم مناسبتك** — Design your event.
  - Secondary: **انضم إلينا** — Join us.

#### Composition

- Desktop: image on the left side of the page and text/actions on the right, as shown in the reference.
- The text block should be visually dominant enough to read over the page background; do not place essential text over a busy part of the photograph.
- The image should communicate a real celebration and live traditional music, similar in subject to the reference image (a performer playing a frame drum at a wedding with guests in the background).
- Keep the hero focused. Do not add a search form, statistics, or additional actions unless explicitly requested.

#### Behavior

- **صمم مناسبتك** navigates to the event builder/customization flow.
- **انضم إلينا** starts the band/performer registration or join flow. If joining is not yet implemented, link to a clearly identified waitlist/contact route rather than a dead button.
- Both actions must have clear focus, hover, pressed, and disabled states where relevant.

#### Responsive behavior

- On narrow screens, stack the content and image in a sensible order. Prefer headline and actions before the image if it improves the first-screen task clarity; do not crop the subject's face or instrument.
- Buttons may stack vertically or wrap, but must remain easy to tap.
- Keep the headline readable without excessive line breaks.

---

### Section 2 — Benefits Strip

**Purpose:** provide a quick trust/value summary immediately below the hero.

The supplied wireframe shows a horizontal strip with **four benefit items**, each pairing a small icon with a short label. This is a benefits strip, not a numerical statistics bar.

Items shown:

1. **مواعيد مرنة وحجز آمن** — Flexible dates and secure booking (calendar icon).
2. **أجواء أصيلة ومميزة** — Authentic and distinctive atmosphere (sparkle icon).
3. **فرق موثوقة ومحترفة** — Trusted and professional bands (shield/check icon).
4. **دعم ومتابعة دائمة** — Ongoing support and follow-up (headset icon).

#### Behavior and content rules

- These are explanatory value propositions, not clickable cards unless a real destination/action is defined.
- Keep each label short enough to scan.
- Use icons as supporting cues; labels must carry the meaning independently.
- Do not present unsupported guarantees. For example, use “secure booking” only if the platform's actual process supports it.

#### Responsive behavior

- Desktop: four items in one row with clear separation.
- Tablet: two columns or a wrapping row.
- Mobile: two columns or a compact vertical list; avoid tiny text and narrow tap targets.
- Separators must not create visual clutter or be announced as meaningful content to screen readers.

---

### Section 3 — Starting Options: “كيف حابب تبلش؟”

**Purpose:** let visitors choose between a custom event and a ready-made package.

Section heading from the wireframe: **«كيف حابب تبلش؟»**

Display two large horizontal option cards side by side on desktop.

#### Option A — صمم

- Represents a custom event configuration.
- Image subject: close-up of a traditional musician playing an oud, similar to the right-hand card in the wireframe.
- Heading: **صمم**.
- Supporting copy: explain that visitors can choose the band, performers, and details to suit their event.
- CTA: **صمم مناسبتك**.
- Destination: event customization flow.

#### Option B — باقات جاهزة

- Represents prepared packages for people who prefer a quicker starting point.
- Image subject: a traditional dabke group performing, similar to the left-hand card in the wireframe.
- Heading: **باقات جاهزة**.
- Supporting copy: explain that complete packages are available for different event types or needs.
- CTA: **تصفح الباقات** (the reference button wording is close to “تصفح الباقات”).
- Destination: ready-made packages listing.

#### Composition and content hierarchy

- Both cards have comparable visual weight; neither should look like a disabled or secondary option.
- Each card contains a strong image region and a readable information/action region.
- The reference uses an angled division between image and text. This diagonal treatment is optional; preserve the clear image/content split without making the content difficult to read or the layout fragile.
- Use a clear heading, short paragraph, and one obvious action per card.
- The entire card may be clickable only if that behavior is made accessible and does not conflict with its CTA. A single semantic link wrapping the card is preferable to nested interactive elements.

#### Responsive behavior

- Desktop: two cards in one row.
- Tablet/mobile: stack cards vertically, preserving the order and each card's image/text relationship.
- Avoid text overlay on photographs if contrast cannot be guaranteed.

---

### Section 4 — Assistance CTA: “محتار؟ منساعدك”

**Purpose:** provide a human-help route for visitors who do not know which band, package, or arrangement is suitable.

#### Content shown

- Headline: **«محتار؟ منساعدك»**.
- Short supporting line inviting the visitor to explain their event so the team can help choose an appropriate option.
- Headset/support icon.
- CTA: **تواصل معنا**.
- A decorative/supporting image panel on the left, showing a welcoming local architectural/event-related scene (the reference uses a stone arch with flowers).

#### Behavior

- CTA navigates to Contact Us or opens the established contact channel.
- Do not invent a phone number, WhatsApp account, or social account. Read contact details from configured content/settings.
- If contact opens an external app/site, use a clear accessible label and safe external-link behavior.

#### Composition

- A wide horizontal banner beneath the two starting-option cards.
- Supporting image on the left; copy and action on the right/center, following RTL composition.
- The help message must feel like a helpful alternative, not a third competing primary workflow.

#### Responsive behavior

- On mobile, stack the image and text/action or remove only the decorative image if space is constrained.
- Keep the contact CTA visible without requiring the user to scroll inside the banner.

---

### Section 5 — Wedding Moments Gallery: “لحظات من الأفراح”

**Purpose:** demonstrate the atmosphere, variety, and cultural relevance of performances through photography.

Section heading: **«لحظات من الأفراح»**.

The reference displays five image cards in a horizontal row, each with a caption.

Categories/captions shown (right-to-left in the reference):

1. **رقة شامية** — a Syrian/Levantine performance moment; reference image shows a woman performer with a frame drum.
2. **دبكة أردنية** — a Jordanian dabke group performing.
3. **لحظة دخول** — a wedding entrance moment with the couple.
4. **غناء حي** — a live singer performing.
5. **وصلة طبل** — a drum/percussion performance.

These labels are examples from the supplied wireframe. Keep the gallery data-driven so the product owner can revise category names and images without restructuring the component.

#### Gallery behavior

- This is a photo gallery carousel/slider, not a band discovery result list.
- Each item presents an image and a short caption.
- Desktop: show all five cards in one row when the viewport allows, matching the reference.
- Smaller screens: allow horizontal swipe/drag and provide visible previous/next controls when appropriate.
- Keep the reading and focus order consistent with RTL.
- Do not autoplay by default. If autoplay is later requested, provide pause controls and respect `prefers-reduced-motion`.
- If cards link to a gallery/category page, make the destination explicit. Otherwise keep them as non-interactive visual examples; do not add fake navigation.
- Provide meaningful Arabic alt text describing the image. If the caption already fully conveys the image, avoid redundant alt text where the image is decorative.

#### Responsive behavior

- Desktop: five visible cards if there is enough room.
- Tablet: show fewer cards with carousel controls or swipe.
- Mobile: show approximately one card plus a visible portion of the next card to signal horizontal scrolling; ensure keyboard and screen-reader users have an equivalent way to navigate.
- Keep image aspect ratios consistent and crop with care. Do not crop faces, instruments, or the central action.

---

### Section 6 — Footer

The footer is required by the earlier public-layout requirement, but **it is not visible in the supplied wireframe**. Treat the following as a restrained structural recommendation, not as content confirmed by the image.

Suggested groups:

- Brand/logo and a short platform description.
- Main navigation: الرئيسية، من نحن، باقات جاهزة.
- Useful links: تواصل معنا، حجوزاتي, and relevant policies when those pages exist.
- Verified contact/social links from project configuration.
- Copyright statement.

Do not invent address, phone number, email, social handles, legal company details, or policy URLs. Do not add a large newsletter form or many unrelated links unless requested.

---

## 6. Navigation and User Journey Summary

The home page should support these simple journeys:

```text
Visitor
  ├── Design an event
  │     └── Event customization flow
  │
  ├── Browse ready-made packages
  │     └── Packages listing
  │
  ├── Ask for help
  │     └── Contact flow/channel
  │
  ├── My Reservations
  │     └── Reservation list or guest sign-in/lookup flow
  │
  └── Join us
        └── Band/performer registration flow
```

The header, hero, and custom-event card may all lead to the same event customization destination. This repetition is intentional: it gives users more than one opportunity to start the main task.

---

## 7. Monochrome UI Direction — Mandatory

The supplied image is a layout/content reference only. It must **not** be used as the color reference.

### Allowed UI palette

Use only neutral grayscale values for interface surfaces, text, controls, borders, icons, and focus states. Example tokens (adjust for contrast/accessibility, but stay neutral):

```css
:root {
  --color-background: #ffffff;
  --color-surface: #f5f5f5;
  --color-surface-muted: #eeeeee;
  --color-border: #d4d4d4;
  --color-text: #111111;
  --color-text-muted: #555555;
  --color-control: #111111;
  --color-control-text: #ffffff;
  --color-focus: #404040;
}
```

### Do not use

- Burgundy, wine, maroon, red, or pink UI colors.
- Cream, beige, gold, or yellow UI colors.
- Bright accent colors or colored gradients.
- Colored icon treatments or decorative color accents.

### Photography

- The restriction is for **UI colors**. Real photos may remain naturally colored to preserve the authentic feeling of weddings, performers, costumes, and instruments.
- Do not apply a burgundy/cream tint, colored overlay, or brand-colored gradient to the photos.
- If image treatments are needed for legibility, use neutral black/white overlays sparingly and never obscure the subject.

### UI contrast

- Primary buttons: black/dark neutral surface with white text, or another accessible grayscale treatment.
- Secondary buttons: white/transparent surface with dark text and a neutral border.
- Text and controls must meet WCAG contrast requirements.
- Focus indicators must be clearly visible in grayscale; do not remove outlines without an equivalent replacement.

---

## 8. Image Sourcing and Asset Handling

Use real, relevant performance/event photographs. The supplied wireframe is a reference for subjects and composition, not an asset source to copy into production.

### Image subjects to find

- Hero: Syrian/Levantine wedding performer playing a frame drum, with a joyful celebration in the background.
- Custom design card: close-up of an oud being played by a traditional musician.
- Ready-made package card: dabke dancers performing as a group.
- Assistance banner: local stone arch/architecture with flowers or a similarly welcoming event setting.
- Gallery: Syrian/Levantine music, Jordanian dabke, wedding entrance, live singer, drum/percussion performance.

Google Images may be used to **discover** candidate images, but it is not the image source and does not grant reuse permission. Open the original hosting page and verify that the image is licensed for the intended use or obtain permission. Prefer assets with clear reuse terms (for example, suitable Creative Commons licenses or stock sites whose terms allow the intended use). Do not remove watermarks or use images with unclear licensing.

### Asset implementation

- Store selected, approved assets under a clear static path such as `public/images/home/` or the project's existing asset convention.
- Use descriptive filenames, for example `hero-wedding-drummer.webp` and `gallery-live-singer.webp`.
- Prefer optimized WebP/AVIF assets with sensible dimensions and compression.
- Do not hotlink Google Images thumbnails or rely on fragile third-party image URLs.
- Add meaningful alt text in Arabic where images convey content; use empty alt text for purely decorative images.
- Set image dimensions or aspect ratios to reduce layout shift.
- Lazy-load below-the-fold images. Do not lazy-load the hero image if it is the page's primary LCP image; use appropriate eager/high-priority loading instead.
- Keep image source/credit/license information in a small asset manifest or documentation file when required by the license.

Suggested discovery queries:

- `Syrian wedding traditional drummer frame drum`
- `Syrian dabke wedding dancers`
- `Levantine oud musician close up`
- `Arabic wedding live singer performance`
- `Jordanian dabke group wedding`
- `Middle Eastern wedding entrance couple`
- `Syrian wedding traditional percussion musicians`

---

## 9. Feature-Based React Architecture

Keep the public shell separate from the home-page business feature. The header/footer belong to the shared public application shell; the five homepage sections belong to the `home` feature.

Suggested structure:

```text
src/
├── app/
│   ├── layouts/
│   │   └── PublicLayout.tsx
│   └── router/
│       └── public.routes.tsx
│
├── features/
│   └── home/
│       ├── components/
│       │   ├── HeroSection.tsx
│       │   ├── BenefitsStrip.tsx
│       │   ├── StartingOptionsSection.tsx
│       │   ├── StartingOptionCard.tsx
│       │   ├── AssistanceCTASection.tsx
│       │   ├── WeddingMomentsSection.tsx
│       │   └── WeddingMomentsCarousel.tsx
│       ├── data/
│       │   └── home-content.ts
│       ├── pages/
│       │   └── HomePage.tsx
│       ├── types/
│       │   └── home.types.ts
│       └── index.ts
│
└── shared/
    └── components/
        └── public-navigation/
            ├── PublicHeader.tsx
            ├── PublicFooter.tsx
            └── MobileNavigation.tsx
```

Adapt the paths to match the existing project conventions. Do not duplicate files if equivalent components already exist.

### Ownership rules

- `PublicLayout`: composes the public header, page-level `<main>`/`<Outlet />`, and footer.
- `PublicHeader` and `PublicFooter`: shared across public routes; do not place them inside `HomePage`.
- `HomePage`: composes the homepage sections in the specified order.
- `features/home/components`: homepage-specific sections and their smaller subcomponents.
- `features/home/data/home-content.ts`: static/configurable copy, benefit items, card content, gallery labels, and approved image paths.
- `shared/components`: only generic components that are reusable beyond the home feature.

Avoid creating a separate feature for every visual section. These sections are part of the Home feature, not independent business domains.

### Composition example

```tsx
export function HomePage() {
  return (
    <>
      <HeroSection />
      <BenefitsStrip />
      <StartingOptionsSection />
      <AssistanceCTASection />
      <WeddingMomentsSection />
    </>
  );
}
```

---

## 10. Interaction, Accessibility, and Quality Requirements

- Use semantic landmarks and a logical heading hierarchy (`h1` for the hero headline, then `h2` for each section).
- All links and buttons must have meaningful Arabic accessible names.
- Use links for navigation and buttons for actions; do not use clickable `div` elements.
- Provide visible keyboard focus states.
- Ensure the mobile navigation can be operated with keyboard and screen readers.
- Carousel controls must have accessible names such as “الصورة السابقة” and “الصورة التالية”.
- Support touch swipe without making swipe the only way to navigate.
- Respect `prefers-reduced-motion` and avoid unnecessary animated entrances or autoplay.
- Do not use motion that delays access to the main content or calls to action.
- Ensure interactive elements have comfortable touch targets.
- Keep page content usable at 200% zoom and on narrow screens.
- Use descriptive loading/error/empty states if any home-page data is fetched from an API.
- If the homepage content is static initially, keep it in local feature data rather than creating fake API calls.

---

## 11. Data and Backend Boundaries

The wireframe does not define backend APIs. Do not invent endpoints or response shapes.

Initially, the homepage may use local typed content for:

- Benefits list.
- Starting-option cards.
- Gallery items and image paths.
- CTA labels and route destinations.

If a later backend provides dynamic gallery items, statistics, or featured content, integrate them through the relevant feature API and TanStack Query. Do not put server-owned data into a Zustand store.

Do not add the numeric users/members/orders statistics bar from the earlier idea to this implementation unless the product owner requests it again. The supplied wireframe shows a **four-item benefits strip** in that position.

---

## 12. Acceptance Criteria

The implementation is considered aligned with this specification when:

1. Public routes render the shared header, one page-level main region, and footer.
2. The header contains the brand, three navigation links, Design an Event, and My Reservations actions, with account access handled according to authentication state.
3. The homepage sections appear in this exact order:
   - Hero
   - Four-item benefits strip
   - “كيف حابب تبلش؟” with custom design and ready-made package cards
   - “محتار؟ منساعدك” assistance CTA
   - “لحظات من الأفراح” five-item photo gallery/carousel
4. Hero actions lead to the custom-event flow and join/registration flow.
5. The two starting-option cards lead to the correct destinations.
6. The assistance CTA opens the configured contact path.
7. The gallery works on desktop, tablet, and mobile and is accessible without swipe.
8. The visible UI palette uses only black, white, and neutral grays.
9. Event photographs may retain natural colors and are licensed/approved for use.
10. Arabic RTL behavior is correct across navigation, spacing, card order, text alignment, icons, and carousel navigation.
11. The layout remains usable on mobile and does not introduce horizontal page overflow.
12. The page does not contain invented statistics, fake reviews, unsupported guarantees, or nonfunctional buttons.
13. The shared header/footer are not duplicated inside the Home feature.
14. The feature structure follows the existing Feature-Based Architecture without unnecessary abstractions.

---

## 13. Instructions to the AI Implementation Agent

1. Inspect the existing React project before changing files. Preserve the installed stack, conventions, package manager, and working configuration.
2. Read this entire specification and use the supplied wireframe as the source of truth for homepage composition.
3. Implement the public shell and homepage sections in the specified order.
4. Keep the UX and content hierarchy faithful to the wireframe. Do not invent additional homepage sections.
5. Use monochrome UI colors only: black, white, and neutral grays. Do not copy the burgundy/cream/gold colors from the reference image.
6. Use approved real photography. Google Images can be used for discovery only; verify the original source and reuse permission before committing assets.
7. Use feature-based organization. Keep public navigation/layout shared and homepage sections inside `features/home`.
8. Use the existing routing, Axios, TanStack Query, Zustand, Zod, and animation conventions where applicable. Do not add libraries without a concrete need.
9. Do not implement backend behavior, fake data, authentication, payment, or reservation logic beyond wiring buttons to existing routes/flows.
10. If a destination route does not exist yet, create a clear route placeholder only if consistent with the current app architecture, or document the missing destination. Do not leave a button pointing to `#`.
11. Verify RTL, keyboard access, responsive behavior, carousel behavior, reduced motion, and contrast.
12. Run the available lint, type-check, tests, and production build. Report actual command results; do not claim checks passed unless they did.

### Final report required

At the end, report:

- Files created/updated.
- Final relevant folder structure.
- Routes and CTA destinations used.
- Image sources and license notes.
- Responsive behavior implemented.
- Accessibility and RTL checks performed.
- Color tokens used.
- Lint/type-check/test/build results.
- Any routes, content, or backend integrations still missing.
