# Architecture

Vite builds a React 19 + TypeScript site. `src/main.tsx` selects routes by URL; page components live in `src/pages/` and utility-host pages in `src/utility-pages/`. Links use ordinary anchors, so navigation loads the matching prerendered HTML. `scripts/prerender.mjs` renders the marketing routes after bundling and writes route-level titles, descriptions, canonicals, sitemap, robots files, and a `noindex` `404.html` per output. Titles, descriptions, and indexing flags come from `lib/route-meta.ts`, which the browser also uses.

`components/` contains shared layout, visuals, and effects. `features/contact/` prepares email drafts; `features/analytics/` manages browser preferences; `features/toolbox/` processes tool inputs locally. `config/` contains navigation, palette, advertising settings, and site defaults. `data/` contains services, blog metadata, and illustrative work records. Static images and the isolated regex worker live in `public/`.

The build has no application server, database, or private API. Optional Google Analytics, Microsoft Clarity, and AdSense load in the browser when configured and permitted by their respective preference controls. The developer toolbox does not mount those scripts. Production hosting must serve `dist/` and provide URL fallback; see [deployment](DEPLOYMENT.md).
