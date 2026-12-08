# Plan

Full approved plan: [BUILD_PLAN.md](BUILD_PLAN.md).

## Phase 0: Discovery ✅
- [x] Research company online → COMPANY_PROFILE.md
- [x] Rounds 1–2 of questions answered → REQUIREMENTS.md v1.0

## Phase 1: Planning ✅
- [x] Tech stack approved → TECH_STACK.md
- [x] Design award and industry research → DESIGN_RESEARCH.md
- [x] Technical facts verified → TECH_RESEARCH.md
- [x] SEO strategy → SEO_STRATEGY.md
- [x] Sitemap / URL scheme → SITEMAP.md
- [x] Content model → CONTENT_MODEL.md
- [x] Build plan approved (2026-12-08) → BUILD_PLAN.md

## Step 2: Design (Claude Design)
- [x] Design System artifact (colours, type, components)
- [x] Concepts canvas: 3 directions × Home / Category / Part / Branch on desktop, plus Home at phone width
- [x] DESIGN.md
- [ ] **Gate B: the MD picks a direction**

## Step 3: Scaffold & back end
- [x] Next.js + Payload app, Docker Compose (Postgres), env example
- [x] Collections & globals per CONTENT_MODEL.md, roles, localisation (`en`)
- [x] Plugins: seo, redirects, search, nested-docs, import-export (form-builder dropped, see DECISIONS)
- [x] Product quality gate hook + slug/redirect hooks
- [x] Enquiry flow: save → Graph email → WhatsApp link helper; consent; honeypot; rate limit
- [x] Tests (Vitest + Playwright) and GitHub Actions CI
- [ ] Test Graph email against the real M365 tenant (needs the app registration, QUESTIONS D7)
- [ ] Try a real Excel/CSV product import once product data arrives (QUESTIONS D3)
- [ ] Enquiry retention job (purge after 24 months)
- [ ] Lighthouse CI budgets (added with the front end in Step 4)

## Step 4: Front end (after Gate B)
- [ ] Routes per SITEMAP.md, metadata, JSON-LD, sitemaps, robots
- [ ] Search (keyword / part number / size)
- [ ] Crawl the old site → starter content + REDIRECTS.md
- [ ] `.wpress` salvage → WPRESS_REVIEW.md (when the file arrives)
- [ ] Lighthouse ≥ 90 budgets

## Step 5: Launch
- [ ] DEPLOYMENT.md (VPS, Docker, HTTPS, backups, monitoring, DNS checklist keeping M365 intact)
- [ ] ADMIN_GUIDE.md, SEARCH_CONSOLE_SETUP.md
- [ ] Staging review with the MD; NAP cleanup across directories; GBP links

## Future phases
- [ ] Sinhala / Tamil
- [ ] E-shop (prices, stock, cart, payments)
