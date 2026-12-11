/* global console, process */
import { createServer } from "vite";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { readFile, mkdir, writeFile, readdir, copyFile, cp, rm } from "node:fs/promises";
import { join, resolve, sep } from "node:path";

const vite = await createServer({
  logLevel: "silent",
  server: { middlewareMode: true },
  appType: "custom",
  optimizeDeps: { noDiscovery: true, entries: [] },
});

const load = async path => (await vite.ssrLoadModule(path)).default;

try {
  const [{ site }, { studioRoutes, notFoundMeta, fullTitle, robotsContent }, { blogArticles }, { paletteCss }, { siteStyles }, { adsConfig }, { googleSiteVerification }, { organizationJsonLd, websiteJsonLd }, { JsonLd }, Header, Footer] = await Promise.all([
    vite.ssrLoadModule("/config/site.ts"),
    vite.ssrLoadModule("/lib/route-meta.ts"),
    vite.ssrLoadModule("/data/blog.ts"),
    vite.ssrLoadModule("/config/palette.ts"),
    vite.ssrLoadModule("/config/styles.ts"),
    vite.ssrLoadModule("/config/ads.ts"),
    vite.ssrLoadModule("/config/public-env.ts"),
    vite.ssrLoadModule("/lib/seo.ts"),
    vite.ssrLoadModule("/components/shared/json-ld.tsx"),
    vite.ssrLoadModule("/components/layout/header.tsx").then(module => module.Header),
    vite.ssrLoadModule("/components/layout/footer.tsx").then(module => module.Footer),
  ]);

  // Every page module lives at /src/pages<path>/page.tsx, except the dynamic service and work details.
  const modulePathFor = path => {
    if (path === "/") return "/src/pages/page.tsx";
    const dynamic = path.match(/^\/(services|work)\/([^/]+)$/);
    return dynamic ? [`/src/pages/${dynamic[1]}/[slug]/page.tsx`, { slug: dynamic[2] }] : `/src/pages${path}/page.tsx`;
  };
  const pages = [
    ...studioRoutes.map(route => {
      const target = modulePathFor(route.path);
      return Array.isArray(target) ? { route, modulePath: target[0], props: target[1] } : { route, modulePath: target, props: {} };
    }),
    { route: notFoundMeta, modulePath: "/src/pages/not-found.tsx", props: {}, output: "dist/404.html" },
  ];

  const template = await readFile("dist/index.html", "utf8");
  const encode = value => String(value).replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");

  for (const { route, modulePath, props, output: outputOverride } of pages) {
    const { path, description } = route;
    const Page = await load(modulePath);
    const markup = renderToStaticMarkup(React.createElement(React.Fragment, null,
      React.createElement("style", { dangerouslySetInnerHTML: { __html: paletteCss() } }),
      React.createElement(JsonLd, { data: websiteJsonLd() }),
      React.createElement(JsonLd, { data: organizationJsonLd() }),
      React.createElement("a", { className: `${siteStyles.skipLink} skip-link`, href: "#main-content" }, "Skip to content"),
      React.createElement(Header),
      React.createElement("main", { id: "main-content", className: "page-enter" }, React.createElement(Page, props)),
      React.createElement(Footer),
    ));
    const title = fullTitle(route);
    const url = site.url + path;
    const isNotFound = route === notFoundMeta;
    const head = [
      isNotFound ? "" : `<link rel="canonical" href="${encode(url)}" />`,
      `<meta name="robots" content="${robotsContent(route.noindex)}" />`,
      `<meta property="og:site_name" content="${encode(site.name)}" />`,
      `<meta property="og:type" content="${route.type ?? "website"}" />`,
      `<meta property="og:title" content="${encode(title)}" />`,
      `<meta property="og:description" content="${encode(description)}" />`,
      isNotFound ? "" : `<meta property="og:url" content="${encode(url)}" />`,
      `<meta property="og:image" content="${encode(site.url + site.seo.image)}" />`,
      `<meta property="og:image:width" content="1200" /><meta property="og:image:height" content="630" />`,
      `<meta name="twitter:card" content="summary_large_image" />`,
      `<meta name="twitter:title" content="${encode(title)}" />`,
      `<meta name="twitter:description" content="${encode(description)}" />`,
      `<meta name="twitter:image" content="${encode(site.url + site.seo.image)}" />`,
      googleSiteVerification ? `<meta name="google-site-verification" content="${encode(googleSiteVerification)}" />` : "",
      adsConfig.publisherId ? `<meta name="google-adsense-account" content="${encode(adsConfig.publisherId)}" />` : "",
    ].join("");
    const html = template
      .replace(/<title>.*?<\/title>/, `<title>${encode(title)}</title>`)
      .replace(/<meta name="description" content="[^"]*"\s*\/>/, `<meta name="description" content="${encode(description)}" />`)
      .replace("</head>", `${head}</head>`)
      .replace('<div id="root"></div>', `<div id="root">${markup}</div>`);
    const output = outputOverride ?? (path === "/" ? "dist/index.html" : join("dist", path.slice(1), "index.html"));
    await mkdir(join(output, ".."), { recursive: true });
    await writeFile(output, html);
  }

  const sitemapPaths = studioRoutes.filter(route => !route.noindex).map(({ path }) => {
    const article = blogArticles.find(item => item.path === path);
    return `<url><loc>${site.url}${path}</loc>${article ? `<lastmod>${article.updated}</lastmod>` : ""}</url>`;
  }).join("");
  await writeFile("dist/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${sitemapPaths}</urlset>`);
  await writeFile("dist/robots.txt", `User-agent: *\nAllow: /\nSitemap: ${site.url}/sitemap.xml\n`);

  const utilityOutput = resolve("dist-utility");
  if (utilityOutput !== join(process.cwd(), "dist-utility") || !utilityOutput.startsWith(process.cwd() + sep)) throw new Error("Invalid utility output path");
  await rm(utilityOutput, { recursive: true, force: true });
  await mkdir(utilityOutput, { recursive: true });
  await cp("dist/assets", join(utilityOutput, "assets"), { recursive: true });
  for (const entry of await readdir("dist", { withFileTypes: true })) {
    if (entry.isFile() && !["index.html", "404.html", "robots.txt", "sitemap.xml"].includes(entry.name)) await copyFile(join("dist", entry.name), join(utilityOutput, entry.name));
  }
  const [{ tools, utilityOrigin, utilityHomeMeta, utilityPrivacyMeta }, { ToolboxShell }] = await Promise.all([
    vite.ssrLoadModule("/features/toolbox/catalog.ts"),
    vite.ssrLoadModule("/features/toolbox/shell.tsx"),
  ]);
  const utilityPages = [
    ["/", "/src/utility-pages/page.tsx", utilityHomeMeta.title, utilityHomeMeta.description],
    ["/privacy", "/src/utility-pages/privacy/page.tsx", utilityPrivacyMeta.title, utilityPrivacyMeta.description],
    ...tools.map(tool => [`/tools/${tool.slug}`, "/src/utility-pages/tools/[slug]/page.tsx", tool.name, tool.description, { slug: tool.slug }]),
  ];
  const utilityNotFound = ["/404", "/src/pages/not-found.tsx", notFoundMeta.title, notFoundMeta.description, {}];
  for (const [path, modulePath, title, description, props = {}] of [...utilityPages, utilityNotFound]) {
    const isNotFound = path === "/404";
    const Page = await load(modulePath);
    const markup = renderToStaticMarkup(React.createElement(ToolboxShell, null, React.createElement(Page, props)));
    const fullTitle = `${title} | Futurvion Developer Tools`;
    const html = template
      .replace(/<title>.*?<\/title>/, `<title>${encode(fullTitle)}</title>`)
      .replace(/<meta name="description" content="[^"]*"\s*\/>/, `<meta name="description" content="${encode(description)}" />`)
      .replace("</head>", isNotFound
        ? `<meta name="robots" content="noindex, follow" /></head>`
        : `<link rel="canonical" href="${encode(utilityOrigin + path)}" /><meta name="robots" content="index, follow" /></head>`)
      .replace('<div id="root"></div>', `<div id="root">${markup}</div>`);
    const output = isNotFound ? join(utilityOutput, "404.html") : path === "/" ? join(utilityOutput, "index.html") : join(utilityOutput, path.slice(1), "index.html");
    await mkdir(join(output, ".."), { recursive: true });
    await writeFile(output, html);
  }
  const utilitySitemap = utilityPages.map(([path]) => `<url><loc>${utilityOrigin}${path}</loc></url>`).join("");
  await writeFile(join(utilityOutput, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${utilitySitemap}</urlset>`);
  await writeFile(join(utilityOutput, "robots.txt"), `User-agent: *\nAllow: /\nSitemap: ${utilityOrigin}/sitemap.xml\n`);
  console.log(`Prerendered ${studioRoutes.length} studio pages and ${utilityPages.length} toolbox pages, plus a 404 page for each.`);
} finally {
  await vite.close();
}
