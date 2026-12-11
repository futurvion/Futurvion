# Futurvion

Futurvion is a public marketing site for a digital solutions studio. It uses React 19, Vite, TypeScript, Tailwind CSS 4, React Three Fiber, and Framer Motion. Portfolio entries are labeled illustrative concepts.

## Run locally

Use Node.js 22.13 or newer and npm. Install from the lockfile, then start the Vite server:

```bash
npm ci
cp .env.example .env
npm run dev
```

Open the address printed by Vite. `npm run dev:tools` serves the developer toolbox at `http://localhost:3001`. The ordinary site uses the default Vite port. `npm run start` previews the production build after `npm run build`.

## Build and checks

```bash
npm run typecheck
npm run lint
npm test
npm run build
```

The build writes prerendered marketing pages to `dist/` and the developer toolbox to `dist-utility/`. Each output includes its own assets, `sitemap.xml`, and `robots.txt`. Serve the generated `404.html` with HTTP 404 for unknown URLs (not a fallback to `index.html`) and return 410 for removed `/jobs`, `/admin`, and `/api` URLs at the host. See [deployment](docs/DEPLOYMENT.md).

## Current features

- Public pages: home, services, solutions, illustrative work, blog, tools, about, contact, privacy policy, and terms.
- Free QR generator and six browser-only developer utilities. Serve `dist-utility/` on `utility.futurvion.in`; local development also recognizes `utility.localhost` and localhost port 3001.
- The contact form validates fields and opens a prepared email draft. The visitor must send that email in their email app. There is no contact API or database.
- Optional Google Analytics, Microsoft Clarity, and AdSense on blog articles. When configured, ads load on eligible articles without a site advertising-choice popup. Analytics preferences remain available from the privacy policy. Leave their variables empty to disable them.
- The jobs board, admin panel, authentication, provider sync, resume matching, database, and server APIs have been removed from this codebase. Existing deployed database data is not modified by this migration.

## Configuration

Copy `.env.example` and set only public values. `VITE_SITE_URL` sets the canonical origin, `VITE_BUSINESS_EMAIL` sets contact links, `VITE_BOOKING_URL` adds a booking link, and `VITE_GOOGLE_SITE_VERIFICATION` adds the Search Console verification tag. Optional analytics and AdSense variables are listed in `.env.example`. Existing `NEXT_PUBLIC_*` values are accepted during migration. Never place credentials or private data in either prefix; Vite embeds them in browser assets.

Content lives in `data/services.ts`, `data/portfolio.ts`, and `data/blog.ts`; site links and defaults live in `config/site.ts`. The logo and other images are in `public/`.

For implementation details, see [architecture](docs/ARCHITECTURE.md), [security](docs/SECURITY.md), and [current tasks](TASKS.md).
