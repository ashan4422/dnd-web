# Decisions Log

| Date | Decision | Reason | Status |
|---|---|---|---|
| 2026-09-29 | Keep all planning/progress in separate `.md` files under `docs/` | MD's instruction | Final |
| 2026-09-29 | Do not run the vendor's code until it has been scanned | Unknown third-party code may contain malware or nulled plugins | Final |
| 2026-10-31 | **Rebuild from scratch**; do not continue the vendor's WordPress site | MD: unhappy with design; wants a framework that's easier to change with Claude Code | Final |
| 2026-10-31 | Main objective of the site is **SEO / Google ranking** | MD | Final |
| 2026-10-31 | E-shop, prices, stock and extra languages are **future phases**, but the architecture must support them | MD | Final |
| 2026-10-31 | Self-hosted by D&D | MD | Final |
| 2026-10-31 | Content entered by D&D staff through an admin panel | MD | Final |
| 2026-10-31 | Stack: **Next.js + Payload CMS + PostgreSQL** | MD approved (R2) | Final |
| 2026-10-31 | Hosting on a **VPS / cloud server** (Node.js + PostgreSQL capable) | MD (R1) | Final |
| 2026-10-31 | `.wpress` file: **quick reference / salvage only**, no full audit | MD (R3) | Final |
| 2026-10-31 | Catalogue: **one SEO page per part number**, with bulk import from Excel/ERP | MD (R4); biggest long-tail SEO opportunity | Final |
| 2026-11 | Admin roles: **admin** and **editor** | MD (R5) | Final |
| 2026-11 | Keep **dndlanka.com**; 301-redirect all old Joomla URLs | MD (R6); protects existing rankings | Final |
| 2026-11 | Localisation enabled from day one with `en` only; text fields marked `localized` | MD (R7) wants languages to be easy later; retrofitting needs data migration (TECH_RESEARCH.md) | Final |
| 2026-11 | Add a **Knowledge (blog)** section and every reasonable SEO feature | MD (R8) | Final |
| 2026-11 | Enquiries go to **email + WhatsApp + admin panel** | MD (R9) | Final |
| 2026-11 | Website email sends via **Microsoft Graph API** (OAuth, one mailbox), not SMTP | M365 (R11); Basic SMTP AUTH is disabled by default from end Dec 2026 | Final |
| 2026-11 | Starter content copied from the current site | MD (R12) | Final |
| 2026-11 | Design based on credible-award research; Awwwards as primary reference; Red Dot/iF given low weight | MD (R13); see DESIGN_RESEARCH.md | Final |
| 2026-12-08 | Build plan approved (docs/BUILD_PLAN.md) | MD approved in plan mode | Final |
| 2026-12-08 | Standing rules recorded in CLAUDE.md: research deeply, plan first, use Claude Design, record in .md | MD instruction | Final |
| 2026-12-08 | Pin Payload **3.94.x** + Next **16.5.x** (latest stable on this date) | npm registry check | Final |
| 2026-12-08 | Part pages = one per **part designation** with brands listed inside | Avoids near-duplicate pages (Google scaled-content policy) | **Proposed: MD to confirm (D6)** |
| 2026-12-08 | Part-page **quality gate**: incomplete parts are `noindex` | Google scaled-content-abuse policy | Final |
| 2026-12-08 | Enquiry form includes a PDPA privacy notice, consent checkbox and 24-month retention | Sri Lanka PDPA obligations start 1 Jan 2027 | Final (retention period adjustable) |
| 2026-12-08 | Fonts self-hosted via next/font; Noto Sans Sinhala/Tamil as future script fallbacks | DESIGN_RESEARCH.md §5 | Final (exact Latin font chosen at Gate B) |
| 2026-12-08 | Draft fonts: Archivo (headings), IBM Plex Sans (text), IBM Plex Mono (part numbers) | Free, engineering character (Timken uses IBM Plex), pair with Noto Sinhala/Tamil; avoids the overused Inter | **Proposed: confirmed at Gate B** |
| 2026-12-08 | Concept inner pages share one themed layout; phone views for home pages only | Keeps the comparison focused on what differs; refine after the direction is chosen | Final |
| 2026-12-08 | Enquiries are a purpose-built collection, **not** the form-builder plugin | Typed fields, links to product and branch, status workflow, consent rule and privacy access are simpler and safer this way. The plugin can be added later for other forms | Final (deviation from BUILD_PLAN) |
| 2026-12-08 | Next.js pinned to **16.4.6** (not 16.5.1) | It is the version the Payload 3.94.2 template ships and tests against | Final |
| 2026-12-08 | Production Dockerfile, migrations and backups deferred to Step 5 | Local dev uses `docker compose` for PostgreSQL only; the template Dockerfile was removed because it was not yet correct for this project | Final |
| 2026-12-08 | Slug (and product title) are optional in the form and filled automatically | A required-but-empty slug blocked saving in the admin form | Final |
