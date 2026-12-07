import Link from "@/components/shared/link";
import { ArrowUpRight } from "lucide-react";
import { ListingAd } from "@/components/ads/ad-unit";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { PageHero } from "@/components/shared/page-hero";
import { pageMetadata } from "@/lib/seo";
import { siteStyles } from "@/config/styles";
import { adsConfig, canRenderAd } from "@/config/ads";
import { listingAdPositions } from "@/lib/ad-placements";
import { Fragment } from "react";
import { blogArticles, formatArticleDate } from "@/data/blog";

const articles = blogArticles;

export const metadata = pageMetadata(
  "AI and Business Technology Insights",
  "Practical guides for business owners and teams on AI agents, automation, websites, and everyday digital tools—from use cases and trade-offs to launch checklists.",
  "/blog",
);

export default function BlogsPage() {
  const adPositions = canRenderAd("blogListing")
    ? new Set(
        listingAdPositions(
          articles.length,
          adsConfig.placements.blogListing.interval,
        ),
      )
    : new Set<number>();

  return (
    <>
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Blog", path: "/blog" }]} />
      <PageHero
        eyebrow="Practical guides for business decisions"
        title="AI and Business Technology Insights"
      >
        <p>
          For business owners, operators, and teams evaluating new technology,
          these guides explain how AI agents and automation work, where they
          may help, and what to consider before connecting them to real
          workflows. Start with the{" "}
          <Link href="/blog/what-are-ai-agents">AI agents guide</Link>, compare
          the options in the articles below, or use the practical checklists
          for{" "}
          <Link href="/blog/small-business-website-launch-checklist">
            launching a website
          </Link>{" "}
          and <Link href="/blog/qr-codes-that-scan-reliably">printing QR codes</Link>.
        </p>
        <p>
          If you are assessing a practical implementation, learn about{" "}
          <Link href="/services/ai-automation">AI automation</Link> and{" "}
          <Link href="/services/custom-software">custom software development</Link>
          . The right solution depends on the work to be done, the systems
          involved, and the level of human review required.
        </p>
      </PageHero>
      <section className={`${siteStyles.pageSection} page-section`}>
        <div className={`${siteStyles.container} blog-list`}>
          {articles.map((article, index) => (
            <Fragment key={article.path}>
              <Link
                className="blog-card"
                href={article.path}
                aria-label={`Read ${article.title}`}
              >
                <div className="blog-card-art" aria-hidden="true">
                  <span>
                    {article.artwork.map((line, lineIndex) => (
                      <Fragment key={line}>
                        {lineIndex > 0 && <br />}
                        {line}
                      </Fragment>
                    ))}
                  </span>
                </div>
                <div className="blog-card-copy">
                  <p className="blog-card-category">{article.category}</p>
                  <h2>{article.title}</h2>
                  <p>{article.description}</p>
                  <p className="blog-card-date">
                    Published{" "}
                    <time dateTime={article.published}>
                      {formatArticleDate(article.published)}
                    </time>
                  </p>
                  <span className="blog-card-link">
                    Read article <ArrowUpRight size={18} aria-hidden="true" />
                  </span>
                </div>
              </Link>
              {adPositions.has(index + 1) && <ListingAd />}
            </Fragment>
          ))}
        </div>
      </section>
    </>
  );
}
