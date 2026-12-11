# Architectural decisions

## Search indexing rules for the static site

- **Date:** 2026-12-08.
- **Decision:** Keep page titles, descriptions, and indexing flags in one registry (`lib/route-meta.ts`), read by both the browser and the prerender. Illustrative work pages (`/work` and `/work/*`) stay `noindex, follow` and out of the sitemap. Unknown URLs return a prerendered `noindex` 404 page with HTTP 404, and removed `/jobs`, `/admin`, and `/api` URLs return 410.
- **Reason:** The React migration left the per-page metadata in unused Next.js exports, published one-line generic descriptions, and indexed `/work` again, reversing the 2026-11-30 decision. A home-page fallback for unknown URLs creates soft-404s.
- **Status:** Implemented and checked locally; the host configuration needs to be applied when deploying.

## Default-on advertising in the static site

- **Date:** 2026-12-07.
- **Decision:** When AdSense is configured and enabled, load it on eligible blog articles without any site advertising-choice popup or browser-stored advertising preference. Analytics preferences remain separate.
- **Reason:** The owner requested default advertising and removal of the advertising popup code after seeing it flicker on reload.
- **Deployment consequence:** The site does not determine visitor region or provide a certified CMP. Configure any required regional consent management before enabling AdSense for those visitors.
- **Status:** Implemented locally; live ad serving and regional consent setup remain unverified.

## Static React/Vite migration

- **Date:** 2026-12-07.
- **Decision:** Replace the Next.js application with a static React/Vite build, prerender the marketing and toolbox routes into separate outputs, and remove the jobs, admin, database, and application API code.
- **Reason:** The owner requested a React stack and said the backend-dependent jobs and admin pages are not needed for now.
- **Contact consequence:** The enquiry form opens an email draft; it cannot report delivery or store a lead without a server.
- **Deployment consequence:** The main and utility domains need static hosting, route fallback, HTTPS, and explicit handling for removed URLs. Existing database rows are untouched by the code change.
- **Status:** Implemented locally; deployment remains pending.

The Next.js, database, jobs, and admin decisions below are historical and superseded for the current codebase. They remain as a record of earlier implementation choices.

## Jobs portal persistence and scheduling

- **Date:** 2026-10-22.
- **Decision:** Extend the existing Prisma/PostgreSQL setup, store normalized jobs and admin sessions in new tables, and trigger sync through a secret-protected external cron request.
- **Reason:** Prisma was already deployed in this repository; a second ORM would duplicate schema and migrations. Next.js requests do not provide a persistent timer.
- **Trade-off:** Manual and scheduled sync work occupy their requests; large feeds need a durable worker and deployment timeout review. Provider data is displayed only after explicit configuration and a successful sync.
- **Status:** Implemented locally; migrations applied to the configured Neon database on 2026-10-22. The first live sync inserted 297 real jobs from Remotive, two Greenhouse boards, and one Lever site. Deployed scheduling remains unverified.

This record separates current code choices from historical approval. Dates and alternatives are marked unknown where the repository does not establish them. `Accepted (observed)` means the approach is present in code; it does not claim a formal decision meeting occurred.

## Public App Router site with static content

- **Date:** Unknown.
- **Decision:** Use Next.js App Router pages backed by typed in-repository service and illustrative portfolio data.
- **Context/problem:** Present studio services and example approaches with navigable detail pages.
- **Chosen approach:** `app/` pages render `data/services.ts` and `data/portfolio.ts`; detail routes use `generateStaticParams` and `dynamicParams = false`.
- **Alternatives considered:** Unknown; no CMS selection record found.
- **Consequences/trade-offs:** Content changes require code and redeployment; only listed slugs are generated. Portfolio content must remain labeled illustrative until approved evidence replaces it.
- **Status:** Accepted (observed).

## Database-backed public submissions

- **Date:** Unknown; initial migration filename indicates 2026-10-16, which does not establish a decision date.
- **Decision:** Store leads, analytics events, and abuse attempts in PostgreSQL via Prisma.
- **Context/problem:** Persist enquiries and consented events and enforce request limits.
- **Chosen approach:** Three independent Prisma models, Node.js POST handlers, Zod validation, and Resend for contact notifications.
- **Alternatives considered:** Unknown.
- **Consequences/trade-offs:** Contact and analytics depend on a configured database. Contact email is outside a DB transaction; rate-limit count/create operations can race. There is no admin read UI or automated retention.
- **Status:** Accepted (observed).

## Default-on analytics with browser opt-out

- **Date:** Unknown.
- **Decision:** Collect a small event set by default when analytics is configured, allow visitors to turn analytics off in privacy preferences, and pseudonymize grouping IDs on the server.
- **Context/problem:** Measure site usage while limiting directly identifying data.
- **Chosen approach:** Default to analytics enabled unless `localStorage` stores `deny`; retain an opt-out control, visitor ID in `localStorage`, session ID in `sessionStorage`, HMAC keys in the analytics handler, and coarse referrer/device categories. Advertising had a separate explicit choice at the time; the current static site's default-on decision above supersedes it.
- **Alternatives considered:** Unknown.
- **Consequences/trade-offs:** Configured analytics starts without an affirmative visitor action; visitors can opt out in the privacy preferences UI. Direct API clients can still self-assert consent. No dashboard is provided. Jurisdiction-specific consent requirements must be reviewed before deployment.
- **Status:** Implemented; legal review remains operator responsibility.

## Shared documentation maintenance

- **Date:** 2026-10-22.
- **Decision:** Maintain root context files and focused `docs/` references, with real validation results in `TASKS.md` or the final task report.
- **Context/problem:** AI coding agents need current implementation and task status without repeatedly reconstructing the repository.
- **Chosen approach:** `AGENTS.md` defines the update workflow; `CLAUDE.md` imports it; domain documents describe source-backed behavior.
- **Alternatives considered:** A separate testing document was explicitly excluded by the project owner.
- **Consequences/trade-offs:** Future work must update only affected documents and keep status claims tied to verification; documentation can still drift if this workflow is skipped.
- **Status:** Accepted.

## Group matching listings without deleting source requisitions

- **Date:** 2026-10-25.
- **Decision:** At the owner's confirmed preference, public discovery shows one card per normalized company/title/location, while all source records and URLs remain intact.
- **Evidence:** The six repeated-title/location groups in the initial 297-row database contain different Greenhouse requisition IDs. Deleting by title would remove real openings. Grouping produces 287 cards without deleting those records.
- **Implementation:** Database-triggered grouping key, parameterized filtered/ranked listing queries and a stable ID tie-breaker. Filters apply before grouping so a matching provider/salary/employment variant is still discoverable.
- **Trade-off:** Only the chosen matching source posting appears as the card; other requisitions remain available through their original detail URLs. Different location wording is not semantically inferred. Existing source-expiry policy is unchanged.

## Isolate the free toolbox by hostname and layout

- **Date:** 2026-10-25.
- **Decision:** Serve the public, browser-only toolbox from the exact utility hostname with a narrow proxy rewrite and an isolated layout. Keep existing pages in a URL-neutral route group, with their analytics and admin checks unchanged.
- **Reason:** A folder does not create a subdomain, and a shared public layout would mount the studio's persistent consent/analytics behavior in anonymous tool workspaces. Separate layouts preserve static page rendering without a request-time host lookup in every root render.
- **Trade-offs:** Hosting must map the custom domain to the same deployment. The internal route namespace is intentionally blocked externally. Cron validation covers a documented numeric five-field subset and makes no next-run/calendar feasibility claims. Regex safety uses worker termination rather than restricting legitimate JavaScript pattern syntax.
- **Status:** Implemented and verified locally; DNS, TLS, custom-domain assignment, and deployed checks remain manual.


## Temporary, deterministic resume matching

- Date: 2026-10-26.
- Decision: Parse PDF/DOCX in a terminated Node worker, extract conservative typed evidence without an LLM, retrieve a bounded PostgreSQL full-text shortlist, and rank deterministically with the requested 30/10/20/20/15/5 skill/role/experience/description/qualification weights.
- Reason: The repository has a unified job catalogue and no configured AI/embedding provider with reviewed retention settings. This approach works without transmitting resumes to another service or introducing candidate persistence.
- Trade-offs: Skill vocabulary, role aliases, employment-date interpretation, and explicit requirement parsing have limited coverage. Unknowns remain unknown; estimates are not calibrated hiring probabilities. Semantic matching/pgvector is deferred behind the CandidateRetriever boundary, with no unused vector columns or provider secrets.
- Status: Implemented; additive migration applied; synthetic parsing/API/browser checks and local production build verified. Deployment controls and large-catalogue quality/load verification remain open.

## Nearby jobs from offline city centres

- Date: 2026-10-26.
- Decision: Add public JobLocation children and derive unambiguous city centres from the bundled GeoNames/cities.json gazetteer during sync. Use a latitude/longitude B-tree bounding box and exact spherical distance in PostgreSQL, with manual city selection and optional browser location.
- Reason: Existing feeds primarily contain text locations and multi-city postings; no geocoding provider is configured. Offline resolution needs no API key and avoids transmitting a visitor location to an application geocoder.
- Trade-offs: This resolves cities, not street addresses. Remote, region/country-only and ambiguous labels remain outside radius results. Distances are estimates, and gazetteer changes require a dependency update and sync/backfill. PostGIS or an external geocoder can be considered if measured needs justify them.
- Status: Migration/backfill applied; original jobs preserved; automatic sync refresh and PostgreSQL radius/edge cases verified. Device location still depends on deployed HTTPS, permissions policy and user permission.
