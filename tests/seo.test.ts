import { describe, expect, it } from "vitest";
import { site } from "@/config/site";
import sitemap from "@/app/sitemap";
import { blogArticles } from "@/data/blog";

describe("SEO sitemap", () => {
  it("uses the canonical host for every public URL", () => {
    const urls = sitemap().map(({ url }) => url);

    expect(new Set(urls).size).toBe(urls.length);
    expect(urls.every(url => new URL(url).origin === site.url)).toBe(true);
    expect(new URL(site.url).hostname.startsWith("www.")).toBe(false);
  });

  it("includes the blog index and every published article", () => {
    const urls = sitemap().map(({ url }) => url);

    expect(urls).toEqual(expect.arrayContaining([
      `${site.url}/blog`,
      `${site.url}/blog/what-are-ai-agents`,
      `${site.url}/blog/benefits-of-ai-agents`,
      `${site.url}/blog/ai-agents-vs-chatbots`,
      `${site.url}/blog/ai-agents-vs-assistants-vs-automation`,
      `${site.url}/blog/qr-codes-that-scan-reliably`,
      `${site.url}/blog/small-business-website-launch-checklist`,
    ]));
  });

  it("dates every article entry from the blog registry", () => {
    const entries = sitemap();

    for (const article of blogArticles) {
      expect(entries).toContainEqual(expect.objectContaining({
        url: `${site.url}${article.path}`,
        lastModified: article.updated,
      }));
    }
  });

  it("omits noindexed illustrative work and aggregated job detail pages", () => {
    const paths = sitemap().map(({ url }) => new URL(url).pathname);

    expect(paths.some(path => path === "/work" || path.startsWith("/work/"))).toBe(false);
    expect(paths.some(path => path.startsWith("/jobs/"))).toBe(false);
  });
});
