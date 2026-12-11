import { describe, expect, it } from "vitest";
import { fullTitle, notFoundMeta, robotsContent, studioRouteMeta, studioRoutes } from "@/lib/route-meta";
import { services } from "@/data/services";
import { blogArticles } from "@/data/blog";

const indexable = studioRoutes.filter(route => !route.noindex);

describe("studio route metadata", () => {
  it("covers every service and article exactly once", () => {
    const paths = studioRoutes.map(route => route.path);
    expect(new Set(paths).size).toBe(paths.length);
    for (const service of services) expect(paths).toContain(`/services/${service.slug}`);
    for (const article of blogArticles) expect(studioRouteMeta(article.path)?.type).toBe("article");
  });

  it("keeps illustrative work concepts out of search results", () => {
    const work = studioRoutes.filter(route => route.path === "/work" || route.path.startsWith("/work/"));
    expect(work.length).toBeGreaterThan(1);
    for (const route of work) expect(route.noindex).toBe(true);
    expect(robotsContent(notFoundMeta.noindex, "https://futurvion.in")).toBe("noindex, follow");
  });

  it("gives every indexable page a unique title and a useful description", () => {
    const titles = indexable.map(fullTitle);
    expect(new Set(titles).size).toBe(titles.length);
    for (const route of indexable) {
      expect(route.description.length, route.path).toBeGreaterThanOrEqual(70);
      expect(route.description.length, route.path).toBeLessThanOrEqual(170);
    }
  });

  it("marks preview builds on the example domain noindex", () => {
    expect(robotsContent(false, "https://futurvion.in")).toBe("index, follow");
    expect(robotsContent(false, "https://your-domain.example")).toBe("noindex, follow");
  });
});
