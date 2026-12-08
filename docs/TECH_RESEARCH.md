# Technical Research: verified facts

_Each fact was checked against a source on the date shown. Re-check before relying on anything older than a few months._

## Versions (npm registry)
| Package | 2026-10-31 | **2026-12-08** | Notes |
|---|---|---|---|
| payload / @payloadcms/* | 3.92.1 | **3.94.2** | v4 is beta (4.0.0-beta.12), so we stay on v3 |
| next | 16.4.3 | **16.5.1** | `@payloadcms/next@3.94.2` peer: `>=16.4.5 <17` |
| next (pinned in this repo) | n/a | **16.4.6** | The version the Payload 3.94.2 template ships with |
| Node.js (this environment) | n/a | 22.x | Use Node 22 LTS in Docker |

Official Payload plugins used: `plugin-seo`, `plugin-redirects`, `plugin-form-builder`, `plugin-search`, `plugin-nested-docs`, `plugin-import-export` (CSV/JSON bulk import/export). `plugin-ecommerce` exists for the future shop phase (it was described as beta in 2026 reviews).

## Payload localisation
- Locales are set in `localization.locales`, and fields opt in with `localized: true` ([docs](https://payloadcms.com/docs/configuration/localization)).
- Changing `localized` on fields that **already hold data** needs a migration ([docs](https://payloadcms.com/docs/configuration/localization); a community report says existing values must be re-saved).
- **Decision:** enable localisation now with `en` only and mark user-facing text fields localized. Adding `si`/`ta` later is then a config change plus translation work.
- Postgres stores localized fields in separate `_locales` tables; schema changes go through `payload migrate:create` / `payload migrate` ([docs](https://www.payloadcms.com/docs/database/postgres)).

## Google Search
- **Scaled content abuse** (Google, March 2024): many pages generated mainly to manipulate rankings, with unoriginal, low-value content, is spam whether made by people or automation ([Google blog](https://developers.google.com/search/blog/2024/03/core-update-spam-policies)). Programmatic pages built on real, distinct data are fine.
  → Part pages must carry real data (dimensions, specs, cross-references, brands, availability). Incomplete pages are `noindex` until they pass a quality gate.
- **Product snippet** rich results need `name` plus at least one of `offers`, `review` or `aggregateRating` ([Google docs](https://developers.google.com/search/docs/appearance/structured-data/product-snippet)). With no prices, expect no product rich snippet until the e-shop. We still output Product, Organization, BreadcrumbList and LocalBusiness schema.

## Microsoft 365 email from the website
- Exchange Online retires **Basic auth for SMTP AUTH client submission**. Revised timeline (Microsoft, 27 Jan 2026):
  - unchanged until December 2026;
  - **disabled by default for existing tenants at the end of December 2026** (admins can re-enable it for now);
  - final removal date to be announced in 2027.
  
  Sources: [Tech Community](https://techcommunity.microsoft.com/blog/exchange/exchange-online-to-retire-basic-auth-for-client-submission-smtp-auth/4114750), [office365itpros](https://office365itpros.com/2026/01/29/smtp-auth-basic-retirement/), [Message Center MC786329](https://mc.merill.net/message/MC786329).
- **Decision:** send through the **Microsoft Graph `sendMail` API** using an Entra ID app registration (client-credentials OAuth) with `Mail.Send` application permission, **restricted to one mailbox** (Exchange RBAC for Applications / application access policy). No SMTP passwords stored.

## Sri Lanka Personal Data Protection Act (PDPA) No. 9 of 2022
- Gazette 2498/16 (22 July 2026) sets **1 January 2027** as the start of Part I (processing of personal data) and Part III (controllers and processors) ([summary](https://en.wikipedia.org/wiki/Personal_Data_Protection_Act_(Sri_Lanka)), [DPA](https://www.dpa.gov.lk/)).
- No cookie-specific guidance found yet. The Data Protection Authority says rules and guidelines are coming.
- **For us:** enquiry forms collect personal data, so they need a privacy notice, an explicit consent checkbox, a retention period (purge old enquiries) and admin-only access to enquiries. Analytics consent is to be revisited when DPA guidance appears.

## Competitors seen in search (2026-10-31)
- [TAD Enterprise](https://tad.lk/) (Wattala): bearings, oil seals.
- [Bearings.lk](https://bearings.lk/store-listing/) (Colombo 10): online bearing store.
- NTN Bearing LVS Sri Lanka (Facebook only).
- D&D's current site and Facebook already appear for "bearings oil seals supplier Sri Lanka", so existing rankings must be protected with 301 redirects.

## NAP inconsistencies found online
| Item | Variants found |
|---|---|
| Head office | 281 Panchikawatte Rd, Colombo 10 · 247 Sri Sangaraja Mawatha, Colombo 10 |
| Phones | 011 475 8888 · 011 462 1337 · 011 462 1335 · 011 471 8292 · 011 234 7810 · 077 766 9667 · 077 340 7052 (Kandy) · 077 340 7054 (Negombo) |
| Founded | 1990 (own site) · 1982 (TradeIndia) |
| Incorporated | 2005 · 2012 (LankaYP) |
