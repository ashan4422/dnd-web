# Progress Log

## 2026-09-29
- Repository initialised with project docs.
- Researched company online (website, LinkedIn, directories). No saved Claude memory about the company was available in this session.
- Found: current live site is Joomla on PHP 7.2 (end-of-life), branch page lists only 1 of 5 branches, no email shown, conflicting founding year/address data online.
- Drafted requirements (v0.1) and 25 questions for the MD.
- **Next:** MD answers questions, then sends the `.wpress` file for the audit.

## 2026-10-31
- Received MD's round-1 answers: rebuild on a new framework; SEO is the main goal; broad audience; content via admin panel; self-hosted; e-shop/languages/prices are future phases; company facts and brand assets come later.
- Updated QUESTIONS.md (answers recorded + 13 round-2 questions), REQUIREMENTS.md → v0.2, DECISIONS.md.
- New: TECH_STACK.md (recommend Next.js + Payload CMS + PostgreSQL; fallback Laravel + Filament), SEO_STRATEGY.md (including NAP inconsistencies found online).
- PLAN.md restructured into Discovery → Planning → Build → Launch → Future.
- **Next:** MD answers round-2 (most important: R1 server type, R2 stack approval, R3 `.wpress` role, R4 catalogue depth), then SITEMAP.md and CONTENT_MODEL.md.
- Round-2 partial answers: VPS hosting ✅, `.wpress` = quick reference only ✅, a page per part number ✅. Framework: MD asked for a plain-language explanation, now added to TECH_STACK.md.
- **Next:** MD approves the framework (R2) and answers R5–R13; MD sends the `.wpress` file.

## 2026-11 (MD answers)
- MD answered R2–R13: Next.js + Payload approved; admin + editor roles; keep domain + redirects; English first, languages later; blog + all SEO; enquiries to email + WhatsApp + admin; GBPs exist, Search Console unsure; email on M365; may copy existing text; design to be based on award research.
- MD set standing rules: research deeply, plan before acting, use Claude Design, record everything in .md files.

## 2026-12-08
- Planning research done in plan mode: credibility of design awards; award-winning industrial sites (fonts/colours measured in a headless browser); colour contrast maths; Google Fonts script coverage; Payload localisation; Google scaled-content and product-schema rules; M365 SMTP AUTH retirement; Sri Lanka PDPA dates; competitors.
- **Build plan approved by the MD** → BUILD_PLAN.md.
- Step 1 (documentation) done: added CLAUDE.md, DESIGN_RESEARCH.md, TECH_RESEARCH.md, SITEMAP.md, CONTENT_MODEL.md, BUILD_PLAN.md; updated QUESTIONS (R2–R13 answered, round 3 open items D1–D8), DECISIONS, REQUIREMENTS v1.0, SEO_STRATEGY v1.0, TECH_STACK (pinned versions), PLAN.
- Versions re-checked: Payload 3.94.2, Next 16.5.1.
- **Next:** Step 2 (Claude Design concepts), then Step 3 (scaffold and back end).
- Step 2 (design) done up to the approval gate: published the **D&D Lanka Design System** and the **Website Concepts** canvas in Claude Design with three directions (Precision Light, Engineered Dark, Heritage Bold). Sources saved under `design/`. Details and links in DESIGN.md.
- Deviation from the plan: phone-width views are shown for the three home pages only; the category, part and branch pages share one layout themed per direction. They will be refined after the direction is chosen.
- **Waiting on the MD:** pick a direction (Gate B, QUESTIONS D5).
- Step 3 (scaffold and back end) done:
  - Next.js 16.4.6 + Payload 3.94.2 + PostgreSQL app scaffolded; localisation on (`en`).
  - Content model built: Products, Categories (nested), Brands, Industries, Pages, Knowledge articles and categories, Media, Branches, Enquiries, Users; globals Site settings, Header, Footer.
  - Roles: admin and editor. The first account becomes admin; editors cannot manage users, settings or redirects.
  - SEO plumbing: SEO fields on every public collection, redirects with automatic 301 on address change, search index, product quality gate (`Ready for Google`).
  - Enquiries: public create with consent, honeypot and rate limit; saved, then emailed through a Microsoft Graph adapter (skipped and logged when M365 is not configured); WhatsApp link helper.
  - Bulk import/export enabled for products, categories and brands.
  - **Verified here:** lint and type check clean; 24 unit tests and 16 database tests pass; 5 browser tests pass (admin login, editor limits, slug generation, enquiry API); production build succeeds. Screenshots in `docs/screenshots/`.
  - **Not verified yet:** real email delivery through M365 (needs the app registration); a real CSV/Excel import (needs product data); `docker compose` (Docker is not running in this environment, PostgreSQL was run directly).
  - The GitHub Actions CI run for this commit passed (lint, type check, tests, build, browser tests).
- **Next:** MD picks a design direction (Gate B) → Step 4 front end.
