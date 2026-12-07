# Deployment

Run `npm ci` and `npm run build` on Node.js 22.13 or newer. The static outputs are `dist/` for the studio and `dist-utility/` for the toolbox; no Node process, database, Prisma migration, or Resend configuration is required to serve them. Set public `VITE_*` variables before building; changing them requires another build. Legacy `NEXT_PUBLIC_*` variables are also read during migration.

Serve `dist/` on the main domain and `dist-utility/` on `utility.futurvion.in` over HTTPS. For nginx, use `try_files $uri $uri/ /index.html` for client routes, and configure removed `/jobs`, `/admin`, and `/api` paths to return 404 or 410. Ensure both hostnames and TLS certificates are configured. The toolbox is selected by hostname in browser code, matching its dedicated prerendered HTML.

The build prerenders marketing and toolbox pages with separate sitemaps and robots files. Check direct URLs, asset loading, canonical tags, email draft behavior, and a 404 after deployment. This migration did not deploy or change existing database data.
