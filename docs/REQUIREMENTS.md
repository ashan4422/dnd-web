# Requirements

Status: **v1.0, 2026-12-08.** Confirmed with the MD (rounds 1–2). Open details are listed in [QUESTIONS.md](QUESTIONS.md) round 3.

## Confirmed direction
- **Rebuild from scratch** on a modern framework that is easy to change with Claude Code. The vendor's WordPress site is not being kept.
- **Main purpose: SEO.** Rank on Google for bearings, seals and related searches across Sri Lanka.
- **Audience:** anyone who uses the products: businesses, factories, workshops, car owners, machinery users.
- **New design**, to be planned. Brand assets come after the planning phase.
- **Content is entered by D&D staff through an admin panel.** So the admin panel must be easy to use.
- **Self-hosted** by D&D on a **VPS / cloud server**.
- **Future, not now:** e-shop, prices, stock availability, multiple languages. The architecture must allow all of these later without a rebuild.

## Business goals
- G1. Rank on page 1 of Google for product and brand searches in Sri Lanka (e.g. "bearings Sri Lanka", "oil seals Colombo", part-number searches).
- G2. Turn visitors into enquiries (call, WhatsApp, form, branch visit).
- G3. Help customers find the right part quickly (by category, brand, size or part number).
- G4. Send customers to the nearest of the 5 branches (local SEO).
- G5. Leave room for an e-shop later.

## Functional requirements
| ID | Requirement | Status |
|---|---|---|
| F1 | Pages: Home, About (history, vision/mission, management), Products, Brands, Industries, Branches, Contact | Confirmed (scope) |
| F2 | Admin panel where staff add and edit pages, products, categories, brands, industries, branches, images and SEO fields without a developer | **Confirmed** |
| F3 | Product catalogue: category → sub-category → **one page per part number**, with brand, specs and size tables | **Confirmed** (R4) |
| F3a | Bulk import/update of products from Excel/CSV (and later the ERP) | **Confirmed** (R4) |
| F4 | Search by keyword, part number, cross-reference number or dimensions (ID × OD × width) | Confirmed |
| F5 | Enquiry / request-a-quote form → saved in admin + emailed (M365 via Graph) + WhatsApp click-to-chat per branch | **Confirmed** (R9) |
| F6 | One page per branch: map, phone, WhatsApp, hours, link to Google Business Profile | Confirmed |
| F7 | One page per brand and per industry (SEO landing pages) | Confirmed |
| F8 | Knowledge section (blog/guides with FAQ schema) | **Confirmed** (R8) |
| F9 | Downloadable catalogues/datasheets (PDF) | Confirmed |
| F10 | Redirect manager in the admin panel; 301 redirects from old Joomla URLs | **Confirmed** (R6) |
| F11 | Multi-language-ready content model (English first; Sinhala/Tamil later) | **Confirmed** (R7) |
| F13 | Starter content copied from the current dndlanka.com (R12) | Confirmed |
| F12 | E-shop (cart, checkout, payments, stock) | **Future**. Keep the product model compatible |

## SEO requirements (core of the project; see [SEO_STRATEGY.md](SEO_STRATEGY.md))
- S1. Server-rendered or static HTML for every public page (no client-only rendering).
- S2. Editable SEO title, meta description, social image and canonical URL on every page and product.
- S3. Auto-generated `sitemap.xml` and `robots.txt`; hreflang tags once languages are added.
- S4. Structured data: Organization, LocalBusiness per branch, Product, BreadcrumbList, FAQ.
- S5. Core Web Vitals "Good" on mobile; Lighthouse ≥ 90 in all categories.
- S6. Clean, keyword-friendly URLs (`/products/bearings/deep-groove/6205-2rs`).
- S7. Image optimisation (WebP/AVIF, responsive sizes, alt text required in the admin panel).

## Non-functional
- Mobile-first and fast on Sri Lankan mobile networks.
- Current, supported software only. Automated backups, HTTPS, security headers.
- The whole site (content model included) is defined in code in this repo, so Claude Code can change it safely.
- Admin roles: **admin** and **editor** (R5).
- Privacy: Sri Lanka PDPA compliance for enquiry data (notice, consent, retention), from 1 Jan 2027.
- Email: M365 via Microsoft Graph; DNS cutover must not affect M365 records.
