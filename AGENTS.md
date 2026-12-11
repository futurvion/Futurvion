# Futurvion agent guide

Futurvion is a public React 19 + TypeScript marketing site built with Vite, Tailwind CSS 4, React Three Fiber, and Framer Motion. Portfolio entries are illustrative concepts, not delivered client projects.

## Before editing

Read this file and `TASKS.md`, inspect Git status and affected code, and consult the relevant document under `docs/`. Preserve user changes and avoid unrelated edits. Check `docs/DECISIONS.md` before changing a recorded choice.

## Structure

- `src/main.tsx` selects public routes. `src/pages/` contains marketing pages and `src/utility-pages/` contains the separate developer toolbox views.
- `components/`, `features/`, `config/`, `data/`, and `lib/` hold reusable UI, browser features, site settings, typed content, and helpers.
- `src/styles/` contains global CSS. `public/` contains static assets and the regex worker.
- `scripts/prerender.mjs` produces route HTML, `sitemap.xml`, and `robots.txt` after Vite builds.
- `tests/` contains Vitest tests. Use the `@/` alias for repository-root imports.

The site has no application server, database, contact submission API, jobs pages, admin panel, or login. The contact form opens a mail draft; it must never claim an email was delivered. Never put secrets in `VITE_*` or `NEXT_PUBLIC_*` variables: both prefixes are exposed to browser code.

## Verification and docs

Use npm and the committed lockfile. Run `npm run typecheck`, `npm run lint`, `npm test`, and `npm run build` after relevant changes. Check important routes in a browser and inspect the final diff. Record actual results and remaining risks in `TASKS.md` or the final report. Update only affected docs; keep user-facing content claims accurate. Do not commit or push unless requested.
