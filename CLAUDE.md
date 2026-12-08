# CLAUDE.md: Dee & Dee Lanka website

## Who and what
- Client: **Dee & Dee Lanka (Pvt) Ltd** (D&D Lanka, dndlanka.com). Importer and distributor of bearings, oil seals, hydraulic seals, O-rings, brake pads, belts and grease, with 5 branches in Sri Lanka. The person giving instructions is the company's **Executive & Managing Director (the MD)**.
- Project: replace the vendor's WordPress site with an **SEO-first website + admin panel**, self-hosted on a VPS. Later phases add an e-shop and Sinhala/Tamil.
- Stack: **Next.js + Payload CMS 3 + PostgreSQL**, TypeScript. See `docs/TECH_STACK.md`.

## Standing working rules from the MD (always follow)
1. **Research deeply and accurately** whenever facts are needed. Cite sources and flag conflicts. Don't answer from memory when versions, policies or prices may have changed.
2. **Plan before doing anything.** Use plan mode for any non-trivial change and get the MD's approval before building.
3. **Use Claude Design** (Design / Design System artifact types) for design work.
4. **Record everything in proper `.md` files** under `docs/`:
   - Log each session's work in `docs/PROGRESS.md` (dated).
   - Log decisions in `docs/DECISIONS.md`.
   - Log questions and answers in `docs/QUESTIONS.md`.
   - Keep `docs/PLAN.md` checkboxes current.
5. Ask the MD when a decision is theirs to make; don't assume.

## Project rules
- Develop on branch `claude/busy-tesla-pdi44c`; commit and push when a step is done.
- Payload localisation is **on from day one** (locale `en` only). Mark every user-facing text field `localized: true` so Sinhala/Tamil can be added later without migrating data.
- SEO is the main goal. Every public page needs metadata, canonical, JSON-LD and a sitemap entry. Part pages stay `noindex` until they meet the data-quality gate (`docs/SEO_STRATEGY.md`).
- Email sends through **Microsoft Graph** (M365), never SMTP basic auth. Never touch M365 DNS records (MX/SPF/DKIM/DMARC/autodiscover).
- Never commit secrets; use `.env` (git-ignored) and `.env.example`.
- Treat the vendor's `.wpress` file as untrusted: unpack in an isolated directory, never execute it.

## Doc index
| File | Purpose |
|---|---|
| `docs/BUILD_PLAN.md` | Approved build plan (2026-12-08) |
| `docs/PLAN.md` | Phase checklist |
| `docs/PROGRESS.md` | Dated progress log |
| `docs/DECISIONS.md` | Decisions log |
| `docs/QUESTIONS.md` | Questions for the MD and answers |
| `docs/REQUIREMENTS.md` | Requirements (v1.0) |
| `docs/COMPANY_PROFILE.md` | Company research |
| `docs/DESIGN_RESEARCH.md` | Award research, colour, typography |
| `docs/DESIGN.md` | Design concepts and the chosen direction |
| `docs/TECH_RESEARCH.md` | Verified technical facts (versions, M365, PDPA, Google) |
| `docs/TECH_STACK.md` | Stack choice and pinned versions |
| `docs/SEO_STRATEGY.md` | SEO plan |
| `docs/SITEMAP.md` | Information architecture and URLs |
| `docs/CONTENT_MODEL.md` | Payload collections and fields |
