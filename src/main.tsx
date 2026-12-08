import { Component, lazy, Suspense, useEffect, useState, type ComponentType, type ReactNode } from "react";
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
import { tools, utilityHomeMeta, utilityOrigin, utilityPrivacyMeta } from "@/features/toolbox/catalog";
import { paletteCss } from "@/config/palette";
import { siteStyles } from "@/config/styles";
import { JsonLd } from "@/components/shared/json-ld";
import { RouteLoader } from "@/components/shared/route-loader";
import { navigationStartEvent } from "@/components/shared/link";
import { organizationJsonLd, websiteJsonLd } from "@/lib/seo";
import { fullTitle, notFoundMeta, robotsContent, studioRouteMeta, type RouteMeta } from "@/lib/route-meta";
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

function setMeta(route: RouteMeta, origin = site.url) {
  document.title = fullTitle(route);
  const descriptionTag = document.querySelector<HTMLMetaElement>('meta[name="description"]');
  if (descriptionTag) descriptionTag.content = route.description;
  let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (route === notFoundMeta) canonical?.remove();
  else {
    if (!canonical) { canonical = document.createElement("link"); canonical.rel = "canonical"; document.head.append(canonical); }
    canonical.href = `${origin}${route.path}`;
  }
  let robots = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
  if (!robots) { robots = document.createElement("meta"); robots.name = "robots"; document.head.append(robots); }
  robots.content = robotsContent(route.noindex, origin);
}

// Keeps the header and footer usable if a page or a third-party script throws while rendering.
class PageErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch(error: unknown) { console.error(error); }
  render() {
    if (!this.state.failed) return this.props.children;
    return <section className={`${siteStyles.pageSection} page-section`} role="alert"><div className={siteStyles.container}>
      <h1>This page could not load.</h1>
      <p>Please <a href={window.location.href}>reload the page</a> or <a href="/">return home</a>.</p>
    </div></section>;
  }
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
      window.scrollTo({ top: 0, behavior: "instant" });
      setPendingDestination((event as CustomEvent<string>).detail);
    };
    window.addEventListener(navigationStartEvent, onNavigationStart);
    return () => window.removeEventListener(navigationStartEvent, onNavigationStart);
  }, []);

  useEffect(() => {
    const utilityTool = tools.find(item => path === `/tools/${item.slug}`);
    if (utility) {
      if (utilityPage === "home") setMeta({ path, ...utilityHomeMeta }, utilityOrigin);
      else if (utilityPage === "privacy") setMeta({ path, ...utilityPrivacyMeta }, utilityOrigin);
      else if (utilityTool) setMeta({ path, title: utilityTool.name, description: utilityTool.description }, utilityOrigin);
      else setMeta(notFoundMeta, utilityOrigin);
      document.title = document.title.replace(/\| Futurvion$/, "| Futurvion Developer Tools");
    } else setMeta(studioRouteMeta(path) ?? notFoundMeta);
  }, [path, utility, utilityPage]);

  return <>
    <style dangerouslySetInnerHTML={{ __html: paletteCss() }} />
      {utility ? <ToolboxShell pendingDestination={pendingDestination}><PageErrorBoundary>{page}</PageErrorBoundary></ToolboxShell> : <>
        <JsonLd data={websiteJsonLd()} /><JsonLd data={organizationJsonLd()} />
        <a className={`${siteStyles.skipLink} skip-link`} href="#main-content">Skip to content</a>
        <ScrollProgress /><ScrollReveal /><Header />
        {pendingDestination ? <main id="main-content" aria-busy="true"><RouteLoader destination={pendingDestination} /></main> :
          <Suspense fallback={<main id="main-content" aria-busy="true"><RouteLoader /></main>}>
            <main id="main-content" className="page-enter"><PageErrorBoundary>{page}</PageErrorBoundary></main>
            <Footer />
            <AnalyticsConsent enabled={Boolean(import.meta.env.VITE_GA_MEASUREMENT_ID || import.meta.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || import.meta.env.VITE_CLARITY_PROJECT_ID || import.meta.env.NEXT_PUBLIC_CLARITY_PROJECT_ID)} />
            {path.startsWith("/blog/") && <AdSenseScript />}
          </Suspense>}
      </>}
  </>;
}

createRoot(document.getElementById("root")!).render(<App />);
