# DEVELOPMENT REPORT — Shree Rajasthan Caterers

**Branch:** `main`  
**Brand:** Shree Rajasthan Caterers (*Authentic Taste · VVIP Service* — Serving with pride since 1972)  
**Verified Contact:** `+91 87339 19893`  
**Official Instagram:** https://www.instagram.com/chef_shravankumar/

---

## 1. Design Changes & Visual System

- **Luxury Royal Rajasthani Palette (`src/index.css`):**
  - Royal Forest Green `#253B2D` (main brand identity, scrolled navbar, footer, CTA bands)
  - Antique Gold `#C79A45` (primary buttons, thin editorial dividers, gold line icons, selective heading accents)
  - Warm Ivory `#F8F5EE` (main editorial page background)
  - Charcoal `#211B16` (readable body typography & dark hero scrims)
  - Sand Beige `#E8DFD1` (alternating secondary sections and cards)
- **Typography (`index.html`, `src/index.css`):** `Playfair Display` (upright editorial serif headings with Antique Gold accent spans) paired with `DM Sans` body typography.
- **Subtle Micro-Interactions (`src/components/Reveal.jsx`, `src/index.css`):** Intersection Observer scroll reveal, subtle hero zoom, smooth gold-underline navigation transitions, image hover zoom, and `@media (prefers-reduced-motion: reduce)` compliance.

---

## 2. Homepage & Multi-Page Architecture

### Homepage (`src/pages/HomePage.jsx` — 9-Section Editorial Flow)
1. **Hero (`SECTION 01`):** Full-screen courtyard catering photograph (`/images/live-counters.jpg`), `SHREE RAJASTHAN CATERERS` top label, *"Every Celebration Deserves a Royal Feast."*, `Authentic Taste · VVIP Service`, `PLAN YOUR EVENT →` and `EXPLORE OUR SERVICES` CTAs.
2. **Brand Story / Our Legacy (`SECTION 02`):** `01 — OUR LEGACY`, *"A Legacy of Hospitality."*, *"Serving with pride since 1972."*, two-column layout with `/images/event-buffet.jpg` and `Explore Our Story` CTA.
3. **Our Catering Services (`SECTION 03`):** `02 — WHAT WE DO`, *"Exceptional Catering for Every Occasion."*, 7 image-led cards:
   - Wedding Catering
   - Reception Catering
   - Private Parties
   - Birthday & Anniversary Events
   - Corporate Events
   - Outdoor Catering
   - Special Celebrations
4. **Interactive Menu (`SECTION 04`):** `03 — THE CULINARY EXPERIENCE`, *"A Feast Worth Remembering."*, interactive tabs (`Vegetarian`, `Non-Vegetarian`, `Rajasthani Specialities`, `Starters`, `Main Course`, `Desserts`, `Beverages`), clearly labeled as editable sample showcase content with zero fabricated prices or availability claims, plus `ENQUIRE ABOUT YOUR MENU →`.
5. **Why Choose Us (`SECTION 05`):** `04 — OUR PROMISE`, *"More Than Catering. An Experience."*, 6 minimal gold-line icon-and-text blocks (no invented awards or testimonials).
6. **Event Gallery (`SECTION 06`):** `05 — MOMENTS WE CREATE`, *"A Glimpse Into Our Celebrations."*, varied-size editorial grid filterable across `Weddings`, `Food Presentation`, `Buffet Setups`, `Private Events`, and `Corporate Events`, using 10 distinct preserved photographs from `public/images/` (zero duplicate repeats) and a full-screen lightbox with Prev/Next, Close, `Escape`, and mobile touch-swipe support.
7. **Instagram Showcase (`src/components/InstagramSection.jsx`):** Connects `https://www.instagram.com/chef_shravankumar/` without fake live Instagram feeds.
8. **Premium Call to Action (`SECTION 07`):** Royal Forest Green `#253B2D` CTA band (*"Let's Plan Your Celebration."*) with `WHATSAPP ENQUIRY →` (`+91 87339 19893`).
9. **Contact / Enquiry Form (`SECTION 08`) & Deep Forest Green Footer (`SECTION 09`):** Verified contact details, enquiry form, dynamic copyright year, `Privacy Policy`, `Terms & Conditions`, and `Admin Portal` link.

### Additional Pages & Components
- **Components:** `Navbar.jsx`, `Footer.jsx`, `WhatsAppFloat.jsx`, `PageHead.jsx`, `Reveal.jsx`, `InstagramSection.jsx`, `BookingForm.jsx`, `GalleryLightbox.jsx`.
- **Pages:** `HomePage.jsx`, `AboutPage.jsx`, `ServicesPage.jsx`, `MenuPage.jsx`, `GalleryPage.jsx`, `PackagesPage.jsx`, `ContactPage.jsx`, `BookPage.jsx`, `PrivacyPolicyPage.jsx`, `TermsPage.jsx`, plus lazy-loaded `AdminLoginPage.jsx` and `AdminDashboardPage.jsx`.

---

## 3. Functional Features, Backend & Security

- **Working Enquiry Form (`src/components/BookingForm.jsx` + `POST /api/enquiries`):**
  - Required fields: Full Name, Mobile Number (Indian mobile number validation), Event Type (`Wedding`, `Reception`, `Birthday`, `Anniversary`, `Corporate Event`, `Private Party`, `Outdoor Event`, `Other`), Event Date, Approximate Number of Guests, Event Location.
  - Optional fields: Email Address, Food Preference, Approximate Budget, Package Format, Additional Requirements.
  - Security: server-side validation (`server/lib/validation.js`), honeypot spam field (`website`), IP sliding-window rate limiter (`server/lib/rateLimit.js`), duplicate submission protection.
  - Honest persistence: confirms saved reference (`SRC-YYYYMMDD-XXXX`) **only** when Supabase confirms insert; when DB is unconfigured (`503`), clearly informs the user and provides a WhatsApp submission step with confirmation feedback.
- **Admin Dashboard (`/admin` & `/admin/login`):**
  - Protected by Supabase Auth + backend `requireAdmin` JWT/role check (`public.admin_users`).
  - Overview counts (`total`, `new`, `pending`, `confirmed`, `cancelled`), enquiry management (filter, search, detail view, status & notes update, delete confirmation), and CRUD for Menu Items, Gallery Images, Services, Packages, and Business Info.
  - No service-role keys or hardcoded passwords exist in frontend code.

---

## 4. Dependencies Added

- `dependencies`: `react-router-dom`, `express`, `cors`, `dotenv`, `@supabase/supabase-js`
- `devDependencies`: `tailwindcss`, `@tailwindcss/vite`

---

## 5. Database Schema & Environment Variables

- **Schema & Seed:** `supabase/schema.sql` and `supabase/seed.sql` define 7 tables (`admin_users`, `business_info`, `services`, `menu_items`, `gallery_images`, `packages`, `enquiries`) with Row Level Security (`RLS`) enabled on every table.
- **Required Environment Variables (`.env.example`):**
  - Frontend: `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`
  - Backend (private): `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, optional `ADMIN_EMAILS`, optional `PORT`

---

## 6. Build & Verification Results

- **`npm run build`:** Passed cleanly (`dist/index.html`, CSS, and code-split admin chunks built without errors).
- **API Verification (`verify_api.mjs`):** Passed all 6 checks:
  - `GET /api/health` -> `200 OK`
  - `GET /api/content` -> `200 OK` (7 services, 16 sample menu items, 10 distinct gallery images, 3 packages)
  - `POST /api/enquiries` invalid Indian mobile / missing fields -> `400 Bad Request`
  - `POST /api/enquiries` honeypot spam -> `400 Bad Request`
  - `POST /api/enquiries` valid payload without DB env vars -> `503 DATABASE_NOT_CONFIGURED`
  - `GET /api/admin/overview` unauthenticated -> blocked (`503` without DB env / `401` without bearer token)
- **Live Browser & Supabase Integration Status:**
  - Interactive Chrome DevTools inspection could not connect on this machine (`ENOENT: ... DevToolsActivePort`), so live visual/mobile viewport verification in Chrome remains to be executed once Chrome remote debugging is active or after deploying to Vercel.
  - Live Supabase DB writes and Admin Auth flows require provisioning `.env` / Vercel environment variables and running `supabase/schema.sql` + `supabase/seed.sql`.

---

## 7. Deployment Instructions

1. Create a Supabase project and run `supabase/schema.sql` followed by `supabase/seed.sql` in the SQL Editor.
2. Create your admin user in Supabase Auth and insert their UUID & email into `public.admin_users`.
3. Configure `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `SUPABASE_URL`, `SUPABASE_ANON_KEY`, and `SUPABASE_SERVICE_ROLE_KEY` in Vercel Project Settings (and `.env` locally).
4. Deploy the `main` branch on Vercel (`vercel.json` builds `dist/` and routes `/api/*` to `api/index.js`).

---

## 8. Content & Assets Still Needed from Business Owner

1. **Official Menu Items:** Replace sample menu dishes (`is_sample = true`) via Admin -> Menu Items or `supabase/seed.sql` with Shree Rajasthan Caterers' confirmed dishes.
2. **Additional Real Event Photographs:** While 10 distinct catering photos from `public/images/` are used across the site and gallery, additional authentic event, team, and chef photos from Shree Rajasthan Caterers will make the gallery and About page even stronger.
3. **Verified Physical Address / Google Maps Embed (Optional):** Intentionally omitted until provided; can be added anytime in Admin -> Business Info.
4. **Approved Package Pricing (Optional):** Intentionally omitted; packages currently direct visitors to request customised quotations.
