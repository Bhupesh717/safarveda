# SafarVeda — Bespoke India Travel & Chauffeur Fleet Platform

A modern, multi-page **Next.js App Router** web platform inspired by luxury private India touring — showcasing destinations across every region of India, inquiry-only tour packages (**no fixed online pricing**), and an owned chauffeur-driven car rental fleet.

## Highlights

- **Pan-India Destinations (`/destinations` & `/destinations/[slug]`)**: Covers North India, Rajasthan, South India, Himalayas & Ladakh, West India (Gujarat & South Goa), Central India tiger reserves, Northeast India, and East India (Odisha).
- **Inquiry-Only Tour Packages (`/packages` & `/packages/[slug]`)**: Rich day-by-day itinerary timelines, inclusions/exclusions, route pills, and sticky inquiry forms — **strictly zero public pricing**.
- **Chauffeur-Driven Car Rental (`/car-rental`)**: Dedicated fleet showcase featuring Sedan (Toyota Etios), SUV/MPV (Toyota Innova Crysta & Hycross Hybrid), Luxury Vans (Force Urbania & Maharaja Tempo Traveller), and Deluxe/Volvo Touring Coaches — filterable by category with inline modal inquiry.
- **Travel Journal, About, Contact & Dedicated Inquiry Flow**: `/journal`, `/journal/[slug]`, `/about`, `/contact`, and SSR `/inquiry` (with query-param prefill such as `?type=package&item=slug&name=Title`).
- **One-Line Backend Swap**: Powered by mock data & real HTTP Route Handlers (`/api/v1/*`). To connect a real production backend later, simply set `NEXT_PUBLIC_API_BASE_URL` in `.env.local`!
- **SEO & Core Web Vitals**:
  - SSG + ISR (`generateStaticParams`, `revalidate = 3600`) for destination, package, and journal pages
  - SSR (`force-dynamic`) for pre-filled `/inquiry` flows
  - Dynamic `sitemap.ts`, `robots.ts`, `manifest.ts`, `icon.tsx`, and `opengraph-image.tsx`
  - JSON-LD structured data (`TravelAgency`, `TouristDestination`, `TouristTrip`, `AutoRental`, `FAQPage`, `Article`, `BreadcrumbList`)
  - Responsive AVIF/WebP images via `next/image`
  - Accessible semantic HTML, skip link, keyboard-friendly modals/accordions, reduced-motion support

## Tech Stack

- **Next.js 16 (App Router)** + **React 19** + **TypeScript**
- **Tailwind CSS v4**
- **Framer Motion** (parallax hero, scroll progress indicator, staggered reveals, animated accordions & carousels)
- **Lucide React** icons
- **React Hook Form** + **Zod** validation (shared client & API route schema)

## Switching to a Real Backend Later

All data fetching flows through `src/lib/api/services.ts` and `src/lib/api/config.ts`.

1. Copy `.env.example` to `.env.local`.
2. Set:
   ```env
   NEXT_PUBLIC_API_BASE_URL=https://api.your-domain.com
   ```
3. Implement the matching endpoints on your backend:
   - `GET /api/v1/destinations` & `GET /api/v1/destinations/:slug`
   - `GET /api/v1/packages` & `GET /api/v1/packages/:slug`
   - `GET /api/v1/vehicles` & `GET /api/v1/vehicles/:slug`
   - `GET /api/v1/journal` & `GET /api/v1/journal/:slug`
   - `GET /api/v1/content/home`
   - `POST /api/v1/inquiries`

No page or UI component changes are required.

## Getting Started

```bash
pnpm install
pnpm dev
```

Visit `http://localhost:3000`.

### Production Verification

```bash
pnpm typecheck
pnpm lint
pnpm build
pnpm start
```

## Project Structure

```text
src/
├── app/                # Multi-page App Router routes, SEO files & /api/v1/* handlers
├── components/
│   ├── cards/          # Reusable Destination, Package, Vehicle & Journal cards
│   ├── car-rental/     # Interactive fleet filter + modal inquiry
│   ├── destinations/   # Interactive destinations directory browser
│   ├── forms/          # Validated InquiryForm & InquiryModal
│   ├── journal/        # Category-filtered journal browser
│   ├── layout/         # SiteHeader & SiteFooter
│   ├── motion/         # Framer Motion Reveal, StaggerGrid & ScrollProgress
│   ├── packages/       # Multi-filter package browser
│   ├── sections/       # Editorial homepage sections
│   ├── seo/            # Reusable JSON-LD renderer
│   └── ui/             # Button, Badge, Container & SectionHeading primitives
├── config/site.ts      # Brand metadata, nav links & SEO defaults
├── data/               # Structured mock datasets (zero pricing)
├── lib/
│   ├── api/            # Single base-URL switch, HTTP client, mock adapter & services
│   ├── validation/     # Shared Zod inquiry schema
│   ├── seo.ts          # Metadata builder helper
│   └── utils.ts        # Shared class & inquiry-link helpers
└── types/travel.ts     # Strict TypeScript domain contracts
```
