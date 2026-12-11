import Link from "@/components/shared/link";
import { blogArticleByPath, blogAuthor, formatArticleDate } from "@/data/blog";

/** Visible byline with publication and review dates from the blog registry. */
export function ArticleMeta({ path }: { path: string }) {
  const article = blogArticleByPath(path);
  if (!article) return null;

  return (
    <p className="article-meta">
      <span>
        By <Link href="/about">{blogAuthor}</Link>
      </span>
      <span>
        Published{" "}
        <time dateTime={article.published}>
          {formatArticleDate(article.published)}
        </time>
      </span>
      {article.updated !== article.published && (
        <span>
          Updated{" "}
          <time dateTime={article.updated}>
            {formatArticleDate(article.updated)}
          </time>
        </span>
      )}
    </p>
  );
}
