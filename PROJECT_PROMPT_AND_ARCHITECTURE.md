# SafarVeda — Master Build Prompt & Complete Architecture Specification

> Reusable technical blueprint, library inventory, design system, and ready-to-copy AI/developer prompt describing the entire **SafarVeda** multi-page India travel platform.

---

## 1. Ready-to-Copy Master Prompt

Use the prompt below to recreate, pitch, or extend this exact website with any AI coding assistant or senior engineering team:

```text
Act as a Senior Next.js UI/UX & Full-Stack Frontend Architect.

Build a luxury editorial, multi-page India travel website named "SafarVeda"
(tagline: "Explore • Plan • Travel" — Private India Journeys & Chauffeur Fleet),
inspired by the private heritage touring philosophy of indiakarni.com.

### Core Business Rules
1. Showcase destinations across ALL regions of India:
   - Rajasthan, North India (Golden Triangle & Varanasi), South India (Kerala),
     Himalayas & Ladakh, West India (Gujarat & South Goa), Central India
     (Tiger Reserves), Northeast India (Meghalaya & Kaziranga), and East India
     (Odisha & Konark).
2. Showcase curated multi-day tour packages with day-by-day timelines, route
   pills, inclusions, exclusions, pace, and best season — STRICTLY NO PUBLIC
   PRICING OR CURRENCY SYMBOLS anywhere. Every package is inquiry-only.
3. Include a dedicated Chauffeur-Driven Car Rental page featuring Sedans
   (Toyota Etios), SUVs/MPVs (Toyota Innova Crysta, Hycross Hybrid), Luxury
   Vans (Force Urbania, Maharaja Tempo Traveller 1x1), and Deluxe/Volvo Touring
   Coaches, with passenger/luggage specs, safety highlights, popular outstation
   routes, category filter tabs, and inline modal inquiry — NO pricing tariffs.
4. Use rich mock data + real RESTful mock API Route Handlers (`/api/v1/*`) behind
   a single environment-variable base URL switch (`NEXT_PUBLIC_API_BASE_URL`) so
   attaching a real backend later requires ZERO page or UI component changes.

### Tech Stack & Libraries
- Framework: Next.js 16 (App Router, Turbopack), React 19, TypeScript 5.9 (strict)
- Styling: Tailwind CSS v4 (`@tailwindcss/postcss`) + `clsx` + `tailwind-merge`
- Animation: `framer-motion` (parallax hero, scroll progress bar, staggered
  reveals, animated popovers/accordions/modals, curtain global preloader)
- Icons: `lucide-react` + crisp inline SVG social brand glyphs (Instagram,
  Facebook, YouTube, LinkedIn, WhatsApp)
- Forms & Validation: `react-hook-form`, `@hookform/resolvers`, `zod` v4
  (shared client + server schema, `mode: "onTouched"`, strict validation on
  every field including phone digits 10-15, letters-only name, required
  State/City/Travel Date/Message)
- Custom UI Controls (NO native `<select>` or `<input type="month">`):
  - Custom animated `CustomSelect` popover (optional live search, descriptions,
    leading icons, invalid state, keyboard Escape/click-outside)
  - Custom `CalendarPicker` using `react-day-picker` v10 + `date-fns` v4
    (supports both Exact Date calendar and Flexible Month grid, past dates disabled)
  - Cascading `LocationPicker` using `country-state-city` v3 served via cached
    API routes (`/api/v1/locations/*`) to keep the client bundle tiny.
    Country is ALWAYS defaulted silently to "India" (no country dropdown in UI;
    only State* -> City*).

### Visual Design System
- Aesthetic: Luxury editorial heritage magazine (warm, calm, generous spacing)
- Palette:
  - Ivory canvas: `#FBF8F3`
  - Soft Sand: `#F4EEE4` / Deep Sand: `#E7DDCE`
  - Ink charcoal: `#171412` / Soft Ink: `#3A342E` / Muted: `#665D54`
  - Terracotta accent: `#B8512A` (dark `#973F1E`)
  - Peacock Teal secondary: `#164E54` (dark `#0F393D`)
  - Antique Brass highlight: `#C49A4F`
  - Hairline border: `#E4DBD0`
- Fonts (`next/font/google`, `display: "swap"`):
  - Headings / editorial serif: `Cormorant Garamond` (400, 500, 600, 700, italic)
  - Body / UI sans: `Plus Jakarta Sans` (400, 500, 600, 700)
- Brand assets in `public/`:
  - Trimmed `public/logo.svg` (`1317x454`, rendered via `<Image unoptimized />`)
    sized prominently in Header (`h-11 sm:h-14`), Footer (`h-16 sm:h-[72px]`),
    GlobalLoader (`h-20 sm:h-24`), and Loading state (`h-16 sm:h-20`).
  - Favicons & manifest icons: `safar-veda-favicon.ico`,
    `safar-veda-icon-16/32/48/64/128/180/192/256/512.png`, `safar-veda-icon.svg`.

### Pages & Layout Requirements
1. Global Layout:
   - `GlobalLoader`: Full-screen dark editorial curtain with logo card & progress
     rail that waits for BOTH `window.load` and `document.fonts.ready` (with
     520ms min display and 3.2s safety timeout), plus matching `loading.tsx`.
   - `ScrollProgress`: Top hairline gradient progress bar tied to scroll.
   - `SiteHeader`: Fixed header — transparent over Home hero (logo inside subtle
     ivory pill for contrast) and solid frosted ivory on scroll/subpages.
     Mobile drawer with animated links.
   - `SiteFooter`: 4-column dark footer with large logo card, regions,
     journeys/fleet links, Jaipur desk contact, 5 circular social icons with
     brass hover (Instagram, Facebook, YouTube, LinkedIn, WhatsApp), and bottom
     bar containing copyright on left + 4 Legal page links on right.
2. Compact Panoramic Subpage Banners (`PageBanner`):
   - Every subpage (`/destinations`, `/packages`, `/car-rental`, `/journal`,
     `/about`, `/contact`, `/inquiry`, and all legal pages) starts with a wide,
     short-height (`min-h-[260px] sm:min-h-[310px]`) `1920x540` panoramic image
     banner with layered dark scrim, brass hairline bottom border, eyebrow,
     serif headline, and description.
3. Multi-Page Routes:
   - `/` (Home — ISR 1h): Parallax hero with floating quick-explorer bar
     (`CustomSelect` + `CalendarPicker`), 8-region Atlas, featured packages,
     dark peacock fleet preview, Why Choose Us (+ trust stats), Testimonials
     carousel, Journal preview, FAQ accordion, CTA banner.
   - `/destinations` (SSR + live `/api/v1/destinations` search/region pills)
   - `/destinations/[slug]` (SSG + ISR 1h): hero, quick facts, highlights,
     local experiences, specialist tip, sticky inquiry card, related packages.
   - `/packages` (SSR + live `/api/v1/packages` search/region/pace/duration)
   - `/packages/[slug]` (SSG + ISR 1h): hero, specs bar, route pills,
     day-by-day timeline, inclusions/exclusions, sticky inquiry card (no price).
   - `/car-rental` (ISR 1h): category filter tabs, vehicle cards, inline
     `InquiryModal`, popular outstation routes, inline chauffeur inquiry form.
   - `/journal` (ISR 1h) & `/journal/[slug]` (SSG + ISR 1h).
   - `/about` (ISR 1h): story, stats, commitments, Mission & Vision (with 4
     core values), Why Choose Us, CTA banner.
   - `/contact` (ISR 1h): Jaipur desk contact cards, WhatsApp link, inquiry
     form, FAQ accordion.
   - `/inquiry` (SSR `force-dynamic`): pre-fills `type`, `item`, `name` from URL
     query params.
   - Legal Pages (ISR/Static) — `/privacy-policy`, `/terms`,
     `/cancellation-policy`, `/disclaimer` — using a 2-column executive layout:
     left sticky "On This Page" Table of Contents with live `IntersectionObserver`
     scroll-spy + support card, right numbered white cards with crisp bullets.

### SEO, Security & Production Readiness
- Dynamic `sitemap.ts` (all static, legal, destination, package & journal URLs)
- `robots.ts` (allows `/`, disallows `/api/`)
- `manifest.ts` (uses real `192x192` & `512x512` icons)
- `opengraph-image.tsx` (branded 1200x630 dynamic OG image)
- JSON-LD structured data (`TravelAgency`, `TouristDestination`, `TouristTrip`,
  `AutoRental`, `FAQPage`, `Article`, `BreadcrumbList`)
- `not-found.tsx`, `error.tsx`, `loading.tsx`, `.env.example`, `README.md`
- Security & caching headers in `next.config.ts` (`X-Content-Type-Options`,
  `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, immutable image
  cache headers, AVIF/WebP image optimization)
- Accessibility: skip link, `aria-label`/`role="alert"`, focus rings,
  `prefers-reduced-motion` support.
```

---

## 2. Exact Tech Stack & Installed Libraries

Source of truth: [package.json](file:///d:/work/Projects/indiatravel/package.json)

### Runtime Dependencies

| Package | Version | Purpose |
|---|---|---|
| `next` | `^16.5.3` | App Router, Turbopack, SSG/ISR/SSR, Route Handlers, `next/image`, `next/font`, metadata & OG APIs |
| `react` / `react-dom` | `^19.3.1` | Core UI runtime (Server & Client Components) |
| `framer-motion` | `^15.0.3` | Parallax hero, `ScrollProgress`, `Reveal`/`StaggerGrid`, `GlobalLoader` curtain, accordions, modals, dropdown/calendar popovers |
| `lucide-react` | `^1.95.0` | Crisp consistent UI iconography |
| `react-hook-form` | `^7.94.0` | Performant form state, `Controller` integration, `useWatch`, `onTouched` validation |
| `@hookform/resolvers` | `^7.0.25` | Connects Zod schema directly to React Hook Form |
| `zod` | `^4.6.7` | Shared client & server validation schema (`src/lib/validation/inquiry.ts`) |
| `country-state-city` | `^3.2.1` | Real Indian States & Cities dataset (served through cached API routes to avoid client bundle bloat) |
| `react-day-picker` | `^10.0.3` | Accessible calendar engine inside `CalendarPicker` |
| `date-fns` | `^4.4.0` | Safe date formatting, comparison (`isBefore`, `startOfDay`), and parsing |
| `clsx` | `^2.1.1` | Conditional class concatenation |
| `tailwind-merge` | `^3.7.3` | Conflict-free Tailwind class merging inside `cn()` |

### Development Dependencies

| Package | Version | Purpose |
|---|---|---|
| `typescript` | `^5.9.3` | Strict static typing across app, API, and data contracts |
| `tailwindcss` / `@tailwindcss/postcss` | `^4.3.5` | CSS-first `@theme inline` design tokens & utilities |
| `eslint` | `^9.39.0` | Code linting runtime |
| `eslint-config-next` | `^16.5.3` | Native flat config (`core-web-vitals` + `typescript`) |
| `@types/node` | `^22.15.0` | Node.js type definitions |
| `@types/react` / `@types/react-dom` | `^19.3.0` | React 19 type definitions |

---

## 3. System Architecture & Data Flow

```mermaid
flowchart LR
  UI["App Router Pages\n& Client Components"] --> SVC["src/lib/api/services.ts"]
  SVC --> CFG["src/lib/api/config.ts\n(NEXT_PUBLIC_API_BASE_URL)"]
  CFG -->|"Empty (default)"| MOCK["src/lib/api/mock-adapter.ts\n+ /api/v1/* Route Handlers"]
  CFG -->|"Set to live URL"| EXT["External Production Backend\n(Zero UI Changes)"]
  MOCK --> DATA["src/data/*.ts\n(Zero Pricing)"]
  LOC["/api/v1/locations/*"] --> CSC["country-state-city\n(Server-Only Bundle)"]
```

### One-Line Future Backend Swap

In `.env.local` (copied from [.env.example](file:///d:/work/Projects/indiatravel/.env.example)):

```env
NEXT_PUBLIC_SITE_URL=https://your-domain.com
NEXT_PUBLIC_API_BASE_URL=https://api.your-domain.com
API_BASE_URL=https://api.your-domain.com
NEXT_PUBLIC_REVALIDATE_SECONDS=3600
```

When `NEXT_PUBLIC_API_BASE_URL` is blank, server components read cleanly from `mock-adapter.ts` (guaranteeing zero build-time failures during SSG) while client components call the live Next.js `/api/v1/*` Route Handlers.

---

## 4. Complete Route & Rendering Strategy (`53` Built Routes)

| Route | Strategy | Purpose |
|---|---|---|
| `/` | Static + ISR (`1h`) | Homepage editorial showcase |
| `/destinations` | SSR (dynamic) | Filterable All-India destination directory (`?region=`) |
| `/destinations/[slug]` | SSG + ISR (`1h`) | 12 pre-rendered destination guides |
| `/packages` | SSR (dynamic) | Filterable package directory (region, pace, duration, search) |
| `/packages/[slug]` | SSG + ISR (`1h`) | 10 pre-rendered itineraries (no pricing + sticky inquiry) |
| `/car-rental` | Static + ISR (`1h`) | Owned chauffeur fleet, routes, modal & inline inquiry |
| `/journal` | Static + ISR (`1h`) | Travel journal listing with category filters |
| `/journal/[slug]` | SSG + ISR (`1h`) | 5 pre-rendered editorial travel stories |
| `/about` | Static + ISR (`1h`) | Story, stats, commitments, Mission & Vision, Why Choose Us |
| `/contact` | Static + ISR (`1h`) | Jaipur desk contact cards, WhatsApp CTA, inquiry form, FAQ |
| `/inquiry` | SSR (`force-dynamic`) | Pre-filled inquiry page (`?type=&item=&name=`) |
| `/privacy-policy` | Static | Sticky-TOC legal page (6 sections) |
| `/terms` | Static | Sticky-TOC legal page (6 sections) |
| `/cancellation-policy` | Static | Sticky-TOC legal page (6 sections) |
| `/disclaimer` | Static | Sticky-TOC legal page (6 sections) |
| `/sitemap.xml` | Static | Dynamic sitemap including all detail & legal URLs |
| `/robots.txt` | Static | Crawling policy (`Disallow: /api/`) |
| `/manifest.webmanifest` | Static | PWA manifest pointing to real icons |
| `/opengraph-image` | Static | Dynamic `1200×630` branded OG card |
| `/api/v1/destinations` & `/[slug]` | Dynamic API | Filtered destinations & detail JSON |
| `/api/v1/packages` & `/[slug]` | Dynamic API | Filtered packages & detail JSON |
| `/api/v1/vehicles` & `/[slug]` | Dynamic API | Filtered fleet vehicles & detail JSON |
| `/api/v1/journal` & `/[slug]` | Dynamic API | Filtered articles & detail JSON |
| `/api/v1/content/home` | Dynamic API | Regions, testimonials, FAQs, stats, outstation routes |
| `/api/v1/inquiries` | Dynamic `POST` | Zod-validated inquiry submission (`201` w/ ref ID or `422` issues) |
| `/api/v1/locations/countries` | Cached API (`24h`) | Country list from `country-state-city` |
| `/api/v1/locations/states` | Cached API (`24h`) | States for `?country=IN` |
| `/api/v1/locations/cities` | Cached API (`24h`) | Cities for `?country=IN&state=RJ` |

---

## 5. Complete Folder Structure

```text
indiatravel/
├── public/
│   ├── logo.svg                                  # Trimmed brand logo (1317x454)
│   ├── safar-veda-full-logo-transparent.png      # Trimmed transparent PNG (1317x454)
│   ├── safar-veda-favicon.ico                    # Browser favicon
│   ├── safar-veda-icon.svg                       # SVG icon
│   ├── safar-veda-icon-{16..512}.png             # Multi-size PWA/Apple icons
│   ├── site.webmanifest
│   └── images/
│       ├── hero-india.jpg                        # Full-bleed homepage hero
│       ├── dest-*.jpg                            # 9 region/destination editorial photos
│       ├── about-hospitality.jpg
│       ├── journal-heritage.jpg
│       ├── fleet-innova.jpg
│       └── banners/                              # 8 panoramic 1920x540 section banners
│           ├── banner-destinations.jpg
│           ├── banner-packages.jpg
│           ├── banner-car-rental.jpg
│           ├── banner-journal.jpg
│           ├── banner-about.jpg
│           ├── banner-contact.jpg
│           ├── banner-inquiry.jpg
│           └── banner-legal.jpg
├── src/
│   ├── app/
│   │   ├── globals.css                           # Tailwind v4 tokens & base styles
│   │   ├── layout.tsx                            # Fonts, metadata, icons, GlobalLoader, header/footer
│   │   ├── loading.tsx / error.tsx / not-found.tsx
│   │   ├── sitemap.ts / robots.ts / manifest.ts / opengraph-image.tsx
│   │   ├── page.tsx                              # Home
│   │   ├── destinations/{page.tsx,[slug]/page.tsx}
│   │   ├── packages/{page.tsx,[slug]/page.tsx}
│   │   ├── car-rental/page.tsx
│   │   ├── journal/{page.tsx,[slug]/page.tsx}
│   │   ├── about/page.tsx
│   │   ├── contact/page.tsx
│   │   ├── inquiry/page.tsx
│   │   ├── privacy-policy/page.tsx
│   │   ├── terms/page.tsx
│   │   ├── cancellation-policy/page.tsx
│   │   ├── disclaimer/page.tsx
│   │   └── api/v1/...                            # 13 RESTful mock & location endpoints
│   ├── components/
│   │   ├── cards/                                # Destination, Package, Vehicle, Journal
│   │   ├── car-rental/fleet-browser.tsx
│   │   ├── destinations/destinations-browser.tsx
│   │   ├── forms/{inquiry-form.tsx,inquiry-modal.tsx}
│   │   ├── journal/journal-browser.tsx
│   │   ├── layout/
│   │   │   ├── global-loader.tsx                 # Wait-for-ready curtain loader
│   │   │   ├── legal-page-layout.tsx             # 2-col legal page template
│   │   │   ├── legal-toc-sidebar.tsx             # Sticky scroll-spy TOC + support card
│   │   │   ├── site-header.tsx
│   │   │   └── site-footer.tsx                   # Social icons + legal bottom bar
│   │   ├── motion/{reveal.tsx,scroll-progress.tsx}
│   │   ├── packages/packages-browser.tsx
│   │   ├── sections/                             # Hero, RegionExplorer, SignaturePackages,
│   │   │                                         # FleetPreview, WhyChooseUs, MissionVision,
│   │   │                                         # Testimonials, JournalPreview, Faq, Cta, PageBanner
│   │   ├── seo/json-ld.tsx
│   │   └── ui/                                   # Button, Badge, Container, SectionHeading,
│   │                                             # CustomSelect, CalendarPicker, LocationPicker
│   ├── config/site.ts
│   ├── data/                                     # regions, destinations, packages, vehicles,
│   │                                             # journal, site-content (0 pricing strings)
│   ├── lib/
│   │   ├── api/{config.ts,endpoints.ts,client.ts,http.ts,mock-adapter.ts,services.ts}
│   │   ├── validation/inquiry.ts
│   │   ├── seo.ts
│   │   └── utils.ts
│   └── types/travel.ts
├── .env.example
├── eslint.config.mjs
├── next.config.ts
├── postcss.config.mjs
├── tsconfig.json
├── package.json
├── README.md
└── PROJECT_PROMPT_AND_ARCHITECTURE.md            # This document
```

---

## 6. Key Design Tokens (`src/app/globals.css`)

| Token | Value | Role |
|---|---|---|
| `--color-ivory` | `#fbf8f3` | Primary page background |
| `--color-sand` | `#f4eee4` | Alternating soft surface |
| `--color-sand-deep` | `#e7ddce` | Hover / subtle border depth |
| `--color-ink` | `#171412` | Primary headings & dark sections |
| `--color-ink-soft` | `#3a342e` | Body prose |
| `--color-muted` | `#665d54` | Captions & secondary text |
| `--color-terracotta` | `#b8512a` | Primary brand CTA & accent |
| `--color-peacock` | `#164e54` | Secondary luxury surface & accent |
| `--color-brass` | `#c49a4f` | Editorial highlight & hairline |
| `--color-line` | `#e4dbd0` | Card & section dividers |

---

## 7. Known Pending Asset Enhancements

These optional polish items can be completed anytime without code restructuring:
1. **Separate Fleet Vehicle Photos**: Currently all fleet cards reuse `public/images/fleet-innova.jpg` because AI image generation hit `HTTP 429` quota. Replace with dedicated `fleet-sedan.jpg`, `fleet-urbania.jpg`, and `fleet-coach.jpg` once quota resets and update paths in `src/data/vehicles.ts`.
2. **Centered Square Favicon Icon**: Re-export `safar-veda-icon-*.png` and `safar-veda-favicon.ico` centered solely on the `S` + plane + pin emblem (currently crops part of `"af"` from the full wordmark).
3. **Unused Import Cleanup**: Remove the unused `MissionVisionSection` import in `src/app/page.tsx` if keeping it exclusively on `/about`.
4. **Live Backend Connection**: Set `NEXT_PUBLIC_API_BASE_URL` in `.env.local` when production APIs are ready.

---

## 8. Commands & Quality Gates

```bash
pnpm install        # Install dependencies
pnpm dev            # Run local development server (http://localhost:3000)
pnpm typecheck      # TypeScript strict check (tsc --noEmit)
pnpm lint           # ESLint (Next.js 16 native flat config)
pnpm build          # Production build (verifies all 53 SSG/ISR/SSR/API routes)
pnpm start          # Serve production build locally
```
