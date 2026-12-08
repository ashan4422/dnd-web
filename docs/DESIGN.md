# Design: concepts and chosen direction

Status: **Waiting for the MD to pick a direction (Gate B).** 2026-12-08.
Research behind these concepts: [DESIGN_RESEARCH.md](DESIGN_RESEARCH.md).

## Where to look (Claude Design)
| What | Link |
|---|---|
| Website concepts canvas (3 directions) | https://claude.ai/artifact/1VifoBjpi4knMFtpFiqkSJ |
| Design system (colours, type, spacing, components) | https://claude.ai/artifact/VM8cvcYUrUBdVEGs63op8t |

Both are private to the MD's Claude account until shared from the page's Share menu.
Source files are kept in this repo under `design/concepts/` and `design/design-system/`.

## What is on the canvas
One canvas page per direction. Each shows the **Home**, **Category** (deep groove ball bearings), **Part page** (6205-2RS) and **Branch** (Kandy) pages on desktop, plus the home page at phone width. The links work in Play mode (Home → Category → Part → Branch).

| # | Direction | Idea | Inspired by |
|---|---|---|---|
| 1 | **Precision Light** | White and steel grey, navy headings, red only on action buttons. The home page opens with a "Find your part" search by part number or size, then a dense product grid. Catalogue-first. | McMaster-Carr density, Jonite's category → spec flow, Flex-N-Gate's navy on white |
| 2 | **Engineered Dark** | Deep navy hero with large, light-weight headline, a bearing line drawing, and amber part numbers. Dark bands alternate with light catalogue sections. | Q-Industrial and OneTech (Awwwards): dark base, one accent |
| 3 | **Heritage Bold** | The existing navy + red used strongly: a red hero block, "since 1990", branches and people first, bold headings, warm off-white ground. | D&D's own logo colours; Corteco/NSK red; branch-led local SEO |

**Shared by all three**
- Fonts: Archivo (headings), IBM Plex Sans (text), IBM Plex Mono (part numbers and sizes). All free, and paired with Noto Sans Sinhala/Tamil later.
- Colours from the design system: navy #0B2A4A, action red #C8102E, steel greys. Direction 2 adds amber #FBAA19 on navy; direction 3 adds warm paper #F7F4EF.
- Every text/background pair meets WCAG AA contrast (4.5:1).
- The inner pages (category, part, branch) use one shared layout, themed per direction. Only the home pages differ in layout. Once a direction is chosen, the inner pages get their own refinement.

## Placeholders and sample data (to be replaced)
- No logo yet: the name "D&D Lanka" is set in type. Vector logo needed (QUESTIONS D2).
- Photos are labelled grey/navy boxes (product photo, Colombo counter, warehouse, map).
- Kurunegala and Anuradhapura addresses and phones, opening hours and the enquiry email show as `[PLACEHOLDER]`.
- Colombo, Kandy and Negombo addresses and phones come from public listings and are **not yet confirmed** (QUESTIONS D1).
- "18,000+ items", "since 1990" and "limited company in 2005" come from the current website.
- 6205-2RS dimensions (25 × 52 × 15 mm) are the ISO standard size. Load ratings, speed, weight and brand cross-reference numbers are typical sample figures to be checked against each brand's catalogue.
- Brand names are text only; "authorised distributor" is not claimed anywhere until certificates are confirmed.

## Not checked yet
The canvas was checked by reading the source and adding up sizes, not by viewing a rendered screenshot. If anything looks cut off or misaligned when you open it, tell me and I'll fix it.

## Decision (Gate B)
- [ ] MD's choice: direction 1 / 2 / 3 / a mix (which parts?)
- [ ] Comments on fonts and colours
- [ ] Logo and photos supplied
