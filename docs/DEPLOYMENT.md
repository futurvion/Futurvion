# Deployment

Run `npm ci` and `npm run build` on Node.js 22.13 or newer. The static outputs are `dist/` for the studio and `dist-utility/` for the toolbox; no Node process, database, Prisma migration, or Resend configuration is required to serve them. Set public `VITE_*` variables before building; changing them requires another build. Legacy `NEXT_PUBLIC_*` variables are also read during migration.

Serve `dist/` on the main domain and `dist-utility/` on `utility.futurvion.in` over HTTPS. Ensure both hostnames and TLS certificates are configured. The toolbox is selected by hostname in browser code, matching its dedicated prerendered HTML.

Unknown URLs must return HTTP 404, not the home page with HTTP 200. A catch-all `try_files ... /index.html` makes every mistyped or removed URL look like a real page to Google ("soft 404"). Each output contains a prerendered, `noindex` `404.html` for this. Example nginx configuration for the main domain (certificate directives omitted):

```nginx
server {
  listen 80;
  server_name futurvion.in www.futurvion.in;
  return 301 https://futurvion.in$request_uri;
}
server {
  listen 443 ssl;
  server_name www.futurvion.in;
  return 301 https://futurvion.in$request_uri;
}
server {
  listen 443 ssl;
  server_name futurvion.in;
  root /var/www/futurvion/dist;

  # Sections removed in the static migration: tell search engines they are gone.
  location ~ ^/(jobs|admin|api)(/|$) { return 410; }
  # One URL per page: /services/ -> /services (canonical tags use the form without a slash).
  rewrite ^/(.+)/$ /$1 permanent;

  location / { try_files $uri $uri/index.html =404; }
  location /assets/ { expires 1y; add_header Cache-Control "public, immutable"; try_files $uri =404; }
  error_page 404 410 /404.html;
}
```

Use the same pattern for `utility.futurvion.in` with `root` pointing at `dist-utility/` and without the 410 rule.

## Search Console after deployment

1. Check that `https://futurvion.in/jobs/anything` returns 410, `https://futurvion.in/does-not-exist` returns 404, and `https://www.futurvion.in/about` redirects once to `https://futurvion.in/about`.
2. Submit `https://futurvion.in/sitemap.xml` (and `https://utility.futurvion.in/sitemap.xml` in a property covering the subdomain). Remove any older sitemap entries.
3. Use URL Inspection → Test live URL on the home page and one blog article with the smartphone crawler, and confirm the rendered HTML contains the article text.
4. Expect old `/jobs` and `/work/...` URLs to move to "Not found (404/410)" or "Excluded by noindex" over the following weeks. Those reports are expected and do not need fixing.

The build prerenders marketing and toolbox pages with separate sitemaps and robots files. Check direct URLs, asset loading, canonical tags, email draft behavior, and a 404 after deployment. This migration did not deploy or change existing database data.
