# dnd-web — Dee & Dee Lanka (Pvt) Ltd website rebuild

Working repository for the new Dee & Dee Lanka website: an SEO-first site with an admin panel,
rebuilt from scratch (the vendor's WordPress site is not being kept).

## Run it locally

Needs Node 22, pnpm and PostgreSQL 16 (or Docker).

```bash
docker compose up -d          # starts PostgreSQL (or use your own and create a "dnd" database)
cp .env.example .env          # then set PAYLOAD_SECRET (openssl rand -hex 32)
pnpm install
pnpm dev                      # http://localhost:3000 and http://localhost:3000/admin
```

The first account you create at `/admin` becomes the admin.

| Command | What it does |
|---|---|
| `pnpm dev` | Development server |
| `pnpm lint` / `pnpm typecheck` | Code checks |
| `pnpm test:int` | Unit and database tests (uses a `dnd_test` database) |
| `pnpm test:e2e` | Browser tests against the running app |
| `pnpm build` | Production build |
| `pnpm payload generate:types` | Regenerate `src/payload-types.ts` after changing a collection |

## Where things are

| Path | What |
|---|---|
| `src/collections/`, `src/globals/` | The content model (what staff edit in the admin panel) |
| `src/access/roles.ts` | Admin and editor permissions |
| `src/lib/` | Slugs, part-page quality gate, WhatsApp links, URLs |
| `src/email/graphAdapter.ts` | Email through Microsoft 365 (Graph) |
| `src/app/(frontend)/` | The public website (placeholder until the design is chosen) |
| `design/` | Sources of the Claude Design concepts and design system |
| `docs/` | Plans, research, decisions and progress |

## Project docs (kept up to date as work progresses)

| File | Purpose |
|---|---|
| [CLAUDE.md](CLAUDE.md) | Standing working rules for Claude Code sessions |
| [docs/BUILD_PLAN.md](docs/BUILD_PLAN.md) | Approved build plan |
| [docs/DESIGN_RESEARCH.md](docs/DESIGN_RESEARCH.md) | Design awards, reference sites, colour, fonts |
| [docs/DESIGN.md](docs/DESIGN.md) | Design concepts (Claude Design links) and the chosen direction |
| [docs/TECH_RESEARCH.md](docs/TECH_RESEARCH.md) | Verified technical facts |
| [docs/SITEMAP.md](docs/SITEMAP.md) | Site structure and URLs |
| [docs/CONTENT_MODEL.md](docs/CONTENT_MODEL.md) | Admin-panel content model |
| [docs/COMPANY_PROFILE.md](docs/COMPANY_PROFILE.md) | Everything researched about the company, with sources and conflicting data flagged |
| [docs/REQUIREMENTS.md](docs/REQUIREMENTS.md) | Draft requirements — to be confirmed with the MD |
| [docs/QUESTIONS.md](docs/QUESTIONS.md) | Open questions for the MD, and answers once received |
| [docs/TECH_STACK.md](docs/TECH_STACK.md) | Framework options and recommendation |
| [docs/SEO_STRATEGY.md](docs/SEO_STRATEGY.md) | SEO plan (the site's main purpose) |
| [docs/PLAN.md](docs/PLAN.md) | Phased plan of work |
| [docs/PROGRESS.md](docs/PROGRESS.md) | Dated progress log |
| [docs/DECISIONS.md](docs/DECISIONS.md) | Decisions made and why |
