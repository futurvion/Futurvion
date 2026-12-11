import { site } from "@/config/site";
import { services } from "@/data/services";
import { portfolio } from "@/data/portfolio";
import { blogArticles } from "@/data/blog";

export interface RouteMeta {
  path: string;
  /** Page title without the "| Futurvion" suffix. The home page uses `site.seo.title` as is. */
  title: string;
  description: string;
  /** Excluded from search results and the sitemap. */
  noindex?: boolean;
  type?: "website" | "article";
}

// The single source for studio titles, descriptions, and indexing. Used by the
// browser (`src/main.tsx`) and the prerender (`scripts/prerender.mjs`).
const staticRoutes: RouteMeta[] = [
  { path: "/", title: site.name, description: site.seo.description },
  { path: "/services", title: "Branding, Website, Software & Automation Services", description: "Explore branding, websites, custom software, automation, and digital growth services shaped around your business goals." },
  { path: "/solutions", title: "Solutions by Business Type", description: "Explore practical brand, website, software, and automation opportunities for different businesses." },
  // Illustrative concepts are not client case studies, so they stay out of search results.
  { path: "/work", title: "Illustrative Work Concepts", description: "Explore clearly labeled sample concepts across branding, websites, software, automation, and growth.", noindex: true },
  { path: "/about", title: "About Us", description: "Learn how Futurvion connects brand strategy, digital experiences, and technology around business goals." },
  { path: "/contact", title: "Contact Us", description: "Tell Futurvion about your brand, website, software, or automation project and start a conversation by email." },
  { path: "/blog", title: "AI and Business Technology Insights", description: "Practical guides for business owners and teams on AI agents, automation, websites, and everyday digital tools—from use cases and trade-offs to launch checklists." },
  { path: "/privacy-policy", title: "Privacy Policy", description: "How Futurvion handles email enquiries, browser tools, analytics, advertising cookies, and your privacy choices." },
  { path: "/terms", title: "Terms and Conditions", description: "Terms and conditions for using the Futurvion website, articles, and free tools." },
  { path: "/tools", title: "Free Online Tools", description: "Free online tools from Futurvion: a QR code generator plus browser-based developer utilities for JSON, JWTs, cron expressions, regex, and Base64." },
  { path: "/tools/qr-generator", title: "Free QR Code Generator Online", description: "Create free QR codes for websites, text, Wi‑Fi, email, phone numbers, SMS, and contacts. Customize and download QR codes in PNG and SVG formats." },
];

export const notFoundMeta: RouteMeta = {
  path: "/404",
  title: "Page not found",
  description: "The requested page is unavailable.",
  noindex: true,
};

export const studioRoutes: readonly RouteMeta[] = [
  ...staticRoutes,
  ...services.map(service => ({ path: `/services/${service.slug}`, title: service.title, description: service.intro })),
  ...portfolio.map(project => ({ path: `/work/${project.slug}`, title: `${project.title} — illustrative concept`, description: project.summary, noindex: true })),
  ...blogArticles.map(article => ({ path: article.path, title: article.title, description: article.description, type: "article" as const })),
];

export function studioRouteMeta(path: string): RouteMeta | undefined {
  return studioRoutes.find(route => route.path === path);
}

export function fullTitle(route: RouteMeta): string {
  return route.path === "/" ? site.seo.title : `${route.title} | ${site.name}`;
}

/** Search engines must not index preview builds that still use the example domain. */
export function robotsContent(noindex: boolean | undefined, origin = site.url): string {
  return noindex || origin.endsWith(".example") ? "noindex, follow" : "index, follow";
}
