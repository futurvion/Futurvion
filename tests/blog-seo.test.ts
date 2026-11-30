import { describe, expect, it } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { metadata as blogMetadata } from "@/app/(studio)/blog/page";
import { metadata as agentsMetadata } from "@/app/(studio)/blog/what-are-ai-agents/page";
import { metadata as benefitsMetadata } from "@/app/(studio)/blog/benefits-of-ai-agents/page";
import { metadata as chatbotsMetadata } from "@/app/(studio)/blog/ai-agents-vs-chatbots/page";
import { metadata as comparisonMetadata } from "@/app/(studio)/blog/ai-agents-vs-assistants-vs-automation/page";
import { metadata as qrCodesMetadata } from "@/app/(studio)/blog/qr-codes-that-scan-reliably/page";
import { metadata as launchChecklistMetadata } from "@/app/(studio)/blog/small-business-website-launch-checklist/page";
import { metadata as workMetadata } from "@/app/(studio)/work/page";
import { ArticleMeta } from "@/components/shared/article-meta";
import { BlogPostingJsonLd } from "@/components/shared/blog-posting-json-ld";
import { blogArticles, formatArticleDate } from "@/data/blog";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { JsonLd } from "@/components/shared/json-ld";
import { site } from "@/config/site";
import robots from "@/app/robots";
import { organizationJsonLd, websiteJsonLd } from "@/lib/seo";

describe("blog metadata", () => {
  const pages = [
    { path: "/blog", metadata: blogMetadata, type: "website" },
    { path: "/blog/what-are-ai-agents", metadata: agentsMetadata, type: "article" },
    { path: "/blog/benefits-of-ai-agents", metadata: benefitsMetadata, type: "article" },
    { path: "/blog/ai-agents-vs-chatbots", metadata: chatbotsMetadata, type: "article" },
    { path: "/blog/ai-agents-vs-assistants-vs-automation", metadata: comparisonMetadata, type: "article" },
    { path: "/blog/qr-codes-that-scan-reliably", metadata: qrCodesMetadata, type: "article" },
    { path: "/blog/small-business-website-launch-checklist", metadata: launchChecklistMetadata, type: "article" },
  ] as const;

  it("registers every article page with its metadata title and valid dates", () => {
    const articlePages = pages.filter(page => page.type === "article");

    expect(blogArticles.map(article => article.path).sort()).toEqual(
      articlePages.map(page => page.path).sort(),
    );
    for (const article of blogArticles) {
      const page = articlePages.find(item => item.path === article.path);
      expect(page?.metadata.title).toBe(article.title);
      expect(article.published).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(article.updated >= article.published).toBe(true);
    }
  });

  it("shows a byline with publication dates and matching BlogPosting dates", () => {
    const article = blogArticles.find(item => item.updated !== item.published)!;
    const meta = renderToStaticMarkup(createElement(ArticleMeta, { path: article.path }));
    const schema = renderToStaticMarkup(createElement(BlogPostingJsonLd, {
      headline: article.title,
      description: article.description,
      path: article.path,
      articleSection: article.category,
    }));

    expect(meta).toContain(`dateTime="${article.published}"`);
    expect(meta).toContain(formatArticleDate(article.updated));
    expect(meta).toContain('href="/about"');
    expect(schema).toContain(`"datePublished":"${article.published}"`);
    expect(schema).toContain(`"dateModified":"${article.updated}"`);
    expect(formatArticleDate("2026-10-27")).toBe("27 October 2026");
  });

  it("keeps illustrative work concepts out of search results", () => {
    expect(workMetadata.robots).toEqual({ index: false, follow: true });
  });

  it("uses unique titles and descriptions with canonical URLs and matching social metadata", () => {
    const titles = pages.map(({ metadata }) => metadata.title);
    const descriptions = pages.map(({ metadata }) => metadata.description);

    expect(new Set(titles).size).toBe(pages.length);
    expect(new Set(descriptions).size).toBe(pages.length);

    for (const { path, metadata, type } of pages) {
      expect(metadata.alternates?.canonical).toBe(`${site.url}${path}`);
      expect(metadata.description).toBeTruthy();
      expect(metadata.openGraph).toMatchObject({
        title: `${metadata.title} | ${site.name}`,
        description: metadata.description,
        url: `${site.url}${path}`,
        type,
        images: [
          {
            url: site.seo.image,
            width: 1200,
            height: 630,
          },
        ],
      });
      expect(metadata.twitter).toMatchObject({
        card: "summary_large_image",
        description: metadata.description,
      });
    }
  });

  it("escapes less-than characters in JSON-LD data", () => {
    const markup = renderToStaticMarkup(
      createElement(JsonLd, {
        data: { headline: "</script><script>content</script>" },
      }),
    );

    expect(markup).toContain("\\u003c/script>");
    expect(markup).not.toContain("</script><script>");
  });

  it("renders crawlable breadcrumb links and matching structured data", () => {
    const markup = renderToStaticMarkup(
      createElement(Breadcrumbs, {
        items: [
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: "Article", path: "/blog/article" },
        ],
      }),
    );

    expect(markup).toContain('aria-label="Breadcrumb"');
    expect(markup).toContain('href="/blog"');
    expect(markup).toContain('aria-current="page"');
    expect(markup).toContain('"@type":"BreadcrumbList"');
  });

  it("keeps the blog indexable and publishes the canonical sitemap URL", () => {
    expect(robots()).toMatchObject({
      sitemap: `${site.url}/sitemap.xml`,
      rules: {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/admin"],
      },
    });
  });

  it("links one website schema entity to the organization publisher", () => {
    expect(websiteJsonLd()).toMatchObject({
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      publisher: { "@id": `${site.url}/#organization` },
    });
    expect(organizationJsonLd()).toMatchObject({
      "@type": "Organization",
      "@id": `${site.url}/#organization`,
    });
  });
});
