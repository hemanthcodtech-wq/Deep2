# PrimeDeepCleaning — Web Application

Official responsive web platform for **PrimeDeepCleaning** (*Professional Deep Cleaning Services — Cleaner Spaces. Healthier Living.*), built with React, Vite, Tailwind CSS, React Router DOM, Framer Motion, GSAP ScrollTrigger, Lenis, React Hook Form, and Zod.

## Tech Stack

- **Framework:** React 19 + Vite
- **Routing:** React Router DOM v7 (`BrowserRouter`, route-level `lazy()` + `Suspense`)
- **Styling:** Tailwind CSS v4 with custom navy (`#061C35`, `#073B70`) and prime green (`#268C08`, `#8CD923`) design tokens and fluid `clamp()` typography
- **Animations:** GSAP + ScrollTrigger, Lenis smooth scroll, Framer Motion (`AnimatePresence`, microinteractions, menus, accordions)
- **Forms & Validation:** React Hook Form + Zod + React Hot Toast
- **UI & Carousels:** Lucide React, Swiper.js

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   Copy `.env.example` to `.env` and fill in your public configuration:
   ```bash
   cp .env.example .env
   ```
   - `VITE_API_BASE_URL` — Base URL of your Express/Node enquiry API (e.g., `https://api.primedeepcleaning.com`).
   - `VITE_SITE_URL` — Public canonical URL used for SEO metadata and `sitemap.xml` generation.
   - `VITE_GOOGLE_MAPS_EMBED_URL` — Verified Google Maps embed iframe `src` URL.

3. **Run local development server:**
   ```bash
   npm run dev
   ```

4. **Generate sitemap & build for production:**
   ```bash
   npm run build
   ```

5. **Lint check:**
   ```bash
   npm run lint
   ```

## Centralised Business Configuration

Before going live, verify and update the business details in:
- `src/config/business.js` — Phone, WhatsApp number, email, office address, business hours, service areas, and `stats.isConfirmed` flag.
- `src/data/testimonials.js` — Toggle `isVerifiedReviewsAvailable: true` and populate verified customer reviews.
- `src/pages/PrivacyPolicy.jsx` & `src/pages/Terms.jsx` — Confirm business-specific legal clauses marked for client review.

## Enquiry API Contract

Forms post JSON payloads to:
- `POST ${VITE_API_BASE_URL}/api/enquiries`
- `POST ${VITE_API_BASE_URL}/api/quote-requests`

Expected success JSON response: `{ "success": true }`. If `VITE_API_BASE_URL` is unset or unreachable, the frontend preserves entered form data and presents direct Phone/WhatsApp options instead of showing a false confirmation.

## Deployment (Vercel / Static SPA Hosts)

`vercel.json` is preconfigured with SPA fallback rewrites (`/(.*) -> /index.html`), immutable caching for `/images/*`, and security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`).
