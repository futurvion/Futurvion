import { lazy, Suspense, useEffect, useState, type ComponentType } from "react";
import { createRoot } from "react-dom/client";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { ScrollProgress } from "@/components/effects/scroll-progress";
import { ScrollReveal } from "@/components/effects/reveal";
import { AnalyticsConsent } from "@/features/analytics/components/analytics-consent";
import { AdSenseScript } from "@/components/ads/adsense-script";
import { ToolboxShell } from "@/features/toolbox/shell";
import { site } from "@/config/site";
import { services } from "@/data/services";
import { portfolio } from "@/data/portfolio";
import { blogArticles } from "@/data/blog";
import { tools, utilityOrigin } from "@/features/toolbox/catalog";
import { paletteCss } from "@/config/palette";
import { siteStyles } from "@/config/styles";
import { JsonLd } from "@/components/shared/json-ld";
import { RouteLoader } from "@/components/shared/route-loader";
import { navigationStartEvent } from "@/components/shared/link";
import { organizationJsonLd, websiteJsonLd } from "@/lib/seo";
import { isUtilityHost, utilityRoute } from "@/src/routing";
import "@/src/styles/globals.css";
import "@/features/toolbox/toolbox.css";

const Home = lazy(() => import("@/src/pages/page"));
const Services = lazy(() => import("@/src/pages/services/page"));
const ServiceDetail = lazy(() => import("@/src/pages/services/[slug]/page"));
const Solutions = lazy(() => import("@/src/pages/solutions/page"));
const Work = lazy(() => import("@/src/pages/work/page"));
const WorkDetail = lazy(() => import("@/src/pages/work/[slug]/page"));
const About = lazy(() => import("@/src/pages/about/page"));
const Contact = lazy(() => import("@/src/pages/contact/page"));
const Blog = lazy(() => import("@/src/pages/blog/page"));
const Privacy = lazy(() => import("@/src/pages/privacy-policy/page"));
const Terms = lazy(() => import("@/src/pages/terms/page"));
const Tools = lazy(() => import("@/src/pages/tools/page"));
const QrGenerator = lazy(() => import("@/src/pages/tools/qr-generator/page"));
const NotFound = lazy(() => import("@/src/pages/not-found"));
const UtilityHome = lazy(() => import("@/src/utility-pages/page"));
const UtilityPrivacy = lazy(() => import("@/src/utility-pages/privacy/page"));
const UtilityTool = lazy(() => import("@/src/utility-pages/tools/[slug]/page"));

const articles: Record<string, ComponentType> = {
  "/blog/what-are-ai-agents": lazy(() => import("@/src/pages/blog/what-are-ai-agents/page")),
  "/blog/benefits-of-ai-agents": lazy(() => import("@/src/pages/blog/benefits-of-ai-agents/page")),
  "/blog/ai-agents-vs-chatbots": lazy(() => import("@/src/pages/blog/ai-agents-vs-chatbots/page")),
  "/blog/ai-agents-vs-assistants-vs-automation": lazy(() => import("@/src/pages/blog/ai-agents-vs-assistants-vs-automation/page")),
  "/blog/qr-codes-that-scan-reliably": lazy(() => import("@/src/pages/blog/qr-codes-that-scan-reliably/page")),
  "/blog/small-business-website-launch-checklist": lazy(() => import("@/src/pages/blog/small-business-website-launch-checklist/page")),
};

function setMeta(path: string, title: string, description: string, noindex = false, origin = site.url) {
  document.title = title === site.name ? site.seo.title : `${title} | ${site.name}`;
  const descriptionTag = document.querySelector<HTMLMetaElement>('meta[name="description"]');
  if (descriptionTag) descriptionTag.content = description;
  let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonical) { canonical = document.createElement("link"); canonical.rel = "canonical"; document.head.append(canonical); }
  canonical.href = `${origin}${path}`;
  let robots = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
  if (!robots) { robots = document.createElement("meta"); robots.name = "robots"; document.head.append(robots); }
  robots.content = noindex || origin.endsWith(".example") ? "noindex, follow" : "index, follow";
}

function App() {
  const [pendingDestination, setPendingDestination] = useState<string | null>(null);
  const path = window.location.pathname.replace(/\/+$/, "") || "/";
  const utility = isUtilityHost(window.location.hostname, window.location.port);
  const utilityPage = utilityRoute(path);
  const slug = path.split("/")[2] ?? "";
  let page;
  if (utility) {
    if (utilityPage === "home") page = <UtilityHome />;
    else if (utilityPage === "privacy") page = <UtilityPrivacy />;
    else if (utilityPage) page = <UtilityTool slug={utilityPage} />;
    else page = <NotFound />;
  } else if (path === "/") page = <Home />;
  else if (path === "/services") page = <Services />;
  else if (services.some(service => path === `/services/${service.slug}`)) page = <ServiceDetail slug={slug} />;
  else if (path === "/solutions") page = <Solutions />;
  else if (path === "/work") page = <Work />;
  else if (portfolio.some(project => path === `/work/${project.slug}`)) page = <WorkDetail slug={slug} />;
  else if (path === "/about") page = <About />;
  else if (path === "/contact") page = <Contact />;
  else if (path === "/blog") page = <Blog />;
  else if (articles[path]) { const Article = articles[path]; page = <Article />; }
  else if (path === "/privacy-policy") page = <Privacy />;
  else if (path === "/terms") page = <Terms />;
  else if (path === "/tools") page = <Tools />;
  else if (path === "/tools/qr-generator") page = <QrGenerator />;
  else page = <NotFound />;

  useEffect(() => {
    const onNavigationStart = (event: Event) => {
      setPendingDestination((event as CustomEvent<string>).detail);
    };
    window.addEventListener(navigationStartEvent, onNavigationStart);
    return () => window.removeEventListener(navigationStartEvent, onNavigationStart);
  }, []);

  useEffect(() => {
    const service = services.find(item => path === `/services/${item.slug}`);
    const project = portfolio.find(item => path === `/work/${item.slug}`);
    const article = blogArticles.find(item => item.path === path);
    const staticMeta: Record<string, [string, string]> = {
      "/services": ["Services", "Explore Futurvion's digital services."],
      "/solutions": ["Solutions", "Digital solutions for business."],
      "/work": ["Work", "Illustrative concepts from Futurvion."],
      "/about": ["About", "Learn about Futurvion's approach."],
      "/contact": ["Contact", "Start a conversation with Futurvion."],
      "/blog": ["Blog", "Practical guides from Futurvion."],
      "/privacy-policy": ["Privacy policy", "How Futurvion handles website data."],
      "/terms": ["Terms and conditions", "Terms for using Futurvion's website."],
      "/tools": ["Free tools", "Free browser-based tools from Futurvion."],
      "/tools/qr-generator": ["QR code generator", "Generate QR codes in your browser."],
    };
    const utilityTool = tools.find(item => path === `/tools/${item.slug}`);
    if (utility) setMeta(path, utilityTool?.name || (path === "/privacy" ? "Privacy & data handling" : "Free Developer Tools"), utilityTool?.description || "Free browser-based developer tools.", !["/", "/privacy"].includes(path) && !utilityTool, utilityOrigin);
    else if (service) setMeta(path, service.title, service.intro);
    else if (project) setMeta(path, `${project.title} — illustrative concept`, project.summary, true);
    else if (article) setMeta(path, article.title, article.description);
    else if (path === "/") setMeta(path, site.name, site.seo.description);
    else if (staticMeta[path]) setMeta(path, ...staticMeta[path]);
    else setMeta(path, "Page not found", "The requested page is unavailable.", true);
  }, [path, utility]);

  return <>
    <style dangerouslySetInnerHTML={{ __html: paletteCss() }} />
      {utility ? <ToolboxShell><Suspense fallback={<RouteLoader />}>{page}</Suspense></ToolboxShell> : <>
        <JsonLd data={websiteJsonLd()} /><JsonLd data={organizationJsonLd()} />
        <a className={`${siteStyles.skipLink} skip-link`} href="#main-content">Skip to content</a>
        <ScrollProgress /><ScrollReveal /><Header />
        <main id="main-content" className="page-enter" aria-busy={Boolean(pendingDestination) || undefined}>
          <Suspense fallback={<RouteLoader />}>{page}</Suspense>
        </main>
        <Footer />
        <AnalyticsConsent enabled={Boolean(import.meta.env.VITE_GA_MEASUREMENT_ID || import.meta.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || import.meta.env.VITE_CLARITY_PROJECT_ID || import.meta.env.NEXT_PUBLIC_CLARITY_PROJECT_ID)} />
        {path.startsWith("/blog/") && <AdSenseScript />}
      </>}
    {pendingDestination && <RouteLoader destination={pendingDestination} overlay />}
  </>;
}

createRoot(document.getElementById("root")!).render(<App />);
