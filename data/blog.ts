export interface BlogArticle {
  path: `/blog/${string}`;
  title: string;
  description: string;
  category: string;
  /** Short lines shown on the listing card artwork. */
  artwork: readonly string[];
  /** ISO dates (YYYY-MM-DD). Original articles use their first and latest commit dates. */
  published: string;
  updated: string;
}

export const blogAuthor = "Futurvion editorial team";

// Newest first. Keep dates factual: set `updated` only when the article content changes.
export const blogArticles: readonly BlogArticle[] = [
  {
    path: "/blog/qr-codes-that-scan-reliably",
    category: "Practical guides",
    artwork: ["QR codes", "that scan"],
    title: "How to Make QR Codes That Scan Reliably",
    description:
      "Choose the right QR content, size, contrast, quiet zone, and error correction, then test print and screen codes before they reach customers.",
    published: "2026-11-30",
    updated: "2026-11-30",
  },
  {
    path: "/blog/small-business-website-launch-checklist",
    category: "Websites",
    artwork: ["Website", "launch checklist"],
    title: "Small Business Website Launch Checklist",
    description:
      "A step-by-step pre-launch and post-launch checklist covering content, forms, mobile layout, speed, search setup, privacy, security, and redirects.",
    published: "2026-11-30",
    updated: "2026-11-30",
  },
  {
    path: "/blog/what-are-ai-agents",
    category: "AI fundamentals",
    artwork: ["AI", "Agents"],
    title: "What Are AI Agents? A Practical Business Guide",
    description:
      "Understand how agents interpret goals, use tools, and complete multi-step work—plus practical examples, safeguards, and ways to decide if one fits.",
    published: "2026-10-27",
    updated: "2026-10-30",
  },
  {
    path: "/blog/benefits-of-ai-agents",
    category: "Business applications",
    artwork: ["Business", "Benefits"],
    title: "Benefits of AI Agents for Businesses",
    description:
      "Explore possible uses in support, sales, marketing, document handling, and operations, alongside costs, risks, and a measured pilot plan.",
    published: "2026-10-27",
    updated: "2026-10-30",
  },
  {
    path: "/blog/ai-agents-vs-chatbots",
    category: "Choosing an approach",
    artwork: ["Agents", "and chatbots"],
    title: "AI Agents vs AI Chatbots: What Is the Difference?",
    description:
      "Compare task scope, integrations, autonomy, oversight, and maintenance to choose between a chatbot and agent capabilities for a real workflow.",
    published: "2026-10-27",
    updated: "2026-10-30",
  },
  {
    path: "/blog/ai-agents-vs-assistants-vs-automation",
    category: "Choosing an approach",
    artwork: ["Assistants", "and automation"],
    title: "AI Agents vs AI Assistants vs AI Automation",
    description:
      "Learn what each approach does, how they can work together, and how to select the simplest reliable option for a business task.",
    published: "2026-10-27",
    updated: "2026-10-30",
  },
];

export function blogArticleByPath(path: string): BlogArticle | undefined {
  return blogArticles.find(article => article.path === path);
}

/** Formats an ISO date without depending on the server's time zone. */
export function formatArticleDate(isoDate: string): string {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${isoDate}T00:00:00Z`));
}
