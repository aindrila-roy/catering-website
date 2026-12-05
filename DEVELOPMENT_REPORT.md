# DEVELOPMENT REPORT — Shree Rajasthan Caterers

**Repository:** https://github.com/aindrila-roy/catering-website  
**Branch:** `main`  
**Base Audited Commit:** `0da7804` *(see `git log` for latest commit after this report update)*  
**Verified Brand Details:** Shree Rajasthan Caterers · `Authentic Taste · VVIP Service` · Since `1972` · `+91 87339 19893` · https://www.instagram.com/chef_shravankumar/

---

## 1. Repository Audit Results

Audited `package.json`, `package-lock.json`, `index.html`, `vite.config.js`, `vercel.json`, `api/index.js`, `server/`, `src/`, `public/`, `supabase/`, `.env.example`, and `DEVELOPMENT_REPORT.md`.

- **Git status before final audit:** Clean working tree on `main` (`0da7804`). No `.env` file or `.vercel` directory present locally.
- **Dependencies:** React 19, Vite 6, `@tailwindcss/vite`, `react-router-dom`, `express`, `cors`, `dotenv`, `@supabase/supabase-js`, `lucide-react` — all compatible with zero unused packages or broken imports.
- **Images preserved:** All existing files in `public/images/` preserved; 11 distinct usable photographs referenced across the site with zero broken paths or duplicate repeats in the gallery.

---

## 2. Bugs Discovered & Fixes Implemented

1. **Relative URLs in `sitemap.xml` & `robots.txt`:**
   - **Fix:** Removed static relative `public/sitemap.xml` and `public/robots.txt`. Added dynamic `/sitemap.xml` and `/robots.txt` routes in `api/index.js`, wired via `vercel.json` rewrites and `vite.config.js` proxy, generating valid absolute URLs from `SITE_URL` / `VERCEL_PROJECT_PRODUCTION_URL` / request host without inventing a production domain.
2. **Duplicate Phone Format & Enquiry Code Collisions (`api/index.js`, `server/lib/validation.js`):**
   - **Fix:** Canonicalized Indian mobile numbers (`normalizePhone().canonical`) before duplicate detection so `9876543210` and `+91 98765 43210` match identically. Upgraded `generateEnquiryCode()` to 6 hex chars (`SRC-YYYYMMDD-XXXXXX`) with a 3-attempt retry loop on Postgres unique-violation `23505`.
3. **Missing Record ID & Image URL Validation (`api/index.js`, `server/lib/validation.js`):**
   - **Fix:** Added `isValidUuid` (`validateIdParam` middleware) on all `:id` admin routes and `isSafeImageUrl` (`^/images/...` or `https://...`) on menu, gallery, and service mutations.
4. **Wildcard CORS & Placeholder Allowlist Guard (`api/index.js`):**
   - **Fix:** Replaced `cors()` wildcard with explicit origin validation (`ALLOWED_ORIGINS`, `SITE_URL`, `VERCEL_PROJECT_PRODUCTION_URL`, `VERCEL_URL`, localhost in dev, same-origin requests) returning `403` for untrusted third-party origins. Filtered `.example` placeholders out of `ADMIN_EMAILS`.
5. **Admin Indexing, Canonical URLs & Form Accessibility (`src/components/PageHead.jsx`, `vercel.json`, `src/components/BookingForm.jsx`, `src/index.css`):**
   - **Fix:** Added dynamic `<link rel="canonical">` on public routes, `<meta name="robots" content="noindex, nofollow">` on `/admin` and `/admin/login`, `X-Robots-Tag: noindex, nofollow` HTTP headers on `/admin*` and `/api/*` in `vercel.json`, `:focus-visible` antique-gold outlines in `src/index.css`, and `aria-invalid` / `aria-describedby` attributes on validated fields in `BookingForm.jsx`.
6. **Sample Menu Management (`src/pages/admin/AdminDashboardPage.jsx`):**
   - **Fix:** Added `is_sample` checkbox in Admin Menu CRUD so sample showcase dishes can be converted to confirmed menu items cleanly.
7. **Automated Repository Test Suite (`tests/*.test.mjs`, `package.json`):**
   - **Fix:** Added `tests/validation.test.mjs`, `tests/api.test.mjs`, and `tests/supabase.integration.test.mjs` with `npm test` and `npm run test:api` scripts.

---

## 3. Security & Rate-Limiting Notes

- **Security headers:** `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, and `Permissions-Policy` configured in both `api/index.js` and `vercel.json`.
- **Secrets isolation:** `SUPABASE_SERVICE_ROLE_KEY` is read exclusively in `server/lib/supabase.js` and never exposed to `src/` or prefixed with `VITE_`.
- **Rate limiter limitation (`server/lib/rateLimit.js`):** Currently uses an in-memory per-instance sliding window. In serverless Vercel deployments, independent instances do not share memory. No Upstash/Redis credentials are configured in this workspace; to enable distributed rate limiting across instances, provision Upstash Redis (`UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`) or configure Vercel WAF rate-limiting rules.

---

## 4. Files Changed (This Final Audit Execution)

- **Modified:** `package.json`, `vite.config.js`, `vercel.json`, `.env.example`, `api/index.js`, `server/lib/validation.js`, `server/lib/rateLimit.js`, `src/index.css`, `src/components/PageHead.jsx`, `src/components/BookingForm.jsx`, `src/pages/admin/AdminLoginPage.jsx`, `src/pages/admin/AdminDashboardPage.jsx`, `DEVELOPMENT_REPORT.md`
- **Added:** `tests/validation.test.mjs`, `tests/api.test.mjs`, `tests/supabase.integration.test.mjs`
- **Removed:** `public/robots.txt`, `public/sitemap.xml` (replaced by dynamic absolute-URL routes in `api/index.js`)

---

## 5. Verification Matrix

| Check | Status | Observed Details |
| --- | --- | --- |
| Production Build (`npm run build`) | **PASS** | `vite build` succeeded (`1660 modules transformed`, clean `dist/` bundle with code-split admin chunks). |
| Unit & API Suite (`npm test` / `npm run test:api`) | **PASS** (17 passed, 1 skipped) | All 10 validation unit tests + 7 API tests passed (`test:api` 7/7 passed). Live Supabase integration test skipped honestly due to missing env vars. |
| Vite Dev + Express Proxy E2E (`verify_e2e.mjs`) | **PASS** | All 12 SPA routes (`200`), `/api/health` (`200`), `/api/content` (`200`), `/robots.txt` (`200`, absolute Sitemap), `/sitemap.xml` (`200`, absolute `<loc>` URLs), `/src/main.jsx` (`200`), and all 11 `/images/*.jpg` assets (`200`). |
| Live Supabase Persistence & Admin Auth | **PENDING** | Requires `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, and executing `supabase/schema.sql` + `supabase/seed.sql` + inserting admin user into `public.admin_users`. |
| Vercel Production Deployment | **PENDING** | `vercel.json` and `api/index.js` are ready, and Vercel MCP is authenticated as `adityam86`, but no Vercel project exists/is linked for `aindrila-roy/catering-website` yet. |
| Interactive Chrome DevTools & Responsive Viewports (`360px`–`1920px`) | **NOT TESTED** | Chrome remote debugging (`DevToolsActivePort`) was unavailable on this host, so live Chrome rendering, lightbox swipe, and multi-breakpoint visual checks could not be executed. |
| Live End-to-End Production Test | **PENDING** | Depends on Vercel deployment + Supabase environment variables. |

---

## 6. Remaining Owner Actions

1. **Supabase Setup:**
   - Run `supabase/schema.sql` and `supabase/seed.sql` in your Supabase SQL Editor.
   - Create an admin account in **Supabase Auth -> Users** and insert its UUID & email into `public.admin_users`.
2. **Vercel Deployment & Environment Variables:**
   - Import `https://github.com/aindrila-roy/catering-website` (`main` branch) into Vercel.
   - Configure `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, and optionally `ADMIN_EMAILS`, `SITE_URL`, `ALLOWED_ORIGINS`.
   - Deploy and run a live browser walkthrough across `360px`–`1920px` + test enquiry submission + `/admin` status updates.
3. **Business Content Replacement:**
   - Replace sample menu dishes (`is_sample = true`) via Admin -> Menu Items with confirmed dishes.
   - Add verified business address / Google Maps embed URL or approved package pricing later only if desired.
