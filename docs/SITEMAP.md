# Sitemap & URL Scheme

Status: **v1.0 draft, 2026-12-08.** English URLs have no language prefix. Sinhala/Tamil will later live under `/si/…` and `/ta/…`, with hreflang tags.

## Primary navigation
`Products` · `Brands` · `Industries` · `Branches` · `Knowledge` (blog) · `About` · `Contact`, plus a prominent **search** (part number / size) and an **Enquire / WhatsApp** button.

## Pages and URLs
| Page | URL | Source in CMS | Indexable |
|---|---|---|---|
| Home | `/` | Pages (slug `home`) | ✅ |
| All products | `/products` | Categories (top level) | ✅ |
| Category | `/products/bearings` | Categories | ✅ |
| Sub-category | `/products/bearings/deep-groove-ball-bearings` | Categories (nested) | ✅ |
| **Part page** | `/products/bearings/deep-groove-ball-bearings/6205-2rs` | Products | ✅ only when the quality gate passes |
| Brands index | `/brands` | Brands | ✅ |
| Brand | `/brands/skf` | Brands (+ its products) | ✅ |
| Industries index | `/industries` | Industries | ✅ |
| Industry | `/industries/automotive` | Industries | ✅ |
| Branches index | `/branches` | Branches | ✅ |
| Branch | `/branches/kandy` | Branches | ✅ |
| Knowledge (blog) | `/knowledge`, `/knowledge/how-to-measure-an-oil-seal` | Posts | ✅ |
| Knowledge category | `/knowledge/category/maintenance` | Post categories | ✅ |
| About | `/about` | Pages | ✅ |
| Vision & mission | `/about/vision-mission` | Pages | ✅ |
| Management | `/about/management` | Pages | ✅ (when content exists) |
| Contact / enquiry | `/contact` | Pages + form | ✅ |
| Request a quote | `/enquiry?part=6205-2rs` | Form | ❌ `noindex` |
| Search | `/search?q=…` | Search plugin | ❌ `noindex` |
| Privacy policy | `/privacy` | Pages | ✅ |
| Admin | `/admin` | Payload | ❌ blocked in robots.txt |

## Technical URLs
- `/sitemap.xml`: index pointing to `sitemap-pages.xml`, `sitemap-products-N.xml` (≤ 50,000 URLs each), `sitemap-posts.xml`, `sitemap-brands.xml`, etc. Only indexable URLs are listed.
- `/robots.txt`
- `/feed.xml`: Knowledge RSS feed.

## URL rules
- Lowercase, hyphenated, no `index.php`, no trailing slash.
- A part slug is the normalised designation: `6205-2RS` → `6205-2rs`; `TC 35x52x7` → `tc-35x52x7`.
- A changed slug automatically creates a 301 redirect (redirects plugin + a hook).
- Old Joomla URLs (`/index.php/...`) 301 to their new equivalents. The map lives in `docs/REDIRECTS.md`.
