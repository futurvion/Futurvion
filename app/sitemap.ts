import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { services } from "@/data/services";
import { blogArticles } from "@/data/blog";

// Illustrative /work concepts and aggregated /jobs/[slug] postings are noindexed,
// so they are intentionally left out of the sitemap.
const staticPaths = ["", "/services", ...services.map(s => `/services/${s.slug}`), "/solutions", "/tools", "/tools/qr-generator", "/jobs", "/about", "/contact", "/blog", "/privacy-policy", "/terms"];

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: MetadataRoute.Sitemap = staticPaths.map(path => ({ url: `${site.url}${path}`, changeFrequency: path ? "monthly" : "weekly", priority: path ? .6 : 1 }));
  const articles: MetadataRoute.Sitemap = blogArticles.map(article => ({ url: `${site.url}${article.path}`, lastModified: article.updated, changeFrequency: "monthly", priority: .7 }));
  return [...pages, ...articles];
}
