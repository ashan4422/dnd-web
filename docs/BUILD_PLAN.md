# Build Plan (approved by the MD on 2026-12-08)

> Copy of the plan approved in plan mode. Changes after approval are logged in DECISIONS.md.

## Context
Dee & Dee Lanka (Pvt) Ltd is replacing a vendor's WordPress build it wasn't happy with (poor design; content was meant to be added later by staff). The new site's **main job is SEO / Google ranking** for every kind of buyer (businesses, factories, workshops, car owners, machinery users). We're building it in this repo with Claude Code.

Decided so far:
- **Stack:** Next.js + Payload CMS + PostgreSQL, self-hosted on a VPS.
- **Admin roles:** admin and editor.
- **Domain:** keep dndlanka.com and redirect the old URLs.
- **Languages:** English first; Sinhala/Tamil must be easy to add later.
- **SEO:** add anything that helps, including a blog.
- **Enquiries:** go to email, WhatsApp and the admin panel.
- **Google:** Google Business Profiles exist; Search Console status unknown.
- **Email:** company email runs on **Microsoft 365**.
- **Starter content:** we may copy text from the current site.
- **Design:** must be based on research into credible design awards.

**Working rules from the MD:** research deeply and accurately; plan (plan mode) before acting; use Claude Design for design work; record everything in `.md` files.

---

## Part A: Research findings (written to `docs/` in step 1)

### A1. Which design awards are credible
| Award | How it judges | Cost | Verdict for us |
|---|---|---|---|
| **Awwwards** | ≥18 professional jurors; Design 40 / Usability 30 / Creativity 20 / Content 10; outlier scores removed; **scores published** | ~$65 per entry | **Most transparent**. Best source, but it rewards visual flair, so we filter for usability |
| **CSS Design Awards** | Separate UI/UX/innovation jury scores plus a public vote | Paid entry | Good secondary source |
| **The FWA** | International jury; experimental/motion work | Paid | Too experimental for a parts catalogue |
| **Webby Awards** | IADAS academy (3,000+ members) | **$455–595 per entry** | Credible but broad. Valmont Industries won for corporate comms ("made complex industrial information simple") |
| **Red Dot / iF** | Professional juries, product focused | High entry plus winner fees | Documented criticism (Design-Kommando "pay to win" claims; jury conflicts). **Low weight** for web design |
| **SiteInspire** | Curated, not paid | Free | Credible curation with an "Industry & Energy" category |
| webdesignawards.io, dotCOMM, agency "best of" lists | Self-promotional / agency-run | n/a | **Excluded** as not independent |

### A2. Award-recognised sites in or near our industry (fonts/colours measured with a headless browser)
| Site | Award | Industry | Palette | Fonts |
|---|---|---|---|---|
| Q-Industrial | Awwwards SOTD 2024 (7.26) | Industrial coatings | #010101 / #E6E6E6 / red #CA0000 | Custom grotesk, light 80px headings |
| OneTech | Awwwards HM Dec 2025 | Industrial tools | #0D0D0D / amber #FBAA19 | Neue Montreal / Suisse Intl |
| Jonite | Awwwards SOTD + Dev Award Oct 2025 | Engineered-stone manufacturer (has **product categories, technical specs**) | #0E0E0E / #E6E7E8 | PP Neue Montreal + Silka Mono (mono for specs) |
| Flex-N-Gate | SiteInspire | **Automotive parts** | White / navy #1A214C / blue #1268FB | Suisse Int'l light |
| WEIMA | SiteInspire | Industrial machinery | Greys / teal-navy #052C33 | Okomito |
| Sun Metalon, APC, Fukoku Tokai (rubber products, Awwwards nominee) | SiteInspire / Awwwards | Metal / pallets / rubber | Dark + one accent | Grotesk sans |

**UX benchmarks (not award winners, but leaders in our exact field):**
- SKF: black/white plus pure blue, custom sans.
- NOK-Freudenberg FST: navy #004388 + cyan, TheSans.
- Corteco: red #D20A10, Bliss.
- Timken: IBM Plex Sans.
- NSK: red accent, Open Sans.
- **McMaster-Carr**: the gold standard for fast, dense, findable parts catalogues.

**Patterns across the winners:**
1. One dark or neutral base plus **a single strong accent**.
2. Large, light-to-medium-weight grotesk headlines.
3. **Monospace/tabular figures for technical data.**
4. Big real photography of products and facilities.
5. Generous whitespace and very little decoration.
6. Clear category → spec navigation (Jonite).

### A3. Colour direction (colour theory + brand equity)
- The current D&D logo is **navy + red**. Live site: navy #0F365E, red #F43A3D, Montserrat. The logo is only an 89×91 px JPG, so we need a vector logo.
- Industry convention: blue = trust/precision (SKF, FST, Timken); red = energy/urgency (NSK, Corteco); amber = industrial safety.
- **Proposal:** keep D&D's navy + red equity, modernised with the 60-30-10 rule:
  - **60%** neutrals: warm off-white and steel greys
  - **30%** deep navy (~#0B2A4A, 14.5:1 contrast on white)
  - **10%** signal red for calls to action only
- **Accessibility finding:** the current red #F43A3D is only **3.8:1** on white, which fails WCAG AA for text. Use ~#C8102E (5.9:1) for red text/buttons and keep the brighter red for large graphics only.
- Avoid copying supplier brand colours exactly (SKF blue, Corteco red), so D&D doesn't look like a brand's own site.

### A4. Typography (must support Sinhala + Tamil later)
Verified from Google Fonts metadata:
- Only **Google Sans** covers Latin + Sinhala + Tamil in one family. It's new (Dec 2025) and limited to weights 400–700.
- **Noto Sans Sinhala** and **Noto Sans Tamil** are variable fonts (weight 100–900, width axis) that pair cleanly with any Latin sans.

**Proposal:**
- Latin headings and body: an industrial grotesk with tabular figures. Candidates are Inter/Inter Tight, IBM Plex Sans or Archivo (width axis). These are free alternatives to the paid Neue Montreal/Suisse used by the winners.
- Mono for part numbers/spec tables: IBM Plex Mono or JetBrains Mono.
- Script fallback: Noto Sans Sinhala / Noto Sans Tamil, all self-hosted via `next/font`.
- The final pick happens in the Claude Design concepts.

### A5. Technical and SEO facts verified
- **Versions:** Payload **3.92.1** is latest stable (v4 still beta, so we use v3). `@payloadcms/next` supports **Next.js ≥16.3.3 <17**; Next latest is 16.4.3. Official plugins exist for SEO, redirects, form builder, search, nested docs, **import-export (CSV bulk import)** and ecommerce.
- **Payload localisation:** turn it on from day 1 with locale `en` only and mark text fields `localized: true`. Adding `si`/`ta` later is then a config change plus translations. Retrofitting `localized` onto fields that already hold data needs a migration, which is why we do it now.
- **Part-number pages and Google:** Google's *scaled content abuse* policy targets mass pages with thin or duplicated text. Pages built on real data (specs, dimensions, cross-references, availability) are fine. So we need a **quality gate**: a part page is `noindex` until it has its minimum data.
- **Product schema:** a Product rich result needs name plus one of offers/review/aggregateRating. With no prices, we still output Product + Organization + Breadcrumb schema, but rich snippets come with the e-shop or reviews.
- **M365 email:** Microsoft is turning off basic-auth SMTP AUTH by default at the **end of December 2026**. The site will send email through the **Microsoft Graph API (OAuth app, limited to one mailbox)**, not SMTP passwords. MX/SPF/DKIM records stay untouched.
- **Sri Lanka PDPA No. 9 of 2022:** the core processing obligations start **1 January 2027** (Gazette 2498/16). Enquiry forms need a privacy notice, consent checkbox and a retention policy.
- **NAP conflicts found:** two Colombo addresses; phones 011 475 8888 / 462 1337 / 471 8292 / 234 7810 / 077 766 9667; founding year 1990 vs 1982. These need fixing for local SEO.
- **Competitors seen in search:** TAD Enterprise (tad.lk), Bearings.lk (online store, Colombo 10), NTN LVS. D&D already appears for "bearings oil seals supplier Sri Lanka", so the existing rankings must be protected with redirects.

---

## Part B: Plan of work (approval gates in **bold**)

### Step 1: Record everything (docs only, no code)
- New `CLAUDE.md` (repo root) holding the MD's standing working rules, project summary and doc index, so every future session follows them.
- New `docs/DESIGN_RESEARCH.md` (A1–A4 in full, with sources and screenshot notes).
- New `docs/TECH_RESEARCH.md` (A5 with sources).
- Updates:
  - `QUESTIONS.md`: R2–R13 answers.
  - `DECISIONS.md`, `REQUIREMENTS.md` → v1.0, `SEO_STRATEGY.md` (quality gate, schema, Graph email, PDPA, competitors, Search Console how-to), `PLAN.md`, `PROGRESS.md`.
  - `TECH_STACK.md`: pinned versions.
- New `docs/SITEMAP.md`: information architecture and URL scheme (below).
- New `docs/CONTENT_MODEL.md`: collections and fields (below).
- Commit and push to `claude/busy-tesla-pdi44c`.

### Step 2: Design with Claude Design
- Create a **"D&D Lanka Design System"** artifact (colours, type scale, spacing, buttons, spec table, product card, form) from the Design System type.
- Create a **"D&D Lanka Website Concepts"** Design canvas with **3 directions**, each shown on Home, a Category page, a Part-number page and a Branch page, desktop and mobile:
  1. **"Precision Light"**: white/steel, navy type, red CTAs. Clean and catalogue-first, McMaster-like density with Jonite polish.
  2. **"Engineered Dark"**: dark navy hero sections, light catalogue pages, red accent (Q-Industrial/OneTech style).
  3. **"Heritage Bold"**: stronger use of the existing navy + red logo; warmer, people/branches-forward.
- Record in `docs/DESIGN.md`.
- **Gate B: the MD picks or mixes a direction.** No front-end build before this.

### Step 3: Scaffold and back end (can start right after this plan is approved; design-independent)
- Monorepo-free single app: `create-payload-app` (website template as a reference only), Payload 3.92.x, Next 16.4.x, TypeScript, Tailwind, pnpm, Docker Compose (app + Postgres 16).
- CI: GitHub Actions running lint, typecheck, unit tests (Vitest), e2e (Playwright) and Lighthouse CI budgets.
- Content model (`src/collections/*`, `src/globals/*`):
  - `Users`: roles admin/editor (editors can't manage users or settings).
  - `Media`: alt text required; WebP/AVIF sizes.
  - `Pages`: block-based layouts.
  - `Categories`: nested-docs (Bearings › Deep Groove Ball).
  - `Products`, one per **part designation** (e.g. "6205-2RS"), with:
    - brand variants inside the page (SKF/NSK/FAG…) instead of near-duplicate pages per brand;
    - structured dimensions d/D/B in mm for size search, plus a flexible specs array;
    - cross-reference/interchange numbers, applications/industries, datasheet PDF, related parts;
    - an `indexable` quality flag computed from data completeness;
    - fields left ready for future price/stock.
  - `Brands`: logo, authorised-distributor flag + certificate.
  - `Industries`.
  - `Branches`: NAP, geo, hours, phone, WhatsApp, Google Business Profile URL.
  - `Posts` (blog/guides) + `Authors`, `FAQs`.
  - Enquiries via form-builder, linked to product + branch.
  - Globals: `SiteSettings` (canonical NAP, socials), `Header`, `Footer`.
- Plugins: seo, redirects, form-builder, search, nested-docs, import-export (CSV/Excel bulk products).
- Localisation on, `en` only, with translatable fields marked `localized`.
- Enquiry flow:
  - The submission is saved in the admin panel.
  - An email goes out via Microsoft Graph `sendMail`.
  - A per-branch WhatsApp `wa.me` link opens with the part number and page URL pre-filled.
  - Spam protection: Cloudflare Turnstile or a honeypot, plus rate limiting.
  - PDPA consent checkbox and privacy page.

### Step 4: Front end (after Gate B)
- Routes:
  - `/`
  - `/products`, `/products/[category]/[sub]`, `/products/[category]/[sub]/[part]`
  - `/brands/[brand]`, `/industries/[industry]`, `/branches/[branch]`
  - `/blog/[slug]`, `/about`, `/contact`
  - `/search` (keyword / part number / size)
  - `/si/…` and `/ta/…` later.
- SEO build-out:
  - `generateMetadata` on every page.
  - JSON-LD: Organization, LocalBusiness per branch, Product, BreadcrumbList, FAQ.
  - `sitemap.xml` split by type; `robots.txt`; canonical tags; hreflang-ready.
  - Static generation/ISR with revalidation on publish.
  - Core Web Vitals budgets.
- Starter content:
  - Crawl the current dndlanka.com, copy its text into the CMS, and build the **old → new 301 map** in `docs/REDIRECTS.md`, seeded into the redirects plugin.
- `.wpress` salvage (when the file arrives):
  - Unpack in an isolated directory without executing it.
  - Note anything reusable in `docs/WPRESS_REVIEW.md`.

### Step 5: Launch preparation
- `docs/DEPLOYMENT.md`:
  - VPS sizing, Docker, Caddy/Nginx HTTPS;
  - nightly Postgres and media backups;
  - monitoring and uptime;
  - a DNS cutover checklist that **leaves M365 MX/SPF/DKIM/DMARC untouched**.
- `docs/ADMIN_GUIDE.md`: how staff add products, posts and branches, and bulk-import products from Excel.
- `docs/SEARCH_CONSOLE_SETUP.md`:
  - Search Console is free; the MD owns it.
  - Verify by DNS TXT record and submit the sitemap.
  - Also covers GA4 and linking the Google Business Profiles.
- NAP cleanup checklist for every directory listing.

### Still needed from the MD (non-blocking until noted)
- Confirmed company facts (NAP for all 5 branches, founding year, official email, authorised brands). **Needed before launch.**
- Vector logo and brand assets. **Needed before the Step 4 visuals are final.**
- Product data export (Excel/ERP). **Needed for Step 4 catalogue content.**
- The `.wpress` file.

---

## Verification
- **Docs:** every finding links its source; QUESTIONS/DECISIONS/PROGRESS updated each session.
- **Build (each PR):**
  - `pnpm lint && pnpm typecheck && pnpm test`.
  - Playwright e2e: home loads; admin login; editor can't open Users; product CRUD; CSV import of sample products; enquiry saves + email (Graph mocked) + WhatsApp link correct; redirects return 301.
- **SEO checks:**
  - Lighthouse CI ≥ 90 on all categories, mobile.
  - JSON-LD validated against schema.org (and Google's Rich Results Test before launch).
  - `sitemap.xml` lists only indexable pages; `noindex` on incomplete part pages.
  - Every old URL in REDIRECTS.md answers 301 to a 200 page.
- **Run locally** with `docker compose up` and check the site and `/admin` with Playwright screenshots (desktop + mobile), shared with the MD.

## Sources
- Awwwards: [evaluation](https://www.awwwards.com/about-evaluation/), [Q-Industrial](https://www.awwwards.com/sites/q-industrial), [Jonite](https://www.awwwards.com/sites/jonite), [OneTech](https://www.awwwards.com/sites/onetech), [APC](https://www.awwwards.com/sites/apc), [Fukoku Tokai](https://www.awwwards.com/sites/fukokutokai-co-ltd), [manufacturing search](https://www.awwwards.com/inspiration_search/manufacturing/)
- [SiteInspire Industry & Energy](https://www.siteinspire.com/websites/category/industry-and-energy)
- Webby: [entry guidelines](https://www.webbyawards.com/eligibility-and-guidelines/), [Valmont example](https://digitalsynopsis.com/design/webby-award-winning-corporate-websites/)
- [Luerzer's Archive on Red Dot controversy](https://www.luerzersarchive.com/features/red-dot-design-awards-controversy/), [Core77 iF/Red Dot thread](https://boards.core77.com/t/if-and-red-dot-award/27511)
- Google: [March 2024 spam policies](https://developers.google.com/search/blog/2024/03/core-update-spam-policies), [Product snippet docs](https://developers.google.com/search/docs/appearance/structured-data/product-snippet)
- Microsoft: [SMTP AUTH retirement (Tech Community)](https://techcommunity.microsoft.com/blog/exchange/exchange-online-to-retire-basic-auth-for-client-submission-smtp-auth/4114750), [delay update](https://office365itpros.com/2026/01/29/smtp-auth-basic-retirement/)
- Payload: [localization docs](https://payloadcms.com/docs/configuration/localization), [postgres docs](https://www.payloadcms.com/docs/database/postgres); npm registry (versions checked 2026-10-31)
- Sri Lanka PDPA: [Wikipedia](https://en.wikipedia.org/wiki/Personal_Data_Protection_Act_(Sri_Lanka)), [DPA](https://www.dpa.gov.lk/)
- Competitors: [tad.lk](https://tad.lk/), [bearings.lk](https://bearings.lk/store-listing/)
- Google Fonts metadata API (fonts.google.com/metadata/fonts)
