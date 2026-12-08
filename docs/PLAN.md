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
- [ ] Next.js + Payload app, Docker Compose (Postgres), env example
- [ ] Collections & globals per CONTENT_MODEL.md, roles, localisation (`en`)
- [ ] Plugins: seo, redirects, form-builder, search, nested-docs, import-export
- [ ] Product quality gate hook + slug/redirect hooks
- [ ] Enquiry flow: save → Graph email → WhatsApp link; consent; rate limit
- [ ] Tests (Vitest + Playwright) and GitHub Actions CI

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
