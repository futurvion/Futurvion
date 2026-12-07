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
  const [{ site }, { services }, { portfolio }, { blogArticles }, { paletteCss }, { siteStyles }, { adsConfig }, { googleSiteVerification }, { organizationJsonLd, websiteJsonLd }, { JsonLd }, Header, Footer] = await Promise.all([
    vite.ssrLoadModule("/config/site.ts"),
    vite.ssrLoadModule("/data/services.ts"),
    vite.ssrLoadModule("/data/portfolio.ts"),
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

  const pages = [
    ["/", "/src/pages/page.tsx", "Futurvion", site.seo.description],
    ["/services", "/src/pages/services/page.tsx", "Services", "Explore Futurvion's digital services."],
    ["/solutions", "/src/pages/solutions/page.tsx", "Solutions", "Digital solutions for business."],
    ["/work", "/src/pages/work/page.tsx", "Work", "Illustrative concepts from Futurvion."],
    ["/about", "/src/pages/about/page.tsx", "About", "Learn about Futurvion's approach."],
    ["/contact", "/src/pages/contact/page.tsx", "Contact", "Start a conversation with Futurvion."],
    ["/blog", "/src/pages/blog/page.tsx", "Blog", "Practical guides from Futurvion."],
    ["/privacy-policy", "/src/pages/privacy-policy/page.tsx", "Privacy policy", "How Futurvion handles website data."],
    ["/terms", "/src/pages/terms/page.tsx", "Terms and conditions", "Terms for using Futurvion's website."],
    ["/tools", "/src/pages/tools/page.tsx", "Free tools", "Free browser-based tools from Futurvion."],
    ["/tools/qr-generator", "/src/pages/tools/qr-generator/page.tsx", "QR code generator", "Generate QR codes in your browser."],
    ...services.map(service => [`/services/${service.slug}`, "/src/pages/services/[slug]/page.tsx", service.title, service.intro, { slug: service.slug }]),
    ...portfolio.map(project => [`/work/${project.slug}`, "/src/pages/work/[slug]/page.tsx", `${project.title} — illustrative concept`, project.summary, { slug: project.slug }, true]),
    ...blogArticles.map(article => [article.path, `/src/pages${article.path}/page.tsx`, article.title, article.description]),
  ];

  const template = await readFile("dist/index.html", "utf8");
  const encode = value => String(value).replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");

  for (const [path, modulePath, title, description, props = {}, noindex = false] of pages) {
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
    const fullTitle = path === "/" ? site.seo.title : `${title} | ${site.name}`;
    const html = template
      .replace(/<title>.*?<\/title>/, `<title>${encode(fullTitle)}</title>`)
      .replace(/<meta name="description" content="[^"]*"\s*\/>/, `<meta name="description" content="${encode(description)}" />`)
      .replace("</head>", `<link rel="canonical" href="${encode(site.url + path)}" /><meta name="robots" content="${noindex || site.url.endsWith(".example") ? "noindex, follow" : "index, follow"}" /><meta property="og:type" content="${path.startsWith("/blog/") ? "article" : "website"}" /><meta property="og:title" content="${encode(fullTitle)}" /><meta property="og:description" content="${encode(description)}" /><meta property="og:url" content="${encode(site.url + path)}" /><meta property="og:image" content="${encode(site.url + site.seo.image)}" /><meta name="twitter:card" content="summary_large_image" /><meta name="twitter:title" content="${encode(fullTitle)}" /><meta name="twitter:description" content="${encode(description)}" /><meta name="twitter:image" content="${encode(site.url + site.seo.image)}" />${googleSiteVerification ? `<meta name="google-site-verification" content="${encode(googleSiteVerification)}" />` : ""}${adsConfig.publisherId ? `<meta name="google-adsense-account" content="${encode(adsConfig.publisherId)}" />` : ""}</head>`)
      .replace('<div id="root"></div>', `<div id="root">${markup}</div>`);
    const output = path === "/" ? "dist/index.html" : join("dist", path.slice(1), "index.html");
    await mkdir(join(output, ".."), { recursive: true });
    await writeFile(output, html);
  }

  const sitemapPaths = pages.filter(([, , , , , noindex]) => !noindex).map(([path]) => {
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
    if (entry.isFile() && !["index.html", "robots.txt", "sitemap.xml"].includes(entry.name)) await copyFile(join("dist", entry.name), join(utilityOutput, entry.name));
  }
  const [{ tools, utilityOrigin }, { ToolboxShell }] = await Promise.all([
    vite.ssrLoadModule("/features/toolbox/catalog.ts"),
    vite.ssrLoadModule("/features/toolbox/shell.tsx"),
  ]);
  const utilityPages = [
    ["/", "/src/utility-pages/page.tsx", "Free Developer Tools", "Free browser-based developer tools."],
    ["/privacy", "/src/utility-pages/privacy/page.tsx", "Privacy & data handling", "How the developer tools handle your inputs."],
    ...tools.map(tool => [`/tools/${tool.slug}`, "/src/utility-pages/tools/[slug]/page.tsx", tool.name, tool.description, { slug: tool.slug }]),
  ];
  for (const [path, modulePath, title, description, props = {}] of utilityPages) {
    const Page = await load(modulePath);
    const markup = renderToStaticMarkup(React.createElement(ToolboxShell, null, React.createElement(Page, props)));
    const fullTitle = `${title} | Futurvion Developer Tools`;
    const html = template
      .replace(/<title>.*?<\/title>/, `<title>${encode(fullTitle)}</title>`)
      .replace(/<meta name="description" content="[^"]*"\s*\/>/, `<meta name="description" content="${encode(description)}" />`)
      .replace("</head>", `<link rel="canonical" href="${encode(utilityOrigin + path)}" /><meta name="robots" content="index, follow" /></head>`)
      .replace('<div id="root"></div>', `<div id="root">${markup}</div>`);
    const output = path === "/" ? join(utilityOutput, "index.html") : join(utilityOutput, path.slice(1), "index.html");
    await mkdir(join(output, ".."), { recursive: true });
    await writeFile(output, html);
  }
  const utilitySitemap = utilityPages.map(([path]) => `<url><loc>${utilityOrigin}${path}</loc></url>`).join("");
  await writeFile(join(utilityOutput, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${utilitySitemap}</urlset>`);
  await writeFile(join(utilityOutput, "robots.txt"), `User-agent: *\nAllow: /\nSitemap: ${utilityOrigin}/sitemap.xml\n`);
  console.log(`Prerendered ${pages.length} studio pages and ${utilityPages.length} toolbox pages.`);
} finally {
  await vite.close();
}
