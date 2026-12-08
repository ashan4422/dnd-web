# Design Research: awards, industry references, colour and typography

_Researched 2026-10-31 for MD request R13. Fonts and colours of reference sites were **measured** by loading each site in a headless Chromium browser and reading the computed styles, not guessed from screenshots._

## 1. Which web design awards are honest and credible?

| Award | How it judges | Entry cost | Transparency | Use for us |
|---|---|---|---|---|
| **Awwwards** | Minimum 18 professional jurors per site. Weighted score: **Design 40%, Usability 30%, Creativity 20%, Content 10%**. The 3 scores furthest from the average are discarded. Separate Developer Award scores semantics/SEO, accessibility, performance, responsiveness and markup. | ~US$65 per entry | **High**: each juror's scores are published on the site page | **Primary source**. Caveat: rewards visual flair; we filter for usability and SEO |
| **CSS Design Awards (CSSDA)** | Separate jury scores for UI, UX and innovation, plus a public vote | Paid | Medium | Secondary source |
| **The FWA** | International jury; favours experimental, motion-heavy work | Paid | Medium | Low relevance: too experimental for a parts catalogue |
| **Webby Awards** | IADAS academy of 3,000+ digital professionals | **US$455–595** per entry (31st Webbys, final deadline) | Medium | Credible but very broad. Relevant example: Valmont Industries (corporate comms) praised for "making complex industrial information simple" |
| **Red Dot / iF** | Professional juries, product-design focus | High entry fees **plus winner fees** | Low for web | Publicly criticised: Design-Kommando's "pay to win" claim (Luerzer's Archive) and jury-conflict reports (Core77). **Low weight** |
| **SiteInspire** | Editorial curation, not an award; not pay-to-enter | Free | Curated | Good source: has an *Industry & Energy* category |
| webdesignawards.io, dotCOMM, agency "best of" lists | Run by parties selling services or entries | n/a | Self-interested | **Excluded** |

**Conclusion:** Awwwards is the most transparent (public juror scores and published criteria weights) and is our main reference, balanced by SiteInspire curation and by industry UX leaders.

## 2. Award-recognised websites in or near our industry

| Site | Recognition | Industry | Measured palette | Measured fonts | What to borrow |
|---|---|---|---|---|---|
| [Q-Industrial](https://q-industrial.com) | Awwwards **Site of the Day** 2 Jun 2024 (7.26; Dev 7.54) | Industrial coatings | #010101, #E6E6E6, accent red #CA0000 | Custom grotesk, 300 weight, 80px headings | Confident dark/light contrast with one red accent; big typography |
| [OneTech](https://onetech-tools.com) | Awwwards **Honorable Mention** 6 Dec 2025 | Industrial tools | #0D0D0D, amber #FBAA19 | Neue Montreal, Suisse Intl | A single safety-amber accent on near-black; clean product grid |
| [Jonite](https://www.jonite.com) | Awwwards **SOTD + Developer Award** 11 Oct 2025 (Dev: SEO 7.6, performance 7.6) | Engineered-stone manufacturer | #0E0E0E, #E6E7E8 | PP Neue Montreal + **Silka Mono** | **Product categories → technical specifications** flow; monospace for spec data. Closest structural match to us |
| [Flex-N-Gate](https://flexngate-europe.com) | SiteInspire | **Automotive parts** | White, navy #1A214C / #10142B, blue #1268FB | Suisse Int'l, light 72px | Navy + white corporate trust; light-weight large headings |
| [WEIMA](https://weima.com) | SiteInspire | Industrial machinery | Greys #D8D8D8 / #F3F2F2, deep teal-navy #052C33 | Okomito | Calm grey surfaces, strong photography |
| [Sun Metalon](https://sunmetalon.com) | SiteInspire | Metal recycling | Dark brown-black #1B170F, warm off-white #ECE7E2, orange | Rector, Bastardo | Warm neutrals instead of cold white |
| [APC Pallets](https://www.apc-pallets.nl) | Awwwards HM 12 Sep 2026 | Pallets / wood | #042A22, #90C685 | Aspekta | One dark brand colour + one light tint, used consistently |
| [Fukoku Tokai](https://www.fukokutokai.co.jp) | Awwwards Nominee 2025 | Rubber / engineering products | n/a | Web fonts | Japanese engineering clarity |

### Industry UX leaders (not award winners, but best in class for what we do)
| Site | Measured palette | Fonts | Lesson |
|---|---|---|---|
| [SKF](https://www.skf.com) | Black/white + pure blue #0000FE | SKF Sans (custom) | Brand discipline |
| [NOK-Freudenberg FST](https://www.fst.com) | Navy #004388, cyan #00A6E2, light grey #F2F5F9 | TheSans | Navy = precision for sealing tech |
| [Corteco](https://www.corteco.com) | Red #D20A10, black, greys | Bliss Pro | Aftermarket red |
| [Timken](https://www.timken.com) | Grey #434347, blue #005677 | **IBM Plex Sans** | Engineering-grade free font works at scale |
| [NSK](https://www.nsk.com) | Red #E4032E accent, greys | Open Sans | |
| [McMaster-Carr](https://www.mcmaster.com) | White, greys, green #336633 | Helvetica Neue, DIN | **The gold standard for fast, dense, findable parts catalogues**: instant search, spec filters, no clutter |

### Patterns shared by the winners
1. One neutral or dark base plus **one strong accent** colour (never several competing brights).
2. Large headings in light-to-medium-weight **grotesk sans** fonts.
3. **Monospace or tabular figures for technical data** (Jonite, Silka Mono).
4. Real, large photography of products, facilities and people, not stock clip-art.
5. Generous whitespace; decoration kept to a minimum.
6. Clear **category → product → specification** navigation.

## 3. Our current brand (measured)
- Logo: navy (~#000060 / #484878) + red (~#A80000 / #FF0000). The only copy online is an **89×91 px JPG**, so a vector logo is needed (QUESTIONS D2).
- Live site: navy **#0F365E**, red **#F43A3D**, grey #EFEFEF; font **Montserrat**.
- SEO problem seen: image alt text doesn't match the images (e.g. alt "Agriculture" on the wind-turbines image).

## 4. Colour theory applied to D&D
- **Meaning in this industry:** blue/navy = trust, precision, engineering (SKF, FST, Timken, Flex-N-Gate). Red = energy, urgency, action (NSK, Corteco, Q-Industrial). Amber = industrial safety (OneTech).
- **D&D already owns navy + red.** Keep that brand equity rather than rebrand, and modernise how it is used.
- **60-30-10 rule:**
  - 60% neutrals (warm off-white, steel greys);
  - 30% deep navy for headings, header/footer and dark sections;
  - 10% red, reserved for calls to action (Enquire, WhatsApp, Call) so they stand out.
- **Accessibility (WCAG 2.2 AA needs 4.5:1 for normal text). Contrast measured:**

| Colour | On white | On #F5F6F8 | Verdict |
|---|---|---|---|
| Current red #F43A3D | **3.80** | 3.52 | ❌ Fails for text. Large graphics only |
| Proposed red #C8102E | **5.88** | 5.44 | ✅ Text and buttons |
| Current navy #0F365E | 12.28 | 11.36 | ✅ |
| Proposed deep navy #0B2A4A | **14.54** | 13.45 | ✅ |
| Steel grey #5B6B7C | 5.47 | 5.06 | ✅ Secondary text |
| Amber #FBAA19 | 1.93 | 1.79 | ❌ On light backgrounds; ✅ 7.52 on navy |

- **Avoid supplier look-alikes:** don't use SKF's pure blue or Corteco's exact red, so D&D doesn't look like a brand's own site.

**Draft palette (refined in Claude Design):**
| Token | Hex | Use |
|---|---|---|
| navy-900 | #0B2A4A | Primary brand, headings, header/footer |
| navy-700 | #1D4E89 | Links, hover |
| red-600 | #C8102E | Calls to action, key highlights |
| red-500 | #F43A3D | Large graphics only (legacy brand red) |
| steel-600 | #5B6B7C | Secondary text |
| steel-100 | #E6E9ED | Borders, dividers |
| paper | #F5F6F8 | Section backgrounds |
| white | #FFFFFF | Base |
| amber-400 | #FBAA19 | Optional: "in stock" / safety badges, on navy only |

## 5. Typography (with Sinhala and Tamil in mind)
Verified via the Google Fonts metadata API (2026-10-31):
- Families with **Sinhala**: Abhaya Libre, Gemunu Libre, Google Sans, Maname, **Noto Sans Sinhala**, Noto Serif Sinhala, Stick No Bills, Yaldevi.
- Families with **Tamil**: Anek Tamil, Catamaran, Hind Madurai, Mukta Malar, **Noto Sans Tamil**, Google Sans, and others.
- **Only Google Sans** covers Latin + Sinhala + Tamil in one family. It was added Dec 2025, weights 400–700 only, and is visually associated with Google products.
- Noto Sans Sinhala and Noto Sans Tamil are variable fonts (weight 100–900, width 62.5–100), so they can be tuned to match any Latin sans.
- The winners' fonts (Neue Montreal, Suisse Intl) are paid. Free grotesks with a similar feel: **Inter / Inter Tight** (optical-size axis, tabular figures), **IBM Plex Sans** (engineering heritage; Timken uses it), **Archivo** (width axis, good for condensed industrial headings), Hanken Grotesk, Geist.

**Recommendation (final pick in Claude Design):**
- Headings: Inter Tight or Archivo (semi-condensed, 500–700).
- Body/UI: Inter (tabular figures for numbers).
- Part numbers and spec tables: **IBM Plex Mono** or JetBrains Mono.
- Sinhala/Tamil later: Noto Sans Sinhala / Noto Sans Tamil as script fallbacks in the same font stack.
- All fonts self-hosted through `next/font` (no runtime Google requests, which is faster and better for privacy).

## Sources
- Awwwards: [evaluation system](https://www.awwwards.com/about-evaluation/), [Q-Industrial](https://www.awwwards.com/sites/q-industrial), [Jonite](https://www.awwwards.com/sites/jonite), [OneTech](https://www.awwwards.com/sites/onetech), [APC](https://www.awwwards.com/sites/apc), [Fukoku Tokai](https://www.awwwards.com/sites/fukokutokai-co-ltd), [manufacturing search](https://www.awwwards.com/inspiration_search/manufacturing/)
- [SiteInspire: Industry & Energy](https://www.siteinspire.com/websites/category/industry-and-energy)
- Webby: [entry guidelines](https://www.webbyawards.com/eligibility-and-guidelines/), [Valmont example](https://digitalsynopsis.com/design/webby-award-winning-corporate-websites/)
- Red Dot/iF criticism: [Luerzer's Archive](https://www.luerzersarchive.com/features/red-dot-design-awards-controversy/), [Core77](https://boards.core77.com/t/if-and-red-dot-award/27511)
- Award overviews (secondary): [Ramotion](https://www.ramotion.com/blog/web-design-awards/), [Tenet critique](https://www.wearetenet.com/thoughts/design-awards-vs-real-ux-results)
- Google Fonts metadata API: https://fonts.google.com/metadata/fonts
